import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({ limit: "12mb" }));
app.use(express.static(path.join(__dirname, "public")));

const PORT = process.env.PORT || 10000;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
const MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, app: "KRISHI AI", aiConfigured: Boolean(GEMINI_API_KEY) });
});

app.post("/api/ask", async (req, res) => {
  try {
    if (!GEMINI_API_KEY) return res.status(503).json({ error: "AI key not configured on server." });
    const { question, imageBase64, mimeType } = req.body || {};
    if (!question && !imageBase64) return res.status(400).json({ error: "Question or crop photo is required." });

    const parts = [];
    if (question) parts.push({ text: question });
    if (imageBase64) {
      parts.push({ inline_data: { mime_type: mimeType || "image/jpeg", data: imageBase64 } });
      parts.push({ text: "You are a careful agriculture assistant. Examine the crop photo for visible signs only. Give possible causes, confidence level, safe general next steps, and advise confirmation by a local agricultural officer. Do not claim certainty from an image alone. Reply in Hindi." });
    } else {
      parts.push({ text: "You are KRISHI AI, a careful agriculture assistant. Answer in simple Hindi. Give practical, safe advice and mention when local expert confirmation is needed." });
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(MODEL)}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`;
    const upstream = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts }] })
    });
    const data = await upstream.json();
    if (!upstream.ok) return res.status(upstream.status).json({ error: data.error?.message || "AI service error." });
    const answer = data.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("\n").trim();
    res.json({ answer: answer || "अभी जवाब नहीं मिला। दोबारा कोशिश करें।" });
  } catch (e) {
    res.status(500).json({ error: "Server error. Please try again." });
  }
});

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
app.listen(PORT, () => console.log(`KRISHI AI running on ${PORT}`));
