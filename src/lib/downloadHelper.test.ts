import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildLiturgyHourDownloadHtml,
  buildRitualDownloadHtml,
  escapeHtml,
  sanitizeFilenameSlug,
} from './downloadHelper';
import { buildDailyLiturgyBundle, buildEuchologyForDay, buildHourPreparation } from './liturgyEngine';

test('sanitizeFilenameSlug produces clean lowercase ASCII filename slugs', () => {
  assert.equal(sanitizeFilenameSlug('La Confirmación — Rito!'), 'la-confirmacion-rito');
  assert.equal(sanitizeFilenameSlug('Unción de los Enfermos'), 'uncion-de-los-enfermos');
});

test('escapeHtml neutralizes HTML special characters safely', () => {
  assert.equal(escapeHtml('<script>"alert"</script>'), '&lt;script&gt;&quot;alert&quot;&lt;/script&gt;');
});

test('buildRitualDownloadHtml creates self-contained HTML with red rubrics and Verbum Daily header', () => {
  const html = buildRitualDownloadHtml({
    id: 'test-ritual',
    title: 'La Confirmación',
    category: 'Sacramentos',
    url: 'https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentos/876-la-confirmacion.html',
    sourceName: 'Liturgia Papal (liturgiapapal.org)',
    sections: [
      {
        rubricHeading: 'Rito de la crismación',
        paragraphs: ['1. El obispo extiende las manos sobre los confirmandos.', 'Texto completo del rito.'],
      },
    ],
  });
  assert.match(html, /<!doctype html>/i);
  assert.match(html, /Verbum Daily · Rituale Romanum · Sacramentos/);
  assert.match(html, /<h1>La Confirmación<\/h1>/);
  assert.match(html, /<h2 class="rubric">Rito de la crismación<\/h2>/);
  assert.match(html, /<span class="num">1\.<\/span>/);
});

test('buildLiturgyHourDownloadHtml outputs complete canonical hour content and custom notes', () => {
  const bundle = buildDailyLiturgyBundle('2026-12-18');
  const euchology = buildEuchologyForDay(bundle.day, 'feria');
  const hourPrep = buildHourPreparation(bundle.day, 'laudes', 'feria', euchology);
  const html = buildLiturgyHourDownloadHtml(
    bundle.day,
    'Feria',
    hourPrep,
    ['Por la Iglesia universal.'],
    'Recordar oración por las vocaciones.'
  );
  assert.match(html, /Verbum Daily · Liturgia de las Horas/);
  assert.match(html, /Laudes/);
  assert.match(html, /Salmodia y Antífonas/);
  assert.match(html, /Por la Iglesia universal\./);
  assert.match(html, /Recordar oración por las vocaciones\./);
});
