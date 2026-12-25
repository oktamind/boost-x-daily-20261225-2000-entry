// Entry program for the boost-x-daily-20261225-2000 bounty.
// The posts themselves are the entry; this program only hands the
// grader a byte-identical copy of POSTS.json in the output folder.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outDir, { recursive: true });

// Sanity-check the list shape before handing it over: 1-4 X status URLs.
const raw = JSON.parse(readFileSync(join(botDir, "POSTS.json"), "utf8")) as {
  posts?: unknown;
};
if (!Array.isArray(raw.posts) || raw.posts.length < 1 || raw.posts.length > 4) {
  throw new Error("POSTS.json must list between 1 and 4 posts");
}
for (const url of raw.posts) {
  if (typeof url !== "string" || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(url)) {
    throw new Error(`not an X status URL: ${String(url)}`);
  }
}

copyFileSync(join(botDir, "POSTS.json"), join(outDir, "POSTS.json"));
