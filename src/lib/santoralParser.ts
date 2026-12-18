import type { SaintEntry } from '../types/liturgy.ts';
import { cleanInlineText, htmlToParagraphs } from './readingsParser.ts';

const MONTHS_ES = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];

const FEMININE_SAINT_NAMES = new Set([
  'adelaida',
  'águeda',
  'agueda',
  'ánge',
  'ángela',
  'angela',
  'ana',
  'anastasia',
  'antonia',
  'bárbara',
  'barbara',
  'beatriz',
  'benita',
  'bernadette',
  'brígida',
  'brigida',
  'catalina',
  'cecilia',
  'clara',
  'clotilde',
  'cristina',
  'dorotea',
  'eduarda',
  'elena',
  'elizabeth',
  'emma',
  'escolástica',
  'escolastica',
  'ester',
  'eugenia',
  'eulalia',
  'eva',
  'fabiola',
  'faustina',
  'felicidad',
  'francisca',
  'genoveva',
  'gertrudis',
  'helena',
  'hildegarda',
  'inés',
  'ines',
  'irene',
  'isabel',
  'jacinta',
  'josefina',
  'juana',
  'judit',
  'julia',
  'juliana',
  'julita',
  'justa',
  'laura',
  'leonor',
  'lucía',
  'lucia',
  'luisa',
  'magdalena',
  'margarita',
  'maría',
  'maria',
  'marta',
  'matilde',
  'mónica',
  'monica',
  'natalia',
  'olga',
  'paula',
  'paulina',
  'perpetua',
  'petronila',
  'prisca',
  'raquel',
  'rebeca',
  'rita',
  'rosa',
  'rosalía',
  'rosalia',
  'rufina',
  'rut',
  'sabina',
  'salomé',
  'salome',
  'sara',
  'sofía',
  'sofia',
  'susana',
  'teresa',
  'teresita',
  'úrsula',
  'ursula',
  'valeria',
  'verónica',
  'veronica',
  'victoria',
  'zita',
]);

const FEMININE_TITLE_CLUES =
  /\b(virgen|mártir.*virgen|emperatriz|reina|religiosa|fundadora|viuda|abadesa|mística|monja|princesa|madre|esposa|hermanas|dama)\b/i;

function isSafeVaticanSantosUrl(rawHref: string | undefined): string | undefined {
  if (!rawHref || typeof rawHref !== 'string') return undefined;
  const trimmed = rawHref.trim();
  if (!trimmed) return undefined;
  try {
    const resolved = trimmed.startsWith('/')
      ? new URL(`https://www.vaticannews.va${trimmed}`)
      : new URL(trimmed);
    if (
      resolved.protocol === 'https:' &&
      resolved.hostname === 'www.vaticannews.va' &&
      resolved.pathname.startsWith('/es/santos/')
    ) {
      return resolved.toString();
    }
  } catch {
    return undefined;
  }
  return undefined;
}

function capitalizeWordStart(text: string): string {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function formatShortSpanishDate(isoDate: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!m) return isoDate;
  const day = Number(m[3]);
  const month = MONTHS_ES[Number(m[2]) - 1] ?? m[2];
  return `${day} de ${month}`;
}

