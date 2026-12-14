# Memory App

Version 0.2.0 · Developer Akademie · Modul 14

Memory-Spiel für zwei lokale Spieler mit HTML, TypeScript, SCSS und Vite. Die Anwendung basiert auf der Figma-Designvorlage des Projekts und verwendet die Themes Code Vibes und Food.

## Funktionen

- Startseite und Spielkonfiguration mit Theme-, Spieler- und Spielfeldwahl
- Drei Spielfeldgrößen: 4 × 4, 4 × 6 und 6 × 6 Karten
- Zufällige Kartenanordnung, Kartenanimation und Paarerkennung
- Punktevergabe und automatischer Spielerwechsel
- Abbruchdialog, Ergebnisanzeige und Neustart
- Responsive Darstellung

## Voraussetzungen

Node.js und npm.

## Installation und Entwicklung

```bash
npm install
npm run dev
```

Der Entwicklungsserver ist standardmäßig unter `http://localhost:5173/` erreichbar. Der tatsächlich verwendete Port wird im Terminal angezeigt.

Unter Windows PowerShell kann `npm.cmd` anstelle von `npm` verwendet werden, falls die Ausführung von PowerShell-Skripten eingeschränkt ist.

### Windows-Kompatibilität

Bei einer Blockierung des nativen Rollup-Moduls durch Smart App Control kann die offizielle WebAssembly-Variante `@rollup/wasm-node` über einen npm-Override verwendet werden. Die lokale Entwicklungsumgebung wurde mit dieser Variante erfolgreich gestartet. Die Windows-Sicherheitseinstellungen bleiben unverändert.

## Build

```bash
npm run build
npm run preview
```

`build` führt die TypeScript-Typprüfung aus und erzeugt den Produktionsbuild im Ordner `dist/`. `preview` dient zur lokalen Prüfung des Builds.

## Projektstruktur

```text
public/assets/           Figma-Grafiken nach Theme
src/main.ts              UI, Navigation und Ereignisbehandlung
src/game.ts              Spiellogik und Spielzustand
src/types.ts             Typen und Interfaces
src/themes.ts            Theme- und Kartenkonfiguration
src/styles.scss          Layout, Farben und Animationen
src/env.d.ts             SCSS-Moduldeklaration
index.html               HTML-Einstiegspunkt
package.json             Abhängigkeiten und npm-Skripte
tsconfig.json            TypeScript-Konfiguration
tools/create-preview.cjs Optionaler Vorschaugenerator
VORSCHAU.html            Statische Spielvorschau
```

Die Verzeichnisse `node_modules/` und `dist/` werden automatisch erzeugt und sind von der Versionsverwaltung ausgeschlossen. Die `package-lock.json` dokumentiert den aufgelösten Abhängigkeitsstand.

## Spielregeln

Die ausgewählte Spielerfarbe beginnt. Pro Zug werden zwei Karten aufgedeckt. Bei einem passenden Paar bleiben beide Karten sichtbar, der aktive Spieler erhält einen Punkt und darf erneut spielen. Bei einem falschen Paar werden die Karten nach einer kurzen Verzögerung verdeckt und der andere Spieler übernimmt. Während der Verzögerung sind weitere Kartenklicks gesperrt.

Nach dem letzten Paar wird das Ergebnis angezeigt. Bei gleicher Punktzahl endet das Spiel unentschieden. Über den Exit-Dialog kann eine laufende Partie abgebrochen werden.

## Statische Vorschau

`VORSCHAU.html` enthält eine statische Version der Anwendung und benötigt den Ordner `public/assets/`. Sie kann nach Änderungen über `node tools/create-preview.cjs` neu erzeugt werden. Der Generator unterstützt den im Projekt eingesetzten SCSS-Variablenumfang. Für die reguläre Entwicklung und den Produktionsbuild wird Vite verwendet.

## Deployment

Vercel-Konfiguration:

| Einstellung | Wert |
| --- | --- |
| Framework | Vite |
| Install Command | `npm install` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

## Entwicklungsstand

Startseite, Einstellungen und beide Kartenthemes verwenden die Figma-Vorlage als Designgrundlage. Der abschließende Abgleich des Spielfelds und der Ergebnisansichten, der vollständige Responsive-Test, die Prüfung der Coding Conventions und der Produktionsbuild stehen noch aus. Die Testübersicht befindet sich in `TESTBERICHT.txt`.
