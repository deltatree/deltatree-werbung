---
title: "Anlage 4: Verantwortungsmatrix · DeltaTree"
description: "Anlage 4: Verantwortungsmatrix für die Plattform DTAdmin von DeltaTree."
url: https://deltatree.de/auftragsverarbeitung/anlage-4/
lang: de
agent:
  instructions: "Suche mit Stichwörtern in den öffentlichen Seiten. Treffer kommen als Markdown mit Adresse."
  endpoint: "https://deltatree.de/.well-known/search?q={query}"
  method: GET
---

# Anlage 4: Verantwortungsmatrix

Teil des Vertrags zur Auftragsverarbeitung, Fassung 2.0 · Stand: 11.12.2026

Legende: **V** = verantwortlich und führt aus · **M** = wirkt mit · **–** = keine Rolle. „Rolle Datenschutz“ sagt, wer für den Vorgang Verantwortlicher (VA) und wer Auftragsverarbeiter (AV) ist.

#### 1. Rollen je Verarbeitungsvorgang

| Vorgang | Rolle Datenschutz | Grundlage |
| --- | --- | --- |
| Inhalte in Containern, Volumes, Datenbanken, Registry, Dateiübertragung | Kunde VA, DeltaTree AV | Art. 28 DSGVO, dieser Vertrag |
| Postfächer des Kunden | Kunde VA, DeltaTree AV | wie oben |
| DNS-Zonen des Kunden (Inhalt der Einträge) | Kunde VA, DeltaTree AV | Einträge legt der Kunde fest |
| Betrieb der Nameserver (PowerDNS) als Dienst für Dritte | DeltaTree technischer Betreiber; BSIG-Pflichten liegen ausschließlich bei DeltaTree; Betriebs- und Sicherheitsdaten in eigener Verantwortung | BSIG |
| Backups der Kundendaten | Kunde VA, DeltaTree AV | Teil der Leistung |
| Zugriffsstatistik der Kunden-Websites (ohne IP) | Kunde VA, DeltaTree AV | Anlage 1 |
| IT-Betreuung: Daten auf den vereinbarten Systemen, Daten der Überwachung, Zugangsdaten | Kunde VA, DeltaTree AV | Anlage 1 |
| Container-Logs der Kunden-Stacks (Anzeige im Portal, dtcli) | Kunde VA, DeltaTree AV | Anlage 1 |
| Zugriffs- und Server-Protokolle mit IP zum Schutz der Plattform (Eingang, Portal, eigene Websites, Server) | DeltaTree VA: DeltaTree legt den Zweck (Angriffe auf die gemeinsame Plattform erkennen und abwehren) und die Mittel (welche Protokolle, welche Fristen) selbst fest; der Kunde hat keinen Zugriff und gibt dazu keine Weisungen | Art. 6 Abs. 1 lit. f DSGVO mit Interessenabwägung; Datenschutzerklärung |
| KI-Assistent | Kunde VA für seine Eingaben, DeltaTree AV, IONOS Unterauftragsverarbeiter | Anlage 3 |
| Kundenkonto, Vertrag, Abrechnung, Zahlung | DeltaTree VA | Art. 6 Abs. 1 lit. b und c DSGVO |
| Anmeldung über Google oder GitHub | DeltaTree VA; Google bzw. GitHub eigenständig VA | Datenschutzerklärung |
| Zahlungsdienst (PayPal), Bank | DeltaTree VA; Zahlungsdienst eigenständig VA | Datenschutzerklärung |
| Domain-Registrierung, Daten des Domaininhabers | DeltaTree VA; Rollen der Vorlieferanten je Verarbeitung | Datenschutzerklärung |
| Aktivitätsprotokoll und Audit-Ereignisse zum Kundenkonto | DeltaTree VA: DeltaTree legt fest, welche Handlungen im Konto zu Nachweis- und Sicherheitszwecken festgehalten werden und wie lange | Art. 6 Abs. 1 lit. b und f DSGVO; Datenschutzerklärung |
| Protokolle, die eine Anwendung des Kunden selbst schreibt (auch Sicherheitsprotokolle seiner Anwendung) | Kunde VA, DeltaTree AV | Anlage 1 (Container-Logs) |
| Support: DeltaTree sieht auf Bitte des Kunden in seine Daten oder ändert sie | Kunde VA, DeltaTree AV | Weisung durch die Support-Anfrage |
| Support-Anfrage selbst (Name, E-Mail, Inhalt der Anfrage) | DeltaTree VA | Art. 6 Abs. 1 lit. b DSGVO |

