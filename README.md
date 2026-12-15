# Memory App

Developer Akademie · Modul 14 · Entwicklungsstand: 15.12.2026

Memory-Spiel für zwei lokale Spieler mit HTML, TypeScript, SCSS und Vite. Das Design orientiert sich an der Figma-Vorlage. Die Implementierung verwendet die Themes Code Vibes und Food sowie KI-Unterstützung im Rahmen der Projektvorgaben.

## Funktionen

- Animierte Startseite und Einstellungen für Theme, Spielerfarbe und Spielfeldgröße
- 16, 24 oder 36 Karten (4 × 4, 4 × 6, 6 × 6)
- Zufällige Kartenanordnung, Paarerkennung und Flip-Animation
- Punktestand, Anzeige des aktiven Spielers und Spielerwechsel
- Abbruchdialog, Ergebnisanzeige und Rückkehr zu den Spieleinstellungen
- Responsive Darstellung mit angepasster Kartenanordnung bei geringer Bildschirmbreite

## Entwicklung

Voraussetzungen: Node.js und npm.

```bash
npm install
npm run dev
```

Der Entwicklungsserver ist standardmäßig unter `http://localhost:5173/` erreichbar. Der verwendete Port wird im Terminal angezeigt.

Unter Windows PowerShell kann `npm.cmd` anstelle von `npm` verwendet werden, falls die Ausführung von PowerShell-Skripten eingeschränkt ist. Die WebAssembly-Variante von Rollup ermöglicht den Betrieb in der lokalen Windows-Umgebung bei unverändertem Smart App Control.

## Produktionsbuild

```bash
npm run build
npm run preview
```

Der Produktionsbuild führt die TypeScript-Typprüfung durch und erzeugt die Dateien für die Veröffentlichung im Ordner `dist/`. `npm run preview` startet einen lokalen Server für den Build.

## Projektstruktur

```text
public/assets/    Grafiken, Kartenmotive und Theme-Vorschaubilder
src/main.ts       Benutzeroberfläche, Navigation und Ereignisbehandlung
src/game.ts       Spiellogik und Spielzustand
src/types.ts      Typen und Interfaces
src/themes.ts     Theme- und Kartenkonfiguration
src/styles.scss   Layout, Farben und Animationen
src/env.d.ts      SCSS-Moduldeklaration
index.html        HTML-Einstiegspunkt
package.json      Abhängigkeiten und npm-Skripte
tsconfig.json     TypeScript-Konfiguration
```

`node_modules/` und `dist/` werden automatisch erzeugt und sind von der Versionsverwaltung ausgeschlossen. `package-lock.json` dokumentiert die aufgelösten Paketversionen.

## Spielregeln

Die ausgewählte Spielerfarbe beginnt. Zwei Karten werden pro Zug aufgedeckt. Bei einem passenden Paar bleiben beide Karten sichtbar, der aktive Spieler erhält einen Punkt und darf erneut spielen. Bei einem falschen Paar werden die Karten nach einer kurzen Verzögerung verdeckt und der andere Spieler übernimmt. Während der Verzögerung sind weitere Kartenklicks gesperrt.

Nach dem letzten Paar erscheint die Ergebnisanzeige. Bei gleicher Punktzahl endet das Spiel unentschieden. Eine laufende Partie kann über den Exit-Dialog abgebrochen werden.

## Deployment

Vercel: Framework Vite, Install Command `npm install`, Build Command `npm run build`, Output Directory `dist`.

## Entwicklungsstand

Startseite, Einstellungen, Spielfeld und beide Kartenthemes sind implementiert. Die Spielleiste enthält den Punktestand beider Spieler, den aktuellen Spieler und die Abbruchfunktion. Die Ergebnisansicht ist funktional vorhanden; die originalen Figma-Ergebnisgrafiken und der genaue Designabgleich stehen noch aus. Weitere Geräte- und Browsertests, die vollständige Prüfung der Coding Conventions sowie der Produktionsbuild und die Veröffentlichung sind noch offen. Einzelheiten zum Teststand enthält `TESTBERICHT.txt`.