export function normalizeSaintHeading(rawHeading: string): {
  name: string;
  title: string;
} {
  const cleaned = cleanInlineText(rawHeading).replace(/\s+/g, ' ').trim();

  // Find a comma that introduces a biographical role (starts with lowercase or role word, not "Azarías y Misael")
  let splitIdx = -1;
  for (let i = 0; i < cleaned.length; i++) {
    if (cleaned[i] !== ',') continue;
    const after = cleaned.slice(i + 1).trim();
    const firstWord = after.split(/[\s,]+/)[0] ?? '';
    const startsLowercase = /^[a-záéíóúñ]/.test(firstWord);
    const isPluralJoinList =
      /^(ss\.|bb\.|beatos)\s+/i.test(cleaned) &&
      /^[A-ZÁÉÍÓÚÑ]/.test(firstWord) &&
      /\sy\s+[A-ZÁÉÍÓÚÑ]/i.test(after);
    if (startsLowercase || !isPluralJoinList) {
      splitIdx = i;
      break;
    }
  }

  const rawNamePart = splitIdx >= 0 ? cleaned.slice(0, splitIdx).trim() : cleaned;
  const rawTitlePart = splitIdx >= 0 ? cleaned.slice(splitIdx + 1).trim() : '';

  let normalizedName = rawNamePart;

  if (/^ss\.\s+/i.test(rawNamePart)) {
    const rest = rawNamePart.replace(/^ss\.\s+/i, '').trim();
    normalizedName = `Santos ${rest}`;
  } else if (/^sta\.\s+/i.test(rawNamePart)) {
    const rest = rawNamePart.replace(/^sta\.\s+/i, '').trim();
    normalizedName = `Santa ${rest}`;
  } else if (/^s\.\s+/i.test(rawNamePart)) {
    const rest = rawNamePart.replace(/^s\.\s+/i, '').trim();
    const firstToken = rest.split(/[\s,]+/)[0]?.toLowerCase() ?? '';
    const isFemale =
      FEMININE_SAINT_NAMES.has(firstToken) ||
      (FEMININE_TITLE_CLUES.test(rawTitlePart) && !/^(juan|pedro|pablo|francisco|josé|luis)/i.test(firstToken));
    normalizedName = `${isFemale ? 'Santa' : 'San'} ${rest}`;
  } else if (/^b\.\s+/i.test(rawNamePart)) {
    const rest = rawNamePart.replace(/^b\.\s+/i, '').trim();
    if (/mar[ií]a\s+virgen\s+de\s+guadalupe/i.test(rest)) {
      normalizedName = 'Nuestra Señora de Guadalupe (Bienaventurada Virgen María)';
    } else {
      const firstToken = rest.split(/[\s,]+/)[0]?.toLowerCase() ?? '';
      const isFemale =
        FEMININE_SAINT_NAMES.has(firstToken) || FEMININE_TITLE_CLUES.test(rawTitlePart);
      normalizedName = `${isFemale ? 'Beata' : 'Beato'} ${rest}`;
    }
  } else if (/^(bb\.|beatos)\s+/i.test(rawNamePart)) {
    const rest = rawNamePart.replace(/^(bb\.|beatos)\s+/i, '').trim();
    normalizedName = `Beatos ${rest}`;
  }

  let title = rawTitlePart ? capitalizeWordStart(rawTitlePart) : 'Testigo del Martirologio Romano';
  // If heading lacked a comma but had "obispo de ..." / "mártir" after the name (e.g. "San Vicelino obispo de Oldenburg")
  if (!rawTitlePart) {
    const roleMatch =
      /^((?:San|Santa|Santos|Beato|Beata|Beatos)\s+\S+(?:\s+[A-ZÁÉÍÓÚÑ][^\s]+)*)\s+((?:obispo|sacerdote|presbítero|mártir|virgen|fundador|religioso|religiosa|papa|diácono|confesor|rey|profeta)\b[\s\S]*)$/i.exec(
        normalizedName
      );
    if (roleMatch) {
      normalizedName = roleMatch[1].trim();
      title = capitalizeWordStart(roleMatch[2].trim());
    }
  }

  return {
    name: normalizedName,
    title,
  };
}

export function extractCenturyOrDates(text: string): string {
  const lifespan = /\b(?:nace en|nacido en|entre los siglos)\s+([^.;,]+)/i.exec(text);
  const years = [...text.matchAll(/\b(\d{3,4})\b/g)]
    .map((m) => Number(m[1]))
    .filter((y) => y >= 100 && y <= 2026);
  const centuryMatch = /\b(siglos?\s+[IVXLC]+(?:\s*(?:a\.\s*C\.|d\.\s*C\.|y\s+[IVXLC]+))?)/i.exec(
    text
  );

  if (years.length >= 2) {
    const min = Math.min(...years);
    const max = Math.max(...years);
    if (max > min && max - min <= 115) {
      return `${min} – ${max}`;
    }
  }
  if (centuryMatch) {
    return capitalizeWordStart(centuryMatch[1].replace(/\s+/g, ' ').trim());
  }
  if (years.length === 1) {
    return `Año ${years[0]}`;
  }
  if (lifespan && lifespan[1].length < 28) {
    return capitalizeWordStart(lifespan[1].trim());
  }
  return 'Martirologio Romano';
}

