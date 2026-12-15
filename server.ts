import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function extractUrlCitations(interaction: {
  steps?: Array<{
    type?: string;
    content?: Array<{
      type?: string;
      annotations?: Array<{ type?: string; url?: string; title?: string }>;
    }>;
  }>;
}): Array<{ url: string; title?: string }> {
  const seen = new Set<string>();
  const citations: Array<{ url: string; title?: string }> = [];
  for (const step of interaction.steps ?? []) {
    if (step.type === 'model_output') {
      for (const block of step.content ?? []) {
        if (block.type === 'text') {
          for (const ann of block.annotations ?? []) {
            if (ann.type === 'url_citation' && ann.url && !seen.has(ann.url)) {
              seen.add(ann.url);
              citations.push({ url: ann.url, title: ann.title });
            }
          }
        }
      }
    }
  }
  return citations;
}

function safeParseJson<T>(rawText: string | undefined): T | null {
  if (!rawText) return null;
  const trimmed = rawText.trim();
  const fenced = /```(?:json)?\s*([\s\S]*?)```/i.exec(trimmed);
  const candidate = fenced ? fenced[1].trim() : trimmed;
  try {
    return JSON.parse(candidate) as T;
  } catch {
    return null;
  }
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, hasGeminiKey: Boolean(getAiClient()) });
  });

  // Grounded live daily liturgy & CEM euchology inquiry
  app.post('/api/liturgy/ground', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'No hay una clave de Gemini configurada en el servidor (Settings > Secrets) para consultar fuentes en vivo.',
      });
      return;
    }

    const { date, celebrationTitle, hour, season } = req.body ?? {};
    if (!date || typeof date !== 'string') {
      res.status(400).json({ error: 'Debes indicar la fecha litúrgica.' });
      return;
    }

    try {
      const prompt = [
        `Consulta fuentes católicas oficiales en español para la fecha ${date} (${celebrationTitle || ''}, tiempo: ${season || ''}).`,
        `Revisa especialmente el calendario litúrgico de la Conferencia del Episcopado Mexicano (CEM), las lecturas del día (vaticannews.va, dominicos.org, arquidiocesisgdl.org) y la Liturgia de las Horas (${hour || 'Laudes'}).`,
        `Entrega un resumen pastoral estructurado en español (sin reproducir libros litúrgicos completos protegidos, solo citas bíblicas exactas, síntesis temática, sugerencia de eucología CEM, antífona clave y 2 jaculatorias inspiradas en la oración del día).`,
      ].join(' ');

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: prompt,
        tools: [{ type: 'google_search' }],
        store: false,
      });

      const sources = extractUrlCitations(
        interaction as Parameters<typeof extractUrlCitations>[0]
      );

      res.json({
        summary: interaction.output_text ?? '',
        sources,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error al consultar la liturgia con Gemini.';
      res.status(502).json({ error: message });
    }
  });

  // Grounded reading lookup for a specific source (Vatican News, Dominicos, Arquidiócesis de Guadalajara)
  app.post('/api/readings/source', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'No hay una clave de Gemini configurada en el servidor (Settings > Secrets) para consultar la fuente en vivo.',
      });
      return;
    }

    const { date, sourceName, sourceUrl, celebrationTitle, readingCitations } = req.body ?? {};
    if (!date || !sourceName) {
      res.status(400).json({ error: 'Debes indicar la fecha y la fuente de lecturas.' });
      return;
    }

    try {
      const prompt = [
        `Consulta la fuente "${sourceName}" (${sourceUrl || ''}) para las lecturas católicas del día ${date} (${celebrationTitle || ''}).`,
        `Citas de referencia: ${readingCitations || ''}.`,
        `Entrega en español: 1) Confirmación de las citas bíblicas del día según esa fuente, 2) Breve síntesis exegética y pastoral propia de ${sourceName} (3-4 párrafos claros para un seminarista), 3) Sugerencia breve de eucología según el calendario de la CEM.`,
      ].join(' ');

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: prompt,
        tools: [{ type: 'google_search' }],
        store: false,
      });

      const sources = extractUrlCitations(
        interaction as Parameters<typeof extractUrlCitations>[0]
      );

      res.json({
        summary: interaction.output_text ?? '',
        sources,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error al consultar la fuente de lecturas.';
      res.status(502).json({ error: message });
    }
  });

  // Tailored pastoral moniciones via Gemini structured JSON
  app.post('/api/moniciones/adapt', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'No hay clave de Gemini configurada en el servidor (Settings > Secrets). Puedes usar la adaptación local automática.',
      });
      return;
    }

    const { date, celebrationTitle, season, readingCitations, occasion, customContext } =
      req.body ?? {};

    if (!occasion || typeof occasion !== 'string') {
      res.status(400).json({ error: 'Indica para qué ocasión será la monición.' });
      return;
    }

    try {
      const prompt = [
        `Redacta moniciones litúrgicas breves, sobrias y dignas del Rito Romano en español de México para:`,
        `- Fecha: ${date || 'Hoy'} (${celebrationTitle || ''}, ${season || ''})`,
        `- Lecturas: ${readingCitations || 'Lecturas del día'}`,
        `- Ocasión específica: ${occasion}`,
        customContext ? `- Detalles adicionales: ${customContext}` : '',
        `Sigue la Ordenación General del Misal Romano: brevedad, tono pastoral y sin invadir la homilía.`,
      ]
        .filter(Boolean)
        .join('\n');

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: prompt,
        system_instruction:
          'Eres un maestro de ceremonias y formador litúrgico de seminario en México (CEM). Redactas moniciones claras, breves y orantes.',
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              occasion: { type: 'string' },
              entrada: { type: 'string' },
              lecturas: { type: 'string' },
              evangelio: { type: 'string' },
              rubricTip: { type: 'string' },
            },
            required: ['occasion', 'entrada', 'lecturas', 'evangelio', 'rubricTip'],
          },
        },
      });

      const parsed = safeParseJson(interaction.output_text);
      if (!parsed) {
        res.status(502).json({ error: 'La respuesta del modelo no tuvo el formato esperado.' });
        return;
      }
      res.json(parsed);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error al adaptar moniciones.';
      res.status(502).json({ error: message });
    }
  });

  // Patristic, Doctors & Magisterium reflections synthesis
  app.post('/api/reflections', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'No hay clave de Gemini configurada en el servidor (Settings > Secrets) para ampliar reflexiones.',
      });
      return;
    }

    const { date, celebrationTitle, season, readingCitations } = req.body ?? {};

    try {
      const prompt = [
        `Para la celebración "${celebrationTitle || 'del día'}" (${date || ''}, ${season || ''}) con las citas ${readingCitations || 'del día'},`,
        `redacta 3 reflexiones breves para un seminarista:`,
        `1) De un Padre Apostólico (ej. San Ignacio de Antioquía, San Clemente Romano, San Policarpo o Didajé).`,
        `2) De un Padre o Doctor de la Iglesia (ej. San Agustín, San Juan Crisóstomo, Santo Tomás de Aquino, San León Magno).`,
        `3) Del Magisterio de la Iglesia (Concilio Vaticano II, Catecismo, encíclicas o Pastores Dabo Vobis).`,
        `Cada una con cita breve fiel al pensamiento del autor, comentario espiritual y aplicación pastoral concreta para la vida de seminario.`,
      ].join('\n');

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: prompt,
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              reflections: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    id: { type: 'string' },
                    tradition: {
                      type: 'string',
                      enum: ['Padres Apostólicos', 'Doctores de la Iglesia', 'Magisterio'],
                    },
                    author: { type: 'string' },
                    eraOrRole: { type: 'string' },
                    title: { type: 'string' },
                    sourceWork: { type: 'string' },
                    quote: { type: 'string' },
                    reflection: { type: 'string' },
                    pastoralApplication: { type: 'string' },
                  },
                  required: [
                    'id',
                    'tradition',
                    'author',
                    'eraOrRole',
                    'title',
                    'sourceWork',
                    'quote',
                    'reflection',
                    'pastoralApplication',
                  ],
                },
              },
            },
            required: ['reflections'],
          },
        },
      });

      const parsed = safeParseJson<{ reflections: unknown[] }>(interaction.output_text);
      if (!parsed?.reflections) {
        res.status(502).json({ error: 'No se pudo interpretar la reflexión patrística.' });
        return;
      }
      res.json(parsed);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error al generar reflexiones.';
      res.status(502).json({ error: message });
    }
  });

  // Live grounded Catholic & Mexico news (Vatican, World Church, CEM, Mexico)
  app.post('/api/news', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'No hay clave de Gemini configurada en el servidor (Settings > Secrets) para actualizar noticias en vivo.',
      });
      return;
    }

    const { date } = req.body ?? {};

    try {
      const prompt = [
        `Busca las 5 noticias más importantes, reales y recientes (alrededor de ${date || 'hoy'}) en español para cada una de estas 4 categorías SIN REPETIR noticias entre categorías:`,
        `1) "Vaticano" (5 noticias sobre la Santa Sede, el Papa, Dicasterios, vaticannews.va/es)`,
        `2) "Iglesia en el Mundo" (5 noticias de la Iglesia Católica internacional en América, Europa, África o Asia, excluyendo México y Vaticano)`,
        `3) "CEM" (5 noticias propias de la Conferencia del Episcopado Mexicano, obispos de México, diócesis mexicanas, seminarios o Cáritas México, ej. cem.org.mx, desdelafe.mx)`,
        `4) "México" (5 noticias GENERALES de actualidad nacional en México: economía, política, congreso, seguridad, educación, sociedad, infraestructura o clima de medios mexicanos como El Universal, El Financiero, Milenio, Animal Político; NO repitas noticias eclesiales de la CEM aquí).`,
        `Responde ÚNICAMENTE con un JSON válido con 20 elementos (5 por cada categoría) con la forma:`,
        `{"items":[{"category":"Vaticano"|"Iglesia en el Mundo"|"CEM"|"México","title":"...","date":"...","sourceName":"...","sourceUrl":"https://...","bullets":["punto 1","punto 2","punto 3"]}]}`,
        `Asegura que cada noticia tenga 3 puntos concretos, URL real de la fuente y cero duplicados.`,
      ].join('\n');

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: prompt,
        tools: [{ type: 'google_search' }],
        store: false,
      });

      const citations = extractUrlCitations(
        interaction as Parameters<typeof extractUrlCitations>[0]
      );
      const parsed = safeParseJson<{
        items?: Array<{
          category?: string;
          title?: string;
          date?: string;
          sourceName?: string;
          sourceUrl?: string;
          bullets?: string[];
        }>;
      }>(interaction.output_text);

      if (!parsed?.items?.length) {
        res.json({
          items: [],
          rawSummary: interaction.output_text ?? '',
          citations,
        });
        return;
      }

      const leadImageByCategory: Record<string, { path: string; alt: string }> = {
        Vaticano: {
          path: '/src/assets/images/news_vatican_basilica_1797355525027.jpg',
          alt: 'Plaza de San Pedro en el Vaticano',
        },
        'Iglesia en el Mundo': {
          path: '/src/assets/images/hero_liturgy_altar_1797355524288.jpg',
          alt: 'Capilla litúrgica y formación sacerdotal',
        },
        CEM: {
          path: '/src/assets/images/news_mexico_basilica_1797355525921.jpg',
          alt: 'Basílica de Guadalupe y Conferencia del Episcopado Mexicano',
        },
      };

      const seenCategoriesCount: Record<string, number> = {};
      const seenTitles = new Set<string>();
      const normalized = parsed.items
        .filter((item) => {
          const titleKey = (item.title || '').trim().toLowerCase();
          if (!titleKey || seenTitles.has(titleKey)) return false;
          seenTitles.add(titleKey);
          return true;
        })
        .map((item, idx) => {
          const cat =
            item.category === 'Vaticano' ||
            item.category === 'Iglesia en el Mundo' ||
            item.category === 'CEM' ||
            item.category === 'México'
              ? item.category
              : 'Vaticano';
          seenCategoriesCount[cat] = (seenCategoriesCount[cat] || 0) + 1;
          const isLead = seenCategoriesCount[cat] === 1 && leadImageByCategory[cat];
          const fallbackUrl = citations[idx]?.url || 'https://www.vaticannews.va/es.html';
          return {
            id: `live-news-${idx}-${Date.now()}`,
            category: cat,
            title: item.title || 'Actualidad informativa',
            date: item.date || date || 'Hoy',
            sourceName: item.sourceName || 'Fuente verificada',
            sourceUrl:
              item.sourceUrl && item.sourceUrl.startsWith('http')
                ? item.sourceUrl
                : fallbackUrl,
            bullets:
              Array.isArray(item.bullets) && item.bullets.length > 0
                ? item.bullets
                : ['Información verificada en fuente oficial.'],
            ...(isLead ? { imagePath: isLead.path, imageAlt: isLead.alt } : {}),
          };
        });

      res.json({ items: normalized, citations });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error al consultar noticias en vivo.';
      res.status(502).json({ error: message });
    }
  });

  // Live grounded Pope Angelus / Regina Caeli synthesis by concrete points
  app.post('/api/angelus', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'No hay clave de Gemini configurada en el servidor (Settings > Secrets) para consultar el Ángelus más reciente en vivo.',
      });
      return;
    }

    const { date, season } = req.body ?? {};
    const isEaster = season === 'Pascua' || season === 'Tiempo Pascual';

    try {
      const prompt = [
        `Busca en vatican.va y vaticannews.va/es el ${isEaster ? 'Regina Caeli' : 'Ángelus'} más reciente del Papa alrededor de ${date || 'hoy'}.`,
        `Responde ÚNICAMENTE con un JSON válido con el arreglo "entries" (2 a 3 entregas recientes, siendo la primera la más reciente) con esta forma:`,
        `{"entries":[{"dateLabel":"...","liturgicalOccasion":"...","title":"...","popeName":"Santo Padre","summaryBullets":["punto concreto 1","punto concreto 2","punto concreto 3","punto concreto 4"],"keyQuote":"...","prayerIntention":"...","sourceName":"Vatican News / Santa Sede","sourceUrl":"https://...","isReginaCaeli":${isEaster}}]}`,
        `Cada entrada debe tener una pequeña síntesis clara de 3 a 5 puntos concretos en español, cita breve fiel y URL real de la fuente oficial.`,
      ].join('\n');

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: prompt,
        tools: [{ type: 'google_search' }],
        store: false,
      });

      const citations = extractUrlCitations(
        interaction as Parameters<typeof extractUrlCitations>[0]
      );
      const parsed = safeParseJson<{
        entries?: Array<{
          dateLabel?: string;
          liturgicalOccasion?: string;
          title?: string;
          popeName?: string;
          summaryBullets?: string[];
          keyQuote?: string;
          prayerIntention?: string;
          sourceName?: string;
          sourceUrl?: string;
          isReginaCaeli?: boolean;
        }>;
      }>(interaction.output_text);

      if (!parsed?.entries?.length) {
        res.status(502).json({
          error: 'No se pudo obtener una síntesis estructurada del Ángelus en este intento.',
        });
        return;
      }

      const entries = parsed.entries.map((item, idx) => ({
        id: `live-angelus-${idx}-${Date.now()}`,
        dateLabel: item.dateLabel || date || 'Reciente',
        liturgicalOccasion: item.liturgicalOccasion || 'Plaza de San Pedro',
        title: item.title || 'Ángelus del Santo Padre',
        popeName: item.popeName || 'Santo Padre',
        summaryBullets:
          Array.isArray(item.summaryBullets) && item.summaryBullets.length > 0
            ? item.summaryBullets
            : ['Síntesis dominical consultada en fuentes oficiales del Vaticano.'],
        keyQuote: item.keyQuote || '«La Palabra de Dios ilumina el camino diario de la Iglesia.»',
        prayerIntention:
          item.prayerIntention || 'Por la paz en el mundo y las necesidades de la Iglesia.',
        sourceName: item.sourceName || 'Vatican News (Español)',
        sourceUrl:
          item.sourceUrl && item.sourceUrl.startsWith('http')
            ? item.sourceUrl
            : citations[idx]?.url || 'https://www.vaticannews.va/es/papa/angelus.html',
        isReginaCaeli: Boolean(item.isReginaCaeli ?? isEaster),
      }));

      res.json({ entries, citations });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error al consultar el Ángelus en vivo.';
      res.status(502).json({ error: message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Seminarista al Día server listening on http://localhost:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
