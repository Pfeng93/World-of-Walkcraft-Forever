# Wrath of Walkaeron Forever

Ein klassisches Fantasy-Schrittzähler-RPG mit React, TypeScript, Vite und Supabase.

## Lokal starten

1. Node.js 20 oder neuer installieren.
2. `npm install` ausführen.
3. `.env.example` nach `.env` kopieren.
4. `npm run dev` starten.

## Bereits angebundene Spielfunktionen

- Supabase-Registrierung und Anmeldung
- Charaktererstellung mit den gespeicherten Rassen-/Klassenoptionen
- Manuelle Schrittgutschrift und XP-Fortschritt
- Inventar, Ausrüsten, Ablegen und Verkaufen
- Truhen öffnen
- Dungeons und Raids starten
- Live-Bossfortschritt mit Schrittbalken und Boss-Siegstatus
- Charakteravatar hochladen

## Sicherheit und offene Prüfungen

Im Browser wird ausschließlich der öffentliche Supabase Publishable Key verwendet. Niemals einen Service-Role-Key in Frontend-Code oder öffentliche Umgebungsvariablen eintragen.

Die Seed-Daten der Rassen-/Klassenkombinationen und die XP-Tabelle müssen vor Veröffentlichung gegen aktuelle WoW-Forever-Quellen geprüft werden. Der Produktions-Build wurde noch nicht erfolgreich ausgeführt.
