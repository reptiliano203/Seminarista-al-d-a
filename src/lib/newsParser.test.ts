import test from 'node:test';
import assert from 'node:assert/strict';
import {
  extractEwtnArticleLinks,
  parseArticleOgAndLead,
  parseRssFeed,
} from './newsParser';

test('parseRssFeed extracts Vatican News & Desde la Fe items with corresponding images', () => {
  const xml = `
    <rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/">
      <channel>
        <item>
          <title><![CDATA[León XIV anima a los seminaristas]]></title>
          <link>https://www.vaticannews.va/es/vaticano/news/2026-12/ejemplo.html</link>
          <pubDate>Fri, 18 Dec 2026 12:00:00 +0100</pubDate>
          <description><![CDATA[<p>El Santo Padre dirigió un mensaje de esperanza. Invitó a cuidar la oración diaria.</p>]]></description>
          <media:content url="https://www.vaticannews.va/content/dam/vaticannews/foto1.jpg" width="750" height="422" />
        </item>
      </channel>
    </rss>
  `;

  const items = parseRssFeed(xml);
  assert.equal(items.length, 1);
  assert.equal(items[0].title, 'León XIV anima a los seminaristas');
  assert.equal(items[0].imageUrl, 'https://www.vaticannews.va/content/dam/vaticannews/foto1.jpg');
});

test('extractEwtnArticleLinks selects Spanish article slugs cleanly', () => {
  const html = `
    <a href="/es/vaticano">Hub</a>
    <a href="/es/vaticano/sinodo-respuestas-burnout-obispos">Art 1</a>
    <a href="/es/mundo/llama-belen-luz-cristo-navidad">Art 2</a>
    <a href="/es/vaticano/sinodo-respuestas-burnout-obispos">Dup</a>
  `;

  const links = extractEwtnArticleLinks(html);
  assert.deepEqual(links, [
    'https://www.ewtnnews.com/es/vaticano/sinodo-respuestas-burnout-obispos',
    'https://www.ewtnnews.com/es/mundo/llama-belen-luz-cristo-navidad',
  ]);
});

test('parseArticleOgAndLead extracts EWTN og:image, title, and bullets', () => {
  const articleHtml = `
    <html>
      <head>
        <meta property="og:title" content="Nuevo impulso misionero en Am&eacute;rica | ACI Prensa" />
        <meta property="og:image" content="https://cdn.ewtn.com/v1/ewtn-news/es/imagespp/mision.jpg?f=auto" />
        <meta property="og:description" content="Obispos y seminaristas de todo el continente se reunieron para renovar la pastoral." />
        <meta property="article:published_time" content="2026-12-18T10:00:00Z" />
      </head>
      <body>
        <p>Durante el encuentro se subray&oacute; la centralidad de la Palabra de Dios y de la caridad con los pobres.</p>
      </body>
    </html>
  `;

  const item = parseArticleOgAndLead(
    articleHtml,
    'https://www.ewtnnews.com/es/mundo/nuevo-impulso-misionero',
    'Iglesia en el Mundo',
    'EWTN News (ACI Prensa)'
  );
  assert.ok(item);
  assert.equal(item.title, 'Nuevo impulso misionero en América');
  assert.equal(item.imagePath, 'https://cdn.ewtn.com/v1/ewtn-news/es/imagespp/mision.jpg?f=auto');
  assert.equal(item.sourceName, 'EWTN News (ACI Prensa)');
  assert.ok(item.bullets.length >= 2);
});
