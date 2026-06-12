import { chromium } from "playwright-core";
import fs from "fs";

const OUT = "/tmp/oww-shots";
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
page.on("console", (m) => m.type() === "error" && errors.push(`console: ${m.text()}`));

await page.goto("http://localhost:5173/?reset");
await page.waitForSelector("text=What are you", { timeout: 15000 });
await page.screenshot({ path: `${OUT}/1-pile.png` });

await page.click('[aria-label="Open the pile of One Wish Willows"]');
await page.waitForSelector("text=Choose your willow", { timeout: 5000 });
await page.waitForTimeout(700);
await page.screenshot({ path: `${OUT}/2-pick.png` });

await page.click('[aria-label="Willow box 3"]');
await page.waitForSelector("textarea", { timeout: 5000 });
await page.waitForTimeout(500);
await page.screenshot({ path: `${OUT}/3-wish.png` });

await page.fill("textarea", "I wish Niki loves me");
await page.click("text=Crack it");
await page.waitForTimeout(500);
await page.screenshot({ path: `${OUT}/4-cracked.png` });

await page.waitForSelector("text=Save for your story", { timeout: 20000 });
await page.waitForTimeout(600);
await page.screenshot({ path: `${OUT}/5-result.png` });

// reload → one-wish lock should land straight on result
await page.goto("http://localhost:5173/");
await page.waitForSelector("text=you already used your wish", { timeout: 5000 });
await page.screenshot({ path: `${OUT}/6-locked.png` });

// save image → capture the download
const [download] = await Promise.all([
  page.waitForEvent("download", { timeout: 30000 }),
  page.click("text=Save for your story"),
]);
await download.saveAs(`${OUT}/export.png`);

console.log("errors:", errors.length ? errors : "none");
await browser.close();
