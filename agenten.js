// Auskunft für KI-Agenten, direkt im Webserver (njs): Suche, MCP, A2A und anonyme Anmeldung.
// Spec: dtadmin, docs/specs/agenten-bereitschaft/SPEC.md. Liest nur site/assets/agenten.json (öffentlicher Inhalt).
// Gespeichert wird nur im Arbeitsspeicher (Zone „agenten“, höchstens 24 Stunden): Fingerabdrücke der Zugänge und Merkzettel
// aus Paketnamen und Mengen. Nie der Wortlaut einer Frage, nie ein Zugang im Klartext.
import cr from 'crypto';
import fs from 'fs';

const SITE = 'https://deltatree.de';
const TAG = 24 * 3600 * 1000;
const STUNDE = 3600 * 1000;
const RECHTE = ['tasks:read', 'tasks:write'];
const GRANT = 'urn:ietf:params:oauth:grant-type:jwt-bearer';
const MCP_FASSUNGEN = ['2025-11-25', '2025-06-18', '2025-03-26'];
const HOECHSTENS = 20;
const ZUGAENGE = 5; // gültige Zugänge je Anmeldung, der älteste weicht

// Einmal je Anfrage gelesen, rund 200 kB.
let geladen;
function inhalt() {
    if (!geladen) geladen = JSON.parse(fs.readFileSync('/usr/share/nginx/html/assets/agenten.json', 'utf8'));
    return geladen;
}

const speicher = () => ngx.shared.agenten;

function antwort(r, status, daten, kopf) {
    r.headersOut['Content-Type'] = 'application/json; charset=utf-8';
    r.headersOut['Cache-Control'] = 'no-store';
    Object.keys(kopf || {}).forEach((k) => { r.headersOut[k] = kopf[k]; });
    r.return(status, daten === null ? '' : JSON.stringify(daten) + '\n');
}

function zufall(vor) {
    const b = new Uint8Array(24);
    crypto.getRandomValues(b);
    return vor + Buffer.from(b).toString('base64url');
}

function abdruck(t) {
    return cr.createHash('sha256').update(t).digest('hex');
}

function euro(n) {
    return n.toFixed(2).replace('.', ',') + ' €';
}

// ---- Auskunft: eine Umsetzung für Suche, MCP, WebMCP und A2A ----

// Die Seiten sind deutsch; KI-Helfer suchen oft englisch.
const ENGLISCH = {
    about: 'ueber-uns', company: 'ueber-uns', contact: 'kontakt', support: 'kontakt', help: 'kontakt', pricing: 'preise', price: 'preis',
    prices: 'preise', cost: 'preis', privacy: 'datenschutz', imprint: 'impressum', legal: 'impressum', terms: 'agb',
    database: 'datenbank', databases: 'datenbank', security: 'sicherheit', customers: 'kunden', developers: 'entwickler',
    agents: 'ki-agenten', idea: 'idee', deploy: 'ausrollen', email: 'e-mail', cancel: 'kündig', withdrawal: 'widerruf',
};

function worte(t) {
    const w = t.toLowerCase().split(/[^a-z0-9äöüß.]+/).filter((x) => x.length > 1).slice(0, 12);
    w.slice().forEach((x) => { if (Object.prototype.hasOwnProperty.call(ENGLISCH, x) && w.indexOf(ENGLISCH[x]) < 0) w.push(ENGLISCH[x]); });
    return w;
}

function ausschnitt(text, ab) {
    const t = text.slice(ab, ab + 240);
    return (ab ? "… " + t.slice(t.indexOf(" ") + 1) : t).replace(/\s\S*$/, " …");
}

