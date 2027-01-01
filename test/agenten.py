"""Prüft die Auskunft für KI-Agenten am gebauten Abbild (Spec agenten-bereitschaft in dtadmin).
Aufruf: docker run --rm --network host -v "$PWD/test":/t:ro -e BASE=http://127.0.0.1:18080 python:3.12-alpine python3 -I /t/agenten.py"""
import hashlib
import json
import os
import re
import threading
import time
import unittest
import urllib.error
import urllib.parse
import urllib.request

BASE = os.environ.get("BASE", "http://127.0.0.1:18080")
SITE = "https://deltatree.de"
absender = [0]


class Bleib(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a):
        return None


def ruf(pfad, rumpf=None, **kopf):
    absender[0] += 1  # jeder Aufruf ein anderer Absender, damit die Grenze nur ihr eigener Test trifft
    k = {"Host": "deltatree.de", "X-Forwarded-For": f"10.0.{absender[0] // 250}.{absender[0] % 250}"} | {n.replace("_", "-"): w for n, w in kopf.items()}
    req = urllib.request.Request(BASE + pfad, data=rumpf.encode() if isinstance(rumpf, str) else rumpf, headers=k)
    try:
        r = urllib.request.build_opener(Bleib).open(req, timeout=10)
    except urllib.error.HTTPError as f:
        r = f
    return r.status if hasattr(r, "status") else r.code, r.headers, r.read().decode(errors="replace")


def rpc(pfad, methode, params=None, id=1, **kopf):
    s, h, t = ruf(pfad, json.dumps({"jsonrpc": "2.0", "id": id, "method": methode, "params": params or {}}), Content_Type="application/json", **kopf)
    return s, h, json.loads(t) if t.strip() else None


def werkzeug(name, **a):
    return rpc("/mcp", "tools/call", {"name": name, "arguments": a})[2]["result"]


def form(pfad, **f):
    s, h, t = ruf(pfad, urllib.parse.urlencode(f), Content_Type="application/x-www-form-urlencoded")
    return s, h, json.loads(t)


def anmelden(scope=None):
    a = json.loads(ruf("/agent/identity", '{"type":"anonymous"}', Content_Type="application/json")[2])["identity_assertion"]
    f = {"grant_type": "urn:ietf:params:oauth:grant-type:jwt-bearer", "assertion": a}
    return a, form("/oauth2/token", **(f | ({"scope": scope} if scope else {})))[2]["access_token"]


def frage(text, token=None, **mehr):
    k = {"Authorization": "Bearer " + token} if token else {}
    return rpc("/a2a", "SendMessage", {"message": {"messageId": "t", "role": "ROLE_USER", "parts": [{"text": text}]} | mehr}, A2A_Version="1.0", **k)


