---
title: "Wechsel vom klassischen Webhosting zu DTAdmin in 3 Schritten"
description: "So ziehst du vom klassischen Webhosting zu DTAdmin um: App bereitstellen, Domain umziehen mit kostenlosem KK-Antrag, DNS und Mail umstellen. Mit Vergleich und Hilfe per Live-Demo."
url: https://deltatree.de/wechsel/
lang: de
agent:
  instructions: "Suche mit Stichwörtern in den öffentlichen Seiten. Treffer kommen als Markdown mit Adresse."
  endpoint: "https://deltatree.de/.well-known/search?q={query}"
  method: GET
---

Wechsel

# Vom klassischen Hosting zu DTAdmin in drei Schritten.

Du hast eine Website oder App bei einem klassischen Hoster, mit FTP und Hosting-Panel. So ziehst du zu DTAdmin um.

Vergleich

## Was sich für dich ändert.

| Thema | Klassisches Webhosting | DTAdmin |
| --- | --- | --- |
| Bereitstellung | Dateien per FTP hochladen | Dateien weiter per FTPS (FTP über TLS) in Ordner, die dein Container nutzt. Oder Quellcode und OCI-Image, DTAdmin baut mit Nixpacks |
| Zugang per SSH | SSH-Zugang zum Webspace | SSH und SFTP nativ (Port 2222). Dazu ein Terminal in deinen Container: im Browser oder mit dtcli |
| Laufzeit-Versionen | PHP-Version von Hand im Panel wählen | DTAdmin erkennt die Sprache automatisch |
| Grenzen | Tarife mit festen Limits für Speicher und Mailboxen | Pläne mit klar benannter Leistung: Speicher, RAM und CPU |
| Wachstum | Mehr Last heißt Tarifwechsel | Horizontal skalieren per API, bis 10 Instanzen |
| Wartung | Updates von Hand, App-Installer | Auto-Updates, Healthchecks, Auto-Restart |

Leitfaden

## Der Umzug in drei Schritten.

1.

### App bereitstellen

Lade deinen Quellcode hoch oder gib ein OCI-Image an. DTAdmin erkennt die Sprache und baut. Datenbanken legst du mit einem Klick an, oder deine KI legt sie an.

2.

### Domain umziehen

Schreib uns, welche Domain zu uns umziehen soll. Den KK-Antrag bearbeiten wir kostenlos. Oder du bestellst eine neue Domain im Portal.

3.

### DNS und Mail umstellen

Trag A-, MX- und TXT-Einträge in der Oberfläche ein und lege deine IMAP-Mailboxen an. Oder deine KI erledigt das über die API. Das SSL-Zertifikat kommt automatisch.

## Du willst den Umzug erst sehen?

Wir zeigen dir DTAdmin in einer persönlichen Live-Demo und beantworten deine Fragen zum Umzug.

[Live-Demo anfragen](mailto:info@deltatree.de?subject=Live-Demo%20anfragen)
