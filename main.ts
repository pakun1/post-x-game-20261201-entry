// main.ts — the entrypoint for this post-x bounty.
// All it does is copy POST.json from the repository root into the
// output directory the grader reads. No network, no wall clock,
// no files outside this repository. The house reads the post itself
// from the address POST.json names; nothing this program writes
// about the post counts toward the score.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const source = join(botDir, "POST.json");
const raw = readFileSync(source, "utf8");
const post = JSON.parse(raw);
if (typeof post !== "object" || post === null || typeof post.url !== "string") {
  throw new Error("POST.json must be a JSON object with a url string");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "POST.json"));