class Seiten(unittest.TestCase):
    def test_jede_seite_als_html_und_markdown(self):
        for pfad in [u.removeprefix(SITE) for u in re.findall(r"<loc>([^<]+)", ruf("/sitemap.xml")[2])]:
            with self.subTest(pfad):
                s, h, t = ruf(pfad, Accept="text/markdown")
                if re.match(r"/apps/kritzelwelt/[a-z]{2}(-\w+)?/", pfad):
                    # Sprachseiten gibt es nur als HTML; KI-Agenten bekommen die deutsche Fassung.
                    self.assertEqual((s, h["Content-Type"]), (200, "text/html; charset=utf-8"))
                    self.assertIn("<h1", t)
                    continue
                self.assertEqual((s, h["Content-Type"], h["Vary"]), (200, "text/markdown; charset=utf-8", "Accept"))
                self.assertGreater(len(t), 200)
                self.assertNotRegex(t, r"</?(div|span|p|a|svg)\b")
                if pfad != "/visit":
                    self.assertEqual(t, ruf(pfad + "index.md")[2])
                    self.assertIn(f"url: {SITE}{pfad}\n", t)
                    # Jeder Link im Text führt zu einer Seite, jeder Anker zu einer Stelle auf ihr
                    for z in set(re.findall(r"\]\((https://deltatree\.de[^)\s]*)\)", t)):
                        weg, _, anker = z.removeprefix(SITE).partition("#")
                        st, _, ziel = ruf(weg or "/", Accept="text/html")
                        self.assertEqual(st, 200, z)
                        self.assertTrue(not anker or f'id="{anker}"' in ziel, f"{pfad}: Anker {z} fehlt")
                s, h, t = ruf(pfad, Accept="text/html,application/xhtml+xml,*/*;q=0.8")
                self.assertEqual((s, h["Content-Type"]), (200, "text/html; charset=utf-8"))
                self.assertIn("<h1", t)

    def test_wunsch(self):
        for a, md in (("text/markdown", 1), ("text/html", 0), ("*/*", 0), ("text/*", 0), ("text/html;q=0.5, text/markdown", 1), ("text/html, text/markdown", 0),
                      ("text/html,text/markdown;q=0", 0), ("text/markdown;q=0.9,text/html;q=0.8", 1), ("TEXT/MARKDOWN", 1), ("text/markdown;q=0", 0)):
            self.assertEqual(ruf("/preise/", Accept=a)[1]["Content-Type"].startswith("text/markdown"), bool(md), a)

    def test_unbekannte_adresse(self):
        for p in ("/gibt-es-nicht", "/preise/x", "/.env", "/wp-login.php", "/.well-known/gibt-es-nicht", "/assets/x.js", "/assets/", "/.well-known/"):
            s, h, t = ruf(p, Accept="text/html")
            self.assertEqual((s, "Diese Seite gibt es nicht" in t), (404, True), p)
            s, h, t = ruf(p, Accept="text/markdown")
            self.assertEqual((s, h["Content-Type"], "/llms.txt" in t), (404, "text/markdown; charset=utf-8", True), p)
            self.assertIn("max-age", h["Strict-Transport-Security"])

    def test_verzeichnisse(self):
        for p in ("api-catalog", "ai-catalog.json", "mcp/server-card.json", "agent-card.json", "agent-skills/index.json", "oauth-protected-resource", "oauth-authorization-server",
                  "poppy.json", "agent-readiness.json"):
            s, h, t = ruf("/.well-known/" + p)
            self.assertEqual(s, 200, p)
            self.assertIn("json", h["Content-Type"])
            for u in set(re.findall(r'"(https://deltatree\.de/[^"{]*)"', t)):
                self.assertNotEqual(ruf(u.removeprefix(SITE))[0], 404, f"{p} nennt {u}")
        for x in json.loads(ruf("/.well-known/agent-skills/index.json")[2])["skills"]:
            self.assertEqual("sha256:" + hashlib.sha256(ruf(x["url"].removeprefix(SITE))[2].encode()).hexdigest(), x["digest"])
        for u in set(re.findall(r"\((https://deltatree\.de/[^){]*)\)", ruf("/llms.txt")[2])):
            self.assertIn(ruf(u.removeprefix(SITE))[0], (200, 405), u)

    def test_englische_adressen(self):
        for p, z in (("/about", "/ueber-uns/"), ("/contact/", "/kontakt/"), ("/privacy", "/datenschutz/"), ("/developers", "/ki-agenten/"), ("/pricing", "/preise/"), ("/pricing.md", "/preise/index.md")):
            s, h, _ = ruf(p)
            self.assertEqual((s, h["Location"]), (301, z))

    def test_rechtstexte_als_fenster(self):
        for i in ("impressum", "agb", "datenschutz", "av", "widerruf"):
            self.assertIn(f'id="m-{i}"', ruf(f"/assets/rechtstexte/{i}.html")[2])


