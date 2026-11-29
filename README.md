# Küchenplan

Wochenplan, Einkaufsliste und Kochmodus in einer App für Handy und PC. Installierbar auf dem Homescreen, läuft auch ohne Netz.

- **Woche:** geplante Mahlzeiten pro Tag, Tippen öffnet das Rezept.
- **Einkauf:** Artikel nach Abteilungen im Laden, abhaken, eigene ergänzen. «Vorrat prüfen» sammelt Gewürze, Öl und Saucen.
- **Rezept:** Portionen anpassen, Mengen rechnen mit.
- **Kochen starten:** ein Schritt pro Bildschirm, Timer mit Ton, Bildschirm bleibt an.

## Daten

Dieses Repo enthält nur den Code. Die Daten liegen im privaten Repo `kuechenplan-data`:

| Datei | Wer schreibt | Inhalt |
| --- | --- | --- |
| `plan.json` | Claude | Wochen, Rezepte, Einkaufsartikel |
| `status.json` | die App | Häkchen, eigene Artikel, entfernte Artikel |

Getrennte Dateien, damit sich Claude und die App nie gegenseitig überschreiben. Die App hält den letzten Stand im Browser und gleicht ihn ab, sobald Netz da ist. Häkchen von Handy und PC werden pro Artikel nach dem jüngeren Zeitpunkt zusammengeführt.

Der Zugriff läuft über einen fein eingeschränkten GitHub-Token (Inhalte lesen und schreiben, nur `kuechenplan-data`). Er wird einmal pro Gerät unter «Verbindung» eingetragen und bleibt nur in diesem Browser.

## Aufbau

- `index.html` – die ganze App
- `sw.js` – hält die App für die Offline-Nutzung auf dem Gerät. Bei jeder Änderung `VERSION` hochzählen.
- `manifest.webmanifest`, Icons – für die Installation auf dem Homescreen
