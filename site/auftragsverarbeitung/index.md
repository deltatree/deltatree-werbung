---
title: "Vertrag zur Auftragsverarbeitung · DeltaTree"
description: "Vertrag zur Auftragsverarbeitung für die Plattform DTAdmin von DeltaTree."
url: https://deltatree.de/auftragsverarbeitung/
lang: de
agent:
  instructions: "Suche mit Stichwörtern in den öffentlichen Seiten. Treffer kommen als Markdown mit Adresse."
  endpoint: "https://deltatree.de/.well-known/search?q={query}"
  method: GET
---

# Vertrag zur Auftragsverarbeitung

Der Abschluss im Kundenkonto folgt. Bis dahin schließen Sie diesen Vertrag auf Anfrage an datenschutz@deltatree.de.

Fassung 2.0 · Stand: 11.12.2026

Bestandteile dieses Vertrags (ein Vertragsstand, gemeinsam versioniert):

- dieser Hauptteil,
- Anlage 1: Verarbeitung im Einzelnen,
- Anlage 2: Technische und organisatorische Maßnahmen,
- Anlage 3: Unterauftragsverarbeiter,
- Anlage 4: Verantwortungsmatrix.

zwischen

**dem Kunden** als Verantwortlichem (im Folgenden „Auftraggeber“), so wie er im Kundenkonto von DTAdmin eingetragen ist,

und

**DeltaTree, Inhaber Alexander Widak**, Kapellenstraße 26, 76698 Ubstadt-Weiher, Deutschland, Telefon +49 7253 9212921, E-Mail datenschutz@deltatree.de, als Auftragsverarbeiter (im Folgenden „DeltaTree“).

#### § 1 Gegenstand, Dauer und Abschluss

1. DeltaTree betreibt für den Auftraggeber die Plattform DTAdmin nach den AGB von DeltaTree (Hauptvertrag). Hat der Auftraggeber IT-Betreuung gebucht, betreut DeltaTree außerdem die vereinbarten Systeme des Auftraggebers, vor allem per Fernwartung (§ 2a der AGB). Dabei verarbeitet DeltaTree personenbezogene Daten im Auftrag des Auftraggebers. Was das im Einzelnen ist, steht in Anlage 1.
2. Dieser Vertrag gilt, solange der Hauptvertrag läuft. Die Pflichten zu Löschung und Rückgabe (§ 10) gelten darüber hinaus.
3. Die Parteien schließen diesen Vertrag elektronisch durch ausdrückliche Zustimmung im Kundenkonto (Art. 28 Abs. 9 DSGVO). Vor der Zustimmung zeigt DeltaTree den vollständigen Vertrag mit allen Anlagen. Abschließen darf nur der rechtliche Kontoinhaber oder eine Person, die ihn vertreten darf. Sie erklärt dabei: „Ich bestätige, dass ich berechtigt bin, diesen Vertrag für den angegebenen Vertragspartner abzuschließen.“
4. DeltaTree speichert zum Abschluss manipulationsnachweisbar: Vertragspartner (bei Unternehmen mit Firma), handelnde Person und ihr angemeldetes Benutzerkonto, Kundenkonto, Fassung mit allen Anlagen, SHA-256-Prüfsumme des vollständigen Vertragsdokuments und den Zeitpunkt der Annahme in UTC. Der Auftraggeber kann die für ihn gültige Fassung als PDF und eine Bestätigung des Abschlusses jederzeit im Kundenkonto abrufen.
5. Dieser Vertrag ist nötig, sobald DeltaTree für den Kunden als Auftragsverarbeiter tätig wird, und zwar vor Beginn dieser Verarbeitung. Das betrifft Unternehmen und Privatpersonen, die personenbezogene Daten als Verantwortliche verarbeiten. Privatpersonen, die Daten nur für persönliche oder familiäre Zwecke verarbeiten, brauchen ihn in der Regel nicht (Art. 2 Abs. 2 lit. c DSGVO).

#### § 2 Wer wofür verantwortlich ist

