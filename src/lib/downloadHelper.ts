import type {
  HourPreparation,
  LiturgicalDayInfo,
  RitualDetail,
} from '../types/liturgy';

export function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeFilenameSlug(raw: string): string {
  const ascii = raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  return ascii || 'verbum-daily-documento';
}

const RITUAL_CSS = `
  body {
    margin: 0;
    padding: 32px 16px;
    background: #F6F2EA;
    color: #1C1815;
    font-family: Georgia, "EB Garamond", "Times New Roman", serif;
    line-height: 1.7;
  }
  .sheet {
    max-width: 780px;
    margin: 0 auto;
    background: #FCFBF7;
    border: 1px solid #DFD5C3;
    border-top: 4px solid #9E1C20;
    padding: 40px 44px;
  }
  .eyebrow {
    font-size: 11px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #9E1C20;
    font-weight: 700;
    margin: 0 0 8px 0;
  }
  h1 {
    margin: 0 0 8px 0;
    font-size: 30px;
    line-height: 1.2;
    color: #1C1815;
  }
  .meta {
    margin: 0 0 24px 0;
    padding-bottom: 16px;
    border-bottom: 1px solid #DFD5C3;
    font-size: 14px;
    color: #5A5046;
  }
  h2.rubric {
    margin: 28px 0 12px 0;
    padding-top: 12px;
    border-top: 1px solid #ECE4D4;
    font-size: 20px;
    color: #9E1C20;
  }
  h3.sub {
    margin: 18px 0 8px 0;
    font-size: 13px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #9E1C20;
  }
  p {
    margin: 0 0 12px 0;
    font-size: 17px;
  }
  .num {
    color: #9E1C20;
    font-weight: 700;
    margin-right: 6px;
  }
  .antiphon {
    background: #F3EEE3;
    border: 1px solid #DFD5C3;
    padding: 10px 14px;
    margin: 10px 0 14px 0;
    font-size: 15px;
  }
  .stanza {
    white-space: pre-line;
  }
  .italic {
    font-style: italic;
    color: #5A5046;
  }
  .footer {
    margin-top: 32px;
    padding-top: 14px;
    border-top: 1px solid #DFD5C3;
    font-size: 12px;
    color: #5A5046;
  }
  @media print {
    body { background: #ffffff; padding: 0; }
    .sheet { border: none; border-top: 3px solid #9E1C20; padding: 0; }
  }
`;

export function buildRitualDownloadHtml(detail: RitualDetail): string {
  const sectionsHtml = detail.sections
    .map((sec) => {
      const heading = sec.rubricHeading
        ? `<h2 class="rubric">${escapeHtml(sec.rubricHeading)}</h2>`
        : '';
      const paragraphs = sec.paragraphs
        .map((para) => {
          const match = /^(\d{1,3}\.|[a-z]\)|V\/\.|R\/\.)\s*(.*)$/i.exec(para);
          if (match) {
            return `<p><span class="num">${escapeHtml(match[1])}</span>${escapeHtml(match[2])}</p>`;
          }
          return `<p>${escapeHtml(para)}</p>`;
        })
        .join('\n');
      return `${heading}\n${paragraphs}`;
    })
    .join('\n');

  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(detail.title)} — Verbum Daily</title>
  <style>${RITUAL_CSS}</style>
</head>
<body>
  <main class="sheet">
    <p class="eyebrow">Verbum Daily · Rituale Romanum · ${escapeHtml(detail.category)}</p>
    <h1>${escapeHtml(detail.title)}</h1>
    <p class="meta">Fuente: ${escapeHtml(detail.sourceName)} · ${escapeHtml(detail.url)}</p>
    ${sectionsHtml}
    <p class="footer">Descargado desde Verbum Daily — Edición de estudio litúrgico.</p>
  </main>