function suche(frage) {
    const w = worte(frage);
    const treffer = [];
    inhalt().seiten.forEach((s) => {
        const titel = s.title.toLowerCase();
        const kurz = s.description.toLowerCase();
        const text = s.text.toLowerCase();
        let punkte = 0;
        let stelle = -1;
        w.forEach((x) => {
            const i = text.indexOf(x);
            if (titel.indexOf(x) >= 0) punkte += 6;
            if (s.path === '/' + x + '/') punkte += 6;
            if (kurz.indexOf(x) >= 0) punkte += 3;
            if (i >= 0) {
                punkte += 1 + Math.min(text.split(x).length - 1, 5) / 5;
                if (stelle < 0) stelle = i;
            }
        });
        if (punkte > 0) {
            const ab = Math.max(0, stelle - 60);
            treffer.push({ title: s.title, url: SITE + s.path, path: s.path, excerpt: stelle < 0 ? s.description : ausschnitt(s.text, ab), punkte: punkte });
        }
    });
    treffer.sort((a, b) => b.punkte - a.punkte);
    return treffer.slice(0, 10).map((t) => ({ title: t.title, url: t.url, path: t.path, excerpt: t.excerpt }));
}

function suche_md(t) {
    if (!t.length) return `# Search results (Suchergebnisse)\n\nNichts gefunden. Alle Seiten: ${SITE}/llms.txt\n`;
    return '# Search results (Suchergebnisse)\n\n' + t.map((x) => `- [${x.title}](${x.url}) — ${x.excerpt.replace(/[\[\]]/g, '')}`).join('\n') + '\n';
}

function preise(art) {
    return {
        asOf: inhalt().stand, currency: 'EUR', source: SITE + '/preise/',
        items: inhalt().preise.filter((p) => !art || p.type === art).map((p) => Object.assign({}, p,
            p.type === 'domain' ? { yearly: Math.round(p.monthly * 1200) / 100, billing: 'jährlich im Voraus' } : { billing: 'monatlich' })),
    };
}

function finde(name) {
    const n = name.trim().toLowerCase();
    return inhalt().preise.find((p) => p.name.toLowerCase() === n);
}

// Wirft einen Text, den der Aufrufer lesen darf.
function rechne(items) {
    if (!Array.isArray(items) || !items.length || items.length > 20) throw new Error('items braucht 1 bis 20 Einträge');
    let monat = 0;
    let jahr = 0;
    const summe = {}; // gleiche Pakete zusammenfassen
    items.forEach((i) => {
        if (!i || typeof i.name !== 'string') throw new Error('Jeder Eintrag braucht name aus list_prices');
        const menge = i.quantity === undefined ? 1 : i.quantity;
        if (!Number.isInteger(menge) || menge < 1 || menge > 100) throw new Error('quantity muss eine ganze Zahl von 1 bis 100 sein');
        const p = finde(i.name);
        if (!p) throw new Error('Unbekanntes Paket. Gültige Namen: ' + inhalt().preise.map((x) => x.name).join(', '));
        summe[p.name] = { p: p, menge: (summe[p.name] ? summe[p.name].menge : 0) + menge };
        if (summe[p.name].menge > 100) throw new Error('Höchstens 100 Stück je Paket');
    });
    const zeilen = Object.keys(summe).map((n) => {
        const p = summe[n].p;
        const menge = summe[n].menge;
        const cent = Math.round(p.monthly * 100) * menge;
        if (p.type === 'domain') jahr += cent * 12; else monat += cent;
        return { name: p.name, quantity: menge, price: (p.type === 'domain' ? cent * 12 : cent) / 100, per: p.type === 'domain' ? 'Jahr' : 'Monat' };
    });
    return {
        asOf: inhalt().stand, currency: 'EUR', items: zeilen, monthly: monat / 100, yearlyInAdvance: jahr / 100, firstYearTotal: (monat * 12 + jahr) / 100,
        note: 'Unverbindliche Rechnung, keine Bestellung. Bestellen kann ein Mensch im Portal: ' + inhalt().portal + 'products',
    };
}

function paket_text(p) {
    return p.items.map((i) => `- ${i.quantity}x ${i.name}: ${euro(i.price)} im ${i.per}`).join('\n')
        + `\n\nIm Monat: ${euro(p.monthly)}. Domains im Jahr: ${euro(p.yearlyInAdvance)}. Erstes Jahr zusammen: ${euro(p.firstYearTotal)}.\nPreisstand ${p.asOf}. ${p.note}`;
}

function nur(o, erlaubt) {
    if (o === null || typeof o !== 'object' || Array.isArray(o)) throw new Error('arguments muss ein Objekt sein');
    Object.keys(o).forEach((k) => { if (erlaubt.indexOf(k) < 0) throw new Error('Unbekanntes Feld. Erlaubt: ' + erlaubt.join(', ')); });
}

