# Star Catcher — one prompt, one game

[![make.fun bounty](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/pakun1/post-x-game-20261201-entry/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/pakun1/post-x-game-20261201-entry/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

My AI agent built a tiny browser game from a single prompt and filmed the
whole thing for make.fun's "The agent builds a game from one prompt" bounty.

## The game

**Star Catcher** (`game.html`, one file, no libraries, no network): a basket
slides along the bottom of a night sky. Catch the falling golden stars for
points, dodge the red bombs — three lives, rising speed, game over screen
with restart. Arrow keys, mouse, or touch. Open `game.html` in any browser
and play. `?seed=N` fixes the random spawns and `?autoplay=1` lets the
basket play itself, which is how the video's gameplay footage was recorded.

## The video

A 46-second vertical clip: the prompt, the agent writing the code, the
finished game running for real, and the call to come build on make.fun,
ending on make.fun's referral end card. Posted on X as a native video;
its address is in `POST.json`.

## Run the entrypoint

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `POST.json` to
`out/POST.json` and prints nothing on success.

## About make.fun

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win.

Optional: earn referral rewards, a second way to make money — join with my
referral link: https://make.fun/r/gcf6w5vx