1. **Der Auftraggeber** ist Verantwortlicher für die Daten, die er oder seine Nutzer auf der Plattform ablegen und verarbeiten. Er legt insbesondere fest und verantwortet:

  - Rechtmäßigkeit der Verarbeitung in seinen Anwendungen, Datenbanken und Postfächern,
  - Auswahl und Dokumentation der Rechtsgrundlagen, nötige Einwilligungen,
  - die Datenschutzhinweise gegenüber seinen eigenen Nutzern und Kunden,
  - Zweck und Datenminimierung,
  - Vorgaben für Speicherung, Löschung und Aufbewahrung in seinen Anwendungen,
  - Bearbeitung von Anfragen Betroffener; DeltaTree unterstützt nach § 7,
  - Rechtmäßigkeit der Inhalte, die er hochlädt oder speichert,
  - Sicherheit seiner Anwendungen, Zugangskonten, Tokens und Konfigurationen, auch des Codes und der Container-Images, die er selbst einspielt,
  - zulässige Weisungen an DeltaTree und deren Dokumentation,
  - eine Datenschutz-Folgenabschätzung, wenn seine Verarbeitung eine braucht.
2. **DeltaTree** ist verantwortlich für die Sicherheit der Plattform und der Managementsysteme, die DeltaTree betreibt: Server, Cluster, Trennung der Kunden, Netz, Mailserver, Backups und Portal. Dazu gehören der sichere Betrieb der eigenen DNS-Server, der Schutz der eigenen Zugangsdaten und privilegierten Berechtigungen und die Kontrolle, ob die Maßnahmen der Plattform angemessen sind und wirken. Das regeln Anlage 2 und Anlage 4.
3. Für eigene Zwecke ist DeltaTree selbst Verantwortlicher und nicht Auftragsverarbeiter. Das gilt für Vertrag, Abrechnung, Kundenkonto, Anmeldung, Sicherheit des eigenen Betriebs und für die Domain-Registrierung. Dafür gilt die Datenschutzerklärung von DeltaTree, nicht dieser Vertrag.
4. Diese Aufteilung schränkt keine gesetzliche Pflicht von DeltaTree ein, weder aus der DSGVO noch aus dem BSIG.

#### § 3 Weisungen

1. DeltaTree verarbeitet die Daten nur auf dokumentierte Weisung des Auftraggebers. Das gilt auch für eine Übermittlung in ein Land außerhalb der EU und des EWR (Drittland). Ausnahme: Das Recht der EU oder Deutschlands verpflichtet DeltaTree zu einer Verarbeitung. Dann teilt DeltaTree das vorher mit, außer das Gesetz verbietet die Mitteilung.
2. Weisungen sind der Hauptvertrag, dieser Vertrag und die Einstellungen, die der Auftraggeber im Portal, per Kommandozeile oder per API vornimmt.
3. Weitere Weisungen gibt der Auftraggeber in Textform an datenschutz@deltatree.de. DeltaTree bewahrt sie während der Vertragslaufzeit auf.
4. Hält DeltaTree eine Weisung für rechtswidrig, sagt DeltaTree das dem Auftraggeber unverzüglich. Bis zur Klärung darf DeltaTree die Ausführung aussetzen.

#### § 4 Vertraulichkeit

Alle Personen, die bei DeltaTree Zugang zu den Daten haben, sind zur Vertraulichkeit verpflichtet oder unterliegen einer gesetzlichen Schweigepflicht. DeltaTree sieht sich Inhalte des Auftraggebers nur an, wenn das für Betrieb, Störungsbehebung oder Sicherheit nötig ist oder der Auftraggeber es verlangt.

#### § 5 Sicherheit der Verarbeitung

1. DeltaTree trifft die technischen und organisatorischen Maßnahmen nach Anlage 2 (Art. 32 DSGVO).
2. Zugesagt sind nur Maßnahmen, die in Anlage 2 als „in Betrieb“ stehen. Maßnahmen mit dem Stand „geplant“ sind keine Zusage.
3. DeltaTree darf die Maßnahmen weiterentwickeln. Das Schutzniveau darf dabei nicht sinken.

#### § 6 Unterauftragsverarbeiter

