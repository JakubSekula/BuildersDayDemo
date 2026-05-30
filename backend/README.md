# Builders Day Prague — Backend

Jednoduchý Express backend pro demo aplikaci. Po přihlášení vrací feed s AI novinkami.

## Spuštění

```bash
npm install
npm start        # produkční běh
npm run dev      # vývoj s --watch (auto-restart)
```

Server běží na **http://localhost:3001**.

## Endpointy

| Metoda | Cesta         | Popis                                                        |
|--------|---------------|--------------------------------------------------------------|
| POST   | `/api/login`  | Přihlášení emailem + heslem → `{ token, user }`              |
| GET    | `/api/me`     | Info o přihlášeném uživateli (Bearer token) → `{ name, email }` |
| GET    | `/api/news`   | Seznam AI novinek (Bearer token) → `{ news: [...] }`         |

### POST /api/login
**Body:** `{ "email": "...", "password": "..." }`
**200:** `{ "token": "<hex>", "user": { "name": "...", "email": "..." } }`
**401:** `{ "error": "Neplatné přihlašovací údaje" }`

### GET /api/me
**Header:** `Authorization: Bearer <token>`
**200:** `{ "name": "...", "email": "..." }`
**401:** `{ "error": "Neautorizováno" }`

### GET /api/news
**Header:** `Authorization: Bearer <token>`
**200:** `{ "news": [ { "id", "title", "summary", "source", "url", "category", "date", "image" } ] }`
**401:** `{ "error": "Neautorizováno" }`

Kategorie novinek: `Modely`, `Výzkum`, `Produkty`, `Byznys`.

## Fejkové účty (seed)

| Jméno         | Email                 | Heslo        |
|---------------|-----------------------|--------------|
| Kuba Sekula   | kuba@buildersday.cz   | builders2026 |
| Jana Nováková | jana@buildersday.cz   | builders2026 |
| Petr Svoboda  | petr@buildersday.cz   | builders2026 |
| Demo Účastník | demo@buildersday.cz   | demo         |

## Poznámky k auth

Token je náhodný hex string mapovaný v paměti (`Map` token → user). Žádné JWT ani
hashování — jde o demo. Token se na frontendu ukládá do `localStorage`.
