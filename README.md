# Memory

Grundgerüst für ein Memory-Spiel der Developer Akademie mit TypeScript, Sass und Vite. Das Spiel befindet sich am Anfang der Entwicklung.

## Entwicklung

Mit Node.js und npm im Projektordner ausführen:

```sh
npm ci
npm run dev
```

`npm run build` prüft TypeScript und erstellt den Produktionsbuild in `dist/`.
`npm run preview` zeigt einen vorhandenen Produktionsbuild lokal an.
Derzeit stoppt die TypeScript-Prüfung beim Import von `src/style/style.scss`, weil eine Typdeklaration für SCSS-Importe fehlt.

Die Projektanforderungen und Coding-Konventionen liegen im Ordner [Lernmaterial](Lernmaterial/).
