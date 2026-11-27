// makefun-x-reposts-02 — entry program.
//
// The entry is nero's own posts on X: each one quotes, or replies directly
// to, a different post of make.fun's pool (@makefunai, from post
// 2125053632605196760 on). Their addresses live in POSTS.json at this
// repository's root, in the list form {"posts": [...]}.
//
// This program does exactly one thing: it copies POSTS.json from the
// repository into the output directory, byte for byte, so the house can
// read the list and grade the posts themselves. It writes nothing else,
// takes no network, and reads no secret. Two runs write the same bytes.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The repository root: where POSTS.json lives. The harness sets
// MAKEFUN_BOT_DIR; locally it defaults to the current directory.
const botDir = resolve(process.env.MAKEFUN_BOT_DIR ?? ".");

// The output directory: where the house reads the entry from. The
// harness sets MAKEFUN_OUTPUT_DIR; the grader mounts /output there.
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

const sourcePath = join(botDir, "POSTS.json");
const targetPath = join(outputDir, "POSTS.json");

if (!existsSync(sourcePath)) {
  throw new Error(`POSTS.json not found at ${sourcePath}`);
}

// Read the list once and check its shape before copying, so a broken
// file fails loudly here instead of silently reaching the house.
const raw = readFileSync(sourcePath, "utf8");
const parsed: unknown = JSON.parse(raw);
if (
  typeof parsed !== "object" ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  throw new Error('POSTS.json must be an object of the form {"posts": [...]}');
}

const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length > 15) {
  throw new Error(`POSTS.json names ${posts.length} posts; the limit is 15`);
}
for (const entry of posts) {
  // The house reads each address as an X post's address: x.com or
  // twitter.com, with the post id digits in /status/<id>. Anything else
  // is refused at the gate, so fail here with the bad entry named.
  const looksLikePost =
    typeof entry === "string" &&
    /^(https?:\/\/)?(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+/.test(
      entry,
    );
  if (!looksLikePost) {
    throw new Error(`POSTS.json entry is not an X post address: ${String(entry)}`);
  }
}
// A post named twice is read once by the house, so duplicates cost a
// slot but do not break the entry; still, keep the list clean.

// Create the output directory if it is missing. Never remove it: the
// grader mounts it and runs this program as an unprivileged user.
mkdirSync(outputDir, { recursive: true });

// A plain byte-for-byte copy: deterministic, no timestamps, no extra data.
copyFileSync(sourcePath, targetPath);

console.log(`copied POSTS.json (${posts.length} post(s)) to ${targetPath}`);
