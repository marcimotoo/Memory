# Memory

Memory-Spiel als Übungsprojekt der Developer Akademie. Die Oberfläche entsteht mit HTML und SCSS, die Interaktionen mit TypeScript. Vite startet die Entwicklungsumgebung und erstellt den Produktionsbuild.

## Projektstand

Zwei Spieler spielen am selben Gerät. Nach „Play“ wählt ihr ein Thema (Code vibes, Gaming, DA Projects oder Foods), die Startfarbe und 16, 24 oder 36 Karten. „Start“ wird aktiv, sobald alle drei Angaben vorliegen.

Ein Treffer zählt einen Punkt und derselbe Spieler bleibt am Zug. Bei einem Fehlversuch bleiben beide Motive 800 ms sichtbar. Anschließend drehen sich die Karten zurück und die Farbe wechselt. Über „Exit game“ lässt sich die Runde fortsetzen oder verwerfen.

Nach dem letzten Paar zeigt „Game over“ den Endstand. Danach erscheint der Gewinner oder „DRAW“. Über „Home“ oder „Back to start“ gelangt ihr zur Startseite.

## Abnahme

Der Produktionsbuild wurde in Chrome unter `/memory/` geprüft. Die Prüfung umfasste alle zwölf Kombinationen aus Thema und Raster, beide Startfarben, Treffer, Fehlversuche, Eingabesperre, Fortsetzung, Abbruch, Sieg, Gleichstand und Neustart. Als Layoutreferenzen dienten die Figma-Seiten „Design“ und „Components“ mit Desktop (1440 × 1024) und Widescreen (3440 × 1440).

### Kleine Bildschirme

Unter 1024 Pixel Breite oder 700 Pixel Höhe passt sich die Anordnung an den verfügbaren Platz an. Auf schmalen Smartphones stehen die Einstellungen über der Vorschau und dem Startbutton. Bei geringer Bildschirmhöhe kann man in den Einstellungen nach unten scrollen. Das Spielfeld passt die Kartengröße an die Breite und Höhe des Fensters an.

Im lokalen Chrome-Test wurden alle zwölf Kombinationen aus Thema und Raster in 13 simulierten Fenstergrößen geprüft, darunter 320 × 568, 390 × 844, 844 × 390 und 768 × 1024 Pixel. Auch Abbruchdialog, Endstand, Sieg und Gleichstand wurden auf ihre Darstellung geprüft.

## Lokal starten

Voraussetzung ist Node.js 20 ab Version 20.19 oder Node.js ab Version 22.12, jeweils mit npm.

```sh
npm ci
npm run dev
```

Öffne anschließend die lokale URL, die Vite im Terminal ausgibt.

## Build und Vorschau

| Befehl | Zweck |
| --- | --- |
| `npm run build` | Prüft TypeScript und erstellt den Produktionsbuild in `dist/`. |
| `npm run preview` | Zeigt den Build standardmäßig unter [localhost:4173/memory/](http://localhost:4173/memory/) an. |

## Auf den Webserver hochladen

Führe `npm run build` aus und lade den Inhalt von `dist/` in den Serverordner `/memory/` hoch. Dort müssen `index.html` und der Ordner `assets/` direkt nebeneinander liegen. Die Bilder, das Favicon und die Schriftarten sind im Build enthalten.

Für einen anderen Zielpfad ändere zuerst `base` in [vite.config.ts](vite.config.ts) und erstelle den Build erneut.

## Projektstruktur

| Pfad | Inhalt |
| --- | --- |
| [`index.html`](index.html) | Ansichten, Dialog und Kartenvorlage |
| [`src/main.ts`](src/main.ts) | Einstellungen, Zugwechsel, Punkte und Ergebnis |
| [`src/deck.ts`](src/deck.ts) | Motive, Mischen und Austeilen der Paare |
| [`src/style/`](src/style/) | SCSS nach dem 7-1-Pattern mit [style.scss](src/style/style.scss) als Einstiegspunkt |
| [`src/img/`](src/img/) | Grafiken für die vier Themen und gemeinsam verwendete Komponenten |
| [`Lernmaterial/`](Lernmaterial/) | Projektcheckliste und Coding-Konventionen für HTML und TypeScript |

Die Styles sind auf sieben Ordner verteilt. `abstracts/` enthält die Variablen, `base/` die Grundregeln und `layout/` die Skalierung. In `components/` liegen Buttons, Karten und Dialog, in `pages/` die einzelnen Spielansichten. `themes/` legt Farben und Schriften fest. `vendors/` ist für externe Styles reserviert.

## Design und Anforderungen

- [Memory-Anweisungen](MEMORY-ANWEISUNGEN.md) mit Figma-Maßen, Themenvarianten und vorgesehenem Spielablauf.
- [Memory-Checkliste](Lernmaterial/Memory%20-%20Checkliste.pdf) mit den Anforderungen und Abnahmekriterien.
- [Figma-Designvorlage](https://www.figma.com/design/teDxq4ywNg46iqiWHpHQYM/Memory?node-id=0-1) mit den Entwürfen für Startseite, Einstellungen, Spielfeld und Ergebnisse.