export function inferPatronage(title: string, summary: string): string {
  const combined = `${title} ${summary}`.toLowerCase();
  if (combined.includes('enferm') || combined.includes('hospital') || combined.includes('leproso')) {
    return 'Enfermos, agentes sanitarios y obras de misericordia';
  }
  if (combined.includes('mártir') || combined.includes('martiriz')) {
    return 'Fidelidad testimonial, perseguidos por la fe y fortaleza cristiana';
  }
  if (combined.includes('sacerdot') || combined.includes('presbítero') || combined.includes('párroco')) {
    return 'Sacerdotes, seminaristas y ministerio pastoral';
  }
  if (combined.includes('obispo') || combined.includes('papa')) {
    return 'Pastores de la Iglesia, diócesis y comunión eclesial';
  }
  if (combined.includes('fundador') || combined.includes('orden') || combined.includes('congregación')) {
    return 'Vida consagrada, comunidades religiosas y discernimiento vocacional';
  }
  if (combined.includes('profeta') || combined.includes('escritura') || combined.includes('evangelio')) {
    return 'Lectura orante de la Sagrada Escritura y predicadores';
  }
  if (combined.includes('misioner') || combined.includes('evangelizaci')) {
    return 'Misioneros y nueva evangelización';
  }
  if (combined.includes('emperatriz') || combined.includes('rey') || combined.includes('reina')) {
    return 'Gobernantes cristianos, justicia social y familias';
  }
  return 'Vida cristiana, oración perseverante y caridad fraterna';
}

export interface ParsedVaticanSaint extends SaintEntry {
  detailUrl?: string;
}

function extractVaticanSaintImage(block: string, fallbackCaption: string): {
  imageUrl?: string;
  imageCaption?: string;
} {
  const imgMatch = /<img\b[^>]*>/i.exec(block);
  if (!imgMatch) return {};
  const tag = imgMatch[0];
  const origMatch = /data-original="([^"]+)"/i.exec(tag);
  const srcMatch = /src="([^"]+)"/i.exec(tag);
  let rawPath = origMatch?.[1] || srcMatch?.[1] || '';
  if (!rawPath || rawPath.startsWith('data:')) return {};

  if (rawPath.startsWith('/')) {
    rawPath = `https://www.vaticannews.va${rawPath}`;
  }
  // Upgrade thumbnail rendition to crisp 1280px Vatican rendition
  rawPath = rawPath.replace(
    /\/_jcr_content\/renditions\/cq5dam\.thumbnail\.cropped\.\d+\.\d+\.(jpe?g|png|webp)$/i,
    '/_jcr_content/renditions/cq5dam.web.1280.1280.$1'
  );

  let imageUrl: string | undefined;
  try {
    const parsed = new URL(rawPath);
    if (
      parsed.protocol === 'https:' &&
      (parsed.hostname === 'www.vaticannews.va' || parsed.hostname === 'upload.wikimedia.org')
    ) {
      imageUrl = parsed.toString();
    }
  } catch {
    return {};
  }

  if (!imageUrl) return {};
  const altMatch = /alt="([^"]+)"/i.exec(tag);
  const imageCaption = altMatch ? cleanInlineText(altMatch[1]) : fallbackCaption;
  return { imageUrl, imageCaption };
}

