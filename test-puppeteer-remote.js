import puppeteer from 'puppeteer';
(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  page.on('pageerror', err => {
    console.log('PAGE ERROR:', err.toString());
  });
  page.on('console', msg => {
    console.log('CONSOLE:', msg.text());
  });
  await page.goto('https://ais-pre-fvs2e6ccvs7pgsotqi6ekq-300574160879.asia-southeast1.run.app/', { waitUntil: 'networkidle0' });
  await browser.close();
})();