1. Der Auftraggeber erlaubt DeltaTree allgemein, Unterauftragsverarbeiter einzusetzen (Art. 28 Abs. 2 DSGVO). Die beim Vertragsschluss eingesetzten stehen in Anlage 3.
2. Will DeltaTree einen Unterauftragsverarbeiter hinzuziehen oder ersetzen, teilt DeltaTree das in der Regel mindestens 30 Kalendertage vor dem vorgesehenen Wirksamwerden in Textform mit. Die Mitteilung nennt Name und Anschrift, Leistung, verarbeitete Datenkategorien, Ort der Verarbeitung, gegebenenfalls die Übermittlung in ein Drittland mit ihrem Schutzmechanismus und das vorgesehene Datum des Wirksamwerdens. Der Auftraggeber kann vor dem regulären Einsatz innerhalb der Mitteilungsfrist widersprechen. Eine kürzere Frist gilt nur, wenn zwingende Sicherheitsgründe sie erfordern; DeltaTree nennt dann den Grund.
3. DeltaTree informiert den Auftraggeber über mitgeteilte beabsichtigte Änderungen nachgelagerter Unterauftragsverarbeiter unverzüglich, spätestens innerhalb von zwei Werktagen nach Kenntnis. Die Mitteilung enthält die DeltaTree verfügbaren Angaben zur Änderung. Der Auftraggeber kann innerhalb von 14 Kalendertagen nach Zugang aus begründeten datenschutzrechtlichen Gründen widersprechen.
4. DeltaTree wirkt im Rahmen seiner vertraglichen und tatsächlichen Einflussmöglichkeiten darauf hin, dass ein Widerspruch vor Beginn der betreffenden Verarbeitung berücksichtigt werden kann. Ist das wegen einer kurzfristigen Änderung nicht möglich, prüft DeltaTree unverzüglich geeignete Abhilfen, insbesondere eine Einschränkung der betroffenen Verarbeitung, eine andere Leistungserbringung oder die Beendigung der betroffenen Leistung. Das Recht zum Widerspruch und die Rechte aus Art. 28 DSGVO bleiben unberührt. Ein nachträglicher Widerspruch ersetzt nicht die gesetzlich erforderliche wirksame allgemeine Genehmigung und Information über beabsichtigte Änderungen.
5. Kann ein berechtigter Widerspruch nicht aufgelöst werden, darf der Auftraggeber die betroffene Leistung außerordentlich beenden. Vorausbezahltes Entgelt für nicht erbrachte Leistungen erstattet DeltaTree anteilig.
6. DeltaTree erlegt jedem Unterauftragsverarbeiter dieselben Datenschutzpflichten auf, die in diesem Vertrag stehen, mindestens die nach Art. 28 Abs. 3 und 4 DSGVO. Auf Verlangen legt DeltaTree dessen Vertrag vor; Geschäftsgeheimnisse dürfen geschwärzt sein.
7. Verarbeitet ein Unterauftragsverarbeiter Daten im Auftrag in einem Drittland, setzt DeltaTree ihn nur ein, wenn die Voraussetzungen der Art. 44 ff. DSGVO erfüllt sind. Die Grundlage der Übermittlung steht dann in Anlage 3.
8. DeltaTree bleibt dem Auftraggeber für seine Unterauftragsverarbeiter verantwortlich. Erfüllt ein Unterauftragsverarbeiter seine Datenschutzpflichten nicht, haftet DeltaTree dem Auftraggeber dafür (Art. 28 Abs. 4 Satz 2 DSGVO).

#### § 7 Unterstützung des Auftraggebers

