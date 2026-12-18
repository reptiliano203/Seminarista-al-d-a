import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isSafeLiturgiaPapalUrl,
  parseLiturgiaPapalCategoryList,
  parseLiturgiaPapalRitualArticle,
} from './ritualesParser';

test('isSafeLiturgiaPapalUrl strictly allows liturgiapapal.org URLs only', () => {
  assert.equal(
    isSafeLiturgiaPapalUrl('/index.php/manual-de-liturgia/sacramentos/771-el-bautismo-de-niños.html'),
    'https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentos/771-el-bautismo-de-ni%C3%B1os.html'
  );
  assert.equal(isSafeLiturgiaPapalUrl('https://evil.example.com/phishing'), undefined);
});

test('parseLiturgiaPapalCategoryList extracts unique ritual articles cleanly', () => {
  const html = `
    <main>
      <a href="/index.php/manual-de-liturgia/sacramentos/771-el-bautismo-de-niños.html">El Bautismo de niños</a>
      <a href="/index.php/manual-de-liturgia/sacramentos/876-la-confirmación.html">La Confirmación</a>
      <a href="/index.php/celebraciones-liturgicas/celebraciones-presididas-por-el-papa/2025-may-dic.html">2025</a>
    </main>
  `;
  const items = parseLiturgiaPapalCategoryList(html, 'Sacramentos');
  assert.equal(items.length, 2);
  assert.equal(items[0].title, 'El Bautismo de niños');
  assert.equal(items[1].category, 'Sacramentos');
});

test('parseLiturgiaPapalRitualArticle extracts rubric headings, paragraphs, and ritual image', () => {
  const html = `
    <html>
      <head><title>El Bautismo de niños</title></head>
      <body>
        <div class="com-content-article__body">
          <p><img src="/images/bautizoNinos.jpg" alt="Bautismo" /></p>
          <p>El ministro ordinario del Bautismo es el obispo, el presbítero y el diácono.</p>
          <p><span style="color: red; font-size: 24pt;">Rito de acogida</span></p>
          <p>El Bautismo de los niños comienza en la puerta de la iglesia.</p>
        </div>
        <dl class="article-info"></dl>
      </body>
    </html>
  `;
  const detail = parseLiturgiaPapalRitualArticle(
    html,
    'https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentos/771-el-bautismo-de-ni%C3%B1os.html',
    'Sacramentos'
  );
  assert.ok(detail);
  assert.equal(detail.title, 'El Bautismo de niños');
  assert.equal(detail.imageUrl, 'https://liturgiapapal.org/images/bautizoNinos.jpg');
  assert.equal(detail.sections.length, 2);
  assert.equal(detail.sections[1].rubricHeading, 'Rito de acogida');
  assert.match(detail.sections[1].paragraphs[0], /puerta de la iglesia/i);
});
