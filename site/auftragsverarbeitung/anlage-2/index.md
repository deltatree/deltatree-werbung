---
title: "Anlage 2: Technische und organisatorische Maßnahmen · DeltaTree"
description: "Anlage 2: Technische und organisatorische Maßnahmen für die Plattform DTAdmin von DeltaTree."
url: https://deltatree.de/auftragsverarbeitung/anlage-2/
lang: de
agent:
  instructions: "Suche mit Stichwörtern in den öffentlichen Seiten. Treffer kommen als Markdown mit Adresse."
  endpoint: "https://deltatree.de/.well-known/search?q={query}"
  method: GET
---

# Anlage 2: Technische und organisatorische Maßnahmen

Teil des Vertrags zur Auftragsverarbeitung, Fassung 2.0 · Stand: 11.12.2026

Zugesagt sind die Maßnahmen, die in dieser Anlage als „in Betrieb“ stehen. Geplante Maßnahmen sind keine Zusage. Sobald eine neue Maßnahme wirkt, nimmt DeltaTree sie mit einer neuen Fassung auf (§ 12 Abs. 3 des Vertrags).

#### In Betrieb (zugesagt)

##### Vertraulichkeit

- Server bei externen Hosting-Dienstleistern in Rechenzentren in der EU (Anlage 3). Den Zutritt zu den Rechenzentren regeln diese Dienstleister.
- Anmeldung an den Servern nur mit SSH-Schlüssel, Anmeldung mit Passwort ist abgeschaltet. Wiederholte Fehlversuche sperrt fail2ban.
- Jedes Kundenkonto bekommt eigene Kubernetes-Namespaces. Eingehender Verkehr zwischen Kundenkonten ist standardmäßig gesperrt. Von außen sind die Container der Kunden nur über den Eingang (Traefik) erreichbar.
- Kennwörter für das Kundenportal werden nur als BCrypt-Hash (Kostenfaktor 12) gespeichert, API-Tokens nur als SHA-256-Hash.
- API-Tokens erhalten einzeln wählbare Rechte.
- Gespeicherte Geheimnisse der Anwendungen (Umgebungsvariablen, Cluster-Zugänge) werden mit AES-256-GCM verschlüsselt.
- Kubernetes-Secrets sind im Speicher der Cluster (etcd) verschlüsselt.

##### Integrität

- Die Zugänge für Kunden (Portal, Websites, Dateiübertragung) sind nur verschlüsselt erreichbar: HTTPS mit TLS 1.2 oder 1.3 (HTTP leitet auf HTTPS um), FTPS mit Pflicht zu TLS 1.2, SFTP über SSH.
- Tests, Lint, Migrations-Prüfung und Secret-Scan laufen automatisch bei jedem Pull Request.

##### Verfügbarkeit und Belastbarkeit

- Tägliche Backups der Plattform mit restic, verschlüsselt mit AES-256 (AES-256 im Counter-Modus mit Poly1305-AES). Jeder Sicherungsstand wird höchstens 100 Tage aufbewahrt, je Stack auf Wunsch kürzer. Ausgenommen ist bis zur Umstellung auf getrennte Sicherungen die Sicherung der Plattform-Datenbank (Konto-, Vertrags- und Abrechnungsdaten, Verlauf des KI-Assistenten); für sie gilt bei allen Verträgen die bisherige Regel. Gilt für einen Vertrag nach AGB § 5 noch die bisherige Regel, sind es bis zur ausdrücklichen Zustimmung des Auftraggebers zur neuen AGB-Fassung 14 Tages-, 8 Wochen- und 6 Monatsstände. Ziel ist ein Object Storage in der EU. Postfächer sind darin nicht enthalten.
- Die Mail-Plattform sichert ihre Datenbank und die Postfach-Inhalte jede Nacht gesondert, verschlüsselt mit AES-256, im Object Storage von Contabo in der EU (Anlage 3). Bis zur Umstellung auf getrennte Sicherungen je Domain gilt für sie bei allen Verträgen die bisherige Regel: 14 Tages-, 8 Wochen- und 6 Monatsstände. Gelöschte Daten verschwinden aus diesen Sicherungen, sobald der letzte Stand ausläuft, der sie enthält. Die Sicherungen dienen nur der Wiederherstellung.
- Die beiden Nameserver laufen bei zwei verschiedenen Anbietern (Contabo, 1blu).

##### Überprüfung (Art. 32 Abs. 1 lit. d DSGVO)

- DeltaTree überprüft die technischen und organisatorischen Maßnahmen mindestens einmal innerhalb von drei Monaten. Die erste dokumentierte Prüfung erfolgt spätestens drei Monate nach erstmaliger verbindlicher Anwendung dieser Anlage. Zusätzlich werden die Maßnahmen bei wesentlichen Änderungen oder geänderter Risikolage überprüft.

##### Löschung

