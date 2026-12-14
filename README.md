# Memory

Memory-Spiel als Übungsprojekt der Developer Akademie. Die Oberfläche entsteht mit HTML und SCSS, die Interaktionen mit TypeScript. Vite startet die Entwicklungsumgebung und erstellt den Produktionsbuild.

## Projektstand

Der Prototyp zeigt eine einzelne Karte, die sich beim Anklicken umdreht. Die Grafiken für Code vibes, Gaming, DA Projects und Foods liegen bereits im Projekt.

Geplant ist ein Memory für zwei Spieler (Blau und Orange) mit 16, 24 oder 36 Karten. Zum vorgesehenen Ablauf gehören die Auswahl von Thema und Spielfeldgröße, die Paarprüfung, die Anzeige von Punktestand und aktuellem Spieler sowie die Auswertung mit Gewinner oder Gleichstand.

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
| `npm run preview` | Zeigt den zuvor erstellten Produktionsbuild lokal an. |

## Projektstruktur

| Pfad | Inhalt |
| --- | --- |
| [`index.html`](index.html) | Einstieg und Markup für Spielfeld und Karte |
| [`src/main.ts`](src/main.ts) | TypeScript-Einstieg und Karteninteraktion |
| [`src/style/style.scss`](src/style/style.scss) | Styles und Kartenanimation |
| [`src/img/`](src/img/) | Grafiken für die vier Themen und gemeinsam verwendete Komponenten |
| [`Lernmaterial/`](Lernmaterial/) | Projektcheckliste und Coding-Konventionen für HTML und TypeScript |

## Design und Anforderungen

- [Memory-Anweisungen](MEMORY-ANWEISUNGEN.md) mit Figma-Maßen, Themenvarianten und vorgesehenem Spielablauf.
- [Memory-Checkliste](Lernmaterial/Memory%20-%20Checkliste.pdf) mit den Anforderungen und Abnahmekriterien.
- [Figma-Designvorlage](https://www.figma.com/design/teDxq4ywNg46iqiWHpHQYM/Memory?node-id=0-1) mit den Entwürfen für Startseite, Einstellungen, Spielfeld und Ergebnisse.
