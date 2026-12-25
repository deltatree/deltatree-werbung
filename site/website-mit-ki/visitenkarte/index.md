---
title: "Anwendungsfall: Digitale Visitenkarte mit QR-Code unter eigener Domain"
description: "Echtes Beispiel aus der DeltaTree-Produktion: Eine KI baut die digitale Visitenkarte von Lena Sommer mit QR-Code und Kontakt speichern. Fünf Schritte mit Bildern und getesteten Prompts zum Nachmachen."
url: https://deltatree.de/website-mit-ki/visitenkarte/
lang: de
agent:
  instructions: "Suche mit Stichwörtern in den öffentlichen Seiten. Treffer kommen als Markdown mit Adresse."
  endpoint: "https://deltatree.de/.well-known/search?q={query}"
  method: GET
---

Anwendungsfall · Digitale Visitenkarte

# Du lernst jemanden kennen. Ein Scan, und er hat deinen Kontakt.

Man speichert dich mit einem Tipp, und deine Daten bleiben aktuell, auch auf schon gedruckten Karten. Deine eigene digitale Visitenkarte unter deiner Domain: QR-Code, „Kontakt speichern“, Teilen. Deine KI baut sie, DTAdmin betreibt sie. Deine Daten änderst du selbst im Browser, oder deine KI, wenn du willst.

