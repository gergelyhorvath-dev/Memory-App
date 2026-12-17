# Memory App

Developer Akademie · Modul 14 · Entwicklungsstand: 17.12.2026

Memory-Spiel für zwei lokale Spieler mit HTML, TypeScript, SCSS und Vite. Das Design orientiert sich an der Figma-Vorlage. Die Implementierung verwendet die Themes Code Vibes und Food sowie KI-Unterstützung im Rahmen der Projektvorgaben.

## Funktionen

- Animierte Startseite und Einstellungen für Theme, Spielerfarbe und Spielfeldgröße
- 16, 24 oder 36 Karten (4 × 4, 4 × 6, 6 × 6)
- Zufällige Kartenanordnung, Paarerkennung und Flip-Animation
- Punktestand, Anzeige des aktiven Spielers und Spielerwechsel
- Theme-spezifischer Abbruchdialog, Game-over-Punktestand, Gewinner- und Unentschieden-Anzeige sowie Rückkehr zur Startseite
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

Der Produktionsbuild führt die TypeScript-Typprüfung durch und erzeugt die Dateien für die Veröffentlichung im Ordner `dist/`. Vite verwendet `--base=./`, damit die Anwendung auch in einem Unterordner des FTP-Servers funktioniert. `npm run preview` startet einen lokalen Server für den Build.

## Projektstruktur

```text
public/assets/    Grafiken, Kartenmotive, Ergebnisgrafiken und Favicon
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

Nach erfolgreichem Produktionsbuild wird der vollständige Inhalt des Ordners `dist/` in das vorgesehene Projektverzeichnis auf dem FTP-Server der Developer Akademie übertragen. Die veröffentlichte URL verweist auf dieses Verzeichnis mit der Datei `index.html`. Quellcode, `node_modules/` und lokale ZIP-Archive werden nicht auf den Webserver übertragen.

## Design und Schriften

Die Exit-Dialoge sowie Game-over-, Gewinner- und Unentschieden-Ansichten verwenden die beiden Figma-Themes. Die SVG-Exporte für Start-Icons, Spielfiguren, Waagen, Konfetti und die vektorisierten Code-Vibes-Schriftzüge werden eingebunden. Die Schriften Red Rose, Klee One und Delius Unicase werden über Google Fonts geladen; bei nicht verfügbarem Netzwerk greifen lokale Ersatzschriften. Die Figma-Maße werden für kleinere Bildschirme angepasst. Nicht ausdrücklich ausgelesene Abstände und Hover-Zustände wurden anhand der Referenzansichten angenähert.

## Entwicklungsstand

Startseite, Einstellungen, Spielfeld, beide Kartenthemes und die überarbeiteten Ergebnisansichten sind implementiert. Die Spiellogik blieb bei der Designkorrektur unverändert. Die TypeScript-Prüfung und funktionale Chromium-Tests mit einer separaten Testdarstellung waren erfolgreich. Der aktuelle Vite-Produktionsbuild, die Überprüfung der extern geladenen Schriften und das FTP-Deployment stehen noch aus. Einzelheiten zum Teststand enthält `TESTBERICHT.txt`.
