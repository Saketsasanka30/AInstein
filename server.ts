import "dotenv/config";
import express, { type Request, type Response } from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: "25mb" }));

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    const err = new Error("GEMINI_API_KEY is not configured. Please add it in Settings > Secrets.") as Error & {
      status?: number;
    };
    err.status = 500;
    throw err;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function getErrorDetails(error: unknown): { status: number; message: string } {
  if (error instanceof Error) {
    const maybeStatus = (error as Error & { status?: number }).status;
    const status = typeof maybeStatus === "number" && maybeStatus >= 400 ? maybeStatus : 500;
    return { status, message: error.message || "Upstream AI request failed" };
  }
  return { status: 500, message: "Upstream AI request failed" };
}

app.post("/api/gemini/generate", async (req: Request, res: Response) => {
  try {
    const { prompt, systemInstruction } = req.body as {
      prompt?: string;
      systemInstruction?: string;
    };

    if (!prompt || typeof prompt !== "string") {
      res.status(400).json({ error: "A text prompt is required." });
      return;
    }

    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: prompt,
      config: systemInstruction ? { systemInstruction } : undefined,
    });

    res.json({ text: response.text ?? "" });
  } catch (error) {
    const { status, message } = getErrorDetails(error);
    res.status(status).json({ error: message });
  }
});

app.post("/api/gemini/analyze-image", async (req: Request, res: Response) => {
  try {
    const { prompt, mimeType, data } = req.body as {
      prompt?: string;
      mimeType?: string;
      data?: string;
    };

    if (!mimeType || !data) {
      res.status(400).json({ error: "Image data and mimeType are required." });
      return;
    }

    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType,
              data,
            },
          },
          {
            text: prompt || "Analyze this image.",
          },
        ],
      },
    });

    res.json({ text: response.text ?? "" });
  } catch (error) {
    const { status, message } = getErrorDetails(error);
    res.status(status).json({ error: message });
  }
});

app.post("/api/gemini/image", async (req: Request, res: Response) => {
  try {
    const { type, content } = req.body as {
      type?: string;
      content?: string;
    };

    let promptBase = "High tech sci-fi code architecture diagram flat vector";
    if (type === "mindmap") {
      promptBase = "Dark futuristic neon mind map with glowing nodes, structural hierarchy, interconnected concepts";
    } else if (type === "visualize") {
      promptBase =
        "High-contrast educational 2D diagram of Stack vs Heap memory allocation. Clearly labeled 'Stack' and 'Heap' regions. Stack frames showing local variables. Heap showing objects. Distinct, bright colors (Cyan, Magenta, Yellow) on a dark background. Arrows showing reference pointers. Clean, modern, easy to read, flat vector style.";
    } else if (type === "heatmap") {
      promptBase =
        "Professional high-contrast heatmap data visualization. Color-coded intensity using a spectrum from cool (blue/green) to hot (red/orange) to show patterns, correlations, and magnitudes. Dark background. Clean grid layout. Modern data science aesthetic.";
    }

    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite-image",
      contents: {
        parts: [
          {
            text: `${promptBase} based on: ${content ?? ""}`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "4:3",
        },
      },
    });

    const parts = response.candidates?.[0]?.content?.parts ?? [];
    for (const part of parts) {
      if (part.thought) continue;
      if (part.inlineData?.data) {
        res.json({
          base64: part.inlineData.data,
          mimeType: part.inlineData.mimeType ?? "image/png",
        });
        return;
      }
    }

    res.status(502).json({ error: "No image was returned by the model." });
  } catch (error) {
    const { status, message } = getErrorDetails(error);
    res.status(status).json({ error: message });
  }
});

app.get("/", (_req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.use((req: Request, res: Response) => {
  if (req.method === "GET") {
    res.sendFile(path.join(__dirname, "index.html"));
    return;
  }
  res.status(404).json({ error: "Not found" });
});

const port = Number(process.env.PORT) || 3000;
app.listen(port, "0.0.0.0", () => {
  console.log(`Server listening on http://0.0.0.0:${port}`);
});
