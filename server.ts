import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3001;

  app.use(cors());
  app.use(express.json());

  // AI Assistant Chat Proxy - Backend endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;

      if (!message || !message.trim()) {
        return res.status(400).json({ error: "Message is required" });
      }

      const apiKey = process.env.NVIDIA_API_KEY;
      if (!apiKey) {
        console.error("NVIDIA_API_KEY not configured");
        return res.status(500).json({ error: "AI service not configured" });
      }

      const response = await axios.post(
        "https://integrate.api.nvidia.com/v1/chat/completions",
        {
          model: "nvidia/nemotron-3-super-120b-a12b",
          messages: [
            {
              role: "system",
              content: "You are an AI Research Assistant. Help users understand papers, find literature gaps, and explain complex topics."
            },
            {
              role: "user",
              content: message
            }
          ],
          temperature: 0.7,
          top_p: 0.9,
          max_tokens: 1024,
        },
        {
          headers: {
            "Authorization": `Bearer ${apiKey}`,
            "Content-Type": "application/json"
          }
        }
      );

      const reply = response.data.choices[0]?.message?.content || "Sorry, I couldn't generate a response.";
      res.json({ reply });
    } catch (error: any) {
      console.error("AI Chat Error:", error.response?.data || error.message);

      if (error.response?.status === 401) {
        return res.status(401).json({ error: "Invalid NVIDIA API key" });
      }
      if (error.response?.status === 429) {
        return res.status(429).json({ error: "Rate limit exceeded. Please try again later." });
      }

      res.status(500).json({ error: error.message || "Failed to get AI response" });
    }
  });

  // Health check endpoint
  app.get("/api/health", (req, res) => res.json({ status: "ok" }));

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: { port: 24679 } },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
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
