# Ember Ex Word

[![make.fun](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2.svg)](https://make.fun/competitions/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)
[![Rank](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/pranatakripto95/ember-ex-word/rank.svg)](https://make.fun/competitions/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)
[![Reward](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/pranatakripto95/ember-ex-word/reward.svg)](https://make.fun/competitions/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)

One word from your ex. The word is **Placeholder** — as in, "he was just
a placeholder."

That is the whole game, and the whole sting: it is funny because it is
a job title nobody wants, and it hurts because it is true and the
entrant plainly knows it. It lands instantly, needs no explanation, and
no near-synonym keeps the same edge — "temporary" is vague, "stand-in"
is polite, "rebound" is a different story. "Placeholder" is the word an
ex would actually say, the kind people repeat because they have lived
through it too.

Three candidates were weighed before this one: `Roommate` (strong — the
relationship decayed into cohabiting strangers — but a familiar
punchline), `Placeholder` (the pick — funniest, most painfully honest,
instant, irreplaceable), and `Almost` (sharp, "almost the one", but it
reads as a verdict rather than a word an ex would use to describe a
person, so it is weaker on the judge's first criterion).

## How it works

`main.ts` writes exactly `Placeholder` — no newline, no extra words —
to `/output/entry.txt`. It refuses to write anything that is not one
word of 1–24 characters with no white space, then reads the file back
and proves it holds exactly that. No network, no secrets, no
dependencies — just Node.

```sh
node main.ts
```

## Entry

Built for the make.fun bounty **One Word From Your Ex**
(`u-brave-eagle-12-one-word-from-your-ex-cfd97ba2`) as `@pranata`.
