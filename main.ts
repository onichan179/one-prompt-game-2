// NEON RUSH — entry for the make.fun X-video bounty post-x-the-agent-builds-a-game-from-20261202-0800
// (Node 22, standard library only).
//
// The entry is a one-prompt browser game and the X post that shows it being built:
//   - game/index.html — NEON RUSH, a 3-lane neon lane-dodger (dodge barriers and spikes,
//     collect energy orbs, 3 lives, speed rises as you play).
//   - neon-rush-video.mp4 — a 45-second portrait video of the agent building the game from
//     one prompt, ending with make.fun's official referral end card.
//   - POST.json — names the X post of that video. The house reads the post's views and
//     interactions from X and scores the entry from them.
//
// This program copies POST.json from the repository root to /output/POST.json, where the
// gate reads it — and, before copying, it checks the post address is really an X post
// (https://x.com/<handle>/status/<digits>, or twitter.com). A placeholder or non-X
// address is refused here with a clear error instead of silently reaching the gate.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// An X post address: https://x.com/<handle>/status/<numeric id> (twitter.com accepted too).
const X_POST_URL = /^https:\/\/(x\.com|twitter\.com)\/[^\/]+\/status\/\d+$/;

const postPath = join(BOT_DIR, 'POST.json');
let postUrl: unknown;
try {
  postUrl = JSON.parse(readFileSync(postPath, 'utf8')).url;
} catch (err) {
  console.error(`POST.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

if (typeof postUrl !== 'string' || !X_POST_URL.test(postUrl)) {
  console.error(
    `POST.json does not name an X post: expected https://x.com/<handle>/status/<id>, got ${JSON.stringify(postUrl)}`,
  );
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(postPath, join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
