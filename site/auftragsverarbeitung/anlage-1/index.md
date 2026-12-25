---
title: "Anlage 1: Verarbeitung im Einzelnen · DeltaTree"
description: "Anlage 1: Verarbeitung im Einzelnen für die Plattform DTAdmin von DeltaTree."
url: https://deltatree.de/auftragsverarbeitung/anlage-1/
lang: de
agent:
  instructions: "Suche mit Stichwörtern in den öffentlichen Seiten. Treffer kommen als Markdown mit Adresse."
  endpoint: "https://deltatree.de/.well-known/search?q={query}"
  method: GET
---

# Anlage 1: Verarbeitung im Einzelnen

Teil des Vertrags zur Auftragsverarbeitung, Fassung 2.0 · Stand: 11.12.2026

#### Art und Zweck

DeltaTree speichert, stellt bereit, überträgt, sichert und löscht Daten auf der Plattform. Zweck ist der Betrieb der Leistungen, die der Auftraggeber bestellt hat. Bei der IT-Betreuung greift DeltaTree außerdem auf die vereinbarten Systeme des Auftraggebers zu (Abschnitt „IT-Betreuung“).

#### Leistungen mit Verarbeitung im Auftrag

Gilt nur für Leistungen, die der Auftraggeber nutzt.

| Leistung | Was DeltaTree mit den Daten tut | Typische Daten des Auftraggebers |
| --- | --- | --- |
| Container und Volumes | ausführen, speichern | alles, was seine Anwendungen verarbeiten |
| Verwaltete Datenbanken (PostgreSQL, MySQL/MariaDB, MongoDB) | speichern, sichern | Kunden-, Nutzer-, Bestelldaten seiner Anwendungen |
| Postfächer (IMAP) | empfangen, speichern, bereitstellen | E-Mails mit Inhalt und Kopfdaten, Kontakte |
| Container-Registry | speichern, bereitstellen | Images; können Daten enthalten |
| Dateiübertragung per FTPS und SFTP | entgegennehmen, speichern | Dateien |
| DNS-Zonen | speichern, veröffentlichen | Einträge der Zone; meist keine Personendaten, ggf. Namen in Einträgen |
| Backups | sichern, wiederherstellen | Kopien der obigen Daten außer den Postfächern. Postfächer sichert DeltaTree getrennt; diese Sicherung ist keine zugesagte Maßnahme nach Anlage 2 |
| Zugriffsstatistik für Websites des Auftraggebers | zählen, anzeigen | Zeitpunkt, Seite, Status, Größe, User-Agent, Referer, ohne IP |
| Container-Logs der Stacks | aus Kubernetes lesen, im Portal und über dtcli anzeigen, nach höchstens 30 Tagen löschen | was die Anwendungen des Auftraggebers loggen, oft Besucher-IPs |
| KI-Assistent | Eingaben an das KI-Modell geben, Verlauf anzeigen | Eingaben und Antworten, die Personenbezug haben können |
| IT-Betreuung | auf die vereinbarten Systeme zugreifen, sie überwachen und warten, Störungen beheben | alle Daten auf den vereinbarten Systemen, Daten der Überwachung (Abschnitt „IT-Betreuung“) |

Zugriffs-Protokolle mit IP-Adresse speichert DeltaTree für die Sicherheit des Betriebs in eigener Verantwortung (siehe unten).

#### IT-Betreuung

Dieser Abschnitt gilt nur, wenn der Auftraggeber IT-Betreuung gebucht hat.