const WERKZEUGE = {
    search_pages: (a) => {
        nur(a, ['query']);
        if (typeof a.query !== 'string' || a.query.length < 2 || a.query.length > 200) throw new Error('query braucht 2 bis 200 Zeichen');
        const t = suche(a.query);
        return { text: suche_md(t), daten: { results: t } };
    },
    read_page: (a) => {
        nur(a, ['path']);
        if (typeof a.path !== 'string') throw new Error('path fehlt, z. B. /preise/');
        const s = inhalt().seiten.find((x) => x.path === a.path || x.path === a.path + '/');
        if (!s) throw new Error('Diese Seite gibt es nicht. Pfade liefert search_pages.');
        return { text: s.md, daten: { url: SITE + s.path, title: s.title } };
    },
    list_prices: (a) => {
        nur(a, ['type']);
        if (a.type !== undefined && ['hosting', 'domain', 'service'].indexOf(a.type) < 0) throw new Error('type ist hosting, domain oder service');
        const p = preise(a.type);
        return { text: p.items.map((i) => `- ${i.name}: ${i.yearly === undefined ? euro(i.monthly) + ' im Monat' : euro(i.yearly) + ' im Jahr'}`).join('\n') + `\n\nPreisstand ${p.asOf}, Quelle ${p.source}`, daten: p };
    },
    calculate_package: (a) => {
        nur(a, ['items']);
        (Array.isArray(a.items) ? a.items : []).forEach((i) => nur(i, ['name', 'quantity']));
        const p = rechne(a.items);
        return { text: paket_text(p), daten: p };
    },
};

function suchseite(r) {
    const q = String(r.args.q || '').slice(0, 200);
    r.headersOut['Content-Type'] = 'text/markdown; charset=utf-8';
    r.headersOut['Cache-Control'] = 'no-store';
    if (q.length < 2) return r.return(400, `# Suche\n\nHänge Stichwörter an: ${SITE}/.well-known/search?q=preise\n`);
    return r.return(200, suche_md(suche(q)));
}

// ---- Dieselben Auskünfte als schlichte Adressen, beschrieben in /openapi.json ----

function api_fehler(r, status, code, message, hint, kopf) {
    antwort(r, status, { error: { code: code, message: message, hint: hint } }, kopf);
}

function api(r) {
    const a = r.args;
    const eins = (n) => (Array.isArray(a[n]) ? a[n][0] : a[n]);
    const wege = {
        '': () => ({ documentation: SITE + '/openapi.json', endpoints: ['search', 'page', 'prices', 'package'].map((x) => SITE + '/api/v1/' + x) }),
        search: () => WERKZEUGE.search_pages({ query: eins('q') }).daten,
        page: () => { const e = WERKZEUGE.read_page({ path: eins('path') }); return Object.assign({}, e.daten, { markdown: e.text }); },
        prices: () => WERKZEUGE.list_prices(a.type === undefined ? {} : { type: eins('type') }).daten,
        package: () => WERKZEUGE.calculate_package({
            items: (Array.isArray(a.item) ? a.item : [a.item || '']).map((x) => {
                const m = /^(.*?)(?::(\d{1,3}))?$/.exec(x) || ['', x];
                return { name: m[1], quantity: m[2] === undefined ? 1 : Number(m[2]) };
            }),
        }).daten,
    };
    const weg = r.uri.slice('/api/v1/'.length);
    if (r.uri.indexOf('/api/v1/') !== 0 || !Object.prototype.hasOwnProperty.call(wege, weg)) {
        return api_fehler(r, 404, 'not_found', 'Diese Adresse gibt es nicht.', 'Alle Adressen: ' + SITE + '/openapi.json');
    }
    if (r.method !== 'GET' && r.method !== 'HEAD') return api_fehler(r, 405, 'method_not_allowed', 'Nur GET.', SITE + '/openapi.json', { Allow: 'GET, HEAD' });
    try {
        return antwort(r, 200, wege[weg]());
    } catch (e) {
        return api_fehler(r, weg === 'page' && a.path !== undefined ? 404 : 400, weg === 'page' && a.path !== undefined ? 'not_found' : 'invalid_request', e.message, 'Beschreibung: ' + SITE + '/openapi.json');
    }
}

