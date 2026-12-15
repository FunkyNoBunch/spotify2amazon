# Spotify2Amazon

Spotify-Track-Link einfügen → Song auf Amazon Music und Amazon.de (CD/Vinyl) finden.
Live: https://spotify2amazon.haidefinition.de

## Aufbau
- Statische React/Vite-App auf GitHub Pages – kein Server, keine Datenbank, keine KI
- `worker/` – kleiner Cloudflare Worker, der Interpret, Jahr und Cover aus Spotifys Player-Seite liest
- Suchverlauf nur lokal im Browser (localStorage)
- Schriften lokal eingebunden (kein Google Fonts)

## Entwicklung
```
pnpm install
pnpm dev
pnpm build   # Ausgabe in dist/ (inkl. 404.html für direkte Unterseiten-Aufrufe)
```

## Veröffentlichen
GitHub Actions baut bei jedem Push auf `main` und veröffentlicht nach GitHub Pages (siehe `.github/workflows/pages.yml`).

Version 1 wurde mit Manus gebaut (Server + Datenbank + KI-Raten des Interpreten); Version 2 im Dezember 2026 mit Claude neu aufgebaut.