- **Gegenstand:** Fernwartung und Betreuung der vereinbarten Systeme, etwa Server, PCs, Netzwerk und Software. Vereinbart ist ein System, sobald der Auftraggeber es im Portal eingetragen und DeltaTree den Eintrag bestätigt hat (§ 2a der AGB).
- **Wann DeltaTree zugreift:** nur im Rahmen eines Auftrags oder zur Behebung einer Störung. Ein Auftrag ist auch die gebuchte Überwachung und das Einspielen von Sicherheits-Updates nach § 2a der AGB.
- **Was DeltaTree mit den Daten tut:** auf die Systeme zugreifen, sie überwachen, Updates einspielen, Fehler suchen und beheben. Dabei kann DeltaTree Daten einsehen, ändern, verschieben oder löschen, soweit der Auftrag oder die Störung das verlangt.
- **Art der Daten:** alle personenbezogenen Daten auf den vereinbarten Systemen. Das können auch besondere Kategorien nach Art. 9 DSGVO sein, etwa Gesundheitsdaten.
- **Daten der Überwachung:** Messwerte, Statusmeldungen und Protokollauszüge der vereinbarten Systeme. Sie können IP-Adressen und Benutzernamen enthalten.
- **Betroffene:** Beschäftigte, Mitglieder, Schüler, Eltern und Kunden des Auftraggebers sowie alle anderen Personen, deren Daten auf den vereinbarten Systemen liegen.
- **Ort der Daten:** Die Daten bleiben auf den Systemen des Auftraggebers. Ausgenommen sind die Daten der Überwachung, die Zugangsdaten mit der Sicherung des Passwort-Managers und Kopien nach Anlage 2.
- **Wo die Daten der Überwachung liegen:** auf eigener Hardware in den Räumen von DeltaTree und auf Servern bei Contabo (Anlage 3). DeltaTree löscht sie nach 30 Tagen.
- **Wo die Zugangsdaten liegen:** im Passwort-Manager von DeltaTree auf eigener Hardware in den Räumen von DeltaTree. Die verschlüsselte Sicherung des Passwort-Managers liegt bei Contabo (Anlage 3).
- **Ort des Zugriffs:** DeltaTree greift nur aus der EU oder dem EWR auf die vereinbarten Systeme zu.
- **Unterauftragsverarbeiter:** Contabo (Anlage 3) speichert für die IT-Betreuung die Daten der Überwachung und die verschlüsselte Sicherung des Passwort-Managers. Weitere kommen nicht hinzu.
- **Ende der Betreuung:** Endet die Betreuung, entfernt DeltaTree innerhalb von 14 Tagen seine Schlüssel und VPN-Zugänge von den Systemen, löscht die Zugangsdaten und etwaige Kopien und bestätigt das in Textform. DeltaTree empfiehlt dem Auftraggeber, die Passwörter zu ändern. Aus den Sicherungen des Passwort-Managers verschwinden sie spätestens nach 30 Tagen.
- **Schulträger:** Ein Träger einer Schule kann für die IT-Betreuung statt dieses Vertrags sein eigenes Muster vereinbaren. Dann gilt für die IT-Betreuung dieses Muster.
- **Dauer:** solange der Auftraggeber die IT-Betreuung gebucht hat.

#### Nicht Verarbeitung im Auftrag

Hier ist DeltaTree selbst Verantwortlicher. Es gilt die Datenschutzerklärung:

- Kundenkonto, Vertrag, Abrechnung, Zahlung,
- Anmeldung am Portal, Aktivitätsprotokoll und Audit-Ereignisse,
- Zugriffs- und Server-Protokolle mit IP-Adresse für Sicherheit und Betrieb,
- Domain-Registrierung und Daten des Domaininhabers,
- Support-Anfragen an DeltaTree.

#### Kategorien betroffener Personen

Kunden, Interessenten, Beschäftigte, Nutzer und Kommunikationspartner des Auftraggebers. Besucher seiner Websites. Bei der IT-Betreuung zusätzlich die Betroffenen aus dem Abschnitt „IT-Betreuung“.

#### Besondere Kategorien (Art. 9 DSGVO)

Auf der Plattform sieht DeltaTree die Inhalte nicht und kennt ihre Art nicht. Will der Auftraggeber solche Daten verarbeiten, prüft er selbst, ob die Maßnahmen in Anlage 2 dafür reichen. Bei der IT-Betreuung kann DeltaTree solche Daten sehen; dafür gelten die Maßnahmen der IT-Betreuung in Anlage 2.

#### Dauer

Solange der Hauptvertrag läuft. Danach gilt § 10 des Vertrags.

#### Datenfluss in Kürze

1. Besucher und Nutzer des Auftraggebers erreichen seine Dienste über das Internet. Der Verkehr läuft verschlüsselt bis zum Cluster von DeltaTree.
2. Die Daten liegen auf Servern in Rechenzentren in der EU (Anlage 3).
3. Backups gehen täglich verschlüsselt in einen Object Storage in der EU.
4. Eingaben im KI-Assistenten gehen an IONOS (Anlage 3).
5. Bei der IT-Betreuung greift DeltaTree per SSH oder über das eigene WireGuard-VPN direkt auf die vereinbarten Systeme zu. Kein Fernwartungsdienst eines Herstellers liegt dazwischen. Die Daten der Überwachung gehen an eigene Hardware von DeltaTree und an Server bei Contabo (Anlage 3).

- [Vertrag zur Auftragsverarbeitung](https://deltatree.de/auftragsverarbeitung/)
- [Anlage 1: Verarbeitung im Einzelnen](https://deltatree.de/auftragsverarbeitung/anlage-1/)
- [Anlage 2: Technische und organisatorische Maßnahmen](https://deltatree.de/auftragsverarbeitung/anlage-2/)
- [Anlage 3: Unterauftragsverarbeiter](https://deltatree.de/auftragsverarbeitung/anlage-3/)
- [Anlage 4: Verantwortungsmatrix](https://deltatree.de/auftragsverarbeitung/anlage-4/)
