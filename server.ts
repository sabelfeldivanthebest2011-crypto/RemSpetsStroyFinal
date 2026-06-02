import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import fs from "fs/promises";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Health check API route first
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Vite middleware for development vs static asset serving for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "custom", // "custom" prevents Vite from automatically doing SPA fallback (sending index.html) for all routes
    });
    app.use(vite.middlewares);

    // Prevent SPA fallback for /sout route
    app.use("/sout", (req, res) => {
      res.status(404).send("PDF not found");
    });

    // Manual SPA fallback for development
    app.use("*", async (req, res, next) => {
      try {
        const url = req.originalUrl;
        
        let template = await fs.readFile(
          path.resolve(process.cwd(), 'index.html'),
          'utf-8',
        );
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });

  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    
    // Do not return index.html for static assets or PDFs, return 404 instead
    app.use("/sout", (req, res) => {
      res.status(404).send("PDF not found");
    });
    
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
