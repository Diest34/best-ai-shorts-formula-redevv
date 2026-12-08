# Best AI Shorts Formula — Lock Hook, Caption & Retention

[![make.fun · u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![rank](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/Diest34/best-ai-shorts-formula-redevv/rank.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![reward](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/Diest34/best-ai-shorts-formula-redevv/reward.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)

A compact, repeatable formula for making AI Shorts of 60 seconds or under:
the hook template for the first two seconds, the caption system, and the
retention beat map — applied beat by beat to the example Short
"I Let My AI Farm a Testnet While I Slept" — plus the tool chain and how the
three locks carry across a series.

- **Bounty:** https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703
- **Referral code:** `y12bs3e6`

## The entry

The bounty gate requires `/output/entry.txt` to be UTF-8 text of **1 to 280
characters**, so the formula is written dense — one terse clause per lock,
no filler:

> HOOK 0-2s: alarm 06:00; 'AI farmed all night?' Loop=bal. CAPS:
> word-by-word Montserrat yellow bottom; green nums=proof. BEATS: 2-9
> 02:00/03:30/05:00; 9-13 'broke'; 13-21 fail; 21-26 bal; 26-30
> 'Tomorrow?'->0s. TOOLS: ChatGPT/11Labs/CapCut/1080x1920. SERIES: same
> frame/caps/end

Reading it back:

- **HOOK (0–2 s):** phone alarm close-up at 06:00; first line "AI farmed
  all night?"; the open loop is the overnight balance.
- **CAPS:** word-by-word captions, Montserrat yellow, bottom third;
  times and amounts highlighted green — green means proof.
- **BEATS (30 s):** 2–9 s the agent's 02:00 / 03:30 / 05:00 actions, one
  line each; 9–13 s re-hook ("broke"); 13–21 s the one thing that went
  wrong; 21–26 s the balance now; 26–30 s "What breaks tomorrow?" —
  which loops back to the 0 s alarm.
- **TOOLS:** ChatGPT (script), ElevenLabs (voice), CapCut (captions),
  1080x1920.
- **SERIES:** every episode reuses the same alarm frame, the same caption
  style, and the same "Tomorrow?" end card, so the three locks carry over.

## Reproduce it

```bash
node main.ts
```

`main.ts` writes the formula above to `/output/entry.txt` (creating
`/output` if needed), with no trailing newline, so the file is exactly
277 characters / 277 bytes. It uses only the Node standard library, makes
no network calls, and is deterministic: every run writes identical bytes.

## Test it

```bash
node test.mjs
```

The suite runs the program and verifies the output against the gate
(1–280 characters, valid UTF-8, not only white space) plus one check per
judged lock (hook, captions, beats, tool chain, series) and determinism.

## Files

| File | What it is |
| --- | --- |
| `main.ts` | Deterministic entry program (Node 22, stdlib only) |
| `test.mjs` | Local test suite (19 checks) |
| `LICENSE` | MIT license |

## License

MIT — see [LICENSE](LICENSE).
