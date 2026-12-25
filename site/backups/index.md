---
title: "Backups bei DTAdmin: was gesichert wird und was nicht"
description: "Was DTAdmin jede Nacht sichert, wie lange Sicherungen bleiben, was nicht gesichert wird und wann du selbst sichern solltest."
url: https://deltatree.de/backups/
lang: de
agent:
  instructions: "Suche mit Stichwörtern in den öffentlichen Seiten. Treffer kommen als Markdown mit Adresse."
  endpoint: "https://deltatree.de/.well-known/search?q={query}"
  method: GET
---

Backups

# Was wir sichern und was nicht.

DTAdmin sichert deine Daten jede Nacht. Hier steht genau, was dazugehört, und wann du selbst sichern solltest.

Gesichert

## Das sichern wir jede Nacht.

- **Daten auf den Volumes deiner Stacks.** Ein Volume ist der feste Speicher eines Stacks. Was dort liegt, bleibt bei einem Neustart erhalten.
- **Deine Domain- und DNS-Daten.**
- **Datenbanken, die wir für dich betreiben** (PostgreSQL, MariaDB, MySQL). Sie sichern wir zusätzlich als Export, den die Datenbank selbst schreibt. So lässt sich der Stand sauber zurückspielen.

Die Sicherungen liegen verschlüsselt und getrennt von den Servern, auf denen deine Anwendungen laufen. Wer sie für uns speichert, steht im Vertrag zur Auftragsverarbeitung. Wie lange ein Sicherungsstand bleibt, regeln die AGB (§ 5).

Nicht gesichert

## Das sichern wir nicht.

1. **Änderungen seit der letzten Sicherung.** Im ungünstigsten Fall gehen die Änderungen eines Tages verloren.
2. **Daten, die eine Anwendung nur im Container ablegt**, nicht auf einem Volume. Beispiel: Ein Programm speichert hochgeladene Bilder in seinem eigenen Ordner. Nach einem Neustart sind sie weg und stehen in keiner Sicherung. Hat DeltaTree die Anwendung so eingerichtet, ist das unser Fehler, und wir stehen dafür ein.
3. **Daten bei anderen Diensten**, die du an deine Anwendung anbindest, etwa ein externer Speicher oder ein Mailversand.
4. **Einen Stand zu einer Uhrzeit, die du wählst.** Es gibt einen Stand je Nacht.
5. **Stände, die älter sind als die Aufbewahrungsfrist** deines Vertrags.

Selbst sichern

## Wann du selbst sichern solltest.

- Prüfe, ob deine Anwendung alles Wichtige auf einem Volume speichert. Im Portal siehst du beim Stack, welche Volumes zugewiesen sind.
- Sichere Daten bei anderen Diensten dort oder selbst.
- Vor großen Änderungen lädst du im Portal ein Backup deines Stacks herunter.

Wiederherstellen: Einzelne Dateien lädst du im Portal herunter. Einen ganzen Stack spielst du per API in einen neuen Stack ein, oder wir tun das auf Anfrage. Wir stellen den gesicherten Datenstand wieder her. Ob deine Anwendung mit diesem Stand fehlerfrei läuft, hängt von der Anwendung ab.
