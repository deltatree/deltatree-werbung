---
title: "Anlage 3: Unterauftragsverarbeiter · DeltaTree"
description: "Anlage 3: Unterauftragsverarbeiter für die Plattform DTAdmin von DeltaTree."
url: https://deltatree.de/auftragsverarbeitung/anlage-3/
lang: de
agent:
  instructions: "Suche mit Stichwörtern in den öffentlichen Seiten. Treffer kommen als Markdown mit Adresse."
  endpoint: "https://deltatree.de/.well-known/search?q={query}"
  method: GET
---

# Anlage 3: Unterauftragsverarbeiter

Teil des Vertrags zur Auftragsverarbeitung, Fassung 2.0 · Stand: 11.12.2026

#### A. Unterauftragsverarbeiter (Zugriff auf Daten im Auftrag)

| Dienstleister | Leistung | Daten im Auftrag | Ort | Vertrag mit DeltaTree |
| --- | --- | --- | --- | --- |
| Contabo GmbH, Welfenstraße 22, 81541 München | Server (Cloud VPS, VPS), Object Storage für die Backups, Host von ns1; bei der IT-Betreuung: Server für die Daten der Überwachung und Speicher für die verschlüsselte Sicherung des Passwort-Managers | alle Kundendaten, Backups; bei der IT-Betreuung: Daten der Überwachung, verschlüsselte Sicherung der Zugangsdaten | EU | AVV nach Art. 28 DSGVO je Abo |
| – Unterauftragnehmer von Contabo: Contabo France SAS, 2 rue Taunus, 67630 Lauterbourg | Betrieb des Rechenzentrums | wie oben | Frankreich (EU) | über Contabo |
| 1blu GmbH, Riedemannweg 60, 13627 Berlin | Server für den zweiten Nameserver (ns2) | DNS-Zonen der Kunden | EU (laut 1blu-AVV Anlage 3: Rechenzentren in Deutschland) | individualisierter AVV nach Art. 28 DSGVO mit TOM und Unterauftragnehmerliste; Leistung nur in EU/EWR (§ 2 Abs. 2); Änderungen an Unterauftragnehmern mindestens 14 Tage vorher (§ 7 Abs. 6) |
| – Unterauftragnehmer von 1blu: 1blu business GmbH, Riedemannweg 60, 13627 Berlin | Server- und Netzwerkverwaltung, Kundensupport, IT-Beratung, Domainregistrierung | wie oben | Deutschland | über 1blu |
| – Unterauftragnehmer von 1blu: Greatnet.de GmbH, Riedemannweg 60, 13627 Berlin | Server- und Netzwerkverwaltung, Kundensupport, IT-Beratung | wie oben | Deutschland | über 1blu |
| – Unterauftragnehmer von 1blu: OMCnet Internet Service GmbH, Ernst-Abbe-Straße 10, 25451 Quickborn | Server- und Netzwerkverwaltung, Kundensupport, IT-Beratung, Domainregistrierung | wie oben | Deutschland | über 1blu |
| IONOS Cloud GmbH, Elgendorfer Straße 57, 56410 Montabaur (AI Model Hub) | KI-Modelle für den KI-Assistenten (AI Model Hub) | Eingaben und Antworten im KI-Assistenten | EU; laut IONOS Rechenzentren in Deutschland. IONOS speichert und protokolliert Eingaben und Antworten nicht und nutzt sie nicht zum Training; erfasst werden nur Metadaten (Zeit, Modell, Tokenzahl). Rechenzentren ISO 27001, Dienst im Umfang von BSI C5. | Enterprise-Datenschutzpaket, gilt mit dem Vertrag |

#### B. Eigenständig Verantwortliche und Empfänger (keine Unterauftragsverarbeiter)

Diese Dienste bekommen Daten, aber nicht im Auftrag des Kunden. Für sie gilt die Datenschutzerklärung von DeltaTree.

| Empfänger | Zweck | Rolle |
| --- | --- | --- |
| Domain-Vorlieferanten (Enom, STRATO, IONOS, InterNetX) und die jeweiligen Registries | Registrierung und Verwaltung von Domains | Hier ist DeltaTree selbst Verantwortlicher, nicht Auftragsverarbeiter des Kunden. Die Rollen der Vorlieferanten sind je Verarbeitung bewertet, nicht pauschal. |
| PayPal (Europe) S.à r.l. et Cie, S.C.A. | Zahlung | eigenständig Verantwortlicher |
| Volksbank Kraichgau eG | Zahlungseingang per Überweisung | eigenständig Verantwortlicher |
| Google, GitHub | Anmeldung, wenn der Kunde das wählt | eigenständig Verantwortliche |

E-Mails der Plattform gehen über den eigenen Mail-Server von DeltaTree (Datenschutzerklärung Abschnitt 5). Kein fremder Mailversender.

#### C. Änderungen

Neue oder ersetzte Unterauftragsverarbeiter: § 6 des Vertrags. Eine angekündigte neue Liste steht vorab unter deltatree.de/auftragsverarbeitung/anlage-3/neu/.

- [Vertrag zur Auftragsverarbeitung](https://deltatree.de/auftragsverarbeitung/)
- [Anlage 1: Verarbeitung im Einzelnen](https://deltatree.de/auftragsverarbeitung/anlage-1/)
- [Anlage 2: Technische und organisatorische Maßnahmen](https://deltatree.de/auftragsverarbeitung/anlage-2/)
- [Anlage 3: Unterauftragsverarbeiter](https://deltatree.de/auftragsverarbeitung/anlage-3/)
- [Anlage 4: Verantwortungsmatrix](https://deltatree.de/auftragsverarbeitung/anlage-4/)