- Container-Logs der Kunden werden nach höchstens 30 Tagen gelöscht. Ältere Dateifassungen im Spiegel-Archiv werden nach höchstens 100 Tagen gelöscht, bei Verträgen mit der bisherigen Regel nach AGB § 5 nach höchstens 184 Tagen. Das Spiegel-Archiv gehört zu den Sicherungen nach § 10 Abs. 5 des Vertrags; nach Vertragsende bleiben dort keine Daten ohne Frist.
- Für jede eingegangene E-Mail führt die Mail-Plattform einen Eintrag zur Verwaltung. Dessen Kopie des Inhalts wird nach höchstens 30 Tagen geleert, der Eintrag mit Absender, Empfänger und Betreff nach höchstens 90 Tagen gelöscht. Die E-Mails im Postfach selbst bleiben, bis der Auftraggeber sie löscht.
- Die Löschung nach Vertragsende läuft in festen Teilen, von den Daten im Kundenkonto bis zu den Sicherungen. Ein Teil gilt erst als gelöscht, wenn ein technischer Nachweis vorliegt. Solange ein Teil fehlt oder fehlschlägt, zeigt das Verfahren keinen Erfolg. Die Löschfrist und offene Löschaufträge überwacht die Software täglich und warnt vor Ablauf der Frist; bleibt diese Überwachung selbst aus, schlägt ein Alarm an.
- Einzelne Teile bestätigt ein Mensch nach einer technischen Vorprüfung. Die Bestätigung ist erst möglich, wenn die Prüfung keine Reste mehr findet. Verantwortlich ist der Inhaber. Jede Bestätigung wird mit Person, Zeit und technischem Nachweis manipulationsnachweisbar gespeichert.
- Rechnungen und Buchungsunterlagen, die DeltaTree gesetzlich aufbewahren muss, werden vor der Löschung in ein getrenntes Archiv übernommen und nicht mitgelöscht (§ 10 Abs. 8 des Vertrags).
- Wiederhergestellte Daten bleiben gesperrt, bis ein Abgleich mit dem Löschregister abgeschlossen ist. Bereits löschpflichtige Daten werden entfernt oder bis dahin gesperrt. Das Ergebnis wird mit Zeit und verantwortlicher Person dokumentiert; erst danach werden die Daten freigegeben. Tauchen gelöschte Daten dennoch im Betrieb wieder auf, erkennt der Abgleich das und löscht sie erneut.
- Container-Abbilder des Auftraggebers werden bei der Löschung aus beiden Registries entfernt. Danach sind sie über keinen Namen mehr erreichbar. Den belegten Speicher gibt eine wöchentliche Speicherbereinigung frei. Bis dahin liegen die Restdaten zugriffsgeschützt auf dem Server der Registry.
- Löschung nach Vertragsende: siehe § 10 des Vertrags.

##### IT-Betreuung

Gilt nur, wenn der Auftraggeber IT-Betreuung gebucht hat.

- Fernzugriff auf die vereinbarten Systeme nur über eigene Wege von DeltaTree: SSH oder das eigene WireGuard-VPN. Kein Fernwartungsdienst eines Herstellers liegt dazwischen.
- Die SSH-Anmeldung an den vereinbarten Systemen geht nur mit einem Schlüssel, der an einen Sicherheitsschlüssel (Hardware) gebunden ist, Typ ed25519-sk.
- Für das eigene WireGuard-VPN nutzt DeltaTree einen eigenen Schlüssel. Der WireGuard-Schlüssel liegt nur auf Geräten von DeltaTree mit verschlüsseltem Datenträger.
- Weboberflächen, die DeltaTree über das VPN erreicht (etwa Router, NAS oder Drucker), schützen der WireGuard-Schlüssel und das Passwort aus dem Passwort-Manager, nicht der Sicherheitsschlüssel.
- Die Anmeldung mit Passwort ist abgeschaltet.
- Anmeldungen protokolliert das betreute System selbst. DeltaTree verändert oder löscht diese Protokolle nicht, außer durch die übliche Rotation des Systems.
- Zugangsdaten des Auftraggebers liegen verschlüsselt im selbst betriebenen Passwort-Manager (Vaultwarden). Die Anmeldung daran erfordert eine Zwei-Faktor-Anmeldung.
- Passwort-Manager und VPN-Server laufen auf eigener Hardware in einem abschließbaren Raum in den Räumen von DeltaTree. Die Datenträger dieser Hardware sind verschlüsselt.
- DeltaTree sichert den Passwort-Manager verschlüsselt bei Contabo (Anlage 3). Der Schlüssel der Sicherung liegt nicht bei Contabo.
- DeltaTree legt keine Kopien von Daten der vereinbarten Systeme an. Ausgenommen sind die Daten der Überwachung nach Anlage 1 und Kopien, die für die Fehlerbehebung nötig sind. Diese Kopien löscht DeltaTree, sobald der Fehler behoben ist.
- DeltaTree hält die geleistete Arbeit im Stundennachweis fest und bewahrt ihn für die gesetzliche Frist auf.

- [Vertrag zur Auftragsverarbeitung](https://deltatree.de/auftragsverarbeitung/)
- [Anlage 1: Verarbeitung im Einzelnen](https://deltatree.de/auftragsverarbeitung/anlage-1/)
- [Anlage 2: Technische und organisatorische Maßnahmen](https://deltatree.de/auftragsverarbeitung/anlage-2/)
- [Anlage 3: Unterauftragsverarbeiter](https://deltatree.de/auftragsverarbeitung/anlage-3/)
- [Anlage 4: Verantwortungsmatrix](https://deltatree.de/auftragsverarbeitung/anlage-4/)
