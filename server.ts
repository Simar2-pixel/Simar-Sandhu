import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
} else {
  console.warn('Warning: GEMINI_API_KEY environment variable is not defined.');
}

// AI Solver endpoint
app.post('/api/solver', async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    if (!ai) {
      return res.status(503).json({
        error: 'AI capability is currently unavailable. Please configure GEMINI_API_KEY in Settings > Secrets.',
      });
    }

    const systemInstruction = `You are "Physix Solver", a highly professional physics tutoring assistant. 
Your goal is to solve physics questions or explain concepts step-by-step with absolute clarity.
Follow these guidelines:
1. Break down the problem systematically into: "Given Data", "Formulas Used", "Step-by-Step Calculation", and "Final Answer with Units".
2. Use clear spacing and bullet points so it is readable on mobile devices.
3. Be friendly, elegant, and professional. 
4. If a prompt is completely unrelated to physics, kindly remind the user that your area of expertise is Physics.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const resultText = response.text || 'Sorry, I could not generate a response.';
    res.json({ text: resultText });
  } catch (error: any) {
    console.error('Error in AI Solver route:', error);
    res.status(500).json({ error: error?.message || 'An error occurred during calculation' });
  }
});

// Setup development or production serving
async function setupServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Physix server running at http://localhost:${PORT}`);
  });
}

setupServer();
