import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

function findFfmpeg() {
  // 1. Try PATH
  const pathResult = (() => {
    try {
      return execFileSync("where", ["ffmpeg"], { encoding: "utf8" })
        .split(/\r?\n/)
        .find((l) => l.trim());
    } catch {
      return null;
    }
  })();
  if (pathResult) return pathResult.trim();

  // 2. Fresh PATH (WinGet installs may not be in this shell's PATH)
  const machine = process.env.Path || "";
  const user = process.env.Path || "";
  const refreshed =
    execFileSync("powershell", [
      "-NoProfile",
      "-Command",
      "[System.Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path','User')",
    ]).toString();
  const ff = execFileSync("where.exe", ["ffmpeg"], {
    encoding: "utf8",
    env: { ...process.env, Path: refreshed },
  })
    .split(/\r?\n/)
    .find((l) => l.trim());
  if (ff) return ff.trim();

  // 3. Known WinGet location
  const glob = join(
    homedir(),
    "AppData",
    "Local",
    "Microsoft",
    "WinGet",
    "Packages",
    "Gyan.FFmpeg*",
    "ffmpeg-*",
    "bin",
    "ffmpeg.exe"
  );
  if (existsSync(glob)) return glob;

  throw new Error("ffmpeg not found. Install it with: winget install Gyan.FFmpeg");
}

const ffmpeg = findFfmpeg();
console.log("ffmpeg:", ffmpeg);

const INPUT = "render-frames/frame-%04d.jpg";
const OUTPUT = "docflex-liquid-metal.mp4";
const FPS = 30;

const args = [
  "-y",
  "-framerate",
  String(FPS),
  "-i",
  INPUT,
  "-vf",
  "scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2:color=black",
  "-c:v",
  "libx264",
  "-preset",
  "medium",
  "-crf",
  "18",
  "-pix_fmt",
  "yuv420p",
  "-movflags",
  "+faststart",
  "-r",
  String(FPS),
  OUTPUT,
];

console.log("Running ffmpeg...");
execFileSync(ffmpeg, args, { stdio: "inherit" });
console.log("Done:", OUTPUT);
