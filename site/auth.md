# auth.md

Du bist ein KI-Agent. Hier steht, wie du dich bei **DeltaTree** anmeldest. Es braucht keinen Menschen, keine E-Mail-Adresse und kein Geld.

## Entdecken (Discover): Brauchst du eine Anmeldung?

Zum Lesen nicht. Seiten, Suche, `https://deltatree.de/mcp` und Fragen an `https://deltatree.de/a2a` sind offen.

Melde dich nur an, wenn du einen **Merkzettel** mit Paketen anlegen und später fortsetzen willst. Ein Merkzettel ist keine Bestellung.
Bestellen kann nur ein Mensch im Portal.

## Art wählen (Pick a method)

Es gibt nur eine Art: `anonymous`. Kein Mensch muss etwas bestätigen, darum entfällt der Schritt „Claim“.

## So geht es (Register, Exchange, Use)

1. Anmelden: `POST https://deltatree.de/agent/identity` mit `Content-Type: application/json` und `{"type":"anonymous"}`.
   Die Antwort enthält `identity_assertion`. Bewahre sie auf, sie gilt 24 Stunden.
2. Zugang holen: `POST https://deltatree.de/oauth2/token` als Formular mit
   `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer` und `assertion=<identity_assertion>`.
   Die Antwort enthält `access_token`, es gilt eine Stunde. Verlängern: `grant_type=refresh_token` und das einmal gültige `refresh_token`.
3. Benutzen: `Authorization: Bearer <access_token>` bei Aufrufen von `https://deltatree.de/a2a`.

## Abmelden (Revocation)

`POST https://deltatree.de/oauth2/revoke` als Formular mit `token=<access_token>` oder `token=<identity_assertion>`.
Mit der `identity_assertion` verschwinden sofort auch alle Merkzettel.

Rechte: `tasks:read` (Merkzettel lesen) und `tasks:write` (anlegen und abbrechen).

## Was gespeichert wird

Nur Paketnamen, Mengen, Zeitpunkt, der Stand (offen oder abgebrochen) und zufällige Kennungen deiner Anmeldung. Deine Fragen werden nicht gespeichert. Schicke keine Angaben über Personen.
Alles liegt nur im Arbeitsspeicher und verschwindet nach höchstens 24 Stunden, bei einem Neustart sofort.

## Fehler (Errors) und Grenzen

- `400`: Anfrage unvollständig oder Anmeldung abgelaufen. Hole mit Schritt 2 einen neuen Zugang; klappt das nicht, beginne bei Schritt 1.
- `401`: Zugang fehlt oder ist abgelaufen. Hole mit Schritt 2 einen neuen.

Zu viele Anfragen beantwortet der Server mit `429` und `Retry-After`. Je Anmeldung gibt es höchstens 20 Merkzettel und fünf gültige Zugänge; der älteste weicht.
