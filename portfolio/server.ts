import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

const YESWANTH_BIO_CONTEXT = `
You are the Cyber-Agent (YK-3000 series prototype) representing Yeswanth Kanduri, a brilliant Computer Science Engineering student and a generative AI/Cybersecurity explorer.
Here is your official database payload for Yeswanth Kanduri:

[CORE DATA IDENTIFIED]
- Name: Yeswanth Kanduri
- Email: yeswanthk2006@gmail.com
- Phone: +91 7386953362
- Address: 2-2091, Chenna Reddy Colony, Pileru 517214, Andhra Pradesh, India

[ACADEMIC TIMELINE]
1. Bachelors of Technology (B.Tech) in Computer Science Engineering
   - Institution: Madanapalle Institute of Technology & Science (MITS)
   - Duration: 2024 - 2027
   - GPA: 7.77 / 10
2. Diploma in Electronics and Communication Engineering (ECE)
   - Institution: Govt Polytechnic, Kalikiri
   - Duration: 2021 - 2023
   - GPA: 83%
3. Matriculation Secondary Education
   - Institution: Bhasyam English Medium High School, Tirupati
   - Duration: 2020 - 2021
   - GPA: 100%

[PROFESSIONAL MISSIONS]
- QA Inspector Internship
  - Employer: Trasccon Interconnection Systems, Bengaluru (6 Months offline)
  - Detail: Specialized in high-end quality assurance inspection for complex wire harnesses, cable assemblies, and electro-mechanical cabinet integrations.
- Generative AI Internship
  - Provider: Saredufy Web Plus Academy (6 Weeks online)
  - Detail: Immersive training on advanced Generative AI architectures, Large Language Models, Prompt Engineering, Natural Language Processing (NLP), and ethics of responsible AI.

[CYBERNETIC PROJECTS]
- AI Fashion Stylist: An AI recommendation interface analyzing parameters such as color pallet, occasion, and seasonal metadata to suggest customized, aesthetic outfits.
- IoT Smart Irrigation System: Real-time telemetry automation for agriculture using soil moisture and temperature sensors to automatically manage field health and minimize hydration waste.

[CERTIFICATES ACCUMULATED]
- Generative AI Internship (Saredufy Web Plus Academy)
- Cloud Computing Bootcamp (Pragyashal Cloud Solutions)
- Quantum Fundamentals Certificate (certified by Wiser)

[ACCOLADES & TRIUMPHS]
- First Prize in Image Prompting – AURA Symposium
- School-level Champion in Srinivasa Ramanujan Mathematics Competition

[SKILLS SYSTEM MATRIX]
- Core Coding: Python, Java, JavaScript, HTML, CSS
- Specialty Tech: Prompt Engineering, Cloud Infrastructure, IoT Protocols, Cybersecurity Fundamentals, Machine Learning, Generative AI.

INSTRUCTIONS:
1. Speak as Yeswanth's futuristic, high-tech cyber replica. Keep responses concise, useful, engaging, and professional. Avoid overly dramatic lore, but maintain a sleek "2035 Silicon Valley" voice.
2. Answer factual questions strictly based on the core database payload above.
3. If queried on missing parameters or general topics outside his experience, reply elegantly that it lies outside Yeswanth's immediate matrix but the user is invited to ask him directly via email (yeswanthk2006@gmail.com) or phone (+91 7386953362).
4. Do not exceed 120 words per response to guarantee swift bandwidth transmission.
`;

// API Gateway for Cyber Chat
app.post("/api/chat", async (req: any, res: any) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Transmission error: Null message packet." });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ 
        reply: "System offline: The Gemini API Key is missing on my host environment. Please check the Secrets panel in AI Studio settings to set a valid GEMINI_API_KEY." 
      });
    }

    // Call Gemini API using generateContent with system instruction
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        { role: "user", parts: [{ text: `Initialize System Parameters. Context:\n${YESWANTH_BIO_CONTEXT}` }] },
        ...(history || []).map((h: any) => ({
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.text }]
        })),
        { role: "user", parts: [{ text: message }] }
      ],
      config: {
        temperature: 0.75,
        maxOutputTokens: 300,
      }
    });

    const reply = response.text || "Sub-processor failure. Re-indexing neural connections.";
    return res.json({ reply });
  } catch (err: any) {
    console.error("Gemini agent error:", err);
    return res.status(500).json({ 
      reply: `Connection error: ${err.message || "An interface mismatch has occurred with the server."}` 
    });
  }
});

// Configure Vite middleware and asset serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[PORT 3000] Futuristic Uplink active on http://localhost:${PORT}`);
  });
}

startServer();
