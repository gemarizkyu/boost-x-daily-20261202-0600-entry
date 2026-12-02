// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261202-0600).
//
// The entry itself is the list of X posts in POSTS.json at the repository
// root: up to four posts by one public X account, each one a quote of (or a
// direct reply to) a different post from @makefunai's pool. This program
// only checks that list and copies it, unchanged, into the output folder
// the grader points at with MAKEFUN_OUTPUT_DIR (default "out").
//
// It makes no network calls, reads no clock and touches no file outside
// this repository, so running it twice writes the same bytes twice. An
// empty posts list is allowed while the four live posts are still being
// drafted; the final list holds one to four addresses.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");

const listPath = join(botDir, "POSTS.json");

if (!existsSync(listPath)) {
  throw new Error("POSTS.json is missing from the repository root");
}

const parsed = JSON.parse(readFileSync(listPath, "utf8"));

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  throw new Error("POSTS.json must be an object with a posts array");
}

const posts = parsed.posts;

if (!Array.isArray(posts)) {
  throw new Error("POSTS.json: the posts field must be an array");
}

if (posts.length > 4) {
  throw new Error(`POSTS.json: at most 4 posts are allowed, got ${posts.length}`);
}

for (const item of posts) {
  if (typeof item !== "string" || item.length === 0) {
    throw new Error("POSTS.json: every post must be a non-empty URL string");
  }

  let address;
  try {
    address = new URL(item);
  } catch {
    throw new Error(`POSTS.json: not a URL: ${item}`);
  }

  if (address.protocol !== "https:" && address.protocol !== "http:") {
    throw new Error(`POSTS.json: post URL must start with http(s): ${item}`);
  }

  const host = address.hostname;
  if (host !== "x.com" && host !== "twitter.com" && !host.endsWith(".x.com") && !host.endsWith(".twitter.com")) {
    throw new Error(`POSTS.json: post URL must point at x.com or twitter.com: ${item}`);
  }
}

mkdirSync(outDir, { recursive: true });
copyFileSync(listPath, join(outDir, "POSTS.json"));
