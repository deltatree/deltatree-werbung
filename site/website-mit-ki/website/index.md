---
title: "Anwendungsfall: Schul-Website mit KI bauen und im Team pflegen"
description: "Echtes Beispiel aus der DeltaTree-Produktion: Eine KI baut die Website der Grundschule Sonnenwiese, das Team pflegt sie im Browser. Fünf Schritte mit Bildern und getesteten Prompts zum Nachmachen."
url: https://deltatree.de/website-mit-ki/website/
lang: de
agent:
  instructions: "Suche mit Stichwörtern in den öffentlichen Seiten. Treffer kommen als Markdown mit Adresse."
  endpoint: "https://deltatree.de/.well-known/search?q={query}"
  method: GET
---

Anwendungsfall · Website mit KI

# Du hast eine Idee. Deine Website ist live.

Du bekommst deine eigene Website unter deiner Domain, ohne Code, ohne Server, ohne Entwickler. Du beschreibst deiner KI, was du willst. DTAdmin baut, sichert und betreibt die Seite. Texte und Bilder pflegt dein Team im Browser, oder deine KI übernimmt das, wenn du willst.

[Live-Demo ansehen](https://ai.demo.deltatree.de/) [So einfach geht’s](https://deltatree.de/website-mit-ki/website/#reise)

Warum

## Eine Website sollte so einfach sein wie deine Idee.

Gute Ideen scheitern selten am Inhalt, sondern am Drumherum: Server, Zertifikate, Schutz, Sicherungen. Darum soll sich niemand kümmern müssen, der eine Schule leitet. Deshalb gibt es DTAdmin.

Ohne DTAdmin

- Server mieten, einrichten, aktualisieren
- HTTPS-Zertifikat besorgen und erneuern
- Domain und DNS von Hand verbinden
- Schutz vor Angriffen selbst bauen
- Sicherungen planen und prüfen
- Für jede Textänderung den Entwickler fragen

Mit DTAdmin

- Ein Konto, eine Oberfläche
- HTTPS automatisch, für jede Domain
- Domain und DNS an einem Ort
- Web-Firewall je Domain zuschaltbar
- Tägliche Sicherung, Server in der EU
- Dein Team pflegt Inhalte selbst, oder deine KI

Für dich

## Was du davon hast.

Schnell online

### Du sagst, was du willst

Deine KI richtet alles ein. Du musst keinen Server verstehen und keinen Entwickler beauftragen.

Unabhängig

### Dein Team pflegt Inhalte, oder deine KI

Texte und Bilder ändert dein Team selbst im Browser. Oder du sagst deiner KI, was neu ist.

Sorgenfrei

### Du behältst die Kontrolle

Nichts geht live ohne dein „passt“. HTTPS und tägliche Sicherung laufen von selbst, auf Servern in der EU. Eine Web-Firewall ist zuschaltbar.

Die Reise

## So läuft es, in fünf Schritten.

Am Beispiel unserer Demo: Lena leitet die erfundene „Grundschule Sonnenwiese“ und will endlich eine Website, die Eltern gern besuchen. Jedes Bild stammt aus unserer Produktion unter [ai.demo.deltatree.de](https://ai.demo.deltatree.de/).

1.

### Du gibst deiner KI einen sicheren Schlüssel

Ein Klick in DTAdmin: **KI-Zugang**, deine Domain eintragen, fertig. Deine KI darf damit nur unter deiner Domain arbeiten, nie an deinen Rechnungen, Datenbanken oder anderen Projekten.

![DTAdmin-Dialog Zugriff für KI aktivieren mit Domain-Grenze **.firma.de](https://deltatree.de/assets/usecases/16-dtadmin-ki-zugang.webp)

Ein Dialog, eine Domain

2.

### Du sagst, was du willst

„Eine Website für unsere Grundschule, die das Kollegium selbst pflegen kann.“ Mehr braucht deine KI nicht: Die Anleitung von DTAdmin erklärt ihr den Rest. Sie richtet Git-Server, Bau und Domain selbst ein.

![Erste, schlichte Fassung der Demo-Website Grundschule Sonnenwiese](https://deltatree.de/assets/usecases/01-website-vorher.webp)

Die erste Fassung, schon live, mit HTTPS

3.

### Dein Team pflegt Inhalte, oder deine KI

Unter `/admin` öffnet sich ein einfaches Formular in Decap CMS: Titel, Text, Bild. Rechts siehst du sofort die Vorschau. Kein Code, kein zweites Passwortsystem. Keine Zeit? Dann sag deiner KI, was sich ändern soll. Sie zeigt es dir vorher und wartet auf dein „passt“.

![Formular in Decap CMS: Kurzbeschreibung um die Anmeldung für die ersten Klassen ergänzt, rechts die Vorschau](https://deltatree.de/assets/usecases/07-decap-geaendert.webp)

Neu: „Anmeldung für die ersten Klassen ab 1. Dezember“

4.

### Ein Klick, und es ist online

„Veröffentlichen“ genügt. DTAdmin baut die Seite und rollt sie aus. Jede Änderung ist gespeichert und lässt sich zurückholen.

![Liste der automatischen Läufe nach Änderungen von Redaktion und KI](https://deltatree.de/assets/usecases/13-forgejo-actions.webp)

Jede Änderung baut sich von selbst

5.

### Neues Design? Deine Texte bleiben

Du willst moderner wirken? Sag es deiner KI. Sie zeigt dir das neue Layout zuerst als Vorschau, und du sagst „passt“. Alles, was dein Team geschrieben hat, bleibt erhalten.

![Demo-Website der Grundschule Sonnenwiese im neuen Design, die Neuigkeit zur Anmeldung ist erhalten](https://deltatree.de/assets/usecases/10-website-nachher.webp)

Neues Design am Rechner

![Neues Layout auf dem Handy](https://deltatree.de/assets/usecases/15-website-nachher-handy.webp)

… und auf dem Handy

Was du bekommst

## Drei Rollen, klar getrennt.

### Deine KI baut, was du beschreibst

Mit einem Zugang, der nur für deine Domain gilt. Alles andere lehnt DTAdmin ab.

### Dein Team pflegt Inhalte, oder deine KI

Im Browser unter `/admin` oder per Auftrag an deine KI, wenn du willst. Wer was geändert hat, siehst du jederzeit.

### DTAdmin erledigt den Rest

Git-Server, automatischer Bau, HTTPS und Sicherung aus einer Hand. Eine Web-Firewall ist zuschaltbar.

Selbst einrichten

## Genau diese Prompts haben wir getestet.

Wir haben sie in unserer Produktion mit einer frischen KI ausprobiert, nur mit der KI-Anleitung und ohne Nachhilfe. Ersetze `firma.de` durch deine Domain und die Angaben durch deine.

### 1. KI-Zugang anlegen, nur für deine Domain

1. Melde dich bei [DTAdmin](https://dtadmin-frontend.capps.dtcloud.de/welcome) an und öffne **API-Tokens** → **KI-Zugang**.
2. Trage unter **Geltungsbereich – Domains** `**.firma.de` ein und lade die **KI-Anleitung** herunter (`dtadmin-ai-access.md`).
3. Lege die Datei in den Ordner, in dem dein Coding Assistant arbeitet (Claude Code, Cursor, Copilot …).

Mit der Kommandozeile: `dtcli tokens ai-access --domain '**.firma.de'`

### 2. Prompt: Git-Werkstatt anlegen

Prompt 1

```
Lies die Datei dtadmin-ai-access.md und halte dich an jede Regel darin. Lege mir eine Git-Werkstatt unter git.firma.de an, Titel „Grundschule Sonnenwiese“, Admin-E-Mail info@firma.de. Dort soll später auch unsere Website liegen, die unter firma.de läuft. Sag mir danach, wie ich mich zum ersten Mal anmelde.
```

Die KI legt die Werkstatt an und nennt dir Benutzer und Startpasswort.

### 3. Dein Schritt: anmelden und der KI einen Schlüssel geben

Forgejo lässt die KI erst weiterarbeiten, wenn du dich einmal selbst angemeldet hast. So geht es:

1. Öffne `https://git.firma.de` und melde dich mit dem Benutzer und Startpasswort an, die dir die KI genannt hat.
2. Forgejo verlangt sofort ein neues Passwort. Wähle ein eigenes.
3. Oben rechts Profilbild → **Einstellungen** → **Anwendungen** → **Zugangstoken** erstellen. Name zum Beispiel „KI-Assistent“, Rechte **Lesen und Schreiben** für **Organisation**, **Repository** und **Benutzer**.
4. Kopiere das Token sofort, Forgejo zeigt es nur einmal. Speichere es als Datei `forgejo-token.txt` in denselben Ordner wie `dtadmin-ai-access.md`.

**Wichtig:** Dein Passwort braucht die KI nie. Das Token bekommt sie nur als Datei, nie im Chat. Was du in den Chat tippst, bleibt im Verlauf stehen.

### 4. Prompt: Website bauen

Prompt 2

```
Mein Forgejo-Zugangstoken liegt in der Datei forgejo-token.txt. Lies es nur von dort und zeig es nie an. Baue eine Website für unsere Grundschule „Sonnenwiese“ unter firma.de, die mein Team mit Decap CMS selbst im Browser pflegt. Jede Änderung im Repository soll automatisch live gehen. Zum Schluss sag mir, wie sich mein Team anmeldet.
```

Danach ist die Website live. Zum Schluss nennt die KI die Angaben, die noch fehlen, etwa Impressum und Kontaktdaten.

### 5. Dein Team einladen

1. In der Git-Werkstatt: Profilbild → **Website-Administration** → **Benutzerkonten** → **Benutzerkonto erstellen**. Für jede Person ein Konto mit Startpasswort.
2. Organisation öffnen → **Teams** → **Redaktion** → Personen hinzufügen. Das Team darf nur die Website bearbeiten.
3. Dein Team öffnet `https://firma.de/admin/`, klickt **Mit Forgejo einloggen** und bestätigt einmal mit **Anwendung autorisieren**.

### 6. Prompt: Inhalte von der KI pflegen lassen (wenn du willst)

Prompt 3

```
Ändere auf unserer Website die Sprechzeiten des Sekretariats auf Montag bis Freitag 7:30 bis 13 Uhr und schreibe eine Neuigkeit „Anmeldung für die ersten Klassen startet“. Ändere nur Inhalte, nie das Layout. Zeig mir vorher in einfachen Worten, was sich ändert, und schalte es erst live, wenn ich „passt“ sage.
```

Die KI zeigt dir im Chat, was sich ändert, zum Beispiel „Sekretariat: vorher 7:30 bis 12:30 Uhr, nachher 7:30 bis 13 Uhr“ und den ganzen Text der neuen Meldung. Du schreibst „passt“, und die KI schaltet es live. Das Layout bleibt dabei unberührt. Dein Team kann daneben weiter im Browser pflegen.

### 7. Prompt: neues Design

Prompt 4

```
Gestalte meine Website moderner. Ändere nur das Layout, nie die Inhalte meines Teams. Zeig es mir zuerst als Vorschau unter vorschau.firma.de und schalte es erst live, wenn ich „passt“ sage. Räum die Vorschau danach wieder ab.
```

Die KI schickt dir einen Link zur Vorschau. Du schaust sie dir an wie jede Website, am Handy und am Rechner. Gefällt sie dir, schreibst du „passt“, und das neue Design geht live, mit allen Texten deines Teams. Gefällt sie dir nicht, sag der KI, was anders sein soll. Beim ersten Mal braucht die Vorschau etwas länger, weil die neue Adresse erst im Internet bekannt werden muss.

Ohne Team

## Alles macht die KI, auch die Updates.

Du willst nichts selbst pflegen? Dann brauchst du weder Git-Werkstatt noch Formular im Browser. Du sagst deiner KI, was neu ist. Sie baut die Seite, ändert Texte und hält die Technik aktuell. Auch diese drei Prompts haben wir in unserer Produktion mit einer frischen KI getestet, am Beispiel der erfundenen „Bäckerei Morgenrot“.

### 1. KI-Zugang anlegen

Genau wie oben in Schritt 1, mit deiner Domain. Der Zugang hat ein Ablaufdatum. Ist er abgelaufen, legst du für den nächsten Auftrag einen neuen an.

### 2. Prompt: Website bauen, ohne Team

Prompt 5

```
Lies die Datei dtadmin-ai-access.md und halte dich an jede Regel darin. Baue eine einfache Website für meine Bäckerei „Morgenrot“ unter firma.de: Startseite, Öffnungszeiten (Mo–Fr 6 bis 18 Uhr, Sa 6 bis 13 Uhr) und Kontakt. Ich pflege nichts selbst im Browser: Alle Änderungen und Updates machst später du, auf meinen Auftrag. Bewahre den Quelltext in diesem Ordner auf. Sag mir, wenn sie live ist.
```

Im Test war die Seite kurz darauf live, mit HTTPS. Was die KI nicht wusste, hat sie nicht erfunden: Nach Adresse und Telefon hat sie gefragt. Den Bauplan der Seite legt sie in deinem Ordner ab. Hebe ihn gut auf, deine KI braucht ihn für jede spätere Änderung.

### 3. Prompt: Inhalte ändern

Prompt 6

```
Ab Januar haben wir samstags bis 14 Uhr offen. Schreib auf die Startseite eine Neuigkeit: „Ab 2. Januar: Dinkel-Vollkornbrot neu im Sortiment“. Zeig mir vorher in einfachen Worten, was sich ändert, und schalte es erst live, wenn ich „passt“ sage.
```

Die KI zeigt dir vorher und nachher, Zeile für Zeile. Ist etwas unklar, fragt sie nach, im Test etwa: „Ab welchem Samstag genau?“ Erst nach deinem „passt“ geht die Änderung live, und die KI prüft sie auf der echten Seite.

### 4. Prompt: Sicherheitsupdates

Prompt 7

```
Halte die Technik meiner Website aktuell. Prüfe, ob es Sicherheitsupdates gibt, für alles, worauf die Seite aufbaut. Spiel sie ein und prüfe danach, dass die Seite läuft. Ändert sich dadurch etwas, das man auf der Seite sieht, frag mich vorher. Sag mir zum Schluss in einfachen Worten, was du gemacht hast.
```

Im Test fand die KI eine veraltete Grundlage mit bekannten Sicherheitslücken. Sie stellte auf eine aktuelle um und verglich danach jeden Buchstaben der Seite: alles gleich. Die Seite war die ganze Zeit erreichbar. Gib diesen Auftrag etwa einmal im Monat.

Was DTAdmin von selbst erledigt: Server, HTTPS-Zertifikat und tägliche Sicherung. Was deine KI auf deinen Auftrag erledigt: Inhalte und die Updates der Technik in deiner Seite.

Häufige Fragen

## Kurz gefragt.

Brauche ich Programmierkenntnisse?

Nein. Den Aufbau übernimmt deine KI, die Pflege ist ein Formular im Browser. Auch die kann deine KI übernehmen, wenn du willst.

Was passiert mit meinen Texten beim neuen Design?

Nichts. Inhalte und Layout liegen getrennt. Die KI ändert nur das Layout.

Kann die KI etwas anderes in meinem Konto ändern?

Nein. Der KI-Zugang gilt nur für deine Domain. Datenbanken, Abrechnung oder andere Domains lehnt DTAdmin ab.

Wo laufen Website und Git-Werkstatt?

Auf DeltaTree-Servern in der EU, mit HTTPS und täglicher Sicherung. Eine Web-Firewall ist zuschaltbar.

Geht das auch ohne KI?

Ja. Alle Schritte gehen auch von Hand. Die KI spart dir nur Zeit.

Wer spielt die Updates ein, wenn alles die KI macht?

Deine KI, auf deinen Auftrag. Server und HTTPS-Zertifikat halten wir aktuell. Die Technik in deiner Seite aktualisiert deine KI mit Prompt 7, am besten einmal im Monat.

## Deine Idee wartet.

Konto anlegen, KI-Zugang erstellen, loslegen. Oder schreib uns, wir helfen beim Einrichten.

[Konto anlegen](https://dtadmin-frontend.capps.dtcloud.de/register) [Beratung anfragen](mailto:info@deltatree.de?subject=Website%20mit%20KI)
