const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ deviceScaleFactor: 1.5 });
  await p.goto('file://' + path.join(__dirname, 'dibujos.html')); await p.evaluate(() => document.fonts.ready);
  for (let i = 1; i <= 13; i++) await p.locator('#d' + i).screenshot({ path: path.join(__dirname, `dibujo-${i}.png`) });
  await b.close();
})();
