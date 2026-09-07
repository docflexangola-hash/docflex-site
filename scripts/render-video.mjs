import puppeteer from "puppeteer-core";
import { mkdir, writeFile, rm } from "node:fs/promises";

const CHROME_PATH =
  process.env.CHROME_PATH ||
  "C:/Program Files/Google/Chrome/Application/chrome.exe";

const URL = process.env.RENDER_URL || "http://localhost:3000/render/liquid-metal";

const WIDTH = 1080;
const HEIGHT = 1920; // 9:16 vertical
const FPS = 30;
const DURATION_SECONDS = 8;
const FRAME_COUNT = FPS * DURATION_SECONDS;
const OUTPUT_DIR = "render-frames";

async function main() {
  await rm(OUTPUT_DIR, { recursive: true, force: true });
  await mkdir(OUTPUT_DIR, { recursive: true });

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: "new",
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--hide-scrollbars",
      `--window-size=${WIDTH},${HEIGHT}`,
      "--force-device-scale-factor=1",
    ],
    defaultViewport: { width: WIDTH, height: HEIGHT, deviceScaleFactor: 1 },
  });

  const page = await browser.newPage();
  await page.setViewport({ width: WIDTH, height: HEIGHT, deviceScaleFactor: 1 });
  await page.goto(URL, { waitUntil: "load", timeout: 60000 });

  // Give the shader time to initialise and render its first frames.
  await new Promise((r) => setTimeout(r, 3000));

  // Make sure the on-page controller is exposed.
  await page.waitForFunction(
    () => typeof window.__getLiquidFrame === "function",
    { timeout: 30000 }
  );

    // FRAME_STEP = currentFrame (ms) per video frame -> u_time advances per frame.
  // step 5 -> smooth, elegant flow (adjacent-frame change ~10%).
  // Pass --step <n> to override (e.g. node render-video.mjs --step 10).
  const stepArg = process.argv.indexOf("--step");
  const FRAME_STEP =
    stepArg !== -1 ? Number(process.argv[stepArg + 1]) : 5;

  // Deterministic capture: for each frame we render the exact animation time
  // and pull the resulting JPEG straight from the WebGL canvas
  // (preserveDrawingBuffer). No compositor timing or screenshot races.
  const start = Date.now();
  for (let i = 0; i < FRAME_COUNT; i++) {
    const cf = i * FRAME_STEP;
    const dataUrl = await page.evaluate((t) => window.__getLiquidFrame(t), cf);
    if (!dataUrl) throw new Error(`Empty frame at index ${i}`);
    const base64 = dataUrl.split(",")[1];
    const filename = `${OUTPUT_DIR}/frame-${String(i + 1).padStart(4, "0")}.jpg`;
    await writeFile(filename, Buffer.from(base64, "base64"));
  }
  const elapsed = Date.now() - start;
  console.log(
    `Captured ${FRAME_COUNT} frames in ${(elapsed / 1000).toFixed(1)}s at ${WIDTH}x${HEIGHT}.`
  );

  await page.close();
  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