// ---- Gemeinsames für die beiden JSON-RPC-Wege ----

function fremd(r) {
    const o = r.headersIn.Origin;
    return o !== undefined && o !== SITE;
}

function lies(r) {
    if (r.method !== 'POST') { antwort(r, 405, { error: 'Nur POST' }, { Allow: 'POST' }); return undefined; }
    if (fremd(r)) { antwort(r, 403, { error: 'Fremder Origin' }); return undefined; }
    let b;
    try { b = JSON.parse(r.requestText || ''); } catch (e) { antwort(r, 400, fehler(null, -32700, 'Kein gültiges JSON')); return undefined; }
    if (b === null || typeof b !== 'object' || Array.isArray(b) || b.jsonrpc !== '2.0' || typeof b.method !== 'string') {
        antwort(r, 400, fehler(null, -32600, 'Keine gültige JSON-RPC-Anfrage'));
        return undefined;
    }
    return b;
}

const kennung = (b) => (typeof b.id === 'string' || typeof b.id === 'number' ? b.id : null);
const fehler = (id, code, message) => ({ jsonrpc: '2.0', id: id, error: { code: code, message: message } });
const erfolg = (id, result) => ({ jsonrpc: '2.0', id: id, result: result });

// ---- MCP (Streamable HTTP, ohne Sitzung) ----

function mcp(r) {
    const b = lies(r);
    if (!b) return;
    const id = kennung(b);
    const p = b.params || {};
    if (b.id === undefined) return antwort(r, 202, null);
    if (b.method === 'initialize') {
        return antwort(r, 200, erfolg(id, {
            protocolVersion: MCP_FASSUNGEN.indexOf(p.protocolVersion) >= 0 ? p.protocolVersion : MCP_FASSUNGEN[0],
            capabilities: { tools: {} }, serverInfo: { name: 'deltatree', title: 'DeltaTree Auskunft', version: inhalt().version },
            instructions: 'Öffentliche Auskunft über DeltaTree und DTAdmin, nur lesend. Preise immer mit list_prices holen.',
        }));
    }
    if (b.method === 'ping') return antwort(r, 200, erfolg(id, {}));
    if (b.method === 'tools/list') {
        return antwort(r, 200, erfolg(id, { tools: inhalt().werkzeuge.map((w) => Object.assign({}, w, { annotations: { readOnlyHint: true, openWorldHint: false } })) }));
    }
    if (b.method === 'tools/call') {
        const w = typeof p.name === 'string' && Object.prototype.hasOwnProperty.call(WERKZEUGE, p.name) ? WERKZEUGE[p.name] : undefined;
        if (!w) return antwort(r, 200, fehler(id, -32602, 'Unbekanntes Werkzeug'));
        try {
            const e = w(p.arguments || {});
            return antwort(r, 200, erfolg(id, { content: [{ type: 'text', text: e.text }], structuredContent: e.daten, isError: false }));
        } catch (e) {
            return antwort(r, 200, erfolg(id, { content: [{ type: 'text', text: e.message }], isError: true }));
        }
    }
    return antwort(r, 200, fehler(id, -32601, 'Unbekannte Methode'));
}

// ---- Anmeldung (auth.md) ----

function identitaet(r) {
    if (r.method !== 'POST') return antwort(r, 405, { error: 'invalid_request' }, { Allow: 'POST' });
    if (fremd(r)) return antwort(r, 403, { error: 'invalid_request' });
    let b;
    try { b = JSON.parse(r.requestText || ''); } catch (e) { b = null; }
    if (!b || b.type !== 'anonymous') return antwort(r, 400, { error: 'invalid_request', error_description: 'Erwartet wird {"type":"anonymous"}' });
    const a = zufall('dta_');
    const wer = zufall('');
    const ende = Date.now() + TAG;
    try {
        speicher().set('i:' + abdruck(a), JSON.stringify({ wer: wer, ende: ende }), TAG);
        speicher().set('m:' + wer, JSON.stringify({ a: abdruck(a), ende: ende, zugaenge: [], zettel: [] }), TAG);
    } catch (e) {
        return antwort(r, 503, { error: 'temporarily_unavailable' }, { 'Retry-After': '600' });
    }
    return antwort(r, 201, { type: 'anonymous', identity_assertion: a, expires_in: TAG / 1000, scopes: RECHTE });
}

