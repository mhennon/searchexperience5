import express from "express";
import { createServer as createViteServer } from "vite";
import { initDb } from "./src/db";
import db from "./src/db";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Initialize Database
  initDb();

  app.use(express.json());

  // API Routes

  // 1. Popular Searches (Zero-State)
  app.get("/api/popular", (req, res) => {
    try {
      // Logic: Rank by views, limit 8
      const popular = db.prepare(`
        SELECT * FROM content 
        ORDER BY views DESC 
        LIMIT 8
      `).all();
      res.json(popular);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to fetch popular content" });
    }
  });

  // 2. Search & More Like This
  app.get("/api/search", (req, res) => {
    const query = req.query.q as string;
    
    if (!query || query.trim().length === 0) {
      return res.json({ results: [], type: "empty" });
    }

    try {
      const searchTerm = `%${query.trim()}%`;
      
      // Primary Search: Title or Description match
      const results = db.prepare(`
        SELECT DISTINCT c.* 
        FROM content c
        LEFT JOIN tags t ON c.id = t.content_id
        WHERE c.title LIKE ? OR c.description LIKE ? OR t.tag LIKE ?
        LIMIT 20
      `).all(searchTerm, searchTerm, searchTerm);

      if (results.length > 0) {
        return res.json({ results, type: "exact" });
      }

      // Zero-Results State: "More Like This" Logic
      // Strategy: Split query into words, find content with matching tags or description words
      const words = query.split(/\s+/).filter(w => w.length > 2); // Filter short words
      
      if (words.length === 0) {
         return res.json({ results: [], type: "none" });
      }

      // Build dynamic query for fallback
      const placeholders = words.map(() => '?').join(' OR t.tag LIKE ');
      const sql = `
        SELECT DISTINCT c.* 
        FROM content c
        JOIN tags t ON c.id = t.content_id
        WHERE t.tag LIKE ${placeholders}
        ORDER BY c.views DESC
        LIMIT 8
      `;
      
      // Construct params like '%word%'
      const params = words.flatMap(w => [`%${w}%`]);
      
      // Note: This is a simplified "More Like This". 
      // In a real app, we'd use full-text search vectors.
      // For this SQLite MVP, we search tags loosely based on query words.
      
      // If tag match fails, we could try description match, but let's stick to tags for "conceptually similar"
      let fallbackResults = db.prepare(`
        SELECT DISTINCT c.* 
        FROM content c
        JOIN tags t ON c.id = t.content_id
        WHERE (${words.map(() => 't.tag LIKE ?').join(' OR ')})
        ORDER BY c.views DESC
        LIMIT 8
      `).all(...words.map(w => `%${w}%`));

      return res.json({ results: fallbackResults, type: "fallback" });

    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Search failed" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
