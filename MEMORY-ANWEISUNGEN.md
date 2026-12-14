# Memory – Design und Spielablauf

Nutze diese Datei zusammen mit der [Memory-Checkliste](Lernmaterial/Memory%20-%20Checkliste.pdf) und der [Figma-Datei „Memory“](https://www.figma.com/design/teDxq4ywNg46iqiWHpHQYM/Memory?node-id=0-1). In Figma enthält die Seite „Design“ die Ansichten und „Components“ die Komponenten. Die Maße stammen aus der Eigenschaftenleiste der Chrome-Leseansicht. Maße mit `≈` sind aus der Ansicht geschätzt. Alle Maße sind in CSS-Pixeln angegeben und beziehen sich auf das Desktop-Design.

## Rolle und Technologien

Arbeite am Memory-Projekt in der Rolle eines Senior-Entwicklers. Verwende SCSS für das Styling und TypeScript für die Spiellogik und Interaktionen.

## Seiten und Maße

| Ansicht / Element | Breite × Höhe | Gestaltung und Position |
| --- | ---: | --- |
| Home, Settings, Spielfeld und Ergebnisse | 1440 × 1024 | Figma-Desktopframes. |
| Widescreen-Beispiele | 3440 × 1440 | Ab 1440 px Desktop-Inhalt in gleicher Breite zentrieren und den Hintergrund über die gesamte Fensterbreite ziehen. Das breite Gewinner-Beispiel zeigt einen langen Konfettistreifen. |
| Home – Titel | 991 × 175 | „Ready to play?“ in Red Rose, 140 px, weiß. |
| Home – Untertitel | 265 × 54 | „It’s play time.“ in Almarai, 48 px, weiß, linksbündig über dem Titel. |
| Home – Play-Button | 250 × 98 | Mittig, Oberkante im Frame bei 653 px. Label Red Rose, 40 px, mit Controller und Pfeil. |
| Settings – Titel | 251 × 67 | Red Rose, 54 px, gelbe Linie darunter. Gruppenüberschriften in Almarai, 24 px. |
| Settings – Themegruppe mit Vorschau | 1103 × 412 | Auswahl links, Vorschau rechts. |
| Settings – Vorschaukarte | 460 × 412 | Radius 16 px. Zeigt die Oberfläche und Beispielkarten des gewählten Themes. |
| Settings – Spieler- und Größenwahl | 244 × 306 | Abstand zwischen den Gruppen 54 px. |
| Settings – Auswahlleiste | 546,08 × 81 | Unter der Vorschau, die Angaben zu Theme, Spieler und Größe sind durch gelbe Schrägstriche getrennt. |
| Settings – Start-Button | 126 × 53 | Red Rose 20 px, Hintergrund `#F0EA6E`, Innenabstand 14 px vertikal und 20 px horizontal, 8 px zwischen Icon und Text. |
| Spiel – Kopfzeile | 1217 × 62 | Im Code-vibes-16-Frame bei links 112 px und oben 41 px. Punktestand links, „Current player“ mittig, „Exit game“ rechts. Andere Themen zeigen die Elemente auf einer durchgehenden, ungefähr 1217 × 102 px großen Leiste. |
| Spiel – Punktestand / aktueller Spieler | 292 × 62 / 225 × 32 | Code vibes. Abstand in der Punktestandgruppe 20 px, zwischen „Current player“ und Symbol 8 px. |
| Spiel – Exit-Button | 207 × 62 | Code vibes. Rand 1 px, Innenabstand 16 px vertikal und 24 px horizontal, 10 px zwischen Icon und Text. |

Home nutzt `#303131` als Hintergrund, weiße Schrift und einen gelben Play-Button. Das große animierte Controller-Motiv sitzt angeschnitten links unten. Settings bleibt bei allen vier Themen weiß und verwendet gelbe Akzente. Thema, Spielerfarbe und Kartenzahl sind Auswahlen mit jeweils einer Option. Änderungen aktualisieren die Auswahlleiste und werden animiert. Ein Themenwechsel aktualisiert die Vorschau. Die Figma-Notiz lässt zusätzliche Hover-Animationen für Spieler- und Größenwahl offen.

## Themen

Jedes Thema gestaltet Kartenmotive, Kartenrücken, Kopfzeile, Abbruchdialog und Ergebnis. Die vorhandenen Kartenassets unter [src/img](src/img/) enthalten pro Thema 18 Motive (`card-01-front.png` bis `card-18-front.png`) und einen einheitlichen verdeckten Rücken (`card-back.png`).

| Thema / Assetordner | Spielfeld und Karten | Ergebnis |
| --- | --- | --- |
| Code vibes / `code-vibes` | Hintergrund `#303131`, türkisfarbene Karten mit eckiger Form, Code-Symbol und Verlauf `#4DD5BC` zu `#286F62`. Karten 120 × 120. Punktestand und Exit mit transparentem Türkis, helle Schrift, Red Rose. Motive aus dem Programmierumfeld. | Dunkler Hintergrund. Türkise „Game over“- und „DRAW“-Schrift, Waage bei Gleichstand. Gewinner mit blauer oder oranger Spielfigur und Konfetti. Rückkehr über „Back to start“. |
| Gaming / `gaming` | Hintergrund `#294F60`, grau-blaue Leiste, eckige Arcade-Schrift. Schlichte Kartenrücken mit Schatten und Verlauf `#ED1B76` zu `#0A2835`. Karten 105 × 120, Radius 12 px. Gaming-Motive. | Dunkelblauer Hintergrund, pinke Akzente und Waage, goldener Pokal beim Sieg. Rückkehr über „Home“. |
| DA Projects / `developer-academy-projects` | Weißer Hintergrund, hellgraue Leiste, hellblauer Exit-Button. Karten in `#1E7594` mit hellem Code-Symbol, 120 × 100, Radius 13 px. Motive aus Developer-Akademie-Projekten. | Blauer Hintergrund `#1E7594`, Gewinner mit farbiger Spielfigur und weißer Kontur. Korallfarbene Waage und Schrift bei Gleichstand. Rückkehr über „Home“. |
| Foods / `food` | Weißer Hintergrund, beigefarbene Leiste, handschriftlicher Stil. Eckige Karten in `#F3832D` mit hellem Code-Symbol, 122 × 122. Lebensmittelmotive. | „Game over“ auf `#F3832D`, Gewinner und Gleichstand auf `#F6F6F6`. Spielfigur oder Waage auf beiger Fläche. Oranger „Home“-Button. |

### Raster

| Karten | Spalten × Zeilen | Paare | Abstand |
| ---: | ---: | ---: | --- |
| 16 | 4 × 4 | 8 | ≈ 16 px zwischen den Karten. Code-vibes-Raster in Figma 529 × 528 px. |
| 24 | 6 × 4 | 12 | ≈ 6–8 px zwischen den Karten, je nach Thema. |
| 36 | 6 × 6 | 18 | ≈ 4–8 px zwischen den Karten, je nach Thema. Die Kopfzeile sitzt in diesen Frames näher am oberen Rand. |

Das Raster horizontal zentrieren und die Kartenform des gewählten Themes in allen drei Größen beibehalten. Die Punktestände im Figma-Entwurf sind Beispieldaten. Die Zahlen in der App kommen aus der laufenden Runde.

### Abbruchdialog

Bei „Exit game“ über dem Spielfeld die Bestätigungsfrage anzeigen. Die linke Schaltfläche kehrt zur laufenden Runde zurück. Die rechte beendet die Runde. Die Formulierungen richten sich nach dem Theme.

| Thema | Dialoggröße | Ausführung |
| --- | ---: | --- |
| Code vibes | 539 × 270 | Weiße eckige Fläche. „Back to game“ gefüllt türkis, „Exit game“ mit türkiser Kontur. |
| Gaming | 481 × 254 | `#F0F6F9`, Radius 20 px, Innenabstand und vertikaler Abstand je 40 px. „No, back to game“ und „Yes, quit game“ mit pinken Akzenten. |
| DA Projects | 456 × 253 | `#F0F6F9`, Radius 20 px, Innenabstand und vertikaler Abstand je 40 px. Hellblauer „Back to game“-Button und korallfarbener „Exit game“-Button, beide mit Schatten. |
| Foods | 456 × 256 | `#F6F6F6`, Radius 20 px, Innenabstand und vertikaler Abstand je 40 px. „No, back to game“ gefüllt orange, „Exit game“ mit oranger Kontur. |

## Spielablauf

Die Checkliste verlangt die Einstellungen, ein zur Auswahl passendes Spielfeld, die Anzeige von Punkten und aktuellem Spieler, flüssiges Umdrehen der Karten und die Auswertung mit Endstand und Sieger. Sie fordert mindestens zwei Themen. Die vier Themen oben bilden den vollständigen Designumfang. Figma zeigt zusätzlich einen eigenen Gleichstandsbildschirm.

1. **Home → Settings.** „Play“ öffnet die Einstellungen. Dort werden Thema, Spielerfarbe (Blue oder Orange) und Kartenzahl (16, 24 oder 36) gewählt. „Start“ öffnet eine neue Runde mit der gewählten Anordnung.
2. **Neue Runde.** Verwende für 16, 24 oder 36 Karten entsprechend 8, 12 oder 18 verschiedene Motive aus dem gewählten Theme, je zweimal. Mische die Karten und lege sie verdeckt aus. Beide Punktestände starten bei 0.
3. **Zug.** Der angezeigte Spieler deckt nacheinander zwei verschiedene verdeckte Karten auf. Beim zweiten Klick beide Motive vergleichen. Während der Auswertung bleiben weitere Karten gesperrt. Bereits gefundene Paare sind erledigt.
4. **Treffer und Fehlversuch.** Vorgesehen ist ein Punkt pro Paar und ein weiterer Zug für den Spieler mit Treffer. Bei verschiedenen Motiven bleiben die Karten kurz sichtbar, drehen sich wieder um und der Zug wechselt zur anderen Farbe. Die gewählte Spielerfarbe dient als Vorschlag für den ersten Zug. Die Checkliste lässt Punktevergabe, Startreihenfolge und Wartezeit bei Fehlversuchen offen.
5. **Abbruch.** „Back to game“ schließt den Dialog und setzt denselben Spielstand fort. Bestätigtes Beenden verwirft die laufende Runde. Home ist dafür das vorgesehene Rücksprungziel.
6. **Spielende.** Sobald das letzte Paar gefunden ist, erscheint „Game over“ mit dem Endstand. Danach folgt die Gewinneransicht der führenden Farbe oder „Draw“ bei gleichen Punkten. Im Code-vibes-Prototyp beginnt der Wechsel nach 1200 ms und die Animation dauert 500 ms. „Back to start“ oder „Home“ führt zur Startseite, von der eine neue Runde eingerichtet werden kann.