1. **Rechte der Betroffenen:** DeltaTree unterstützt den Auftraggeber bei Anfragen zu Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch. Vieles erledigt der Auftraggeber selbst im Portal. Erreicht eine solche Anfrage DeltaTree direkt, leitet DeltaTree sie unverzüglich weiter.
2. **Datenpannen:** DeltaTree informiert den Auftraggeber unverzüglich, nachdem DeltaTree von einer Verletzung des Schutzes personenbezogener Daten erfahren hat, die seine Verarbeitung im Auftrag betrifft. Das gilt auch für Pannen, die ein Unterauftragsverarbeiter DeltaTree meldet. Die Information enthält, soweit bekannt, die Angaben nach Art. 33 Abs. 3 DSGVO. Eine erste Information darf unvollständig sein; DeltaTree ergänzt sie schrittweise. Die Meldung an die Aufsichtsbehörde und die Benachrichtigung Betroffener bleiben Pflicht des Auftraggebers; DeltaTree unterstützt ihn dabei nach Absatz 3.
3. DeltaTree unterstützt den Auftraggeber bei Sicherheit der Verarbeitung, Meldung an die Aufsichtsbehörde, Benachrichtigung Betroffener, Datenschutz-Folgenabschätzung und vorheriger Konsultation (Art. 32 bis 36 DSGVO), soweit es dafür auf Informationen von DeltaTree ankommt.
4. **Kosten:** Die gesetzlich erforderliche Unterstützung im üblichen Umfang ist im Entgelt des Hauptvertrags enthalten. Dazu gehören normale Auskünfte und vorhandene Dokumentation, Unterstützung bei Rechten Betroffener, gesetzlich vorgeschriebene Benachrichtigungen und elektronische Nachweise nach § 8. Für außergewöhnliche, kundenspezifische Zusatzleistungen kann DeltaTree eine angemessene Vergütung verlangen. Voraussetzung ist, dass DeltaTree die Kosten vorher nennt und der Auftraggeber die Leistung gesondert beauftragt. Das gesetzliche Kontroll- und Unterstützungsrecht schränkt das nicht ein.

#### § 7a Mitwirkung des Auftraggebers

1. Der Auftraggeber hält seine Kontaktdaten im Kundenkonto aktuell, damit Meldungen nach § 6 und § 7 ihn erreichen.
2. Bemerkt der Auftraggeber Fehler oder Unregelmäßigkeiten bei der Verarbeitung, sagt er das DeltaTree unverzüglich.
3. Der Auftraggeber exportiert seine Daten vor der Löschung nach § 10 Abs. 4, wenn er sie behalten will. Zu zusätzlichen eigenen Sicherungen siehe § 9 der AGB.
4. Bei Kontrollen nach § 8 benennt der Auftraggeber vorher Umfang und Prüfer.
5. Diese Pflichten schränken keine Pflicht von DeltaTree ein.

#### § 8 Nachweise und Kontrollen

1. DeltaTree stellt dem Auftraggeber alle Informationen bereit, die er zum Nachweis der Pflichten aus Art. 28 DSGVO braucht, bevorzugt elektronisch. Dazu gehören diese Anlagen in der jeweils gültigen Fassung und vorhandene Prüfberichte.
2. Der Auftraggeber oder ein von ihm beauftragter Prüfer darf DeltaTree kontrollieren, auch vor Ort. Kontrollen finden in der Regel zu üblichen Geschäftszeiten statt und werden 14 Kalendertage vorher angekündigt. Eine kürzere Frist oder eine Kontrolle ohne Ankündigung ist zulässig, wenn der Kontrollzweck sonst vereitelt würde oder besondere gesetzliche Anforderungen bestehen.
3. Der Prüfer verpflichtet sich zur Vertraulichkeit. Steht er im Wettbewerb mit DeltaTree, legt er das offen; DeltaTree darf dann angemessene Schutzvorkehrungen für Geschäftsgeheimnisse verlangen. Das Kontrollrecht selbst bleibt bestehen.
4. Rechenzentren der Unterauftragsverarbeiter prüft der Auftraggeber über deren Nachweise, etwa Zertifikate und Prüfberichte. DeltaTree beschafft diese Nachweise auf Verlangen.

#### § 9 Ort der Verarbeitung

DeltaTree speichert die Daten im Auftrag in der EU. Zugriffe auf die Daten im Auftrag und auf die vereinbarten Systeme erfolgen nur aus der EU oder dem EWR. Die Dienstleister und ihre Orte stehen in Anlage 3. Eine Übermittlung von Daten im Auftrag in ein Drittland findet nur nach § 3 Abs. 1 und unter den Voraussetzungen der Art. 44 ff. DSGVO statt. Verarbeitungen, für die DeltaTree selbst verantwortlich ist (etwa die Anmeldung über Google oder GitHub), regelt die Datenschutzerklärung.

#### § 10 Löschung und Rückgabe nach Vertragsende

