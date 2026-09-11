const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: "new" });
  const page = await browser.newPage();
  await page.setViewport({ width: 375, height: 812 });
  
  // await page.goto('http://localhost:8081/episteme-lab.html', { waitUntil: 'networkidle2' });
  
  const wideElements = await page.evaluate(() => {
    const elements = document.querySelectorAll('*');
    const wide = [];
    const docWidth = document.documentElement.clientWidth;
    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.width > docWidth + 10) {
        wide.push({
          tag: el.tagName,
          className: el.className,
          id: el.id,
          width: rect.width,
          text: el.innerText ? el.innerText.substring(0, 50).replace(/\n/g, ' ') : ''
        });
      }
    });
    return wide;
  });
  
  console.log("Elements wider than viewport (375px):");
  console.table(wideElements);
  
  await browser.close();
})();
