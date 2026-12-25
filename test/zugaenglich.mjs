// Barrierefreiheit jeder Seite in beiden Farbschemata, dazu Überlauf bei 320 px (Befunde vom 25.12.2026: Links im
// hellen Schema mit Kontrast 1,76:1; /agb/ breiter als das Handy). Läuft über test/nav.sh im Playwright-Container.
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';

const BASE = process.argv[2];
const axe = readFileSync('/tmp/node_modules/axe-core/axe.min.js', 'utf8');
const pfade = [...(await (await fetch(BASE + '/sitemap.xml')).text()).matchAll(/<loc>https:\/\/deltatree\.de([^<]+)/g)].map((m) => m[1]).concat('/gibt-es-nicht');
// Rechtstexte bleiben Zeichen für Zeichen, wie sie sind; dort springt die Gliederung von h1 auf h4.
const erlaubt = (pfad, regel) => regel === 'heading-order' && /^\/(agb|impressum|datenschutz|widerruf|auftragsverarbeitung)\//.test(pfad);
const b = await chromium.launch();
let fehler = 0;
for (const schema of ['dark', 'light']) {
  for (const breite of [1280, 320]) {
    const k = await b.newContext({ viewport: { width: breite, height: 800 }, reducedMotion: 'reduce', bypassCSP: true });
    await k.addInitScript((s) => { try { localStorage.setItem('dt-farbschema', s); } catch { /* egal */ } }, schema);
    const p = await k.newPage();
    for (const pfad of pfade) {
      await p.goto(BASE + pfad, { waitUntil: 'load' });
      await p.addStyleTag({ content: '.reveal{opacity:1!important;transform:none!important}*{transition:none!important;animation:none!important}' });
      const zuBreit = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (zuBreit > 0) { fehler++; console.log(`FEHLER ${pfad} ${breite}px: ${zuBreit}px zu breit`); }
      await p.evaluate(axe);
      const r = await p.evaluate(() => window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice'] }));
      for (const v of r.violations.filter((x) => !erlaubt(pfad, x.id))) {
        fehler++;
        console.log(`FEHLER ${pfad} ${schema} ${breite}px ${v.id}: ${v.nodes.length}x ${v.nodes[0].target.join(' ')} ${(v.nodes[0].any[0]?.message || v.help).slice(0, 160)}`);
      }
    }
    await k.close();
  }
}
await b.close();
console.log(fehler ? `${fehler} Fehler` : `OK: ${pfade.length} Seiten, hell und dunkel, 1280 und 320 px`);
process.exit(fehler ? 1 : 0);
