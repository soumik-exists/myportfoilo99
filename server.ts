import express from "express";
import { createServer as createViteServer } from "vite";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import db, { initDb } from "./db.ts";
import path from "path";

const JWT_SECRET = process.env.JWT_SECRET || "portfolio-secret-key-123";

const app = express();
app.use(express.json({ limit: '10mb' }));

// Initialize DB
initDb();

const PORT = 3000;

// Auth Middleware
const authenticate = (req: any, res: any, next: any) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Unauthorized" });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ error: "Invalid token" });
  }
};

// --- API Routes ---

// Auth
app.post("/api/auth/login", (req, res) => {
  const { username, password } = req.body;
  const user = db.prepare("SELECT * FROM users WHERE username = ?").get(username) as any;
  
  if (!user && username === "admin") {
    const hashedPassword = bcrypt.hashSync(password, 10);
    db.prepare("INSERT INTO users (username, password) VALUES (?, ?)").run(username, hashedPassword);
    const newUser = db.prepare("SELECT * FROM users WHERE username = ?").get(username) as any;
    const token = jwt.sign({ id: newUser.id, username: newUser.username }, JWT_SECRET);
    return res.json({ token });
  }

  if (user && bcrypt.compareSync(password, user.password)) {
    const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET);
    res.json({ token });
  } else {
    res.status(401).json({ error: "Invalid credentials" });
  }
});

// Projects
app.get("/api/projects", (req, res) => {
  const projects = db.prepare("SELECT * FROM projects ORDER BY displayOrder ASC").all();
  res.json(projects);
});

app.post("/api/projects", authenticate, (req, res) => {
  const { title, description, category, imageUrl, link } = req.body;
  const result = db.prepare(
    "INSERT INTO projects (title, description, category, imageUrl, link) VALUES (?, ?, ?, ?, ?)"
  ).run(title, description, category, imageUrl, link);
  res.json({ id: result.lastInsertRowid });
});

app.put("/api/projects/:id", authenticate, (req, res) => {
  const { title, description, category, imageUrl, link } = req.body;
  db.prepare(
    "UPDATE projects SET title = ?, description = ?, category = ?, imageUrl = ?, link = ? WHERE id = ?"
  ).run(title, description, category, imageUrl, link, req.params.id);
  res.json({ success: true });
});

app.delete("/api/projects/:id", authenticate, (req, res) => {
  db.prepare("DELETE FROM projects WHERE id = ?").run(req.params.id);
  res.json({ success: true });
});

// Settings
app.get("/api/settings", (req, res) => {
  const rows = db.prepare("SELECT * FROM settings").all() as any[];
  const settings = rows.reduce((acc, row) => ({ ...acc, [row.key]: row.value }), {});
  res.json(settings);
});

app.post("/api/settings", authenticate, (req, res) => {
  const updates = req.body;
  const stmt = db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)");
  const transaction = db.transaction((data) => {
    for (const [key, value] of Object.entries(data)) {
      stmt.run(key, value);
    }
  });
  transaction(updates);
  res.json({ success: true });
});

// Services
app.get("/api/services", (req, res) => {
  const services = db.prepare("SELECT * FROM services").all();
  res.json(services);
});

// Reviews
app.get("/api/reviews", (req, res) => {
  const reviews = db.prepare("SELECT * FROM reviews").all();
  res.json(reviews);
});

app.post("/api/reviews", authenticate, (req, res) => {
  const { clientName, clientRole, content, rating, avatarUrl } = req.body;
  const result = db.prepare(
    "INSERT INTO reviews (clientName, clientRole, content, rating, avatarUrl) VALUES (?, ?, ?, ?, ?)"
  ).run(clientName, clientRole, content, rating, avatarUrl);
  res.json({ id: result.lastInsertRowid });
});

app.put("/api/reviews/:id", authenticate, (req, res) => {
  const { clientName, clientRole, content, rating, avatarUrl } = req.body;
  db.prepare(
    "UPDATE reviews SET clientName = ?, clientRole = ?, content = ?, rating = ?, avatarUrl = ? WHERE id = ?"
  ).run(clientName, clientRole, content, rating, avatarUrl, req.params.id);
  res.json({ success: true });
});

app.delete("/api/reviews/:id", authenticate, (req, res) => {
  db.prepare("DELETE FROM reviews WHERE id = ?").run(req.params.id);
  res.json({ success: true });
});

// --- Backup & Restore ---
app.get("/api/admin/export", authenticate, (req, res) => {
  const data = {
    projects: db.prepare("SELECT * FROM projects").all(),
    reviews: db.prepare("SELECT * FROM reviews").all(),
    settings: db.prepare("SELECT * FROM settings").all(),
    services: db.prepare("SELECT * FROM services").all(),
  };
  res.json(data);
});

app.post("/api/admin/import", authenticate, (req, res) => {
  const { projects, reviews, settings, services } = req.body;
  
  try {
    const transaction = db.transaction(() => {
      // Clear existing data
      db.prepare("DELETE FROM projects").run();
      db.prepare("DELETE FROM reviews").run();
      db.prepare("DELETE FROM settings").run();
      db.prepare("DELETE FROM services").run();

      // Insert projects
      const insertProject = db.prepare("INSERT INTO projects (id, title, description, category, imageUrl, link, displayOrder) VALUES (?, ?, ?, ?, ?, ?, ?)");
      projects.forEach((p: any) => insertProject.run(p.id, p.title, p.description, p.category, p.imageUrl, p.link, p.displayOrder));

      // Insert reviews
      const insertReview = db.prepare("INSERT INTO reviews (id, clientName, clientRole, content, rating, avatarUrl) VALUES (?, ?, ?, ?, ?, ?)");
      reviews.forEach((r: any) => insertReview.run(r.id, r.clientName, r.clientRole, r.content, r.rating, r.avatarUrl));

      // Insert settings
      const insertSetting = db.prepare("INSERT INTO settings (key, value) VALUES (?, ?)");
      settings.forEach((s: any) => insertSetting.run(s.key, s.value));

      // Insert services
      const insertService = db.prepare("INSERT INTO services (id, title, description, icon) VALUES (?, ?, ?, ?)");
      services.forEach((s: any) => insertService.run(s.id, s.title, s.description, s.icon));
    });
    
    transaction();
    res.json({ success: true });
  } catch (error) {
    console.error("Import error:", error);
    res.status(500).json({ error: "Failed to import data" });
  }
});

// Vite middleware for development
if (process.env.NODE_ENV !== "production") {
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "spa",
  });
  app.use(vite.middlewares);
} else {
  app.use(express.static(path.resolve("dist")));
}

// Only start the server if not running on Vercel
if (process.env.VERCEL !== '1') {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

export default app;
