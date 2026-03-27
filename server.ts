import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Proxy for get-signed-url to bypass CORS
  app.post("/api/proxy/get-signed-url", async (req, res) => {
    const { recordId } = req.body;
    if (!recordId) {
      return res.status(400).json({ error: "recordId is required" });
    }

    try {
      const response = await fetch(`https://n8n-n8n.n4k6yy.easypanel.host/webhook/get-signed-url`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ recordId })
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Proxy error response:', errorText);
        return res.status(response.status).json({ error: "Failed to fetch from webhook", details: errorText });
      }

      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error('Proxy fetch error:', error);
      res.status(500).json({ error: "Internal server error during proxy fetch" });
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
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
