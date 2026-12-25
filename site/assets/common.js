/* Gemeinsames Verhalten aller Seiten. Abgeleitet aus dem Skript von deltatree.de. */
(() => {
  "use strict";

  const yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();

  // Inhalte beim Scrollen einblenden.
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }
  }, { rootMargin: "0px 0px -10% 0px", threshold: 0.05 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // Rechtstexte als Dialog, auch über #impressum, #agb, #datenschutz, #av, #widerruf.
  const legal = ["impressum", "agb", "datenschutz", "av", "widerruf"];
  // Der Text kommt erst beim Öffnen. Klappt das nicht, öffnet sich die eigene Seite des Rechtstextes.
  const seite = { impressum: "/impressum/", agb: "/agb/", datenschutz: "/datenschutz/", av: "/auftragsverarbeitung/", widerruf: "/widerruf/" };
  const open = async (id) => {
    let d = document.getElementById("m-" + id);
    if (!d) {
      document.documentElement.style.cursor = "progress"; // langsames Netz: zeigen, dass etwas geschieht
      try {
        const a = await fetch(`/assets/rechtstexte/${id}.html`, { cache: "no-cache", signal: AbortSignal.timeout(6000) });
        if (!a.ok) throw new Error(a.status);
        d = new DOMParser().parseFromString(await a.text(), "text/html").querySelector("dialog");
        d.setAttribute("aria-label", d.querySelector("h3").textContent);
        if (!document.getElementById("m-" + id)) document.body.append(d);
        d = document.getElementById("m-" + id);
        schliessbar(d);
      } catch {
        if (location.hash.slice(1) === id) location.replace(seite[id]); // sonst führte „Zurück“ gleich wieder hierher
        else location.href = seite[id];
        return;
      } finally {
        document.documentElement.style.cursor = "";
      }
    }
    if (!d.open) d.showModal();
  };
  const schliessbar = (d) => {
    d.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => d.close()));
    d.addEventListener("click", (ev) => {
      if (ev.target !== d) return;
      const r = d.getBoundingClientRect();
      if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) d.close();
    });
  };
  document.querySelectorAll("[data-modal]").forEach((b) => b.addEventListener("click", (ev) => {
    if (ev.ctrlKey || ev.metaKey || ev.shiftKey) return; // neuer Tab bleibt möglich
    ev.preventDefault();
    open(b.dataset.modal);
  }));
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    const id = a.getAttribute("href").slice(1);
    if (legal.includes(id)) a.addEventListener("click", (ev) => { ev.preventDefault(); open(id); });
  });
  if (legal.includes(location.hash.slice(1))) open(location.hash.slice(1));

  // Breite Tabellen und Befehle lassen sich auf dem Handy seitlich schieben, auch mit der Tastatur.
  const schiebbar = () => document.querySelectorAll(".table-scroll, main pre").forEach((el, nr) => {
    if (el.scrollWidth <= el.clientWidth) return;
    el.tabIndex = 0;
    el.setAttribute("role", "region");
    el.setAttribute("aria-label", el.tagName === "PRE" ? `Befehl ${nr + 1}, seitlich verschiebbar` : `Tabelle ${nr + 1}, seitlich verschiebbar`);
  });
  schiebbar();
  addEventListener("resize", schiebbar);

  // Kontaktformular öffnet nur das Mail-Programm.
  document.getElementById("contact-form")?.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const name = document.getElementById("cn").value.trim();
    const mail = document.getElementById("ce").value.trim();
    const msg = document.getElementById("cm").value.trim();
    const subject = encodeURIComponent("Anfrage über deltatree.de · " + name);
    const body = encodeURIComponent(`Name: ${name}\nE-Mail: ${mail}\n\n${msg}`);
    location.href = `mailto:info@deltatree.de?subject=${subject}&body=${body}`;
  });

  // Prompts kopieren.
  document.querySelectorAll("button[data-copy]").forEach((b) => b.addEventListener("click", async () => {
    const pre = document.getElementById(b.dataset.copy);
    if (!pre) return;
    try {
      await navigator.clipboard.writeText(pre.textContent.trim());
      b.textContent = "Kopiert";
    } catch {
      const r = document.createRange();
      r.selectNodeContents(pre);
      const sel = getSelection();
      sel.removeAllRanges();
      sel.addRange(r);
      b.textContent = "Markiert – jetzt kopieren";
    }
    setTimeout(() => { b.textContent = "Kopieren"; }, 2500);
  }));

  // Kurze Schritt-Videos: laufen nur im Blickfeld, lassen sich anhalten und respektieren „weniger Bewegung“.
  const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sicht = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const v = e.target;
      if (e.isIntersecting && !v.dataset.halt) v.play().catch(() => {});
      else v.pause();
    }
  }, { threshold: 0.35 });
  document.querySelectorAll("video[data-schleife]").forEach((v) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "schleife";
    const zeige = () => {
      b.textContent = v.paused ? "Abspielen" : "Anhalten";
      b.setAttribute("aria-label", b.textContent + ": " + v.getAttribute("aria-label"));
    };
    if (ruhig) v.dataset.halt = "1";
    b.addEventListener("click", () => {
      if (v.paused) { delete v.dataset.halt; v.play().catch(() => {}); }
      else { v.dataset.halt = "1"; v.pause(); }
    });
    v.addEventListener("play", zeige);
    v.addEventListener("pause", zeige);
    v.after(b);
    zeige();
    sicht.observe(v);
  });

  // Live-Status, nur wenn die Seite den Block enthält.
  if (!document.getElementById("row-app")) return;
  const pill = (id, state, label) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.className = "pill " + (state === "up" ? "up" : state === "down" ? "down" : "checking");
    el.textContent = label;
  };
  const probe = async (url, id) => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 4000);
    try {
      await fetch(url, { method: "HEAD", mode: "no-cors", cache: "no-store", signal: ctrl.signal });
      pill(id, "up", "erreichbar");
    } catch {
      pill(id, "down", "nicht erreichbar");
    } finally {
      clearTimeout(timer);
    }
  };
  const check = async () => {
    pill("row-app", "check", "prüfe…");
    pill("row-api", "check", "prüfe…");
    await Promise.all([
      probe("https://dtadmin-frontend.capps.dtcloud.de/", "row-app"),
      probe("https://dtadmin-backend.capps.dtcloud.de/actuator/health", "row-api"),
    ]);
    const hc = document.getElementById("hc");
    if (hc) hc.textContent = new Date().toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  };
  check();
  setInterval(check, 60000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) check(); });
})();
