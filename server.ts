import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { ALL_RECORDS, OFFICIAL_PORTAL_CATALOG } from './src/data/records';
import { STATE_MAP } from './src/data/states';
import { PortalSourceStatus } from './src/types/jansetu';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);

const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

const ttsAi = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

const LANGUAGE_NAMES: Record<string, string> = {
  en: 'English',
  hi: 'Hindi (हिन्दी)',
  mr: 'Marathi (मराठी)',
  bn: 'Bengali (বাংলা)',
  ta: 'Tamil (தமிழ்)',
  te: 'Telugu (తెలుగు)',
};

const syncCache = {
  lastFullRun: new Date().toISOString(),
  nextScheduledRun: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
  portals: OFFICIAL_PORTAL_CATALOG.map((p) => ({
    ...p,
    status: 'pending' as PortalSourceStatus['status'],
    lastChecked: new Date().toISOString(),
  })) as PortalSourceStatus[],
};

async function probePortal(portal: Omit<PortalSourceStatus, 'status' | 'lastChecked'>): Promise<PortalSourceStatus> {
  const started = Date.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5500);
  try {
    let res = await fetch(portal.url, {
      method: 'HEAD',
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': 'JanSetu-Civic-Portal-Verifier/1.0',
      },
    });
    if (res.status === 405 || res.status === 403) {
      res = await fetch(portal.url, {
        method: 'GET',
        redirect: 'follow',
        signal: controller.signal,
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; JanSetu-Civic-Portal-Verifier/1.0)',
        },
      });
    }
    const latencyMs = Date.now() - started;
    const isOk = res.status >= 200 && res.status < 405;
    return {
      ...portal,
      status: isOk ? 'reachable' : 'degraded',
      httpStatus: res.status,
      latencyMs,
      lastChecked: new Date().toISOString(),
    };
  } catch {
    return {
      ...portal,
      status: 'degraded',
      latencyMs: Date.now() - started,
      lastChecked: new Date().toISOString(),
    };
  } finally {
    clearTimeout(timer);
  }
}

async function runPortalSync(): Promise<PortalSourceStatus[]> {
  const results = await Promise.all(OFFICIAL_PORTAL_CATALOG.map((p) => probePortal(p)));
  syncCache.portals = results;
  syncCache.lastFullRun = new Date().toISOString();
  syncCache.nextScheduledRun = new Date(Date.now() + 15 * 60 * 1000).toISOString();
  return results;
}

const QUERY_STOP_WORDS = new Set([
  'what',
  'are',
  'the',
  'for',
  'and',
  'top',
  'scheme',
  'schemes',
  'how',
  'can',
  'check',
  'about',
  'with',
  'your',
  'which',
  'active',
  'explain',
  'rules',
  'india',
  'government',
  'central',
  'state',
]);

