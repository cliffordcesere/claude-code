// Rendu image par image (temps figé, rendu déterministe) : node frames.cjs page.html dossier [fps] [t1,t2,... pour des vignettes]
const { chromium } = require('playwright');
const path = require('node:path'); const fs = require('node:fs');
const [, , page, out, fps = '30', only] = process.argv;
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.resolve(page));
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => Promise.all([...document.querySelectorAll('img')].map(i => i.complete ? 0 : new Promise(r => i.onload = i.onerror = r))));
  await p.waitForTimeout(800);
  const dur = await p.evaluate(() => window.DUR);
  const times = only ? only.split(',').map(Number) : Array.from({ length: Math.round(dur * +fps) }, (_, i) => i / +fps);
  for (let i = 0; i < times.length; i++) {
    await p.evaluate(t => window.render(t), times[i]);
    const name = only ? `t_${times[i].toFixed(2)}.png` : `f_${String(i).padStart(5, '0')}.png`;
    await p.screenshot({ path: path.join(out, name), type: 'png', omitBackground: true });
    if (!only && i % 300 === 0) console.log(`${i}/${times.length}`);
  }
  await b.close();
  console.log('ok', times.length);
})();
