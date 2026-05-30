# Builders Day Prague — Demo App (sdílená specifikace)

Jednoduchá demo aplikace pro účastníky Builders Day Prague. Po přihlášení uvidí uživatel
feed s AI novinkami ze světa AI.

## Architektura

- `backend/`  — Node.js + Express, port **3001**
- `frontend/` — Vite + React, port **5173**, proxuje `/api` → `http://localhost:3001`

## Design tokeny (převzato z buildersday.cz — DODRŽET PŘESNĚ)

```
--bg:            #0a0a0a   /* hlavní pozadí (near-black) */
--bg-2:          #141414   /* sekundární pozadí */
--surface:       #1c1c1c   /* karty */
--border:        #2a2a2a
--accent:        #c8ff00   /* signature limetková */
--accent-2:      #a0cc00   /* tmavší limetková pro gradient */
--accent-grad:   linear-gradient(135deg, #c8ff00, #a0cc00)
--text:          #f5f5f5
--text-muted:    #999999
--text-dim:      #666666
--danger:        #ff6b6b
font-family:     'Inter', -apple-system, BlinkMacSystemFont, sans-serif  (Google Fonts: Inter 400;500;600;700;800;900)
```

Vizuální styl: minimalistický, tmavý, vysoký kontrast, výrazná limetková akcentní barva
na tlačítkách / odkazech / logu. Logo: **BUILDERS DAY** kde „DAY" (nebo druhé slovo) je v `--accent`.

## API kontrakt (závazné rozhraní mezi FE a BE)

Base URL přes proxy: `/api`

### POST `/api/login`
Request: `{ "email": string, "password": string }`
Response 200: `{ "token": string, "user": { "name": string, "email": string } }`
Response 401: `{ "error": "Neplatné přihlašovací údaje" }`

### GET `/api/me`
Header: `Authorization: Bearer <token>`
Response 200: `{ "name": string, "email": string }`
Response 401: `{ "error": "Neautorizováno" }`

### GET `/api/news`
Header: `Authorization: Bearer <token>`
Response 200:
```json
{ "news": [
  { "id": "1", "title": "...", "summary": "...", "source": "...",
    "url": "https://...", "category": "Modely|Výzkum|Produkty|Byznys",
    "date": "2026-05-27", "image": null }
] }
```
Response 401: `{ "error": "Neautorizováno" }`

## Fejkové účty (seed)

| Jméno            | Email                      | Heslo        |
|------------------|----------------------------|--------------|
| Kuba Sekula      | kuba@buildersday.cz        | builders2026 |
| Jana Nováková    | jana@buildersday.cz        | builders2026 |
| Petr Svoboda     | petr@buildersday.cz        | builders2026 |
| Demo Účastník    | demo@buildersday.cz        | demo         |

## Auth
Pro demo stačí jednoduchý token (např. base64 JSON nebo náhodný string mapovaný v paměti).
Není potřeba skutečné JWT/hashování — jde o demo. Token se na FE ukládá do `localStorage`.
