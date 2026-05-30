import express from "express";
import cors from "cors";
import { randomBytes } from "node:crypto";
import { accounts } from "./accounts.js";
import { news } from "./news.js";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// In-memory úložiště aktivních tokenů: token -> user ({ name, email }).
// Pro demo plně dostačuje, restart serveru tokeny zapomene.
const tokens = new Map();

// Middleware: ověří Bearer token z hlavičky Authorization a vloží user do req.
function requireAuth(req, res, next) {
  const header = req.headers.authorization ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : null;

  if (!token || !tokens.has(token)) {
    return res.status(401).json({ error: "Neautorizováno" });
  }

  req.user = tokens.get(token);
  next();
}

// POST /api/login — ověří email + heslo a vrátí token + user.
app.post("/api/login", (req, res) => {
  const { email, password } = req.body ?? {};

  const account = accounts.find(
    (a) => a.email === email && a.password === password
  );

  if (!account) {
    return res.status(401).json({ error: "Neplatné přihlašovací údaje" });
  }

  const user = { name: account.name, email: account.email };
  const token = randomBytes(24).toString("hex");
  tokens.set(token, user);

  return res.json({ token, user });
});

// GET /api/me — vrátí informace o přihlášeném uživateli.
app.get("/api/me", requireAuth, (req, res) => {
  res.json({ name: req.user.name, email: req.user.email });
});

// GET /api/news — vrátí kurátorovaný seznam AI novinek.
app.get("/api/news", requireAuth, (_req, res) => {
  res.json({ news });
});

app.listen(PORT, () => {
  console.log(`Builders Day Prague backend běží na http://localhost:${PORT}`);
});
