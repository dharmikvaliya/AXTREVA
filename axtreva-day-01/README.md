# AXTREVA — Day 01 Brand Launch Reel

A deterministic `1080 × 1920` (9:16 vertical, 20 seconds, 30 FPS, 600 frames) HTML5 motion-graphics commercial for **AXTREVA TECHNOLOGIES**, built for Instagram Reels, Instagram Stories, and YouTube Shorts.

## Preview in Browser

Open `index.html` directly in Google Chrome (or serve the folder with any static server).
Use the bottom preview bar to **Play**, **Pause**, **Restart**, scrub the timeline, inspect each scene, or enter **Fullscreen**.

## Export to MP4 (H.264 / `yuv420p`)

1. Install dependencies inside `axtreva-day-01/`:
   ```bash
   npm install
   ```
2. Run the automated Playwright + FFmpeg exporter:
   ```bash
   npm run export
   ```

The script:
- Launches headless Chromium at exact `1080 × 1920` with `?export=1` (hiding preview UI)
- Steps `window.renderAt(timeInSeconds)` across all `600` frames (`0.00s` to `19.966s`)
- Captures scene verification screenshots in `screenshots/scene-01.png` through `screenshots/scene-05.png`
- Encodes `output/axtreva-day-01-brand-launch.mp4` using H.264 (`libx264`), `yuv420p`, `30 FPS`, and `-movflags +faststart`
- Cleans up temporary PNG frames after a successful export (or preserves them if FFmpeg fails)

## Sound Design

See `audio-guide.txt` for exact millisecond-level SFX and music cue placements.
