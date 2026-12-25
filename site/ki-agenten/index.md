---
title: "DeltaTree für KI-Agenten und Entwickler – Schnittstellen"
description: "Schnittstellen von DeltaTree für KI-Agenten: öffentliche Auskunft über MCP und A2A, Suche, Markdown je Seite, dazu API, API-Token und Kommandozeile dtcli für das eigene Konto."
url: https://deltatree.de/ki-agenten/
lang: de
agent:
  instructions: "Suche mit Stichwörtern in den öffentlichen Seiten. Treffer kommen als Markdown mit Adresse."
  endpoint: "https://deltatree.de/.well-known/search?q={query}"
  method: GET
---

# Für KI-Agenten und Entwickler

Hier steht, wie ein Programm oder eine KI mit DeltaTree arbeitet. Es gibt zwei Wege: die **öffentliche Auskunft** ohne Anmeldung und den **Zugang zum eigenen Konto** mit API-Token.

## Öffentliche Auskunft auf deltatree.de

- **MCP** (Schnittstelle für KI-Werkzeuge): `https://deltatree.de/mcp`. Suche, Seiten lesen, Preise nennen, Pakete ausrechnen. Nur lesend, ohne Anmeldung.
- **API:** dieselben Auskünfte mit einfachem Aufruf, etwa [/api/v1/prices?type=hosting](https://deltatree.de/api/v1/prices?type=hosting). Beschreibung: [openapi.json](https://deltatree.de/openapi.json)
- **A2A** (Agenten sprechen mit Agenten): [Agentenkarte](https://deltatree.de/.well-known/agent-card.json). Dieselben Auskünfte, mit Anmeldung auch ein Merkzettel für 24 Stunden.
- **Anmeldung für Agenten** ohne Personendaten: [auth.md](https://deltatree.de/auth.md)
- **Suche:** `https://deltatree.de/.well-known/search?q=domain`
- **Text statt HTML:** Jede Seite gibt es als Markdown, mit `Accept: text/markdown` oder angehängtem `index.md`. Übersicht: [llms.txt](https://deltatree.de/llms.txt)

## Schnellstart

```
curl -s https://deltatree.de/mcp -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"list_prices","arguments":{"type":"hosting"}}}'
```

## Dein eigenes Konto steuern

1. [Konto anlegen](https://dtadmin-frontend.capps.dtcloud.de/register) und ein Paket wählen, ab 0,99 € im Monat.
2. Im Portal ein **API-Token** mit genau den nötigen Rechten erstellen.
3. Das Token deiner KI oder deinem Skript geben. Beide nutzen die API oder die Kommandozeile [dtcli](https://dtadmin-frontend.capps.dtcloud.de/cli).

Beschrieben ist beides im [Entwicklerhandbuch](https://dtadmin-frontend.capps.dtcloud.de/developer-guide). Ein Testsystem ohne Konto gibt es nicht. Zum Ausprobieren reicht das kleinste Paket.

## Was die Auskunft nicht kann

Sie bestellt nichts, sie sieht keine Kundendaten und sie speichert keine Fragen.
