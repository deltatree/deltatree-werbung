---
title: "DTAdmin für Plattform-Teams – viele Teams, mehrere Cluster"
description: "Für große Teams und Plattform-Betreiber: mehrere Cluster mit Failover, Rollen und API-Tokens, CLI und API, Helm-Import und private Registry. Betrieben in Rechenzentren in der EU."
url: https://deltatree.de/plattform/
lang: de
agent:
  instructions: "Suche mit Stichwörtern in den öffentlichen Seiten. Treffer kommen als Markdown mit Adresse."
  endpoint: "https://deltatree.de/.well-known/search?q={query}"
  method: GET
---

Für große Teams und Plattform-Betreiber

# Viele Teams, mehrere Cluster, eine Plattform.

Wenn dutzende Anwendungen auf mehreren Kubernetes-Clustern laufen, braucht jedes Team eigene Rechte und eine Pipeline, die ohne Klicks deployt. DTAdmin läuft auf mehreren Clustern. Du wählst, wo deine Stacks laufen, mit Failover. Deine Teams arbeiten in der Oberfläche, Pipelines und deine KI über API und dtcli. Die Server stehen in Rechenzentren in der EU.

[Gespräch vereinbaren](mailto:info@deltatree.de?subject=Gespr%C3%A4ch%20Plattform-Team) [Auftragsverarbeitung lesen](https://deltatree.de/auftragsverarbeitung/)

Für den Betrieb im Großen

## Was Plattform-Teams brauchen.

**Mehrere Cluster** Standort je Stack wählen, mit Failover

**Zwei Rollen** Eigentümer und Nutzer. Anmelden mit E-Mail und Passwort, per Anmeldelink, mit Google oder GitHub

**API-Tokens** Eigene Zugänge für Pipelines und KI, mit Rechten und Domain-Bereich

**CLI & API** dtcli und API für CI/CD

**Helm-Import** Charts importieren, Deployments werden zum Stack

**Private Registry** Eigene OCI-Container-Registry

**Isolation** Eigene Kubernetes-Namespaces je Konto, eingehender Verkehr gesperrt

**Logs & Aktivität** Live-Logs und ein Aktivitätsprotokoll wichtiger Aktionen, 30 Tage aufbewahrt

Sicherheit & Datenschutz

## Was die Plattform heute tut.

Deine Rechtsabteilung fragt danach. Hier steht, was technisch umgesetzt ist. Die rechtlichen Zusagen regelt die [Vereinbarung zur Auftragsverarbeitung](https://deltatree.de/auftragsverarbeitung/).

| Thema | Stand heute |
| --- | --- |
| Standort | Server in Rechenzentren in der EU |
| Verschlüsselung | HTTPS mit TLS 1.2 oder höher. Umgebungsvariablen der Anwendungen mit AES-256-GCM, Sicherungen mit AES-256 |
| Zugriff | Zwei Rollen (Eigentümer, Nutzer), API-Tokens mit Rechten und Domain-Bereich, Anmelden mit E-Mail und Passwort, per Anmeldelink, mit Google oder GitHub |
| Nachvollziehbarkeit | Aktivitätsprotokoll wichtiger Aktionen, 30 Tage aufbewahrt |
| Backups | Täglich, verschlüsselt. Jeder Stand höchstens 100 Tage, je Stack kürzer wählbar (bestehende Verträge: 14 Tages-, 8 Wochen- und 6 Monatsstände bis zur ausdrücklichen Zustimmung zu den neuen AGB). Postfächer und die Datenbank des Portals werden bis zur Umstellung auf getrennte Sicherungen für alle Verträge nach der bisherigen Regel gesichert. Dateien im Portal herunterladen, ganze Stacks per API oder auf Anfrage wiederherstellen |
| Isolation | Kubernetes-Namespaces und NetworkPolicies |
| Verfügbarkeit | Wir streben 99,5 % im Jahresmittel an (AGB § 5). |

## Passt DTAdmin zu eurer Plattform?

Schreib uns, wie viele Teams und Cluster ihr habt. Wir klären Ressourcen, Abrechnung und Umzug in einem Gespräch.

[Gespräch vereinbaren](mailto:info@deltatree.de?subject=Gespr%C3%A4ch%20Plattform-Team)