// Alles zu einer Anmeldung endet mit ihr: Jeder Eintrag bekommt nur die Restzeit.
function anmeldung(a) {
    const t = speicher().get('i:' + a);
    const z = t ? JSON.parse(t) : null;
    return z && z.ende > Date.now() ? z : null;
}

const rest = (ende) => Math.max(1000, ende - Date.now());

// Ändert die Akte einer Anmeldung. Nur einer zur Zeit: add() gelingt genau einmal. false heißt: gerade belegt oder abgemeldet.
function aendere(wer, wie) {
    const s = speicher();
    if (!s.add('l:' + wer, '1', 2000)) return false;
    try {
        const t = s.get('m:' + wer);
        if (!t) return false;
        const akte = JSON.parse(t);
        const e = wie(akte);
        if (!s.has('m:' + wer)) return false;
        s.set('m:' + wer, JSON.stringify(akte), rest(akte.ende));
        // Kam die Abmeldung genau jetzt? Sie löscht die Akte zuerst mit i:, darum hier noch einmal aufräumen.
        if (akte.a && !s.has('i:' + akte.a)) {
            s.delete('m:' + wer);
            akte.zugaenge.forEach((z) => { s.delete('t:' + z[0]); s.delete('r:' + z[1]); });
            return false;
        }
        return e === undefined ? true : e;
    } finally {
        s.delete('l:' + wer);
    }
}

function formular(r) {
    const o = {};
    (r.requestText || '').split('&').forEach((t) => {
        const i = t.indexOf('=');
        if (i > 0) {
            try { o[decodeURIComponent(t.slice(0, i))] = decodeURIComponent(t.slice(i + 1).replace(/\+/g, ' ')); } catch (e) { /* kaputte Kodierung zählt als fehlend */ }
        }
    });
    return o;
}

function zugang(r) {
    if (r.method !== 'POST') return antwort(r, 405, { error: 'invalid_request' }, { Allow: 'POST' });
    const f = formular(r);
    let a; // Fingerabdruck der Anmeldung
    let hoechstens = RECHTE;
    let alt; // eingelöste Verlängerung
    if (f.grant_type === GRANT) {
        a = abdruck(f.assertion || '');
    } else if (f.grant_type === 'refresh_token') {
        alt = 'r:' + abdruck(f.refresh_token || '');
        const t = speicher().get(alt);
        if (!t) return antwort(r, 400, { error: 'invalid_grant' });
        a = JSON.parse(t).a;
        hoechstens = JSON.parse(t).rechte;
    } else {
        return antwort(r, 400, { error: 'unsupported_grant_type' });
    }
    const wer = anmeldung(a);
    if (!wer) return antwort(r, 400, { error: 'invalid_grant' });
    const gewollt = f.scope ? f.scope.slice(0, 200).split(' ') : hoechstens;
    if (gewollt.some((x) => hoechstens.indexOf(x) < 0)) return antwort(r, 400, { error: 'invalid_scope' });
    const rechte = RECHTE.filter((x) => gewollt.indexOf(x) >= 0);
    const t = zufall('dtt_');
    const e = zufall('dtr_');
    const eintrag = JSON.stringify({ a: a, wer: wer.wer, rechte: rechte });
    let gut = false;
    let verbraucht = false;
    try {
        gut = aendere(wer.wer, (akte) => {
            // Erst in der Sperre einlösen: Ein Tippfehler oder ein belegter Speicher verbraucht die Verlängerung nicht.
            if (alt && !speicher().delete(alt)) { verbraucht = true; return false; }
            akte.zugaenge.push([abdruck(t), abdruck(e)]);
            while (akte.zugaenge.length > ZUGAENGE) {
                const weg = akte.zugaenge.shift();
                speicher().delete('t:' + weg[0]);
                speicher().delete('r:' + weg[1]);
            }
            speicher().set('t:' + abdruck(t), eintrag, Math.min(STUNDE, rest(wer.ende)));
            speicher().set('r:' + abdruck(e), eintrag, rest(wer.ende));
        });
    } catch (x) { /* Speicher voll */ }
    if (verbraucht) return antwort(r, 400, { error: 'invalid_grant' });
    if (!gut) return antwort(r, 503, { error: 'temporarily_unavailable' }, { 'Retry-After': '5' });
    return antwort(r, 200, { access_token: t, token_type: 'Bearer', expires_in: Math.round(Math.min(STUNDE, rest(wer.ende)) / 1000), refresh_token: e, scope: rechte.join(' ') });
}