function findRelevantRecords(query: string, stateCode?: string) {
  const cleanedTokens = query
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .map((t) => t.replace(/(es|s)$/, (m) => (t.length > 5 && m === 'es' ? '' : t.length > 4 && m === 's' ? '' : m)))
    .filter((t) => t.length >= 3 && !QUERY_STOP_WORDS.has(t));

  const scored = ALL_RECORDS.map((rec) => {
    let score = 0;
    if (stateCode && stateCode !== 'ALL' && rec.jurisdiction === stateCode) score += 4;
    if (rec.jurisdiction === 'Central') score += 1;
    const text = `${rec.title} ${rec.summary} ${rec.sector} ${rec.ministry} ${rec.beneficiaryGroups.join(' ')}`.toLowerCase();
    for (const token of cleanedTokens) {
      if (text.includes(token)) score += 5;
    }
    return { rec, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map((s) => s.rec);
}

function isOfficialIndianGovUrl(rawUrl: string): boolean {
  try {
    const host = new URL(rawUrl).hostname.toLowerCase();
    return (
      host.endsWith('.gov.in') ||
      host.endsWith('.nic.in') ||
      host === 'rbi.org.in' ||
      host.endsWith('.rbi.org.in') ||
      host === 'jansamarth.in' ||
      host.endsWith('.jansamarth.in')
    );
  } catch {
    return false;
  }
}

function extractFriendlyAiError(err: unknown): { status: number; message: string; rawDetail: string } {
  const raw = err instanceof Error ? err.message : String(err ?? '');
  const rawDetail = raw.slice(0, 300);
  if (raw.includes('429') || raw.includes('RESOURCE_EXHAUSTED') || raw.toLowerCase().includes('quota')) {
    return {
      status: 429,
      message:
        'Live AI request quota is temporarily exhausted. Review the verified official portal matches below or click Retry shortly.',
      rawDetail,
    };
  }
  if (raw.includes('503') || raw.includes('UNAVAILABLE') || raw.toLowerCase().includes('high demand')) {
    return {
      status: 503,
      message:
        'The live AI model is experiencing a brief high-demand spike. Review the verified official portal matches below or click Retry in a few seconds.',
      rawDetail,
    };
  }
  if (raw.includes('403') || raw.includes('PERMISSION_DENIED') || raw.includes('API_KEY_INVALID')) {
    return {
      status: 503,
      message:
        'The AI service credentials are unavailable right now. Review the verified official portal matches below.',
      rawDetail,
    };
  }
  if (raw.includes('404') || raw.includes('NOT_FOUND')) {
    return {
      status: 502,
      message:
        'The requested AI model endpoint was not found. Review the verified official portal matches below.',
      rawDetail,
    };
  }
  if (raw.includes('400') || raw.includes('INVALID_ARGUMENT')) {
    return {
      status: 400,
      message:
        'The AI request could not be processed with the current parameters. Review the verified official portal matches below.',
      rawDetail,
    };
  }
  return {
    status: 502,
    message: 'Unable to reach the live AI Advisor right now. Review the verified official portal matches below.',
    rawDetail,
  };
}

function isTransientAiError(err: unknown): boolean {
  const raw = err instanceof Error ? err.message : String(err ?? '');
  return (
    raw.includes('503') ||
    raw.includes('UNAVAILABLE') ||
    raw.includes('429') ||
    raw.includes('RESOURCE_EXHAUSTED') ||
    raw.toLowerCase().includes('high demand') ||
    raw.includes('ECONNRESET') ||
    raw.includes('ETIMEDOUT')
  );
}

async function generateWithBackoff<T>(fn: () => Promise<T>, maxRetries = 2, baseDelayMs = 650): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      if (attempt < maxRetries && isTransientAiError(err)) {
        const delay = baseDelayMs * Math.pow(2, attempt);
        await new Promise((resolve) => setTimeout(resolve, delay));
        continue;
      }
      throw err;
    }
  }
  throw lastErr;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Sync Endpoints
  app.get('/api/sync/status', (_req, res) => {
    res.json({
      lastFullRun: syncCache.lastFullRun,
      nextScheduledRun: syncCache.nextScheduledRun,
      portals: syncCache.portals,
    });
  });

  app.post('/api/sync/check', async (_req, res) => {
    const portals = await runPortalSync();
    res.json({
      lastFullRun: syncCache.lastFullRun,
      nextScheduledRun: syncCache.nextScheduledRun,
      portals,
    });
  });

  // Grounded Civic AI Advisor
  app.post('/api/chat', async (req, res) => {
    const { message, language = 'en', stateCode = 'MH', history = [] } = req.body ?? {};
    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ error: 'Please enter a valid question.' });
    }

    const stateInfo = STATE_MAP.get(String(stateCode));
    const matchedRecords = findRelevantRecords(message, stateCode);
    const fallbackRecords = matchedRecords.slice(0, 3).map((r) => ({
      id: r.id,
      title: r.title,
      hindiTitle: r.hindiTitle,
      benefitOrMandate: r.benefitOrMandate,
      summary: r.summary,
      eligibilitySummary: r.eligibilitySummary,
      requiredDocuments: r.requiredDocuments,
      officialPortalName: r.officialPortalName,
      officialUrl: r.officialUrl,
    }));

    if (!ai) {
      return res.status(503).json({
        error:
          'The live AI service is temporarily unavailable because server runtime credentials are not set.',
        fallbackRecords,
      });
    }

    try {
      const contextText = matchedRecords
        .map(
          (r) =>
            `- [${r.jurisdiction === 'Central' ? 'Central' : `State: ${r.jurisdiction}`}] ${r.title} (${r.ministry}): ${r.benefitOrMandate}. Summary: ${r.summary} Official URL: ${r.officialUrl}`
        )
        .join('\n');

      const targetLang = LANGUAGE_NAMES[String(language)] ?? 'English';
      const systemInstruction = `You are JanSetu AI, India's official civic guidance assistant for government schemes, policies, and statutory compliances.
RULES:
1. Respond strictly in ${targetLang}.
2. Ground all answers ONLY in official Indian government sources (.gov.in, .nic.in, india.gov.in, myscheme.gov.in, pib.gov.in, rbi.org.in, jansamarth.in, gst.gov.in, incometax.gov.in, and official State portals). Never cite private blogs or unofficial third-party sites.
3. The resident's selected State/UT of belonging is: ${stateInfo ? `${stateInfo.name} (${stateInfo.officialPortal}, Nodal Dept: ${stateInfo.nodalDepartment})` : 'All India'}.
4. Structure answers clearly with: (a) Eligibility & Key Benefit/Mandate, (b) Required Documents, (c) Step-by-Step Action, and (d) Official Portal Name.
5. Keep responses concise (under 240 words) and easy to listen to aloud.

Curated verified official records relevant to this query:
${contextText}`;

      const recentHistory = Array.isArray(history)
        ? history.slice(-4).map((m: { role: string; content: string }) => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: String(m.content || '') }],
          }))
        : [];

      const contents = [
        ...recentHistory,
        { role: 'user', parts: [{ text: message.trim() }] },
      ];

      let response;
      try {
        response = await generateWithBackoff(
          () =>
            ai.models.generateContent({
              model: 'gemini-4-hydrogen',
              contents,
              config: {
                systemInstruction,
                tools: [{ googleSearch: {} }],
                thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
              },
            }),
          1,
          500
        );
      } catch (primaryErr) {
        console.warn('[/api/chat] primary attempt unavailable:', extractFriendlyAiError(primaryErr).status);
        try {
          response = await generateWithBackoff(
            () =>
              ai.models.generateContent({
                model: 'gemini-4-hydrogen',
                contents,
                config: {
                  systemInstruction,
                },
              }),
            1,
            600
          );
        } catch (secondaryErr) {
          console.warn('[/api/chat] secondary attempt unavailable:', extractFriendlyAiError(secondaryErr).status);
          response = await generateWithBackoff(
            () =>
              ai.models.generateContent({
                model: 'gemini-3.1-flash-lite',
                contents,
                config: {
                  systemInstruction,
                },
              }),
            1,
            700
          );
        }
      }

      const reply = response.text?.trim();
      if (!reply) {
        return res.status(502).json({
          error: 'No response text was returned by the civic AI model. Please try rephrasing.',
          fallbackRecords,
        });
      }

      const groundingChunks =
        response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
      const officialCitations: { title: string; url: string }[] = [];
      const seenUrls = new Set<string>();

      for (const chunk of groundingChunks) {
        const uri = chunk?.web?.uri;
        const title = chunk?.web?.title;
        if (uri && isOfficialIndianGovUrl(uri) && !seenUrls.has(uri)) {
          seenUrls.add(uri);
          officialCitations.push({
            title: title || new URL(uri).hostname,
            url: uri,
          });
        }
      }

      for (const rec of matchedRecords.slice(0, 3)) {
        if (!seenUrls.has(rec.officialUrl)) {
          seenUrls.add(rec.officialUrl);
          officialCitations.push({
            title: `${rec.title} (${rec.officialPortalName})`,
            url: rec.officialUrl,
          });
        }
      }

      return res.json({
        reply,
        citations: officialCitations.slice(0, 5),
      });
    } catch (err: unknown) {
      const friendly = extractFriendlyAiError(err);
      console.warn('[/api/chat] transient upstream fallback served:', friendly.status, friendly.rawDetail);
      return res.status(friendly.status).json({
        error: friendly.message,
        fallbackRecords,
      });
    }
  });

  // Optional HD Neural Voice TTS via Gemini 3.8 Flash Lite TTS
  app.post('/api/tts', async (req, res) => {
    try {
      const { text, language = 'en' } = req.body ?? {};
      if (!text || typeof text !== 'string' || !text.trim()) {
        return res.status(400).json({ error: 'Text is required for audio synthesis.' });
      }
      if (!ttsAi) {
        return res.status(503).json({
          error: 'HD Neural Voice requires server runtime AI credentials; use Free Browser Speech instead.',
        });
      }

      const trimmedText = text.trim().slice(0, 900);
      const langLabel = LANGUAGE_NAMES[String(language)] ?? 'English';
      const response = await generateWithBackoff(
        () =>
          ttsAi.models.generateContent({
            model: 'gemini-3.8-flash-lite-tts',
            contents: [
              {
                role: 'user',
                parts: [
                  {
                    text: trimmedText,
                    speechMetadata: {
                      style: `Clear, calm Indian civic information narrator speaking in ${langLabel}`,
                    },
                  },
                ],
              },
            ],
            config: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: 'Kore' },
                },
              },
            },
          }),
        1,
        500
      );

      const base64Audio =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!base64Audio) {
        return res.status(502).json({
          error: 'HD Voice could not synthesize audio for this snippet. Playing via Free Browser Speech.',
        });
      }

      return res.json({
        audioBase64: base64Audio,
        mimeType: 'audio/wav',
      });
    } catch (err: unknown) {
      const friendly = extractFriendlyAiError(err);
      console.warn('[/api/tts] transient fallback:', friendly.status);
      return res.status(friendly.status).json({
        error: 'HD Voice is busy right now; playing via Free Browser Speech.',
      });
    }
  });

  // Vite or static serving
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`JanSetu server listening on http://0.0.0.0:${PORT}`);
    // Run initial background portal verification + scheduled 15-min refresh
    runPortalSync().catch(() => {});
    setInterval(() => {
      runPortalSync().catch(() => {});
    }, 15 * 60 * 1000);
  });
}

startServer();