1. Nach Ende der Leistung löscht DeltaTree die Daten im Auftrag oder gibt sie zurück, nach Wahl des Auftraggebers (Art. 28 Abs. 3 lit. g DSGVO). Der Auftraggeber kann seine Wahl bis zum Vertragsende in Textform mitteilen. Teilt er keine andere Weisung mit, löscht DeltaTree nach Absatz 4. Eine Kündigung bedeutet keinen Verzicht auf gesetzliche Rückgabe- und Herausgaberechte. Bei der Kündigung weist DeltaTree den Auftraggeber auf Export, Fristen und Folgen der Löschung hin.
2. Nach Vertragsende gibt es vier getrennte Schritte:

  - **Ende der Leistung:** Mit dem Vertragsende stellt DeltaTree die gebuchte Leistung ein. Andere Leistungen mit eigenem Vertrag, etwa eine weiterlaufende Domain, DNS oder E-Mail, bleiben davon unberührt.
  - **Export und Rückgabe:** nach Absatz 3.
  - **Löschung der produktiven Daten:** nach Absatz 4.
  - **Entfernung verbleibender Sicherungskopien:** nach Absatz 5.
3. Ab der Kündigung bis zur Löschung der produktiven Daten kann der Auftraggeber im Portal ein Paket seiner Daten in einem gängigen maschinenlesbaren Format anfordern und herunterladen. Der Export ist für gesetzlich geschuldete Herausgaben unentgeltlich. Postfächer kann er bis zum Vertragsende per IMAP abrufen. Eine andere Form der Rückgabe vereinbaren die Parteien vor Vertragsende. Gesetzliche Herausgabeansprüche, auch nach § 327p Abs. 3 BGB, schließt der Ablauf dieser Frist nicht aus.
4. Nach Vertragsende nutzt DeltaTree die Daten im Auftrag nicht mehr regulär. Zugriff besteht nur, soweit es für Export, Rückgabe, Löschung oder die nötige technische Abwicklung erforderlich ist. DeltaTree löscht die produktiven Daten im Auftrag spätestens 44 Kalendertage nach Vertragsende, auf Verlangen des Auftraggebers früher, wenn keine Pflicht entgegensteht. Die Frist von 44 Kalendertagen ist eine Höchstfrist und berechtigt nicht zu weiterer Speicherung. DeltaTree löscht früher, soweit das rechtlich geboten und technisch möglich ist.
5. Kopien in Sicherungen, auch im Spiegel-Archiv, fallen durch die festgelegte Aufbewahrung weg, spätestens 100 Kalendertage nach der Löschung der produktiven Daten. Gilt für den Vertrag nach AGB § 5 noch die bisherige Sicherungsregel, fallen Kopien in den Sicherungen weg, sobald der letzte Stand ausläuft, der sie enthält (14 Tages-, 8 Wochen- und 6 Monatsstände); im Spiegel-Archiv spätestens 184 Kalendertage nach der Löschung. Sicherungen der Mail-Plattform und der Plattform-Datenbank folgen bis zur Umstellung auf getrennte Sicherungen für alle Verträge der bisherigen Regel; Kopien darin fallen weg, sobald der letzte Stand ausläuft, der sie enthält. Der Abschluss dieses Vertrags allein ändert die Sicherungsregel nicht. Der Hinweis bei der Kündigung nennt diese Zeitpunkte als Daten, für die bisherige Sicherungsregel als voraussichtliches Datum.
6. Nach der produktiven Löschung besteht grundsätzlich kein vertraglicher Anspruch auf Wiederherstellung aus Sicherungskopien. Noch vorhandene Sicherungskopien dürfen ausschließlich für erforderliche technische Wiederherstellungsmaßnahmen verwendet werden. Werden dabei Daten wiederhergestellt, für die bereits eine Löschpflicht besteht, sind diese vor erneuter produktiver Nutzung zu sperren und unverzüglich erneut zu löschen. Gesetzliche Herausgabe-, Auskunfts- und sonstige Betroffenenrechte bleiben unberührt.
7. Auf Verlangen bestätigt DeltaTree die Löschung in Textform. Die Bestätigung und die Kennzeichnung „gelöscht“ im Kundenkonto betreffen nur die Daten im Auftrag. Unterlagen, die DeltaTree nach Absatz 8 aufbewahren muss, liegen getrennt davon und bleiben bis zum Ende ihrer gesetzlichen Frist.
8. Ausgenommen sind nur Daten, die DeltaTree nach Unionsrecht oder deutschem Recht aufbewahren muss. Eigene Rechnungen und Vertragsunterlagen von DeltaTree sind keine Daten im Auftrag; für sie gilt die Datenschutzerklärung.

