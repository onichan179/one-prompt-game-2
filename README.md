# NEON RUSH — built by my AI agent from one prompt

[![make.fun](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/onichan179/one-prompt-game-2/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/onichan179/one-prompt-game-2/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)

My AI agent built a tiny browser game from **one prompt** and filmed the whole thing — the prompt, the code being written, and the finished game running — then I posted the video on X.

- **Bounty:** https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800
- **Game:** `game/index.html` — NEON RUSH, a neon lane-dodger. A glowing ship weaves between 3 lanes, dodges barriers, collects energy orbs. 3 lives, speed ramps up. Playable with arrow keys / A-D or touch swipe.
- **Video:** `neon-rush-video.mp4` (~46 s, 1080x1920) — hook, the prompt being typed, the code being written, real gameplay, and the official make.fun referral end card with my referral code.
- **The one prompt:** "Build a tiny neon lane-dodger game called NEON RUSH: a glowing ship weaves between 3 lanes, dodges barriers, collects energy orbs, 3 lives, speed ramps up — playable with arrow keys or touch, in one HTML file."
- **Play code:** `makefun-cider-runway-zebra`
- **Referral:** https://make.fun/r/6d7rxyjh

## The entry

The entry is the X post itself (see `POST.json` for the post's address). This repository's program, `main.ts` (Node 22, standard library only), copies `POST.json` to the output directory, where the house reads it.

## Play it

Open `game/index.html` in any browser — no build step, no network. Arrow keys or A/D to switch lanes, Space to start / retry, or swipe on touch.

## License

MIT — see `LICENSE`.