class Auskunft(unittest.TestCase):
    def test_suche(self):
        s, h, t = ruf("/.well-known/search?q=domain+umziehen")
        self.assertEqual((s, h["Content-Type"]), (200, "text/markdown; charset=utf-8"))
        self.assertIn(SITE + "/wechsel/", t.split("\n")[2])
        self.assertLessEqual(t.count("\n- "), 10)
        self.assertIn("Nichts gefunden", ruf("/.well-known/search?q=xyzzyqwert")[2])
        # Englische Wörter finden die deutsche Seite (Prüfer von Cloudflare, 25.12.2026: „about“ fand nichts).
        for wort, seite in (("about", "/ueber-uns/"), ("contact", "/kontakt/"), ("pricing", "/preise/")):
            t = ruf("/.well-known/search?q=" + wort)[2]
            self.assertIn("Search results", t)
            self.assertIn("https://deltatree.de" + seite, t, wort)
        self.assertEqual(ruf("/.well-known/search?q=constructor")[0], 200)

    def test_schlichte_adressen(self):
        plan = json.loads(ruf("/openapi.json")[2])
        self.assertEqual(plan["openapi"][:3], "3.1")
        q = urllib.parse.quote
        name = werkzeug("list_prices", type="hosting")["structuredContent"]["items"][0]["name"]
        gut = {"/api/v1/search": "?q=preise", "/api/v1/page": "?path=/preise/", "/api/v1/prices": "?type=domain", "/api/v1/package": f"?item={q(name)}:2&item={q(name)}"}
        self.assertEqual(set(plan["paths"]), set(gut))
        self.assertEqual({SITE + w for w in gut}, set(json.loads(ruf("/api/v1/")[2])["endpoints"]))
        for weg, frage in gut.items():
            s, h, t = ruf(weg + frage)
            self.assertEqual((s, h.get_content_type(), h["Cache-Control"]), (200, "application/json", "no-store"), weg)
            schema = plan["paths"][weg]["get"]["responses"]["200"]["content"]["application/json"]["schema"]
            self.assertLessEqual(set(schema["required"]), set(json.loads(t)), weg)
        self.assertEqual(json.loads(ruf("/api/v1/package" + gut["/api/v1/package"])[2])["items"][0]["quantity"], 3)
        for weg, status in (("/api/v1/search", 400), ("/api/v1/page?path=/nein/", 404), ("/api/v1/page", 400), ("/api/v1/prices?type=x", 400), ("/api/v1/package", 400),
                            ("/api/v1/package?item=x:0", 400), ("/api/v1/nein", 404), ("/api/", 404), ("/api/v1/constructor", 404), ("/api/v1/__proto__", 404)):
            s, h, t = ruf(weg)
            self.assertEqual((s, h.get_content_type()), (status, "application/json"), weg)
            self.assertEqual(set(json.loads(t)["error"]), {"code", "message", "hint"}, weg)
        s, h, t = ruf("/api/v1/prices", "{}")
        self.assertEqual((s, h["Allow"], json.loads(t)["error"]["code"]), (405, "GET, HEAD", "method_not_allowed"))
        s, h, t = ruf("/api/v1/prices?type=geheimwort", "x" * 70000)
        self.assertEqual((s, h.get_content_type(), json.loads(t)["error"]["code"]), (413, "application/json", "too_large"))
        for weg in ("/api/v1/", "/api/v1/x.png", "/api/v1/prices"):
            h = ruf(weg)[1]
            self.assertEqual((h.get_all("Cache-Control"), h["Link"]), (["no-store"], None), weg)
            self.assertEqual(h["X-Content-Type-Options"], "nosniff")
        antworten = [ruf("/api/v1/prices", X_Forwarded_For="203.0.113.77") for _ in range(90)]
        voll = [a for a in antworten if a[0] == 429]
        self.assertTrue(voll)
        self.assertEqual((voll[0][1].get_content_type(), voll[0][1]["Retry-After"], json.loads(voll[0][2])["error"]["code"]), ("application/json", "10", "rate_limited"))
        self.assertNotIn("xyzzy<b>", ruf("/api/v1/package?item=xyzzy%3Cb%3E")[2])
        self.assertEqual(ruf("/.well-known/search")[0], 400)
        self.assertNotIn("<script", ruf("/.well-known/search?q=%3Cscript%3E")[2])

    def test_mcp(self):
        r = rpc("/mcp", "initialize", {"protocolVersion": "2025-06-18", "capabilities": {}, "clientInfo": {"name": "t", "version": "1"}})[2]["result"]
        self.assertEqual(r["protocolVersion"], "2025-06-18")
        self.assertEqual(rpc("/mcp", "initialize", {"protocolVersion": "1999-01-01"})[2]["result"]["protocolVersion"], "2025-11-25")
        self.assertEqual(ruf("/mcp", '{"jsonrpc":"2.0","method":"notifications/initialized"}')[0], 202)
        karte = json.loads(ruf("/.well-known/mcp/server-card.json")[2])["tools"]
        self.assertEqual([w["name"] for w in rpc("/mcp", "tools/list")[2]["result"]["tools"]], [w["name"] for w in karte])
        self.assertEqual(ruf("/mcp")[0], 405)
        self.assertEqual(ruf("/mcp", "{")[0], 400)
        self.assertEqual(ruf("/mcp", "{}", Origin="https://boese.example")[0], 403)
        for m, p, c in (("gibts/nicht", {}, -32601), ("tools/call", {"name": "constructor"}, -32602), ("tools/call", {"name": "__proto__"}, -32602), ("tools/call", {}, -32602)):
            self.assertEqual(rpc("/mcp", m, p)[2]["error"]["code"], c, m)

    def test_preise_und_rechnung(self):
        p = {i["name"]: i for i in werkzeug("list_prices")["structuredContent"]["items"]}
        seite = ruf("/preise/")[2]
        for n, i in p.items():
            betrag = f"{i['yearly'] if i['type'] == 'domain' else i['monthly']:.2f}".replace(".", ",") + " €"
            self.assertIn(betrag, seite, f"{n}: Preis steht nicht auf der Preisseite")
        r = werkzeug("calculate_package", items=[{"name": "DTCloud Mini", "quantity": 3}, {"name": ".de-domain"}])["structuredContent"]
        self.assertEqual((r["monthly"], r["yearlyInAdvance"], r["firstYearTotal"]),
                         (round(p["DTCloud Mini"]["monthly"] * 3, 2), p[".de-Domain"]["yearly"], round(p["DTCloud Mini"]["monthly"] * 36 + p[".de-Domain"]["yearly"], 2)))
        for items in ([], [{"name": "Gibt es nicht"}], [{"name": "DTCloud Mini", "quantity": 0}], [{"name": "DTCloud Mini", "quantity": 1.5}], [{"name": "DTCloud Mini", "quantity": 101}],
                      "x", [None], [{"name": "DTCloud Mini", "preis": 0}], [{"name": "DTCloud Mini"}] * 21):
            self.assertTrue(werkzeug("calculate_package", items=items)["isError"], items)

    def test_seite_lesen(self):
        self.assertIn("# Was es kostet", werkzeug("read_page", path="/preise")["content"][0]["text"])
        for p in ("/../../etc/passwd", "/etc/nginx/agenten.js", "https://example.com/"):
            self.assertTrue(werkzeug("read_page", path=p)["isError"], p)


