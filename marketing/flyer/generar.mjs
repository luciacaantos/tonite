// Genera el flyer: node generar.mjs  →  flyer-A6.pdf, flyer-4xA4.pdf, flyer.png
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const aqui = new URL('.', import.meta.url).pathname;
const qr = readFileSync(aqui + 'qr.svg', 'utf8').replace(/<\?xml[^>]*\?>/, '').trim();
writeFileSync(aqui + 'flyer-listo.html', readFileSync(aqui + 'flyer.html', 'utf8').replace('%QRJSON%', JSON.stringify(qr)));
const b = await chromium.launch();
const p = await b.newPage({ deviceScaleFactor: 4, viewport: { width: 397, height: 559 } });
for (const [q, pdf] of [['', 'flyer-A6.pdf'], ['?hoja=a4', 'flyer-4xA4.pdf']]) {
  await p.goto('file://' + aqui + 'flyer-listo.html' + q);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForFunction(() => [...document.images].every(i => i.complete && i.naturalWidth > 0));
  await p.waitForTimeout(400);
  if (!q) await p.locator('.flyer').screenshot({ path: aqui + 'flyer.png' });
  await p.pdf({ path: aqui + pdf, preferCSSPageSize: true, printBackground: true });
}
await b.close();
console.log('listo');