function abmelden(r) {
    if (r.method !== 'POST') return antwort(r, 405, { error: 'invalid_request' }, { Allow: 'POST' });
    const h = abdruck(formular(r).token || '');
    const wer = anmeldung(h);
    if (wer) {
        speicher().delete('i:' + h);
        const akte = speicher().get('m:' + wer.wer);
        speicher().delete('m:' + wer.wer);
        (akte ? JSON.parse(akte).zugaenge : []).forEach((z) => { speicher().delete('t:' + z[0]); speicher().delete('r:' + z[1]); });
    }
    speicher().delete('t:' + h);
    speicher().delete('r:' + h);
    return antwort(r, 200, {}); // RFC 7009: auch ein unbekanntes Token bekommt 200
}

// null: kein Token mitgeschickt; false: Token ungültig
function wer_fragt(r) {
    const k = r.headersIn.Authorization;
    if (!k) return null;
    const m = /^Bearer ([A-Za-z0-9_-]{10,80})$/.exec(k);
    if (!m) return false;
    const t = speicher().get('t:' + abdruck(m[1]));
    if (!t) return false;
    const z = JSON.parse(t);
    const wer = anmeldung(z.a);
    return wer && wer.wer === z.wer ? z : false; // abgemeldet heißt sofort ungültig
}

// ---- A2A 1.0 (JSON-RPC) ----

const jetzt = () => new Date().toISOString();
const nachricht = (text, daten) => ({ messageId: zufall('n_'), role: 'ROLE_AGENT', parts: [{ text: text, mediaType: 'text/markdown' }].concat(daten ? [{ data: daten, mediaType: 'application/json' }] : []) });

function als_task(z) {
    const t = { id: z.id, contextId: z.kontext, status: { state: z.stand, timestamp: z.zeit } };
    if (z.stand === 'TASK_STATE_INPUT_REQUIRED') t.status.message = nachricht('Welche Pakete? Zum Beispiel: 1x DTCloud Mini, 1x .de-Domain. Namen liefert „Preise“.');
    if (z.items) {
        const p = rechne(z.items.map((i) => ({ name: i[0], quantity: i[1] })));
        t.artifacts = [{ artifactId: 'paket', name: 'Merkzettel', parts: [{ text: paket_text(p), mediaType: 'text/markdown' }, { data: p, mediaType: 'application/json' }] }];
    }
    return t;
}

function merk(wer) {
    const s = speicher().get('m:' + wer);
    return s ? JSON.parse(s).zettel : null;
}

// „2x DTCloud Mini, 1 x .de“ → Einträge; nur Namen aus dem Katalog zählen.
function lies_paket(text) {
    const items = [];
    const klein = text.toLowerCase();
    inhalt().preise.slice().sort((a, b) => b.name.length - a.name.length).reduce((rest, p) => {
        const n = p.name.toLowerCase();
        const i = rest.indexOf(n);
        if (i < 0) return rest;
        const m = /(\d{1,3}) ?(?:x|×|mal)? ?$/.exec(rest.slice(Math.max(0, i - 9), i)); // nur das Stück davor, sonst wächst der Aufwand quadratisch
        items.push({ name: p.name, quantity: m ? Math.min(Math.max(parseInt(m[1], 10), 1), 100) : 1 });
        return rest.slice(0, i) + ' '.repeat(n.length) + rest.slice(i + n.length);
    }, klein);
    return items;
}