export function parseVaticanNewsSantoralList(
  html: string,
  isoDate: string,
  pageUrl: string
): ParsedVaticanSaint[] {
  const sections = [
    ...html.matchAll(
      /<section[^>]*class="[^"]*section--isStatic[^"]*"[^>]*>([\s\S]*?)<\/section>/gi
    ),
  ];

  const dateLabel = formatShortSpanishDate(isoDate);
  const results: ParsedVaticanSaint[] = [];

  for (const match of sections) {
    const block = match[1];
    const h2Match = /<h2[^>]*>([\s\S]*?)<\/h2>/i.exec(block);
    if (!h2Match) continue;

    const { name, title } = normalizeSaintHeading(h2Match[1]);
    if (!name) continue;

    const paragraphs = htmlToParagraphs(block.replace(/<div[^>]*class="section__head"[\s\S]*?<\/div>/i, ''));
    const filteredParagraphs = paragraphs.filter(
      (p) => !/^leer todo\.{0,3}$/i.test(p.trim()) && p.length > 20
    );
    const biography = filteredParagraphs.join(' ').trim();
    if (!biography) continue;

    const readMoreMatch = /<a[^>]*class="[^"]*saintReadMore[^"]*"[^>]*href="([^"]+)"/i.exec(block);
    const detailUrl = isSafeVaticanSantosUrl(readMoreMatch?.[1]);
    const { imageUrl, imageCaption } = extractVaticanSaintImage(block, name);

    const rankLabel = `Martirologio Romano · ${dateLabel}`;

    results.push({
      name,
      title,
      rankLabel,
      century: extractCenturyOrDates(biography),
      patronage: inferPatronage(title, biography),
      biography,
      biographyParagraphs: filteredParagraphs,
      spiritualQuote: '',
      isMexicanOrCEM: /guadalupe|juan diego|felipe de jesús|méxico/i.test(`${name} ${biography}`),
      sourceName: 'Vatican News · Santo del Día',
      sourceUrl: detailUrl ?? pageUrl,
      ...(imageUrl ? { imageUrl, imageCaption } : {}),
      detailUrl,
    });
  }

  return results;
}

export function parseVaticanNewsSaintDetail(html: string): {
  biographyParagraphs: string[];
  spiritualQuote?: string;
} {
  const startIdx = html.search(/<div[^>]*class="[^"]*santi--detail[^"]*"[^>]*>/i);
  if (startIdx < 0) return { biographyParagraphs: [] };

  const afterStart = html.slice(startIdx);
  const endMarkers = [
    afterStart.indexOf('</main>'),
    afterStart.indexOf('class="article_banner"'),
    afterStart.indexOf('id="banner-donazioni"'),
  ].filter((idx) => idx > 0);
  const endIdx = endMarkers.length > 0 ? Math.min(...endMarkers) : Math.min(afterStart.length, 25000);
  const detailChunk = afterStart
    .slice(0, endIdx)
    .replace(/<figure[\s\S]*?<\/figure>/gi, '');

  const rawParagraphs = [...detailChunk.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((m) => cleanInlineText(m[1]).replace(/([¿¡])\s+/g, '$1'))
    .filter((p) => p.length > 35 && !/©\s*Musei Vaticani|cookie|suscr[ií]bete/i.test(p));

  let spiritualQuote: string | undefined;
  for (const p of rawParagraphs) {
    const qMatch = /[«“]([^»”]{24,200})[»”]/.exec(p);
    if (qMatch) {
      spiritualQuote = `«${qMatch[1].replace(/([¿¡])\s+/g, '$1').trim()}»`;
      break;
    }
  }

  return {
    biographyParagraphs: rawParagraphs.slice(0, 6),
    spiritualQuote,
  };
}

function normalizeComparisonKey(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\b(nuestra señora|bienaventurada virgen maría|virgen|san|santa|santos|beato|beata|beatos|martir|mártir|del|de|la|los|las)\b/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function mergeSantoralLists(
  cemSaints: SaintEntry[],
  liveSaints: SaintEntry[]
): SaintEntry[] {
  const onlyCem = cemSaints.filter((s) => s.isMexicanOrCEM);
  const merged: SaintEntry[] = [];
  const seenKeys = new Set<string>();

  for (const saint of onlyCem) {
    const key = normalizeComparisonKey(saint.name);
    if (key) seenKeys.add(key);
    merged.push(saint);
  }

  for (const live of liveSaints) {
    const key = normalizeComparisonKey(live.name);
    const isDuplicate =
      Boolean(key) &&
      ([...seenKeys].some((existing) => existing.includes(key) || key.includes(existing)));
    if (isDuplicate) {
      // Enrich existing CEM record with sourceUrl if missing
      const idx = merged.findIndex((m) => {
        const mk = normalizeComparisonKey(m.name);
        return mk.includes(key) || key.includes(mk);
      });
      if (idx >= 0 && live.sourceUrl && !merged[idx].sourceUrl) {
        merged[idx] = {
          ...merged[idx],
          sourceUrl: live.sourceUrl,
          sourceName: live.sourceName,
        };
      }
      continue;
    }
    if (key) seenKeys.add(key);
    merged.push(live);
  }

  return merged.length > 0 ? merged : cemSaints;
}
