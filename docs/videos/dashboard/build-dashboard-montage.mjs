/**
 * Build the polished dashboard montage from captured states.
 *
 * Each scene is held as a clean still; captions are burned in after
 * concatenation. No zoom or pan treatment.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname);
const SCENES_DIR = path.join(ROOT, "scenes");
const CLIPS = path.join(ROOT, "clips");
const SRT = path.join(ROOT, "rgctl-dashboard-tour.srt");
const CONCAT = path.join(CLIPS, "concat.txt");
const SILENT = path.join(ROOT, "rgctl-dashboard-tour-silent.mp4");
const FINAL = path.join(ROOT, "rgctl-dashboard-tour.mp4");
const DURATION = 3.5;
const FPS = 30;

const scenes = [
  ["01-architecture", "Architecture", "960,381 nodes · 256 packages · one map"],
  ["03-district-focus", "Largest district", "67,410 members. Click a building to focus."],
  ["04-district-expanded", "Inside the district", "1,500 members and the calls between them."],
  ["05-communities-pane", "Communities", "68 Fast-Leiden communities, named from the code."],
  ["06-communities-overlay", "Community overlay", "The same graph, colored by community."],
  ["07-taint-path", "Taint", "795 source-to-sink flows. Pick a function."],
  ["08-taint-cfg", "CFG", "Control flow inside the tainted function."],
  ["09-taint-pdg", "PDG", "Def-use edges and data dependence."],
  ["10-taint-blast", "Blast radius", "Max blast 25.050 · 1 direct caller · zone 1."],
  ["11-ask-results", "Ask", "Natural language → ranked functions + graph evidence."],
  ["12-understand-cfg", "Understand", "Open the source and control flow for the hit."],
  ["13-understand-source", "One graph. Every view.", "rgctl.io · local-first code intelligence."],
];

function run(cmd, args) {
  const result = spawnSync(cmd, args, { encoding: "utf8" });
  if (result.status !== 0) {
    console.error(result.stderr || result.stdout);
    throw new Error(`${cmd} failed`);
  }
  return result;
}

function srtTime(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  const ms = Math.min(999, Math.round((seconds - Math.floor(seconds)) * 1000));
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")},${String(ms).padStart(3, "0")}`;
}

fs.mkdirSync(CLIPS, { recursive: true });
for (const file of fs.readdirSync(CLIPS)) fs.rmSync(path.join(CLIPS, file), { force: true });

const concatLines = [];
const srtLines = [];
scenes.forEach(([file, title, body], index) => {
  const image = path.join(SCENES_DIR, `${file}.png`);
  if (!fs.existsSync(image)) throw new Error(`missing scene: ${image}`);
  const clip = path.join(CLIPS, `${String(index + 1).padStart(2, "0")}.mp4`);
  run("ffmpeg", [
    "-y", "-loop", "1", "-framerate", String(FPS), "-i", image,
    "-t", String(DURATION),
    "-vf", `scale=1920:1080:flags=lanczos,setsar=1,format=yuv420p`,
    "-an", "-c:v", "libopenh264", "-b:v", "4M", "-movflags", "+faststart", clip,
  ]);
  concatLines.push(`file '${clip.replaceAll("'", "'\\''")}'`);
  const start = index * DURATION + 0.18;
  const end = (index + 1) * DURATION - 0.18;
  srtLines.push(`${index + 1}\n${srtTime(start)} --> ${srtTime(end)}\n${title}\n${body}\n`);
});
fs.writeFileSync(CONCAT, concatLines.join("\n") + "\n");
fs.writeFileSync(SRT, srtLines.join("\n") + "\n");

run("ffmpeg", [
  "-y", "-f", "concat", "-safe", "0", "-i", CONCAT,
  "-c", "copy", "-movflags", "+faststart", SILENT,
]);

run("ffmpeg", [
  "-y", "-i", SILENT,
  "-vf", `subtitles=filename=${SRT}:force_style='FontName=Noto Sans,FontSize=22,PrimaryColour=&H00FFFFFF&,BackColour=&H99000000&,BorderStyle=3,Outline=0,Shadow=0,MarginV=42,Alignment=2'`,
  "-an", "-c:v", "libopenh264", "-b:v", "3M", "-pix_fmt", "yuv420p", "-movflags", "+faststart",
  FINAL,
], { cwd: ROOT });

console.log(run("ffprobe", [
  "-v", "error", "-show_entries", "format=duration,size",
  "-of", "default=noprint_wrappers=1", FINAL,
]).stdout.trim());