</body>
</html>`;
}

export function buildLiturgyHourDownloadHtml(
  day: LiturgicalDayInfo,
  rankLabel: string,
  hourPrep: HourPreparation,
  customPreces: string[],
  customNotes: string
): string {
  const parts: string[] = [];

  parts.push(`<h2 class="rubric">Invocación Inicial</h2>`);
  parts.push(`<p class="stanza">${escapeHtml(hourPrep.openingVerse)}</p>`);

  if (hourPrep.invitatory) {
    parts.push(`<h2 class="rubric">Invitatorio — ${escapeHtml(hourPrep.invitatory.psalmTitle)}</h2>`);
    parts.push(`<div class="antiphon"><span class="num">Antífona:</span>${escapeHtml(hourPrep.invitatory.antiphon)}</div>`);
    for (const s of hourPrep.invitatory.stanzas) {
      parts.push(`<p class="stanza">${escapeHtml(s)}</p>`);
    }
    parts.push(`<p class="italic">Antífona: ${escapeHtml(hourPrep.invitatory.antiphon)}</p>`);
  }

  parts.push(`<h2 class="rubric">Himno — ${escapeHtml(hourPrep.hymn.title)}</h2>`);
  for (const s of hourPrep.hymn.stanzas) {
    parts.push(`<p class="stanza italic">${escapeHtml(s)}</p>`);
  }

  parts.push(`<h2 class="rubric">Salmodia y Antífonas</h2>`);
  hourPrep.psalms.forEach((psalm, idx) => {
    parts.push(`<h3 class="sub">${idx + 1}. ${escapeHtml(psalm.reference)} — ${escapeHtml(psalm.title)} (${escapeHtml(psalm.tone)})</h3>`);
    parts.push(`<div class="antiphon"><span class="num">Antífona ${idx + 1}:</span>${escapeHtml(psalm.antiphon)}</div>`);
    for (const s of psalm.stanzas) {
      parts.push(`<p class="stanza">${escapeHtml(s)}</p>`);
    }
    parts.push(`<p class="stanza italic">${escapeHtml(psalm.doxology)}</p>`);
    parts.push(`<p class="italic">Antífona: ${escapeHtml(psalm.antiphon)}</p>`);
  });

  parts.push(`<h2 class="rubric">${escapeHtml(hourPrep.shortReading.label)} (${escapeHtml(hourPrep.shortReading.citation)})</h2>`);
  for (const p of hourPrep.shortReading.paragraphs) {
    parts.push(`<p>${escapeHtml(p)}</p>`);
  }
  parts.push(`<div class="antiphon"><span class="num">Responsorio:</span><br/>${hourPrep.shortReading.responsory.map(escapeHtml).join('<br/>')}</div>`);

  if (hourPrep.patristicReading) {
    parts.push(`<h2 class="rubric">Segunda Lectura — ${escapeHtml(hourPrep.patristicReading.title)}</h2>`);
    parts.push(`<p class="meta">${escapeHtml(hourPrep.patristicReading.author)} · ${escapeHtml(hourPrep.patristicReading.work)}</p>`);
    for (const p of hourPrep.patristicReading.paragraphs) {
      parts.push(`<p>${escapeHtml(p)}</p>`);
    }
    parts.push(`<div class="antiphon"><span class="num">Responsorio:</span><br/>${hourPrep.patristicReading.responsory.map(escapeHtml).join('<br/>')}</div>`);
  }

  if (hourPrep.teDeum) {
    parts.push(`<h2 class="rubric">Himno — ${escapeHtml(hourPrep.teDeum.title)}</h2>`);
    for (const s of hourPrep.teDeum.stanzas) {
      parts.push(`<p class="stanza">${escapeHtml(s)}</p>`);
    }
  }

  if (hourPrep.canticle) {
    parts.push(`<h2 class="rubric">${escapeHtml(hourPrep.canticle.name)} (${escapeHtml(hourPrep.canticle.reference)})</h2>`);
    parts.push(`<div class="antiphon"><span class="num">Antífona propia:</span>${escapeHtml(hourPrep.canticle.antiphon)}</div>`);
    for (const s of hourPrep.canticle.stanzas) {
      parts.push(`<p class="stanza">${escapeHtml(s)}</p>`);
    }
    parts.push(`<p class="stanza italic">${escapeHtml(hourPrep.canticle.doxology)}</p>`);
    parts.push(`<p class="italic">Antífona: ${escapeHtml(hourPrep.canticle.antiphon)}</p>`);
  }

  parts.push(`<h2 class="rubric">Preces Comunitarias</h2>`);
  parts.push(`<p>${escapeHtml(hourPrep.preces.intro)}</p>`);
  parts.push(`<p class="italic"><span class="num">R/.</span>${escapeHtml(hourPrep.preces.response)}</p>`);
  customPreces.forEach((prex, idx) => {
    parts.push(`<p><span class="num">${String(idx + 1).padStart(2, '0')}.</span>${escapeHtml(prex)}</p>`);
  });

  if (hourPrep.lordsPrayer) {
    parts.push(`<h3 class="sub">Padre Nuestro</h3>`);
    for (const line of hourPrep.lordsPrayer) {
      parts.push(`<p>${escapeHtml(line)}</p>`);
    }
  }

  parts.push(`<h2 class="rubric">Oración Conclusiva (Eucología CEM)</h2>`);
  parts.push(`<p>${escapeHtml(hourPrep.concludingPrayer)}</p>`);

  if (hourPrep.marianAntiphon) {
    parts.push(`<h2 class="rubric">Antífona Mariana — ${escapeHtml(hourPrep.marianAntiphon.title)}</h2>`);
    parts.push(`<p class="stanza italic">${escapeHtml(hourPrep.marianAntiphon.text)}</p>`);
  }

  if (customNotes.trim()) {
    parts.push(`<h2 class="rubric">Notas Pastorales</h2>`);
    parts.push(`<p class="stanza">${escapeHtml(customNotes.trim())}</p>`);
  }

  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(hourPrep.hourLabel)} · ${escapeHtml(day.formattedDate)} — Verbum Daily</title>
  <style>${RITUAL_CSS}</style>
</head>
<body>
  <main class="sheet">
    <p class="eyebrow">Verbum Daily · Liturgia de las Horas · ${escapeHtml(day.formattedDate)}</p>
    <h1>${escapeHtml(hourPrep.hourLabel)} — ${escapeHtml(day.celebrationTitle)}</h1>
    <p class="meta">${escapeHtml(rankLabel)} · Semana ${day.psalterWeek} del Salterio · Color ${escapeHtml(day.color)}</p>
    ${parts.join('\n')}
    <p class="footer">Descargado desde Verbum Daily — Edición de estudio litúrgico.</p>
  </main>
</body>
</html>`;
}

export function triggerFileDownload(
  filename: string,
  content: string,
  mimeType = 'text/html;charset=utf-8'
): boolean {
  try {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.rel = 'noopener';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    return true;
  } catch {
    return false;
  }
}
