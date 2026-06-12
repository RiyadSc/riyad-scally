/* Screenshot harness: captures key pages at desktop and mobile sizes. */
import puppeteer from "puppeteer-core";
import { mkdirSync } from "node:fs";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const OUT = ".checks";
mkdirSync(OUT, { recursive: true });

const pages = [
  ["home", "/"],
  ["work", "/work"],
  ["memos", "/case-studies"],
  ["memo-ironstamp", "/case-studies/ironstamp"],
  ["notes", "/notes"],
  ["note", "/notes/first-saas-mvp"],
  ["about", "/about"],
  ["contact", "/contact"],
];

const viewports = {
  desktop: { width: 1440, height: 900, deviceScaleFactor: 1 },
  mobile: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
};

const browser = await puppeteer.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: "new",
});

for (const [vpName, vp] of Object.entries(viewports)) {
  const page = await browser.newPage();
  await page.setViewport(vp);
  for (const [name, path] of pages) {
    await page.goto(BASE + path, { waitUntil: "networkidle0", timeout: 30000 });
    // Let entrance animations settle, then scroll through to trigger reveals.
    await new Promise((r) => setTimeout(r, 1800));
    await page.evaluate(async () => {
      const step = window.innerHeight * 0.8;
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
    });
    await new Promise((r) => setTimeout(r, 1200));
    await page.screenshot({
      path: `${OUT}/${name}-${vpName}.png`,
      fullPage: true,
    });
    console.log(`shot ${name}-${vpName}`);
  }
  await page.close();
}

await browser.close();
console.log("done");