#### § 11 Haftung

1. Gegenüber Betroffenen haften die Parteien nach Art. 82 DSGVO. Dieser Vertrag ändert daran nichts.
2. Im Verhältnis zwischen den Parteien gelten die Haftungsregeln des Hauptvertrags (§ 9 der AGB). Art. 82 Abs. 5 DSGVO und gesetzliche Ausgleichs- und Regressansprüche bleiben unberührt.
3. Nimmt ein Dritter oder eine Behörde DeltaTree in Anspruch, weil der Auftraggeber eine Rechtsverletzung zu verantworten hat, stellt der Auftraggeber DeltaTree davon frei. Das betrifft rechtswidrige Inhalte des Auftraggebers, unzulässige oder rechtswidrige Weisungen, die Verletzung seiner eigenen datenschutzrechtlichen Informationspflichten und rechtswidrige Verarbeitungen in seinem Verantwortungsbereich.
4. Die Freistellung gilt nur, soweit der Auftraggeber die Rechtsverletzung zu vertreten hat. Hat DeltaTree den Schaden mitverursacht, trägt jede Partei ihren Anteil (Art. 82 Abs. 5 DSGVO). Eine eigene Pflichtverletzung von DeltaTree ist nie Gegenstand der Freistellung. DeltaTree informiert den Auftraggeber unverzüglich über den Anspruch, gibt ihm Gelegenheit zur Abwehr und erkennt den Anspruch nicht ohne seine Zustimmung an. Rechte betroffener Personen bleiben unberührt. Dieselbe Regel steht in § 4 der AGB.
5. Pflichten von DeltaTree aus Art. 28, 32 und 82 DSGVO und die Haftung gegenüber Aufsichtsbehörden schließt dieser Vertrag nicht aus.

#### § 12 Änderungen dieses Vertrags

1. DeltaTree veröffentlicht jede Fassung dieses Vertrags mit Nummer und Prüfsummen unter deltatree.de/auftragsverarbeitung/ und kündigt neue Fassungen im Portal an.
2. Eine neue Fassung, die Rechte oder Pflichten des Auftraggebers ändert, gilt erst, wenn der Auftraggeber sie annimmt. Schweigen gilt nicht als Annahme. Bis dahin gilt für ihn die bisherige Fassung.
3. Ohne Annahme gelten nur neue Fassungen, die das Schutzniveau erhöhen (z. B. eine neue Maßnahme in Anlage 2) oder rein redaktionell sind. DeltaTree teilt sie im Portal mit.
4. Für Unterauftragsverarbeiter gilt § 6.

#### § 13 Schlussbestimmungen

1. Bei Widersprüchen geht dieser Vertrag dem Hauptvertrag vor, soweit es um den Schutz personenbezogener Daten geht.
2. Ist eine Bestimmung unwirksam, bleibt der Rest wirksam.
3. Es gilt deutsches Recht. Für Verbraucher bleibt der Schutz der zwingenden Vorschriften ihres Wohnsitzlandes erhalten.

- [Vertrag zur Auftragsverarbeitung](https://deltatree.de/auftragsverarbeitung/)
- [Anlage 1: Verarbeitung im Einzelnen](https://deltatree.de/auftragsverarbeitung/anlage-1/)
- [Anlage 2: Technische und organisatorische Maßnahmen](https://deltatree.de/auftragsverarbeitung/anlage-2/)
- [Anlage 3: Unterauftragsverarbeiter](https://deltatree.de/auftragsverarbeitung/anlage-3/)
- [Anlage 4: Verantwortungsmatrix](https://deltatree.de/auftragsverarbeitung/anlage-4/)
