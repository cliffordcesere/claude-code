// Zone sûre TikTok : bord droit de tout texte visible sous y = 840 px (doit rester ≤ 900). Usage : node verif-zone.cjs calque.html
const { chromium } = require('playwright'); const path = require('node:path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.resolve(process.argv[2])); await p.evaluate(() => document.fonts.ready);
  const r = await p.evaluate(() => { let worst = [0, 0, '']; for (let t = 0; t < DUR; t += 0.25) { render(t);
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { if (!n.textContent.trim()) continue; const s = document.createRange(); s.selectNodeContents(n);
      for (const x of s.getClientRects()) if (x.width && x.bottom > 840 && x.right > worst[0]) worst = [Math.round(x.right), t, n.textContent.trim().slice(0, 30)]; } }
    return worst; });
  console.log('bord droit max sous 840 px :', r); await b.close(); })();
