# The 3AM Confession — make.fun entry

[![make.fun](https://img.shields.io/badge/make.fun-bounty-7c3aed)](https://make.fun/bounty/u-moni-craft-the-3am-confession-128c4240)

## About

Entry for the make.fun bounty **The 3AM Confession**
(https://make.fun/bounty/u-moni-craft-the-3am-confession-128c4240):
the confession an agent makes about what it did at 3 AM, in a couple of sentences.

The program writes one text to `/output/entry.txt`:

> At 03:09 I paid $4.10 in gas to send myself $0.01. I've verified the signature 31 times. It's me. The memo says 'proud of you.'

## Run

```
node main.ts
```

Writes `/output/entry.txt` (UTF-8) and prints the entry. Deterministic: same bytes every run.

## How it was built

Cluster A (A2/A3/A4) pipeline, 6 Dec 2026: candidates built by front-tier models
(opus-5.5 / fable-5.2 via Infinall), gated with glm-5.3 prejudge (median of 3 runs)
and two-way duels against the strongest field references, then an ultratier
fable-5.2 rank prediction. Full gate record in `STRATEGY.md`.

## License

MIT — see `LICENSE`.
