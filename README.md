# Boost make.fun's newest posts on X — 2026-12-02 06:00

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261202-0600.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261202-0600/gemarizkyu/boost-x-daily-20261202-0600-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600/leaderboard)
[![reward](https://make.fun/badge/boost-x-daily-20261202-0600/gemarizkyu/boost-x-daily-20261202-0600-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)

Entry for the [make.fun](https://make.fun) bounty
[**Boost make.fun's newest posts on X**](https://make.fun/bounty/boost-x-daily-20261202-0600)
(`boost-x-daily-20261202-0600`, pool $100, top 50 share; 1st $20).

## What this is

Up to 4 posts from one public X account (@Breecilla), each a quote of a
different one of make.fun's newest posts on
[@makefunai](https://x.com/makefunai), each carrying `make.fun` or
`@makefunai` in its own words plus the bounty play code
`makefun-mandolin-quince-squirrel`. The addresses of the 4 posts live in
[`POSTS.json`](POSTS.json). Each @makefunai post answered is also liked
from the same account, before submitting, and the likes stay until the
results are out.

## Pool posts answered

Floor post of this bounty:
https://x.com/makefunai/status/2127530658725556464

The four pool posts this entry answers (all by @makefunai, original posts,
above the floor, posted 1 Dec 2026):

1. https://x.com/makefunai/status/2127677216289063286 — MADE WITH AI: Tyler Yin's AI Designer (~$7.7K/mo)
2. https://x.com/makefunai/status/2127714998575321542 — MADE WITH AI: William Lindholm's Daymaker (Lovable)
3. https://x.com/makefunai/status/2127762996738888175 — MADE WITH AI: Nat Eliason's Felix / Claw Mart
4. https://x.com/makefunai/status/2127815299768492175 — MADE WITH AI: Josh Moher's Wave AI

## How it scores

2 points per repost, 2 per quote, 1 per like, summed over all posts in
`POSTS.json`. Replies move nothing; views only break ties. Deadline
3 Dec 2026, 13:00 WIB; results around 17 Dec 2026.

## Run it (the way the grader does)

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` reads `POSTS.json` from the repository root, validates it (an
object with a `posts` array of at most 4 `x.com` / `twitter.com` status
URLs), copies it unchanged to `out/POSTS.json`, prints nothing on success
and exits 0. No network, no wall clock, no files outside this repository.

## Status

`POSTS.json` is still a placeholder (`{"posts": []}`) while the 4 quote
posts are being published from @Breecilla. Once they are live, their
addresses replace the placeholder, the entry is verified locally again,
and the repo is submitted.

The posts stay up and the account stays public until the results are out.

## License

MIT — see [LICENSE](LICENSE).
