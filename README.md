# Get the most reposts and likes on make.fun's newest X posts

[![make.fun](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/toirant/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/toirant/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02)

Entry for the [$500 make.fun bounty](https://make.fun/bounty/makefun-x-reposts-02): quote or reply to make.fun's newest posts on X, and the top 50 entries share $500 by the reposts, quotes and likes their posts draw (2 points a repost, 2 a quote, 1 a like).

## How it works

- `main.ts` (Node 22) copies `POSTS.json` from this repository to `/output`. That is all it does: the house reads the posts themselves and counts them through FxTwitter.
- `POSTS.json` holds the list form `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`, 1 to 15 of nero's own posts on X. It is empty until he posts; his links are added as he makes them, and the list is submitted again with the whole list each time.

## nero's posts

Each post is made from his public X account `@toirant`, as a quote of, or a direct reply to, a different post of make.fun's pool — @makefunai's posts from https://x.com/makefunai/status/2125053632605196760 on (new make.fun posts join the pool as they are made), one post of his per make.fun post. Each post's own words carry `make.fun` (a link or written out) and/or a tag of `@makefunai`, plus one play code for this bounty:

```
makefun-basil-equator-napkin
```

Posts stay up and public until the results are out. Bought, botted or self-made engagement disqualifies.

## Status

- Bounty opened 2026-11-25 07:30 UTC, deadline 2026-11-28 07:30 UTC (08:30 WAT).
- Repository built and published 2026-11-27; submission waits on nero's post links — once the first link is in `POSTS.json`, the entry is bundled and submitted, and later posts are added by resubmitting the whole list.
