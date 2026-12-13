<p align="center">
  <img src="assets/banner.png" alt="Keyslayer – Tippe schneller, besiege die Monster" width="100%">
</p>

# Keyslayer

Tipp-Spiel mit Anmeldung. Gespeichert werden pro Konto: Gold, gekaufte Upgrades, Tippzeit, Bestwerte.

## Online stellen (Cloudflare, kostenlos)

1. Datenbank anlegen: Cloudflare Dashboard → Storage & Databases → D1 → Create database → Name `ruinenklinge-db` (oder ein beliebiger Name).
   Die **Database ID** kopieren und in `wrangler.jsonc` statt `HIER_DEINE_DATABASE_ID` einfügen.
2. Alle Dateien dieses Ordners ins GitHub-Repo hochladen (alte Dateien ersetzen). Cloudflare baut danach automatisch neu.
   Die Tabellen legt die App beim ersten Aufruf selbst an.
3. Die URL steht im Dashboard unter Workers & Pages → keyslayer (Endung `.workers.dev`).

Per Kommandozeile geht es auch: `npm install`, `npx wrangler d1 create keyslayer-db`, ID eintragen, `npx wrangler deploy`.

## Lokal testen

`npm install` und dann `npm run dev` (öffnet http://localhost:8787).

`server.js` ist die alternative Version für einen normalen Node-Server (z. B. Render, braucht dort eine Festplatte).