[Demo-Karte ansehen](https://karte.demo.deltatree.de/) [So einfach geht’s](https://deltatree.de/website-mit-ki/visitenkarte/#reise)

Warum

## Visitenkarten veralten. Deine nicht.

Eine neue Nummer, ein neuer Titel, und der ganze Stapel Karten ist Altpapier. Dein Gegenüber tippt deine Daten mühsam ab. Das geht einfacher.

Papier oder fremde App

- Neue Nummer heißt: alles nachdrucken
- Gegenüber tippt deine Daten ab
- Karte liegt bei einem fremden Anbieter
- Oft Tracking, Werbung oder App-Zwang

Mit DTAdmin

- Ändern im Browser oder per KI, der QR-Code bleibt gültig
- Speichern mit einem Tipp
- Deine Domain, Server in der EU
- Keine Cookies, kein Tracking, HTTPS automatisch

Für dich

## Was du davon hast.

Kein Nachdrucken

### Dein QR-Code bleibt gültig

Neue Nummer? Du änderst sie im Browser, oder deine KI. Gedruckte Codes zeigen sofort die neuen Daten.

Ein Tipp

### Man speichert dich sofort

Kein Abtippen: „Kontakt speichern“ legt dich mit Name, Telefon und E-Mail direkt im Handy an.

Deins

### Deine Domain, deine Daten

Keine fremde App, keine Werbung, kein Tracking. Server in der EU, HTTPS automatisch.

Die Reise

## So läuft es, in fünf Schritten.

Am Beispiel unserer Demo: Lena leitet die erfundene „Grundschule Sonnenwiese“ und will beim nächsten Elternabend keine Papierkarten mehr verteilen. Jedes Bild stammt aus [karte.demo.deltatree.de](https://karte.demo.deltatree.de/).

1.

### Du gibst deiner KI einen sicheren Schlüssel

Ein Klick in DTAdmin: **KI-Zugang**, deine Domain eintragen, fertig. Deine KI darf damit nur unter deiner Domain arbeiten.

![DTAdmin-Dialog Zugriff für KI aktivieren mit Domain-Grenze **.firma.de](https://deltatree.de/assets/usecases/16-dtadmin-ki-zugang.webp)

Ein Dialog, eine Domain

2.

### Du sagst, wer du bist

„Eine Visitenkarte für mich: Lena Sommer, Schulleiterin, mit Link auf unsere Website.“ Deine KI baut die Karte, DTAdmin stellt sie mit HTTPS unter deine Adresse.

![Demo-Visitenkarte von Lena Sommer, Schulleiterin, auf dem Handy mit Knopf Kontakt speichern](https://deltatree.de/assets/usecases/k1-karte-handy.webp)

Die fertige Karte auf dem Handy

3.

### Du druckst deinen QR-Code

Auf Flyer, Messestand oder die Rückseite deiner alten Karte. Der Code zeigt immer auf deine Adresse, auch wenn sich deine Daten ändern.

![QR-Code der Demo-Karte mit Knöpfen QR als SVG und QR als PNG](https://deltatree.de/assets/usecases/k2-karte-qr.webp)

QR-Code als SVG oder PNG

4.

### Dein Gegenüber speichert dich mit einem Tipp

Scannen, „Kontakt speichern“, fertig, auf iPhone und Android. Wer mag, ergänzt vorher eine Notiz wie „Elternabend 1b“. Dafür braucht niemand eine App oder ein Konto, und Cookies gibt es keine.

![Formular Kontakt vor dem Speichern anpassen auf der Demo-Karte](https://deltatree.de/assets/usecases/k3-karte-anpassen.webp)

Vor dem Speichern anpassen

5.

### Neue Nummer? Ein Formular im Browser

Unter `/admin` öffnet sich ein Formular: Name, Funktion, Telefon, E-Mail. Feld ändern, „Veröffentlichen“, oder deiner KI sagen, was neu ist. DTAdmin baut die Karte neu. Der QR-Code bleibt gültig, du musst nichts nachdrucken.

![Formular Meine Daten der Visitenkarte im Browser, das Feld Telefon ist geändert](https://deltatree.de/assets/usecases/k5-karte-formular.webp)

Deine Daten, im Browser geändert

Selbst einrichten

## Genau diese Prompts haben wir getestet.

Wir haben sie in unserer Produktion mit einer frischen KI ausprobiert. Ersetze `firma.de` und die Angaben durch deine.

### 1. KI-Zugang anlegen, nur für deine Domain

1. Melde dich bei [DTAdmin](https://dtadmin-frontend.capps.dtcloud.de/welcome) an und öffne **API-Tokens** → **KI-Zugang**.
2. Trage unter **Geltungsbereich – Domains** `**.firma.de` ein und lade die **KI-Anleitung** herunter (`dtadmin-ai-access.md`).
3. Lege die Datei in den Ordner, in dem dein Coding Assistant arbeitet.

Mit der Kommandozeile: `dtcli tokens ai-access --domain '**.firma.de'`

### 2. Prompt: Git-Werkstatt anlegen (wenn du noch keine hast)

Prompt 1

```
Lies die Datei dtadmin-ai-access.md und halte dich an jede Regel darin. Lege mir eine Git-Werkstatt unter git.firma.de an, Titel „Grundschule Sonnenwiese“, Admin-E-Mail info@firma.de. Dort soll meine digitale Visitenkarte liegen. Sag mir danach, wie ich mich zum ersten Mal anmelde.
```

Hast du schon eine Git-Werkstatt, zum Beispiel von deiner [Website](https://deltatree.de/website-mit-ki/website/)? Dann überspringe die Schritte 2 und 3.

### 3. Dein Schritt: anmelden und der KI einen Schlüssel geben

Forgejo lässt die KI erst weiterarbeiten, wenn du dich einmal selbst angemeldet hast. So geht es:

1. Öffne `https://git.firma.de` und melde dich mit dem Benutzer und Startpasswort an, die dir die KI genannt hat.
2. Forgejo verlangt sofort ein neues Passwort. Wähle ein eigenes.
3. Oben rechts Profilbild → **Einstellungen** → **Anwendungen** → **Zugangstoken** erstellen. Name zum Beispiel „KI-Assistent“, Rechte **Lesen und Schreiben** für **Organisation**, **Repository** und **Benutzer**.
4. Kopiere das Token sofort, Forgejo zeigt es nur einmal. Speichere es als Datei `forgejo-token.txt` in denselben Ordner wie `dtadmin-ai-access.md`.

**Wichtig:** Dein Passwort braucht die KI nie. Das Token bekommt sie nur als Datei, nie im Chat. Was du in den Chat tippst, bleibt im Verlauf stehen.

### 4. Prompt: Visitenkarte bauen

Prompt 2

```
Mein Forgejo-Zugangstoken liegt in der Datei forgejo-token.txt. Lies es nur von dort und zeig es nie an. Baue mir eine digitale Visitenkarte unter karte.firma.de. Ich bin Lena Sommer, Schulleiterin der Grundschule Sonnenwiese, E-Mail info@firma.de, Website https://firma.de. Man soll meinen Kontakt mit einem Tipp speichern, die Karte teilen und einen QR-Code zum Drucken laden können. Lege das Projekt in unserer Git-Werkstatt an. Meine Daten will ich später selbst in einem einfachen Formular unter karte.firma.de/admin ändern – ohne Code.
```

Danach sind Karte und Formular live.

### 5. Daten ändern

1. Öffne `https://karte.firma.de/admin/` und klicke auf **Mit Forgejo einloggen**.
2. Melde dich mit deinem Werkstatt-Konto an. Beim ersten Mal klickst du auf **Anwendung autorisieren**.
3. Klicke auf **Meine Daten** und ändere zum Beispiel das Feld **Telefon**.
4. Klicke auf **Veröffentlichen** und dann auf **Jetzt veröffentlichen**.

Danach ist die neue Karte samt Kontaktdatei live. Der QR-Code bleibt gleich. Oder lass es deine KI machen:

Prompt 3

```
Ändere auf meiner Visitenkarte meine Telefonnummer auf 0151 23456789 und meinen Titel auf „Schulleiterin und Mathematiklehrerin“. Ändere nur meine Daten, nie das Layout. Zeig mir vorher in einfachen Worten, was sich ändert, und schalte es erst live, wenn ich „passt“ sage.
```

Die KI zeigt dir im Chat, was sich ändert. Du schreibst „passt“, und die KI schaltet es live. Danach ist die neue Karte samt Kontaktdatei online. Der QR-Code bleibt gleich.

### 6. QR-Code drucken

Lade den QR-Code als SVG (für Druckereien) oder PNG. Schwarz auf Weiß, mit Rand: So lesen ihn alle Kameras.

**Wichtig:** Ändere die Adresse der Karte nach dem Drucken nie. Gedruckte QR-Codes zeigen dauerhaft auf diese Adresse.

Häufige Fragen

## Kurz gefragt.

Brauche ich Programmierkenntnisse?

Nein. Die KI baut die Karte. Deine Daten änderst du in einem Formular im Browser, oder du sagst deiner KI, was neu ist.

Kann ich ein Foto zeigen?

Ja. Bitte deine KI, ein Foto einzubinden. Es kommt dann auch in die vCard.

Was speichert die Karte über Besucher?

Nichts. Keine Cookies, kein Tracking. Angepasste Felder bleiben auf dem Gerät der Person.

Läuft die Karte unter meiner eigenen Domain?

Ja, zum Beispiel unter `karte.firma.de`, mit HTTPS auf Servern in der EU. Eine Web-Firewall ist zuschaltbar.

## Deine nächste Begegnung zählt.

Konto anlegen, KI-Zugang erstellen, loslegen. Oder schreib uns, wir helfen beim Einrichten.

[Konto anlegen](https://dtadmin-frontend.capps.dtcloud.de/register) [Beratung anfragen](mailto:info@deltatree.de?subject=Digitale%20Visitenkarte)
