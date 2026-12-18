import 'dotenv/config';
import express, { type Express } from 'express';
import { GoogleGenAI } from '@google/genai';
import {
  extractDominicosLecturasHref,
  parseDominicosReadings,
  parseGuadalajaraReadings,
  parseVaticanNewsReadings,
} from '../src/lib/readingsParser';
import {
  parseVaticanNewsSaintDetail,
  parseVaticanNewsSantoralList,
} from '../src/lib/santoralParser';
import type { ReadingsSourceId } from '../src/types/liturgy';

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

function sanitizeHttpUrl(url: string | undefined, fallback: string): string {
  if (!url || typeof url !== 'string') return fallback;
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return fallback;
  }
  return fallback;
}

function stripHtmlTags(raw: string | undefined): string {
  if (!raw || typeof raw !== 'string') return '';
  return raw.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

interface RawMuseumArtwork {
  id: string;
  imageUrl: string;
  title: string;
  artist: string;
  museum: string;
  year: string;
  medium: string;
  description: string;
  sourceUrl: string;
}

function buildSacredSearchThemes(
  date: string,
  season: string,
  celebrationTitle: string,
  weekdayName: string
): string[] {
  const lowerTitle = celebrationTitle.toLowerCase();
  const mmdd = date.slice(5, 10);

  if (mmdd === '12-12' || mmdd === '12-09' || lowerTitle.includes('guadalupe')) {
    return ['Virgin of Guadalupe', 'Virgin Mary Immaculate', 'Madonna and Child'];
  }
  if (lowerTitle.includes('josé') || mmdd === '03-19') {
    return ['Saint Joseph', 'Holy Family', 'Rest on the Flight into Egypt'];
  }
  if (lowerTitle.includes('anunciación') || lowerTitle.includes('inmaculada')) {
    return ['Annunciation Virgin Mary', 'Immaculate Conception', 'Visitation'];
  }
  if (mmdd === '12-25' || mmdd === '01-06' || season === 'Navidad') {
    return ['Nativity Adoration Shepherds', 'Adoration of the Magi', 'Madonna and Child'];
  }
  if (season === 'Semana Santa' || season === 'Cuaresma' || lowerTitle.includes('mártir')) {
    return ['Crucifixion', 'Agony in the Garden', 'Lamentation', 'Ecce Homo', 'Deposition'];
  }
  if (season === 'Pascua') {
    return ['Resurrection Christ', 'Supper at Emmaus', 'Ascension Christ', 'Pentecost'];
  }
  if (season === 'Adviento') {
    return ['Annunciation', 'Virgin and Child', 'Visitation', 'John the Baptist', 'Prophet Isaiah'];
  }

  const ordinaryByDay: Record<string, string[]> = {
    Domingo: ['Resurrection Christ', 'Transfiguration', 'Last Supper', 'Christ Pantocrator'],
    Lunes: ['Saint Francis', 'Saint Jerome', 'Saint Augustine', 'Saint Dominic'],
    Martes: ['Annunciation', 'Good Shepherd', 'Baptism of Christ'],
    Miércoles: ['Holy Family', 'Saint Joseph', 'Flight into Egypt'],
    Jueves: ['Last Supper', 'Supper at Emmaus', 'Adoration Eucharist'],
    Viernes: ['Crucifixion', 'Agony in the Garden', 'Pieta'],
    Sábado: ['Madonna and Child', 'Coronation of the Virgin', 'Assumption of Mary'],
  };

  return ordinaryByDay[weekdayName] ?? [
    'Madonna and Child',
    'Saint',
    'Annunciation',
    'Crucifixion',
    'Last Supper',
  ];
}

async function fetchArticCandidates(query: string, page: number): Promise<RawMuseumArtwork[]> {
  try {
    const url = `https://api.artic.edu/api/v1/artworks/search?q=${encodeURIComponent(
      query
    )}&query[term][is_public_domain]=true&fields=id,title,artist_display,date_display,medium_display,artwork_type_title,image_id&page=${page}&limit=20`;
    const res = await fetch(url, { signal: AbortSignal.timeout(4500) });
    if (!res.ok) return [];
    const json = (await res.json()) as {
      data?: Array<{
        id: number;
        title?: string;
        artist_display?: string;
        date_display?: string;
        medium_display?: string;
        artwork_type_title?: string;
        image_id?: string;
      }>;
    };
    return (json.data ?? [])
      .filter(
        (item) =>
          Boolean(item.image_id) &&
          /paint|tempera|oil|fresco|altar/i.test(
            `${item.artwork_type_title || ''} ${item.medium_display || ''}`
          )
      )
      .map((item) => {
        const remoteIiif = `https://www.artic.edu/iiif/2/${item.image_id}/full/843,/0/default.jpg`;
        return {
          id: `artic-${item.id}`,
          imageUrl: `/api/artwork/image?url=${encodeURIComponent(remoteIiif)}`,
          title: item.title || 'Obra de arte sacro',
          artist: item.artist_display || 'Maestro europeo / escuela histórica',
          museum: 'Art Institute of Chicago',
          year: item.date_display || 'Colección histórica',
          medium: item.medium_display || 'Pintura sacra',
          description: `${item.title || 'Obra'} (${item.date_display || 'colección histórica'}) conservada en el Art Institute of Chicago.`,
          sourceUrl: `https://www.artic.edu/artworks/${item.id}`,
        };
      });
  } catch {
    return [];
  }
}

async function fetchVamCandidates(query: string, page: number): Promise<RawMuseumArtwork[]> {
  try {
    const url = `https://api.vam.ac.uk/v2/objects/search?q=${encodeURIComponent(
      query
    )}&images_exist=1&kw_object_type=Painting&page=${page}&page_size=15`;
    const res = await fetch(url, { signal: AbortSignal.timeout(4500) });
    if (!res.ok) return [];
    const json = (await res.json()) as {
      records?: Array<{
        systemNumber?: string;
        _primaryTitle?: string;
        _primaryMaker?: { name?: string };
        _primaryDate?: string;
        _primaryPlace?: string;
        objectType?: string;
        _images?: {
          _iiif_image_base_url?: string;
          _primary_thumbnail?: string;
        };
      }>;
    };

    return (json.records ?? [])
      .filter((item) => Boolean(item._images?._iiif_image_base_url || item._images?._primary_thumbnail))
      .map((item, idx) => {
        const base = item._images?._iiif_image_base_url;
        const imageUrl = base
          ? `${base.replace(/\/$/, '')}/full/!900,1200/0/default.jpg`
          : item._images!._primary_thumbnail!;
        const title = item._primaryTitle || 'Obra de arte eclesial';
        return {
          id: `vam-${item.systemNumber || idx}`,
          imageUrl,
          title,
          artist: item._primaryMaker?.name || 'Maestro europeo',
          museum: 'Victoria and Albert Museum, Londres',
          year: item._primaryDate || 'Colección histórica',
          medium: item.objectType || 'Pintura histórica',
          description: `${title} (${item._primaryDate || 'colección permanente'}), conservada en el Victoria and Albert Museum de Londres.`,
          sourceUrl: item.systemNumber
            ? `https://collections.vam.ac.uk/item/${item.systemNumber}`
            : 'https://collections.vam.ac.uk/',
        };
      });
  } catch {
    return [];
  }
}

async function fetchClevelandCandidates(query: string, skip: number): Promise<RawMuseumArtwork[]> {
  try {
    const url = `https://openaccess-api.clevelandart.org/api/artworks/?q=${encodeURIComponent(
      query
    )}&has_image=1&cc0=1&type=Painting&limit=20&skip=${skip}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(4500) });
    if (!res.ok) return [];
    const json = (await res.json()) as {
      data?: Array<{
        id: number;
        title?: string;
        creators?: Array<{ description?: string }>;
        creation_date?: string;
        technique?: string;
        tombstone?: string;
        url?: string;
        images?: { web?: { url?: string } };
      }>;
    };
    return (json.data ?? [])
      .filter((item) => Boolean(item.images?.web?.url))
      .map((item) => ({
        id: `cma-${item.id}`,
        imageUrl: item.images!.web!.url!,
        title: item.title || 'Obra de arte sacro',
        artist: item.creators?.[0]?.description || 'Escuela clásica',
        museum: 'Cleveland Museum of Art',
        year: item.creation_date || 'Colección permanente',
        medium: item.technique || 'Pintura sobre tabla o lienzo',
        description: item.tombstone || `${item.title || 'Obra'} en Cleveland Museum of Art.`,
        sourceUrl: sanitizeHttpUrl(item.url, 'https://www.clevelandart.org/art/collection/search'),
      }));
  } catch {
    return [];
  }
}

async function fetchWikimediaSacredCandidates(query: string): Promise<RawMuseumArtwork[]> {
  try {
    const searchQuery = `filetype:bitmap "${query}" (oil OR tempera OR fresco OR altarpiece OR painting) -garden -exterior -building -aerial -panorama`;
    const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(
      searchQuery
    )}&gsrlimit=15&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=900&format=json`;
    const res = await fetch(url, {
      headers: { 'User-Agent': 'SeminaristaAlDia/1.0 (https://vaticannews.va)' },
      signal: AbortSignal.timeout(4500),
    });
    if (!res.ok) return [];
    const json = (await res.json()) as {
      query?: {
        pages?: Record<
          string,
          {
            pageid: number;
            title?: string;
            imageinfo?: Array<{
              thumburl?: string;
              url?: string;
              descriptionurl?: string;
              extmetadata?: {
                Artist?: { value?: string };
                DateTimeOriginal?: { value?: string };
                Medium?: { value?: string };
                ImageDescription?: { value?: string };
                Credit?: { value?: string };
                Categories?: { value?: string };
              };
            }>;
          }
        >;
      };
    };

    const pages = Object.values(json.query?.pages ?? {});
    return pages
      .filter((p) => {
        const info = p.imageinfo?.[0];
        const title = p.title || '';
        const meta = info?.extmetadata ?? {};
        const combinedMeta = `${title} ${stripHtmlTags(meta.Medium?.value)} ${stripHtmlTags(meta.ImageDescription?.value)} ${stripHtmlTags(meta.Categories?.value)}`;
        if (!(info?.thumburl || info?.url)) return false;
        if (
          /garden|aerial|panorama|exterior|facade|wing|square|courtyard|street|map|flag|logo|plaque|entrance/i.test(
            title
          )
        ) {
          return false;
        }
        return /paint|oil|tempera|fresco|canvas|panel|altarpiece|óleo|retablo|cuadro|pintura/i.test(
          combinedMeta
        );
      })
      .map((p) => {
        const info = p.imageinfo![0];
        const meta = info.extmetadata ?? {};
        const cleanTitle = (p.title || '')
          .replace(/^File:/i, '')
          .replace(/\.[a-z0-9]+$/i, '')
          .replace(/_/g, ' ');
        return {
          id: `wiki-${p.pageid}`,
          imageUrl: info.thumburl || info.url!,
          title: cleanTitle || 'Obra de arte eclesial',
          artist: stripHtmlTags(meta.Artist?.value) || 'Autor sacro clásico',
          museum: stripHtmlTags(meta.Credit?.value) || 'Wikimedia Commons / Acervo Eclesial',
          year: stripHtmlTags(meta.DateTimeOriginal?.value) || 'Colección histórica',
          medium: stripHtmlTags(meta.Medium?.value) || 'Pintura sacra clásica',
          description:
            stripHtmlTags(meta.ImageDescription?.value) ||
            `${cleanTitle} en acervo histórico museográfico.`,
          sourceUrl: sanitizeHttpUrl(
            info.descriptionurl,
            'https://commons.wikimedia.org/wiki/Category:Christian_paintings'
          ),
        };
      });
  } catch {
    return [];
  }
}

function translateCommonMuseumTermsToSpanish(text: string): string {
  return text
    .replace(/\bto the Virgin and Child\b/gi, 'a la Virgen con el Niño')
    .replace(/\bwith the Virgin and Child\b/gi, 'con la Virgen y el Niño')
    .replace(/\bSaints Presenting a Devout Woman\b/gi, 'Santos presentando a una mujer devota')
    .replace(/\bOil on canvas\b/gi, 'Óleo sobre lienzo')
    .replace(/\bOil on panel\b/gi, 'Óleo sobre tabla')
    .replace(/\bOil on wood(?: panel)?\b/gi, 'Óleo sobre tabla')
    .replace(/\bTempera and gold on wood panel\b/gi, 'Temple y oro sobre tabla')
    .replace(/\bTempera on panel\b/gi, 'Temple sobre tabla')
    .replace(/\bTempera on wood\b/gi, 'Temple sobre madera')
    .replace(/\bFresco\b/gi, 'Pintura al fresco')
    .replace(/\bPainting\b/gi, 'Pintura sacra')
    .replace(/\bVirgin and Child with Angels\b/gi, 'La Virgen con el Niño y ángeles')
    .replace(/\bVirgin and Child with Saints\b/gi, 'La Virgen con el Niño y santos')
    .replace(/\bVirgin and Child\b/gi, 'La Virgen con el Niño')
    .replace(/\bThe Annunciation\b/gi, 'La Anunciación')
    .replace(/\bThe Crucifixion\b/gi, 'La Crucifixión')
    .replace(/\bThe Resurrection\b/gi, 'La Resurrección')
    .replace(/\bThe Nativity\b/gi, 'La Natividad')
    .replace(/\bThe Holy Family\b/gi, 'La Sagrada Familia')
    .replace(/\bThe Last Supper\b/gi, 'La Última Cena');
}

export function createApiApp(): Express {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  const router = express.Router();

  router.get('/health', (_req, res) => {
    res.json({ ok: true, hasGeminiKey: Boolean(getAiClient()) });
  });

  // Grounded live daily liturgy & CEM euchology inquiry
  router.post('/liturgy/ground', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'No hay una clave de Gemini configurada en el servidor (GEMINI_API_KEY) para consultar fuentes en vivo.',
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
      const message =
        err instanceof Error ? err.message : 'Error al consultar la liturgia con Gemini.';
      res.status(502).json({ error: message });
    }
  });

  // Real live HTML synchronization for daily readings from selected Catholic source
  router.post('/readings/live', async (req, res) => {
    const rawDate = typeof req.body?.date === 'string' ? req.body.date.trim() : '';
    const dateMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(rawDate);
    if (!dateMatch) {
      res.status(400).json({ error: 'Formato de fecha inválido (esperado YYYY-MM-DD).' });
      return;
    }

    const rawSourceId = req.body?.sourceId;
    const sourceId: ReadingsSourceId =
      rawSourceId === 'dominicos' || rawSourceId === 'arquidiocesis_gdl'
        ? rawSourceId
        : 'vatican_news';

    const yyyy = dateMatch[1];
    const mm = dateMatch[2];
    const dd = dateMatch[3];
    const monthNum = Number(mm);
    const dayNum = Number(dd);

    const fetchPage = async (url: string): Promise<{ ok: boolean; finalUrl: string; html: string }> => {
      try {
        const resp = await fetch(url, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; SeminaristaAlDia/1.0)',
            Accept: 'text/html,application/xhtml+xml',
          },
          signal: AbortSignal.timeout(8000),
        });
        if (!resp.ok) return { ok: false, finalUrl: url, html: '' };
        return { ok: true, finalUrl: resp.url || url, html: await resp.text() };
      } catch {
        return { ok: false, finalUrl: url, html: '' };
      }
    };

    const vnUrl = `https://www.vaticannews.va/es/evangelio-de-hoy/${yyyy}/${mm}/${dd}.html`;
    const domUrl = `https://www.dominicos.org/predicacion/evangelio-del-dia/${dayNum}-${monthNum}-${yyyy}/`;
    const gdlUrl = `https://arquidiocesisgdl.org/lectura_dia${dayNum}.php`;

    const fetchDominicosFull = async () => {
      const first = await fetchPage(domUrl);
      if (!first.ok) return null;
      let parsed = parseDominicosReadings(first.html, rawDate, first.finalUrl);
      if (parsed) return parsed;
      // On Sundays & Solemnities Dominicos links to /predicacion/homilia/.../lecturas/
      const lecturasUrl = extractDominicosLecturasHref(first.html);
      if (lecturasUrl) {
        const second = await fetchPage(lecturasUrl);
        if (second.ok) {
          parsed = parseDominicosReadings(second.html, rawDate, second.finalUrl, first.html);
          if (parsed) return parsed;
        }
      }
      return null;
    };

    const fetchGdlFull = async () => {
      const page = await fetchPage(gdlUrl);
      if (!page.ok) return null;
      return parseGuadalajaraReadings(page.html, rawDate, gdlUrl);
    };

    try {
      if (sourceId === 'arquidiocesis_gdl') {
        const gdlData = await fetchGdlFull();
        if (gdlData) {
          res.json(gdlData);
          return;
        }
        // Outside current month on Guadalajara: fall back transparently to Dominicos or Vatican News for the exact requested date
        const domFallback = await fetchDominicosFull();
        if (domFallback) {
          res.json({
            readings: {
              ...domFallback,
              sourceId: 'arquidiocesis_gdl',
              sourceName: 'Arquidiócesis de Guadalajara (complementado con Dominicos)',
              sourceUrl: 'https://arquidiocesisgdl.org/lectura_dia.php',
              sourceSyncNote: `Arquidiócesis de Guadalajara publica en línea únicamente las lecturas del mes en curso; se muestran las lecturas oficiales del ${rawDate} desde Dominicos.`,
            },
          });
          return;
        }
        const vnPage = await fetchPage(vnUrl);
        const vnFallback = vnPage.ok ? parseVaticanNewsReadings(vnPage.html, rawDate, vnUrl) : null;
        if (vnFallback) {
          res.json({
            readings: {
              ...vnFallback,
              sourceId: 'arquidiocesis_gdl',
              sourceName: 'Arquidiócesis de Guadalajara (complementado con Vatican News)',
              sourceUrl: 'https://arquidiocesisgdl.org/lectura_dia.php',
              sourceSyncNote: `Arquidiócesis de Guadalajara publica en línea únicamente las lecturas del mes en curso; se muestran las lecturas oficiales del ${rawDate} desde Vatican News.`,
            },
          });
          return;
        }
        res.status(404).json({ error: 'No hay lecturas en línea disponibles para esa fecha.' });
        return;
      }

      if (sourceId === 'dominicos') {
        const domData = await fetchDominicosFull();
        if (domData) {
          res.json({ readings: domData });
          return;
        }
        const [gdlData, vnPage] = await Promise.all([fetchGdlFull(), fetchPage(vnUrl)]);
        if (gdlData) {
          res.json({
            readings: {
              ...gdlData.readings,
              sourceId: 'dominicos',
              sourceName: 'Dominicos (complementado con Leccionario CEM)',
              sourceUrl: domUrl,
              sourceSyncNote: `Dominicos no publicó el texto completo para el ${rawDate}; se muestran las lecturas oficiales del mismo día.`,
            },
            euchologyPatch: gdlData.euchologyPatch,
          });
          return;
        }
        const vnParsed = vnPage.ok ? parseVaticanNewsReadings(vnPage.html, rawDate, vnUrl) : null;
        if (vnParsed) {
          res.json({
            readings: {
              ...vnParsed,
              sourceId: 'dominicos',
              sourceName: 'Dominicos (complementado con Vatican News)',
              sourceUrl: domUrl,
            },
          });
          return;
        }
        res.status(404).json({ error: 'No se encontraron lecturas en Dominicos para esa fecha.' });
        return;
      }

      // Default: sourceId === 'vatican_news'
      // Vatican News publishes 1st reading, (2nd reading), Gospel & Pope words; pull matching-day Psalm & Acclamation cleanly
      const [vnPage, gdlData] = await Promise.all([fetchPage(vnUrl), fetchGdlFull()]);
      let supplementalPsalm = gdlData?.readings.salmoResponsorial;
      let supplementalAcclamation = gdlData?.readings.aclamacion;

      if (!supplementalPsalm) {
        const domData = await fetchDominicosFull();
        if (domData) {
          supplementalPsalm = domData.salmoResponsorial;
        }
      }

      if (vnPage.ok) {
        const parsedVn = parseVaticanNewsReadings(
          vnPage.html,
          rawDate,
          vnUrl,
          supplementalPsalm,
          supplementalAcclamation
        );
        if (parsedVn) {
          res.json({ readings: parsedVn });
          return;
        }
      }

      if (gdlData) {
        res.json({ readings: gdlData.readings, euchologyPatch: gdlData.euchologyPatch });
        return;
      }

      res.status(404).json({ error: 'No se encontraron lecturas en Vatican News para esa fecha.' });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Error al sincronizar lecturas en directo.';
      res.status(502).json({ error: message });
    }
  });

  // Grounded reading lookup for a specific source (Vatican News, Dominicos, Arquidiócesis de Guadalajara)
  router.post('/readings/source', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'No hay una clave de Gemini configurada en el servidor (GEMINI_API_KEY) para consultar la fuente en vivo.',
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
      const message =
        err instanceof Error ? err.message : 'Error al consultar la fuente de lecturas.';
      res.status(502).json({ error: message });
    }
  });

  // Tailored pastoral moniciones via Gemini structured JSON
  router.post('/moniciones/adapt', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'No hay clave de Gemini configurada en el servidor (GEMINI_API_KEY). Puedes usar la adaptación local automática.',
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
  router.post('/reflections', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'No hay clave de Gemini configurada en el servidor (GEMINI_API_KEY) para ampliar reflexiones.',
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
  router.post('/news', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'No hay clave de Gemini configurada en el servidor (GEMINI_API_KEY) para actualizar noticias en vivo.',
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
          const fallbackUrl = sanitizeHttpUrl(
            citations[idx]?.url,
            'https://www.vaticannews.va/es.html'
          );
          return {
            id: `live-news-${idx}-${Date.now()}`,
            category: cat,
            title: item.title || 'Actualidad informativa',
            date: item.date || date || 'Hoy',
            sourceName: item.sourceName || 'Fuente verificada',
            sourceUrl: sanitizeHttpUrl(item.sourceUrl, fallbackUrl),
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
  router.post('/angelus', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'No hay clave de Gemini configurada en el servidor (GEMINI_API_KEY) para consultar el Ángelus más reciente en vivo.',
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

      const entries = parsed.entries.map((item, idx) => {
        const fallbackUrl = sanitizeHttpUrl(
          citations[idx]?.url,
          'https://www.vaticannews.va/es/papa/angelus.html'
        );
        return {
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
          sourceUrl: sanitizeHttpUrl(item.sourceUrl, fallbackUrl),
          isReginaCaeli: Boolean(item.isReginaCaeli ?? isEaster),
        };
      });

      res.json({ entries, citations });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Error al consultar el Ángelus en vivo.';
      res.status(502).json({ error: message });
    }
  });

  // Strictly allowlisted same-origin proxy for museum IIIF images that set CORP: same-origin
  router.get('/artwork/image', async (req, res) => {
    const rawUrl = typeof req.query.url === 'string' ? req.query.url : '';
    let parsed: URL;
    try {
      parsed = new URL(rawUrl);
    } catch {
      res.status(400).send('URL inválida');
      return;
    }

    if (
      parsed.protocol !== 'https:' ||
      parsed.hostname !== 'www.artic.edu' ||
      !parsed.pathname.startsWith('/iiif/2/')
    ) {
      res.status(403).send('Origen de imagen no permitido');
      return;
    }

    try {
      const upstream = await fetch(parsed.toString(), {
        headers: { 'User-Agent': 'SeminaristaAlDia/1.0' },
        signal: AbortSignal.timeout(8000),
      });
      const contentType = upstream.headers.get('content-type') || '';
      if (!upstream.ok || !contentType.startsWith('image/')) {
        res.status(502).send('No se pudo cargar la imagen del museo');
        return;
      }

      const buf = Buffer.from(await upstream.arrayBuffer());
      if (buf.byteLength > 10 * 1024 * 1024) {
        res.status(413).send('Imagen demasiado grande');
        return;
      }

      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.send(buf);
    } catch {
      res.status(502).send('Error al obtener imagen del museo');
    }
  });

  // Infinite museum & Catholic sacred artwork lookup per selected liturgical day
  router.post('/artwork', async (req, res) => {
    const {
      date = '',
      celebrationTitle = '',
      season = '',
      weekdayName = '',
      offset = 0,
    } = req.body ?? {};

    if (!date || typeof date !== 'string') {
      res.status(400).json({ error: 'Debes indicar la fecha litúrgica.' });
      return;
    }

    const numericOffset = Number.isFinite(Number(offset)) ? Math.max(0, Number(offset)) : 0;
    const dateSeed = date.split('').reduce((acc, ch) => acc + ch.charCodeAt(0) * 17, 0);
    const themes = buildSacredSearchThemes(date, season, celebrationTitle, weekdayName);
    const activeTheme = themes[(dateSeed + numericOffset) % themes.length];
    const pageIndex = Math.floor(numericOffset / themes.length) + 1;
    const skipCount = Math.floor(numericOffset / themes.length) * 10;

    try {
      const [cmaList, articList, vamList, wikiList] = await Promise.all([
        fetchClevelandCandidates(activeTheme, skipCount),
        fetchArticCandidates(activeTheme, pageIndex),
        fetchVamCandidates(activeTheme, pageIndex),
        fetchWikimediaSacredCandidates(activeTheme),
      ]);

      // Interleave candidates from different museums for rich variety
      const combined: RawMuseumArtwork[] = [];
      const maxLen = Math.max(cmaList.length, articList.length, vamList.length, wikiList.length);
      for (let i = 0; i < maxLen; i++) {
        if (cmaList[i]) combined.push(cmaList[i]);
        if (articList[i]) combined.push(articList[i]);
        if (vamList[i]) combined.push(vamList[i]);
        if (wikiList[i]) combined.push(wikiList[i]);
      }

      if (combined.length === 0) {
        res.status(404).json({ error: 'No se encontraron obras disponibles para esa búsqueda.' });
        return;
      }

      const chosen = combined[(dateSeed + numericOffset) % combined.length];
      const ai = getAiClient();

      if (ai) {
        try {
          const prompt = [
            `Traduce y redacta en español culto y sobrio la ficha de esta obra de arte eclesial real de museo para un seminarista católico:`,
            `- Obra original: ${chosen.title}`,
            `- Autor/Escuela: ${chosen.artist}`,
            `- Museo / Fuente: ${chosen.museum}`,
            `- Fecha: ${chosen.year}`,
            `- Técnica: ${chosen.medium}`,
            `- Contexto museográfico: ${chosen.description}`,
            `- Celebración litúrgica del día (${date}): ${celebrationTitle} (${season})`,
            `Entrega JSON estricto con: title, artist, museumOrSource, yearOrPeriod, styleAndTechnique (1 frase), iconography (1-2 frases sobre los símbolos cristianos de la obra), liturgicalMeaning (1-2 frases conectando la obra con la oración del día).`,
          ].join('\n');

          const interactionPromise = ai.interactions.create({
            model: 'gemini-3.5-flash-lite',
            input: prompt,
            store: false,
            response_format: {
              type: 'text',
              mime_type: 'application/json',
              schema: {
                type: 'object',
                properties: {
                  title: { type: 'string' },
                  artist: { type: 'string' },
                  museumOrSource: { type: 'string' },
                  yearOrPeriod: { type: 'string' },
                  styleAndTechnique: { type: 'string' },
                  iconography: { type: 'string' },
                  liturgicalMeaning: { type: 'string' },
                },
                required: [
                  'title',
                  'artist',
                  'museumOrSource',
                  'yearOrPeriod',
                  'styleAndTechnique',
                  'iconography',
                  'liturgicalMeaning',
                ],
              },
            },
          });

          const interaction = await Promise.race([
            interactionPromise,
            new Promise<null>((resolve) => setTimeout(() => resolve(null), 14000)),
          ]);

          const enriched = interaction
            ? safeParseJson<{
                title?: string;
                artist?: string;
                museumOrSource?: string;
                yearOrPeriod?: string;
                styleAndTechnique?: string;
                iconography?: string;
                liturgicalMeaning?: string;
              }>(interaction.output_text)
            : null;

          if (enriched?.title) {
            res.json({
              artwork: {
                id: `${chosen.id}-${date}-${numericOffset}`,
                imagePath: chosen.imageUrl,
                imageAlt: `Obra de arte eclesial: ${enriched.title} (${enriched.museumOrSource || chosen.museum})`,
                title: enriched.title,
                artist: enriched.artist || chosen.artist,
                museumOrSource: enriched.museumOrSource || chosen.museum,
                yearOrPeriod: enriched.yearOrPeriod || chosen.year,
                sourceUrl: chosen.sourceUrl,
                styleAndTechnique: enriched.styleAndTechnique || chosen.medium,
                iconography: enriched.iconography || chosen.description,
                liturgicalMeaning:
                  enriched.liturgicalMeaning ||
                  `Contemplación estética al servicio de la oración de ${celebrationTitle || season}.`,
              },
            });
            return;
          }
        } catch {
          // Fall through gracefully to raw museum metadata
        }
      }

      const fallbackTitleEs = translateCommonMuseumTermsToSpanish(chosen.title);
      const fallbackMediumEs = translateCommonMuseumTermsToSpanish(chosen.medium);
      res.json({
        artwork: {
          id: `${chosen.id}-${date}-${numericOffset}`,
          imagePath: chosen.imageUrl,
          imageAlt: `Obra de arte eclesial: ${fallbackTitleEs} (${chosen.museum})`,
          title: fallbackTitleEs,
          artist: chosen.artist,
          museumOrSource: chosen.museum,
          yearOrPeriod: chosen.year,
          sourceUrl: chosen.sourceUrl,
          styleAndTechnique: fallbackMediumEs,
          iconography: `Obra sagrada conservada en ${chosen.museum} (${chosen.year}).`,
          liturgicalMeaning: `Obra sagrada consultada en ${chosen.museum} para iluminar la contemplación de ${celebrationTitle || season}.`,
        },
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Error al consultar acervos de museos.';
      res.status(502).json({ error: message });
    }
  });

  // Real live daily Santoral synchronization from Vatican News Roman Martyrology
  router.post('/santoral', async (req, res) => {
    const rawDate = typeof req.body?.date === 'string' ? req.body.date.trim() : '';
    const dateMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(rawDate);
    if (!dateMatch) {
      res.status(400).json({ error: 'Formato de fecha inválido (esperado YYYY-MM-DD).' });
      return;
    }

    const mmNum = Number(dateMatch[2]);
    const ddNum = Number(dateMatch[3]);
    if (mmNum < 1 || mmNum > 12 || ddNum < 1 || ddNum > 31) {
      res.status(400).json({ error: 'Fecha fuera de rango para consultar el santoral.' });
      return;
    }

    const mm = dateMatch[2];
    const dd = dateMatch[3];
    const listUrl = `https://www.vaticannews.va/es/santos/${mm}/${dd}.html`;

    try {
      const listResp = await fetch(listUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; SemiAlDia/1.0)',
          Accept: 'text/html,application/xhtml+xml',
        },
        signal: AbortSignal.timeout(7500),
      });

      if (!listResp.ok) {
        res.status(502).json({
          error: 'No se pudo consultar el santoral del día en Vatican News en este momento.',
        });
        return;
      }

      const listHtml = await listResp.text();
      const parsedSaints = parseVaticanNewsSantoralList(listHtml, rawDate, listUrl);

      if (parsedSaints.length === 0) {
        res.status(404).json({
          error: 'No se encontraron entradas del santoral para la fecha seleccionada.',
        });
        return;
      }

      // Enrich top 3 saints that link to a full Vatican News biography page
      const detailTargets = parsedSaints
        .map((saint, idx) => ({ saint, idx }))
        .filter((item) => Boolean(item.saint.detailUrl))
        .slice(0, 3);

      await Promise.all(
        detailTargets.map(async ({ saint, idx }) => {
          try {
            const detailUrl = saint.detailUrl!;
            const parsedUrl = new URL(detailUrl);
            if (
              parsedUrl.protocol !== 'https:' ||
              parsedUrl.hostname !== 'www.vaticannews.va' ||
              !parsedUrl.pathname.startsWith('/es/santos/')
            ) {
              return;
            }
            const detailResp = await fetch(detailUrl, {
              headers: {
                'User-Agent': 'Mozilla/5.0 (compatible; SemiAlDia/1.0)',
                Accept: 'text/html,application/xhtml+xml',
              },
              signal: AbortSignal.timeout(4500),
            });
            if (!detailResp.ok) return;
            const detailHtml = await detailResp.text();
            const detail = parseVaticanNewsSaintDetail(detailHtml);
            if (detail.biographyParagraphs.length > 0) {
              parsedSaints[idx] = {
                ...parsedSaints[idx],
                biographyParagraphs: detail.biographyParagraphs,
                biography: detail.biographyParagraphs.join(' '),
                ...(detail.spiritualQuote ? { spiritualQuote: detail.spiritualQuote } : {}),
              };
            }
          } catch {
            // Keep concise Vatican News summary seamlessly if detail fetch times out
          }
        })
      );

      const saints = parsedSaints.map(({ detailUrl: _omit, ...rest }) => rest);

      res.json({
        date: rawDate,
        saints,
        sourceName: 'Vatican News · Santo del Día',
        sourceUrl: listUrl,
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Error al consultar el santoral del día.';
      res.status(502).json({ error: message });
    }
  });

  // Mount under both /api (standard Express & preserved paths) and / (rewritten Vercel serverless paths)
  app.use('/api', router);
  app.use('/', router);

  return app;
}

const app = createApiApp();
export default app;