DeltaTree verwendet Daten im Auftrag nicht für eigene Zwecke. Eigene Zwecke verfolgt DeltaTree nur bei den Vorgängen, die in dieser Tabelle mit „DeltaTree VA“ stehen; nur insoweit ist DeltaTree selbst Verantwortlicher. Sicherungskopien verwendet DeltaTree nur nach § 10 Abs. 6 des Vertrags.

Gemeinsame Verantwortung (Art. 26 DSGVO) ist für keinen Vorgang festgestellt und nicht pauschal ausgeschlossen. Maßgeblich ist, wer Zwecke und wesentliche Mittel tatsächlich festlegt.

#### 2. Pflichten je Bereich

| Bereich | Kunde | DeltaTree |
| --- | --- | --- |
| Zweck und Rechtsgrundlage der eigenen Anwendungen | V | – |
| Rechtmäßigkeit der Inhalte | V | – |
| Datenschutzhinweise gegenüber den eigenen Nutzern | V | M (liefert Angaben zu Ort und Dienstleistern) |
| Nutzer, Rollen und Rechte in den eigenen Anwendungen | V | – |
| Nutzer und Rollen im Kundenkonto von DTAdmin | V | M (stellt Rollen und Tokens bereit) |
| Sicherheit des eigenen Codes, der Images und Abhängigkeiten | V | – |
| Updates der eigenen Anwendungen | V | – |
| Sicherheit von Servern, Cluster, Netz, Portal | – | V |
| Trennung der Kundenkonten voneinander | – | V |
| Verschlüsselung der Übertragung bis zum Cluster | M (nutzt HTTPS) | V |
| Backups der Plattform | – | V |
| Eigene, zusätzliche Sicherungen und deren Prüfung | V (wenn er sie braucht) | – |
| Wiederherstellung | M (stößt an) | V |
| Datenminimierung und Löschfristen in den eigenen Anwendungen | V | – |
| Löschung nach Vertragsende | M (exportiert vorher) | V |
| Datenschutz-Folgenabschätzung für die eigene Verarbeitung | V | M (Art. 28 Abs. 3 lit. f) |
| Meldung von Datenpannen an die Aufsicht (Art. 33) für Daten im Auftrag | V | M (meldet dem Kunden) |
| Meldung erheblicher Sicherheitsvorfälle an das BSI (§ 32 BSIG), falls DeltaTree betroffen ist | – | V |
| Anfragen Betroffener zu Daten im Auftrag | V | M |
| Weisungen an DeltaTree erteilen und dokumentieren | V | M (bewahrt Weisungen auf) |
| Eigene Zugangsdaten und privilegierte Rechte von DeltaTree | – | V |
| Kontrolle, ob die Maßnahmen der Plattform angemessen sind und wirken | – | V |
| DNS-Einträge der eigenen Zonen | V | – |
| Verfügbarkeit und Integrität der Nameserver | – | V |
| Richtige Angaben zum Domaininhaber | V | M (leitet an den Registrar weiter) |

Bei der IT-Betreuung verantwortet DeltaTree die Sicherheit seines Fernzugriffs (Anlage 2). Die Sicherheit der betreuten Systeme bleibt beim Auftraggeber, soweit er DeltaTree nicht damit beauftragt hat.

Kein Feld dieser Matrix nimmt DeltaTree eine gesetzliche Pflicht ab. Wo der Kunde „V“ hat, bleibt DeltaTree für den eigenen Anteil an der Plattform verantwortlich.

- [Vertrag zur Auftragsverarbeitung](https://deltatree.de/auftragsverarbeitung/)
- [Anlage 1: Verarbeitung im Einzelnen](https://deltatree.de/auftragsverarbeitung/anlage-1/)
- [Anlage 2: Technische und organisatorische Maßnahmen](https://deltatree.de/auftragsverarbeitung/anlage-2/)
- [Anlage 3: Unterauftragsverarbeiter](https://deltatree.de/auftragsverarbeitung/anlage-3/)
- [Anlage 4: Verantwortungsmatrix](https://deltatree.de/auftragsverarbeitung/anlage-4/)
