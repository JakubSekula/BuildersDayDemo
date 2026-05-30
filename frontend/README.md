# Builders Day Prague — Frontend

Demo aplikace pro účastníky Builders Day Prague. Po přihlášení uvidíš feed
s AI novinkami ze světa AI.

Vite + React (JavaScript), tmavý theme s limetkovou akcentní barvou `#c8ff00`,
font Inter.

## Spuštění

```bash
npm install
npm run dev
```

Aplikace poběží na **http://localhost:5173**.

Dev server proxuje `/api` → `http://localhost:3001`, takže pro plnou funkčnost
(login, novinky) musí běžet backend na portu **3001**.

## Skripty

- `npm run dev` — vývojový server (port 5173)
- `npm run build` — produkční build do `dist/`
- `npm run preview` — náhled produkčního buildu

## Demo účet

```
demo@buildersday.cz / demo
```

## Struktura

```
frontend/
├── index.html
├── vite.config.js          # react plugin + proxy /api -> :3001
├── package.json
└── src/
    ├── main.jsx            # entry point
    ├── App.jsx             # auth flow (loading / login / dashboard)
    ├── api.js              # API klient (login, me, news) + správa tokenu
    ├── index.css           # globální styly & design tokeny
    └── components/
        ├── Login.jsx       # přihlašovací obrazovka
        ├── Dashboard.jsx   # horní lišta + feed novinek
        └── NewsCard.jsx    # karta jedné novinky
```
