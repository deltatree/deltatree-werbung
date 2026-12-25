---
title: "DTAdmin für Entwickler – Code pushen, wir betreiben ihn"
description: "Für Entwickler und kleine Teams: DTAdmin baut deinen Code mit Nixpacks, rollt ihn auf Kubernetes aus und liefert Domains, Mail und Datenbanken dazu. Hosting in der EU."
url: https://deltatree.de/entwickler/
lang: de
agent:
  instructions: "Suche mit Stichwörtern in den öffentlichen Seiten. Treffer kommen als Markdown mit Adresse."
  endpoint: "https://deltatree.de/.well-known/search?q={query}"
  method: GET
---

Für Entwickler und kleine Teams

# Code pushen. DTAdmin baut und betreibt ihn.

Du gibst Quellcode, ein OCI-Image, YAML, Compose oder ein Helm-Chart. DTAdmin erkennt die Sprache, baut mit Nixpacks und rollt auf Kubernetes aus. Domain-Einträge, Postfächer und Datenbanken legt deine KI mit einem API-Token gleich mit an, und DTAdmin betreibt sie. Du kannst alles auch selbst in der Oberfläche erledigen.

[Preise ansehen](https://deltatree.de/preise/) [Umzug in 3 Schritten](https://deltatree.de/wechsel/)

So läuft ein Deploy

## Vom Repository zur HTTPS-Adresse.

1.

### Projekt angeben

Quellcode, OCI-Image, YAML, Compose oder Helm-Chart. Ein Dockerfile brauchst du nicht.

2.

### DTAdmin baut

Die Sprache wird erkannt, Nixpacks baut das Image und legt es in deiner privaten Registry ab.

3.

### Kubernetes rollt aus

Healthchecks, Auto-Restart und ein SSL-Zertifikat von Let's Encrypt sind dabei.

Was du dazu bekommst

## Alles, was deine App drumherum braucht.

**Managed Datenbanken** PostgreSQL, MySQL, MariaDB, MongoDB; Redis als Container

**Domains & DNS** Im Portal bestellen, alle Einträge inkl. DKIM

**E-Mail & IMAP** Mailboxen und Aliase

**FTPS, SSH & SFTP** Dateien per FTPS (FTP über TLS), SSH und SFTP auf Port 2222, dazu ein Terminal in deinen Container

**Live-Logs & Metriken** Pods, CPU/RAM, Neustarts

**CLI & API** dtcli für deine CI/CD-Pipeline, die API für deine KI: [Leitfaden für KIs](https://dtadmin-frontend.capps.dtcloud.de/developer-guide)

**Tägliche Backups** Bis zu 100 Tage zurück. Dateien im Portal herunterladen, ganze Stacks per API wiederherstellen

**S3-Speicher** Eigener S3-kompatibler Bucket, nur für dein Konto. Mit einem Klick an einen Stack anbinden, 10 GB für 0,50 € im Monat

**AI-Assistent** Hilft im Dashboard bei Konfiguration und Fehlersuche

## Kommst du von einem klassischen Hoster?

Der Leitfaden zeigt dir den Umzug Schritt für Schritt. Den KK-Antrag für den Domain-Umzug bearbeiten wir kostenlos.

[Zum Wechsel-Leitfaden](https://deltatree.de/wechsel/)
