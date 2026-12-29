import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const MAX_CODE_CHARS = 12000;
const MAX_MSG_CHARS = 800;

const app = express();
app.use(express.json({ limit: '100kb' }));

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function safeTrim(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

app.post('/api/explain-error', async (req, res) => {
  try {
    const body = req.body ?? {};
    const code = safeTrim(body.code, MAX_CODE_CHARS);
    const diag = body.diagnostic ?? {};
    const lang = body.lang === 'fa' ? 'fa' : 'en';

    const diagCode = safeTrim(diag.code, 40);
    const diagSeverity = diag.severity === 'warning' ? 'warning' : 'error';
    const diagLine = Number.isFinite(Number(diag.line)) ? Math.max(1, Math.floor(Number(diag.line))) : 1;
    const diagMessage = safeTrim(diag.message, MAX_MSG_CHARS);
    const diagHint = safeTrim(diag.hint, MAX_MSG_CHARS);

    if (!code || !diagMessage) {
      res.status(400).json({ error: 'Missing required source code or diagnostic message.' });
      return;
    }

    // Extract a compact numbered window around the offending line for crisp context
    const allLines = code.split('\n');
    const winStart = Math.max(0, diagLine - 12);
    const winEnd = Math.min(allLines.length, diagLine + 12);
    const snippetWithLines = allLines
      .slice(winStart, winEnd)
      .map((lineText, idx) => {
        const lineNum = winStart + idx + 1;
        const marker = lineNum === diagLine ? '>>' : '  ';
        return `${marker} ${String(lineNum).padStart(3, ' ')} | ${lineText}`;
      })
      .join('\n');

    const languageInstruction =
      lang === 'fa'
        ? 'Write summary, whyItHappens, and howToFix in clear, calm, natural conversational Iranian Persian (محاوره‌ای ساده و حرفه‌ای — e.g., «می‌شه»، «می‌ده»، «رو»، «یه»، «توی»). Keep it respectful, direct, and easy to understand — NO jokes, NO witty remarks, NO sarcasm, NO slang, and NO stiff literary/formal forms (avoid «می‌باشد»، «را»، «است»). Use a consistent polite "شما" tone («بذارید»، «عوض کنید»، «چک کنید»). Do NOT translate English phrases word-for-word. Keep Blood keywords (needs, fails, provide, match, let mut), error codes, and exampleFix code in English/Blood syntax wrapped in backticks inside prose when helpful.'
        : 'Write summary, whyItHappens, and howToFix in clear, beginner-friendly English.';

    const systemInstruction = [
      'You are a concise compiler diagnostic coach for the Blood programming language.',
      'Key Blood language rules:',
      '- Functions declare capabilities with `needs { std.sys.Fs }` (or `std.http`, `std.clock`, `std.env`).',
      '- Fallible functions declare `fails { FsError }`; callers propagate with `?` or recover with `?? default`.',
      '- Enum variants start with a dot (e.g. `.Queued`, `.Failed`). `match` must be exhaustive across all variants or include `_ =>`.',
      '- Tests isolate I/O with `provide { std.sys.MemFs } { ... }`, `provide { http.Call.Loopback } { ... }`, or `provide { std.clock.Fake } { ... }`.',
      '- Variables are immutable by default; `let mut` is only for reassigned variables (W0104 warns on unused `mut`).',
      'Be accurate, practical, and brief. Do not wrap code in markdown fences inside exampleFix.',
      languageInstruction,
    ].join('\n');

    const prompt = [
      `Diagnostic: ${diagSeverity.toUpperCase()} ${diagCode} at line ${diagLine}`,
      `Message: ${diagMessage}`,
      diagHint ? `Compiler hint: ${diagHint}` : '',
      '',
      'Source context:',
      snippetWithLines,
    ]
      .filter(Boolean)
      .join('\n');

    const ai = getGeminiClient();
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: systemInstruction,
      input: prompt,
      store: false,
      generation_config: { thinking_level: 'low' },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            summary: {
              type: 'string',
              description: 'One short sentence explaining what the compiler caught.',
            },
            whyItHappens: {
              type: 'string',
              description: 'Two to three short sentences explaining why Blood enforces this rule here.',
            },
            howToFix: {
              type: 'string',
              description: 'Direct, concrete step explaining how to fix this line.',
            },
            exampleFix: {
              type: 'string',
              description: 'Minimal Blood code snippet showing just the corrected line or small block. Plain code only, no backticks.',
            },
          },
          required: ['summary', 'whyItHappens', 'howToFix', 'exampleFix'],
        },
      },
    });

    const raw = interaction.output_text?.trim();
    if (!raw) {
      res.status(502).json({ error: 'The model returned an empty explanation. Please try again.' });
      return;
    }

    const parsed = JSON.parse(raw);
    res.json({
      summary: safeTrim(parsed.summary, 400),
      whyItHappens: safeTrim(parsed.whyItHappens, 800),
      howToFix: safeTrim(parsed.howToFix, 800),
      exampleFix: safeTrim(parsed.exampleFix, 1000),
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unexpected server error.';
    const status = message.includes('GEMINI_API_KEY') ? 503 : 500;
    console.error('[explain-error]', message);
    res.status(status).json({ error: message });
  }
});

async function start() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('/{*splat}', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Blood learning server listening on http://0.0.0.0:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
