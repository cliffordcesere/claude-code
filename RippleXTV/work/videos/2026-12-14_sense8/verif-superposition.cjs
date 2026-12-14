// Pour chaque image (30 i/s), compte les scènes visibles en même temps (opacité > 0,03), accroche écrite comprise.
const { chromium } = require('playwright'); const path = require('node:path');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.resolve(process.argv[2])); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  const r = await p.evaluate(() => {
    const layers = [...document.querySelectorAll('#scenes > .layer')], hook = document.getElementById('hook'), bad = [];
    for (let i = 0; i < Math.round(window.DUR * 30); i++) {
      const t = i / 30; window.render(t);
      const vis = layers.map((l, k) => +getComputedStyle(l).opacity > 0.03 && l.style.visibility !== 'hidden' ? k : -1).filter(k => k >= 0);
      if (+getComputedStyle(hook).opacity > 0.03 && vis.some(k => k > 0)) vis.push('accroche');
      if (vis.length > 1) bad.push(t.toFixed(2) + ':' + vis.join('+'));
    }
    return bad;
  });
  console.log(r.length ? 'superpositions : ' + r.join(' ') : 'aucune superposition');
  await b.close();
})();