function a2a_antwort(text, daten) {
    const s = daten && typeof daten.skill === 'string' ? daten.skill : '';
    const klein = text.toLowerCase();
    if (s === 'calculate-package' || (!s && /paket|merkzettel|zusammenstell/.test(klein)) || (!s && lies_paket(text).length)) {
        const items = daten && Array.isArray(daten.items) ? daten.items : lies_paket(text);
        return { art: 'paket', items: items };
    }
    if (s === 'list-prices' || (!s && /preis|kost|price/.test(klein))) {
        const e = WERKZEUGE.list_prices({});
        return { text: e.text, daten: e.daten };
    }
    if (s === 'search-pages' || (!s && worte(text).length && !/what can you|was kannst du|hilfe|help|überblick/.test(klein))) {
        const t = suche(text.slice(0, 200));
        return { text: suche_md(t), daten: { results: t } };
    }
    return { text: `DeltaTree betreibt Websites und Apps: Hosting, Domains, E-Mail, Datenbanken und Sicherungen.\n\nFrag mich nach Preisen, nach einem Thema („Domain umziehen“) oder nenne ein Paket („Paket: 1x DTCloud Mini“).\nMehr: ${SITE}/llms.txt` };
}

function a2a(r) {
    const b = lies(r);
    if (!b) return;
    const id = kennung(b);
    const fassung = r.headersIn['A2A-Version'];
    if (fassung !== undefined && fassung !== '1.0') return antwort(r, 200, fehler(id, -32009, 'Diese Fassung kennt der Agent nicht. Unterstützt: 1.0'));
    const p = b.params && typeof b.params === 'object' ? b.params : {};
    const ich = wer_fragt(r);
    const zu = () => antwort(r, 401, fehler(id, -32600, 'Anmeldung nötig, siehe ' + SITE + '/auth.md'),
        { 'WWW-Authenticate': `Bearer resource_metadata="${SITE}/.well-known/oauth-protected-resource"` });
    if (ich === false) return zu();
    const darf = (x) => ich && ich.rechte.indexOf(x) >= 0;
    const verboten = () => antwort(r, 403, fehler(id, -32600, 'Dem Zugang fehlt das Recht'), { 'WWW-Authenticate': 'Bearer error="insufficient_scope"' });

    if (b.method === 'SendMessage') {
        const n = p.message;
        if (!n || typeof n !== 'object' || !Array.isArray(n.parts) || !n.parts.length || n.parts.length > 10) return antwort(r, 200, fehler(id, -32602, 'message.parts fehlt'));
        if (n.parts.some((t) => !t || typeof t !== 'object' || t.url !== undefined || t.raw !== undefined)) return antwort(r, 200, fehler(id, -32005, 'Nur Text und JSON, keine Dateien oder Adressen'));
        const text = n.parts.filter((t) => typeof t.text === 'string').map((t) => t.text.slice(0, 2000)).join(' ').slice(0, 2000).replace(/\s+/g, ' ');
        const d = n.parts.find((t) => t.data && typeof t.data === 'object');
        const e = a2a_antwort(text, d && d.data);
        const alt = n.taskId;
        if (alt !== undefined && !ich) return zu();
        if (alt !== undefined || (e.art === 'paket' && ich)) {
            if (!darf('tasks:write')) return verboten();
            const items = e.items || (d && d.data.items) || lies_paket(text);
            let paket;
            if (items.length) {
                try { paket = rechne(items); } catch (x) { return antwort(r, 200, fehler(id, -32602, x.message)); }
            }
                    let z;
            let f;
            let gut = false;
            try {
                gut = aendere(ich.wer, (akte) => {
                    z = alt === undefined ? undefined : akte.zettel.find((x) => x.id === alt);
                    if (alt !== undefined && !z) f = fehler(id, -32001, 'Diesen Merkzettel gibt es nicht');
                    else if (z && z.stand === 'TASK_STATE_CANCELED') f = fehler(id, -32004, 'Der Merkzettel ist abgebrochen');
                    else if (!z && akte.zettel.length >= HOECHSTENS) f = fehler(id, -32603, `Höchstens ${HOECHSTENS} Merkzettel je Anmeldung`);
                    if (f) return;
                    if (!z) {
                        z = { id: zufall('z_'), kontext: zufall('k_') };
                        akte.zettel.push(z);
                    }
                    if (paket) z.items = paket.items.map((i) => [i.name, i.quantity]);
                    z.stand = z.items ? 'TASK_STATE_COMPLETED' : 'TASK_STATE_INPUT_REQUIRED';
                    z.zeit = jetzt();
                });
            } catch (x) { /* Speicher voll */ }
            if (f) return antwort(r, 200, f);
            if (!gut) return antwort(r, 200, fehler(id, -32603, 'Gerade nicht gespeichert. Bitte noch einmal versuchen.'));
            return antwort(r, 200, erfolg(id, { task: als_task(z) }));
        }
        if (e.art === 'paket') {
            if (!e.items.length) return antwort(r, 200, erfolg(id, { message: nachricht('Welche Pakete? Zum Beispiel: 1x DTCloud Mini. Namen liefert „Preise“.') }));
            try {
                const q = rechne(e.items);
                return antwort(r, 200, erfolg(id, { message: nachricht(paket_text(q) + `\n\nNicht gespeichert. Für einen Merkzettel: ${SITE}/auth.md`, q) }));
            } catch (x) { return antwort(r, 200, fehler(id, -32602, x.message)); }
        }
        return antwort(r, 200, erfolg(id, { message: nachricht(e.text, e.daten) }));
    }
    if (['GetTask', 'ListTasks', 'CancelTask'].indexOf(b.method) >= 0) {
        if (!ich) return zu();
        if (!darf(b.method === 'CancelTask' ? 'tasks:write' : 'tasks:read')) return verboten();
        const zettel = merk(ich.wer);
        if (!zettel) return zu();
        if (b.method === 'ListTasks') {
            return antwort(r, 200, erfolg(id, { tasks: zettel.map(als_task), nextPageToken: '', pageSize: zettel.length, totalSize: zettel.length }));
        }
        const z = zettel.find((x) => x.id === p.id);
        if (!z) return antwort(r, 200, fehler(id, -32001, 'Diesen Merkzettel gibt es nicht'));
        if (b.method === 'CancelTask') {
            let neu;
            let fertig = false;
            let gut = false;
            try {
                gut = aendere(ich.wer, (akte) => {
                    neu = akte.zettel.find((x) => x.id === z.id);
                    if (!neu || neu.stand !== 'TASK_STATE_INPUT_REQUIRED') { fertig = true; return false; }
                    neu.stand = 'TASK_STATE_CANCELED';
                    neu.zeit = jetzt();
                    return true;
                });
            } catch (x) { /* Speicher voll */ }
            if (fertig) return antwort(r, 200, fehler(id, -32002, 'Der Merkzettel ist schon abgeschlossen'));
            if (!gut) return antwort(r, 200, fehler(id, -32603, 'Gerade nicht gespeichert. Bitte noch einmal versuchen.'));
            return antwort(r, 200, erfolg(id, als_task(neu)));
        }
        return antwort(r, 200, erfolg(id, als_task(z)));
    }
    if (/^(SendStreamingMessage|SubscribeToTask|.*PushNotification.*|GetExtendedAgentCard)$/.test(b.method)) return antwort(r, 200, fehler(id, -32004, 'Das unterstützt dieser Agent nicht'));
    return antwort(r, 200, fehler(id, -32601, 'Unbekannte Methode'));
}

// ---- Markdown oder HTML? Der höhere Wunsch im Accept-Kopf gewinnt, bei Gleichstand HTML. ----

function will_md(r) {
    const a = (r.headersIn.Accept || '').toLowerCase();
    if (a.indexOf('text/markdown') < 0) return '0';
    const g = {};
    a.split(',').forEach((t) => {
        const teile = t.split(';').map((x) => x.trim());
        const q = teile.slice(1).map((x) => /^q\s*=\s*([0-9.]+)$/.exec(x)).find((x) => x);
        if (g[teile[0]] === undefined) g[teile[0]] = q ? Number(q[1]) || 0 : 1;
    });
    const w = (typ) => [g[typ], g['text/*'], g['*/*'], 0].find((x) => x !== undefined);
    return w('text/markdown') > w('text/html') ? '1' : '0';
}

export default { suchseite, api, mcp, a2a, identitaet, zugang, abmelden, will_md };
