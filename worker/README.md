# Metadaten-Worker einrichten (einmalig, ca. 5 Minuten)

1. dash.cloudflare.com öffnen → **Workers & Pages** → **Create** → **Create Worker**
2. Name: **spotify2amazon-meta** → **Deploy**
3. **Edit code** → den gesamten Inhalt von `worker.js` hineinkopieren → **Deploy**
4. Die Adresse lautet dann `https://spotify2amazon-meta.<dein-konto>.workers.dev`.
   Die App erwartet `https://spotify2amazon-meta.markvoit.workers.dev` – weicht der Konto-Teil ab, in `src/lib/lookup.ts` (`META_API`) anpassen.

Test im Browser: `https://spotify2amazon-meta.markvoit.workers.dev/?id=4uLU6hMCjMI75M1A2tKUQC`
→ sollte `"artists":["Rick Astley"]` liefern.

Ohne Worker funktioniert die App trotzdem, kennt dann aber nur den Songtitel (Kennzeichnung „TITEL“ statt „EXAKT“).