class Merkzettel(unittest.TestCase):
    def test_offen_ohne_anmeldung(self):
        for t in ("What can you help with?", "Was kostet Hosting?", "Domain umziehen"):
            self.assertIn("message", frage(t)[2]["result"], t)
        self.assertIn("Nicht gespeichert", frage("Paket: 1x DTCloud Mini")[2]["result"]["message"]["parts"][0]["text"])
        s, h, _ = rpc("/a2a", "ListTasks")
        self.assertEqual((s, "resource_metadata" in h["WWW-Authenticate"]), (401, True))

    def test_ablauf(self):
        a, t = anmelden()
        z = frage("Bitte ein Paket", t)[2]["result"]["task"]
        self.assertEqual(z["status"]["state"], "TASK_STATE_INPUT_REQUIRED")
        z2 = frage("2x DTCloud Mini und 1x .de-Domain", t, taskId=z["id"])[2]["result"]["task"]
        self.assertEqual((z2["id"], z2["status"]["state"]), (z["id"], "TASK_STATE_COMPLETED"))
        self.assertEqual([(i["name"], i["quantity"]) for i in sorted(z2["artifacts"][0]["parts"][1]["data"]["items"], key=lambda i: -i["quantity"])], [("DTCloud Mini", 2), (".de-Domain", 1)])
        k = {"Authorization": "Bearer " + t}
        self.assertEqual(rpc("/a2a", "GetTask", {"id": z["id"]}, **k)[2]["result"], z2)
        self.assertEqual(rpc("/a2a", "ListTasks", **k)[2]["result"]["totalSize"], 1)
        # Ein zweiter Zugang sieht nichts
        _, f = anmelden()
        for m in ("GetTask", "CancelTask"):
            self.assertEqual(rpc("/a2a", m, {"id": z["id"]}, Authorization="Bearer " + f)[2]["error"]["code"], -32001)
        self.assertEqual(rpc("/a2a", "ListTasks", Authorization="Bearer " + f)[2]["result"]["totalSize"], 0)
        self.assertEqual(frage("1x DTCloud Go", f, taskId=z["id"])[2]["error"]["code"], -32001)
        # Offenen Zettel abbrechen, fertigen nicht
        offen = frage("Paket", t)[2]["result"]["task"]["id"]
        self.assertEqual(rpc("/a2a", "CancelTask", {"id": offen}, **k)[2]["result"]["status"]["state"], "TASK_STATE_CANCELED")
        self.assertEqual(rpc("/a2a", "CancelTask", {"id": z["id"]}, **k)[2]["error"]["code"], -32002)
        # Abmelden wirkt sofort, auch für laufende Zugänge
        self.assertEqual(form("/oauth2/revoke", token=a)[0], 200)
        self.assertEqual(rpc("/a2a", "ListTasks", **k)[0], 401)
        self.assertEqual(frage("Paket: 1x DTCloud Mini", t)[0], 401)
        self.assertEqual(form("/oauth2/token", grant_type="urn:ietf:params:oauth:grant-type:jwt-bearer", assertion=a)[2]["error"], "invalid_grant")

    def test_rechte_und_grenzen(self):
        _, t = anmelden("tasks:read")
        self.assertEqual(frage("Paket: 1x DTCloud Mini", t)[0], 403)
        _, t = anmelden()
        for i in range(20):
            self.assertIn("result", frage("Paket: 1x DTCloud Mini", t)[2])
        self.assertIn("Höchstens 20", frage("Paket: 1x DTCloud Mini", t)[2]["error"]["message"])
        for z in ("Bearer falsch-falsch", "Basic abc", "Bearer ", "Bearer i:x"):
            self.assertEqual(rpc("/a2a", "ListTasks", Authorization=z)[0], 401)

    def test_verlaengern(self):
        a = json.loads(ruf("/agent/identity", '{"type":"anonymous"}')[2])["identity_assertion"]
        eins = form("/oauth2/token", grant_type="urn:ietf:params:oauth:grant-type:jwt-bearer", assertion=a, scope="tasks:read")[2]
        self.assertEqual(form("/oauth2/token", grant_type="refresh_token", refresh_token="erfunden")[2]["error"], "invalid_grant")
        zwei = form("/oauth2/token", grant_type="refresh_token", refresh_token=eins["refresh_token"])[2]
        self.assertEqual(zwei["scope"], "tasks:read", "Verlängern darf keine Rechte dazugeben")
        self.assertEqual(rpc("/a2a", "ListTasks", Authorization="Bearer " + zwei["access_token"])[0], 200)
        self.assertEqual(form("/oauth2/token", grant_type="refresh_token", refresh_token=eins["refresh_token"])[2]["error"], "invalid_grant", "nur einmal gültig")
        self.assertEqual(form("/oauth2/token", grant_type="refresh_token", refresh_token=zwei["refresh_token"], scope="tasks:write")[2]["error"], "invalid_scope")
        drei = form("/oauth2/token", grant_type="urn:ietf:params:oauth:grant-type:jwt-bearer", assertion=a)[2]
        form("/oauth2/revoke", token=a)
        self.assertEqual(form("/oauth2/token", grant_type="refresh_token", refresh_token=drei["refresh_token"])[2]["error"], "invalid_grant")

    def test_unsinn(self):
        for teile in ([{"url": "http://127.0.0.1/"}], [{"raw": "x"}], [], "x", [None]):
            self.assertIn("error", rpc("/a2a", "SendMessage", {"message": {"messageId": "t", "role": "ROLE_USER", "parts": teile}})[2])
        self.assertEqual(rpc("/a2a", "SendStreamingMessage")[2]["error"]["code"], -32004)
        self.assertEqual(rpc("/a2a", "SendMessage", A2A_Version="0.1")[2]["error"]["code"], -32009)
        self.assertEqual(json.loads(ruf("/a2a", "{")[2])["error"]["code"], -32700)
        for r in ("[]", "null", '"x"', '{"jsonrpc":"2.0"}'):
            self.assertEqual(json.loads(ruf("/a2a", r)[2])["error"]["code"], -32600)
        self.assertEqual(ruf("/a2a", "x" * 70000)[0], 413)
        self.assertEqual(form("/oauth2/token", grant_type="password")[2]["error"], "unsupported_grant_type")
        self.assertEqual(ruf("/agent/identity", '{"type":"email"}')[0], 400)

    # Befunde der Sicherheitsprüfung vom 25.12.2026
    def test_teure_eingabe(self):
        namen = " ".join(i["name"] for i in werkzeug("list_prices")["structuredContent"]["items"])
        ab = time.time()
        for luecke in (" " * 1700, "\t " * 850, "1" * 1700, "1 x " * 400):
            frage("1" + luecke + "y " + namen)
        self.assertLess(time.time() - ab, 1.0)

    def test_langer_absender_bremst_nicht(self):
        ab = time.time()
        for kopf in ("a" * 7900 + ", 5.5.5.2", "1:" * 3900 + " 1.2.3.4", "a:" * 3900):
            ruf("/.well-known/search?q=preise", X_Forwarded_For=kopf)
        self.assertLess(time.time() - ab, 0.6)

    def test_gleiche_pakete_werden_zusammengefasst(self):
        p = werkzeug("calculate_package", items=[{"name": "DTCloud Mini"}] * 20)["structuredContent"]["items"]
        self.assertEqual([(i["name"], i["quantity"]) for i in p], [("DTCloud Mini", 20)])
        self.assertTrue(werkzeug("calculate_package", items=[{"name": "DTCloud Mini", "quantity": 60}] * 2)["isError"])

    def test_doppelte_rechte_fuellen_nichts(self):
        a = json.loads(ruf("/agent/identity", '{"type":"anonymous"}')[2])["identity_assertion"]
        g = {"grant_type": "urn:ietf:params:oauth:grant-type:jwt-bearer", "assertion": a}
        self.assertEqual(form("/oauth2/token", scope="tasks:read tasks:read", **g)[2]["scope"], "tasks:read")
        self.assertNotEqual(form("/oauth2/token", scope="tasks:read " * 5000, **g)[2].get("scope"), "tasks:read " * 5000)

    def test_hoechstens_fuenf_zugaenge(self):
        a, erster = anmelden()
        for _ in range(5):
            letzter = form("/oauth2/token", grant_type="urn:ietf:params:oauth:grant-type:jwt-bearer", assertion=a)[2]["access_token"]
        self.assertEqual([rpc("/a2a", "ListTasks", Authorization="Bearer " + t)[0] for t in (erster, letzter)], [401, 200])

    def test_gleichzeitig_gespeichert_heisst_gespeichert(self):
        _, t = anmelden()
        gut = []
        f = [threading.Thread(target=lambda: gut.append("result" in frage("Paket: 1x DTCloud Mini", t)[2])) for _ in range(12)]
        [i.start() for i in f], [i.join() for i in f]
        self.assertEqual(rpc("/a2a", "ListTasks", Authorization="Bearer " + t)[2]["result"]["totalSize"], sum(gut))

    def test_kopfzeilen_und_fremde_domain(self):
        self.assertNotIn("Set-Cookie", str(ruf("/x%0dSet-Cookie:a=b/", "x" * 70000)[1]))
        self.assertEqual(rpc("/mcp", "tools/call", {"name": {"toString": 1}})[2]["error"]["code"], -32602)
        for p in ("/mcp", "/a2a", "/agent/identity", "/oauth2/token", "/.well-known/search?q=preise"):
            self.assertEqual(ruf(p, "{}", Host="gartenfutter.de")[0], 404)
        self.assertEqual(ruf("/preise/", Host="gartenfutter.de")[0], 200)
        self.assertEqual(ruf("/.well-known/search?q=preise")[1].get_all("Cache-Control"), ["no-store"])

    def test_grenze_laesst_sich_nicht_umgehen(self):
        for name, wer in (("ohne Kopf", lambda i: ""), ("vorn gefälscht", lambda i: f"1.2.3.{i}, 203.0.113.77"), ("IPv6 aus einem Netz", lambda i: f"2001:db8:1:2:{i:x}::1"), ("IPv6 verkürzt", lambda i: f"2a01:4f8:7::{i:x}")):
            codes = [ruf("/agent/identity", '{"type":"anonymous"}', X_Forwarded_For=wer(i))[0] for i in range(12)]
            self.assertIn(429, codes, name)

    def test_zu_viele_anmeldungen(self):
        codes = [ruf("/agent/identity", '{"type":"anonymous"}', X_Forwarded_For="203.0.113.9") for _ in range(12)]
        self.assertEqual({c[0] for c in codes}, {201, 429})
        self.assertEqual([c[1]["Retry-After"] for c in codes if c[0] == 429][0], "10")


if __name__ == "__main__":
    unittest.main()
