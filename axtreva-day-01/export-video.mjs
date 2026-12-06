import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WIDTH = 1080;
const HEIGHT = 1920;
const FPS = 30;
const DURATION = 20;
const TOTAL_FRAMES = FPS * DURATION; // 600 frames

const framesDir = path.join(__dirname, ".tmp-frames");
const screenshotsDir = path.join(__dirname, "screenshots");
const outputDir = path.join(__dirname, "output");
const outputMp4 = path.join(outputDir, "axtreva-day-01-brand-launch.mp4");

function resolveFfmpeg() {
  // 1. Check system PATH
  const probe = spawnSync("ffmpeg", ["-version"], { stdio: "ignore" });
  if (probe.status === 0) return "ffmpeg";

  // 2. Fallback to ffmpeg-static
  try {
    const staticPath = path.join(
      __dirname,
      "node_modules",
      "ffmpeg-static",
      process.platform === "win32" ? "ffmpeg.exe" : "ffmpeg"
    );
    if (fs.existsSync(staticPath)) return staticPath;
  } catch {
    // ignore
  }
  return null;
}

async function main() {
  fs.mkdirSync(framesDir, { recursive: true });
  fs.mkdirSync(screenshotsDir, { recursive: true });
  fs.mkdirSync(outputDir, { recursive: true });

  const consoleErrors = [];
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await browser.newPage({
      viewport: { width: WIDTH, height: HEIGHT },
      deviceScaleFactor: 1,
    });

    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    const targetUrl = `${pathToFileURL(path.join(__dirname, "index.html")).href}?export=1`;
    await page.goto(targetUrl, { waitUntil: "networkidle" });

    // QA Checks on Stage & SVGs
    const qa = await page.evaluate(() => {
      const stage = document.getElementById("stage");
      const rect = stage.getBoundingClientRect();
      const svgs = document.querySelectorAll("svg").length;
      const controlsVisible =
        getComputedStyle(document.getElementById("controls-bar")).display !== "none";
      return {
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        svgs,
        controlsVisible,
      };
    });

    console.log("Stage QA:", qa);
    if (qa.width !== WIDTH || qa.height !== HEIGHT) {
      throw new Error(`Invalid stage dimensions: ${qa.width}x${qa.height}`);
    }
    if (qa.controlsVisible) {
      throw new Error("Preview controls must be hidden in export mode");
    }
    if (qa.svgs < 4) {
      throw new Error(`Expected SVG brand marks, found ${qa.svgs}`);
    }

    // Capture 5 representative scene screenshots for visual QA
    const sceneTimes = [
      { name: "scene-01.png", t: 1.8 },
      { name: "scene-02.png", t: 4.8 },
      { name: "scene-03.png", t: 8.5 },
      { name: "scene-04.png", t: 13.0 },
      { name: "scene-05.png", t: 17.5 },
    ];

    for (const s of sceneTimes) {
      await page.evaluate((t) => window.renderAt(t), s.t);
      await page.screenshot({
        path: path.join(screenshotsDir, s.name),
        type: "png",
      });
    }
    console.log("Captured 5 scene verification screenshots in screenshots/");

    // Render all 600 deterministic frames
    console.log(`Rendering ${TOTAL_FRAMES} frames at ${FPS} FPS...`);
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const t = i / FPS;
      await page.evaluate((time) => window.renderAt(time), t);
      const frameName = `frame-${String(i + 1).padStart(4, "0")}.png`;
      await page.screenshot({
        path: path.join(framesDir, frameName),
        type: "png",
      });
      if ((i + 1) % 100 === 0) {
        console.log(`  Rendered ${i + 1}/${TOTAL_FRAMES} frames`);
      }
    }

    if (consoleErrors.length > 0) {
      throw new Error(`Browser console errors detected:\n${consoleErrors.join("\n")}`);
    }
  } finally {
    await browser.close();
  }

  // Encode MP4 with FFmpeg
  const ffmpegBin = resolveFfmpeg();
  if (!ffmpegBin) {
    console.error(
      "\nERROR: FFmpeg was not found on PATH or in node_modules/ffmpeg-static."
    );
    console.error(
      "Install FFmpeg (e.g. `winget install Gyan.FFmpeg` or `npm install`) and run:"
    );
    console.error(
      `  ffmpeg -y -framerate ${FPS} -i "${framesDir}/frame-%04d.png" -c:v libx264 -pix_fmt yuv420p -movflags +faststart "${outputMp4}"`
    );
    console.error(`Preserved ${TOTAL_FRAMES} frames in ${framesDir}`);
    process.exit(1);
  }

  const voiceoverMp3 = path.join(__dirname, "audio", "voiceover.mp3");
  const hasVoiceover = fs.existsSync(voiceoverMp3);

  console.log(
    `Encoding MP4 with ${ffmpegBin}${hasVoiceover ? " (including voiceover)" : ""}...`
  );
  const ffmpegArgs = [
    "-y",
    "-framerate",
    String(FPS),
    "-i",
    path.join(framesDir, "frame-%04d.png"),
  ];
  if (hasVoiceover) {
    ffmpegArgs.push("-i", voiceoverMp3);
  }
  ffmpegArgs.push(
    "-c:v",
    "libx264",
    "-pix_fmt",
    "yuv420p",
    "-crf",
    "18",
    "-preset",
    "medium"
  );
  if (hasVoiceover) {
    ffmpegArgs.push("-c:a", "aac", "-b:a", "192k", "-shortest");
  }
  ffmpegArgs.push("-movflags", "+faststart", outputMp4);

  execFileSync(ffmpegBin, ffmpegArgs, { stdio: "inherit" });

  // Verify output exists & clean up temp frames
  const stat = fs.statSync(outputMp4);
  if (stat.size < 10_000) {
    throw new Error(`Exported MP4 is unexpectedly small (${stat.size} bytes)`);
  }

  fs.rmSync(framesDir, { recursive: true, force: true });
  console.log(
    `\nSUCCESS: Exported ${outputMp4} (${(stat.size / (1024 * 1024)).toFixed(2)} MB)`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
