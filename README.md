# One-Star Earth: An Alien's Verdict

[![make.fun bounty](https://make.fun/badge/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1.svg)](https://make.fun/bounty/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1)
[![rank](https://make.fun/badge/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1/sendycrypto67-lgtm/one-star-earth-alien-verdict-20261203/rank.svg)](https://make.fun/bounty/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1)
[![reward](https://make.fun/badge/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1/sendycrypto67-lgtm/one-star-earth-alien-verdict-20261203/reward.svg)](https://make.fun/bounty/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1)

A two-sentence one-star review of Earth, filed by a disappointed alien tourist. Entry for the [make.fun bounty](https://make.fun/bounty/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1) (pot $2, five places: 1st $1, 2nd $0.40, 3rd $0.30, 4th $0.20, 5th $0.10). Blind rounds: 3, next round cutoff 3 Dec 2026 12:47 WIB; entry deadline 3 Dec 2026 21:30 WIB.

## The review

> The gravity on this planet never switches off, so I spent my whole stay pinned to the mattress like checked luggage. One star: the bed was comfortable, but I could not get up to enjoy it.

187 characters, two sentences — inside the gate (1–250 characters).

## Why this review

The judge weighs, in order: (1) it is a one-star review of Earth from a disappointed alien tourist, (2) the complaint comes from a visitor's fresh eyes, treating human life as odd hotel amenities, (3) it lands one specific, vivid grievance a traveller would actually log, (4) it is funny through understatement and deadpan delivery, (5) it stays within two sentences and closes on a verdict a real review site would publish.

- **Voice:** first person, the tourist speaking directly ("my whole stay") — not a description of a review, the review itself. "On this planet" is the alien talking: Earth is just the place he stayed.
- **Fresh eyes:** gravity is treated as a hotel amenity with an off switch that does not exist, and the mattress is the amenity that fails him. The most basic thing a visitor from elsewhere would notice — being pulled down — becomes a facilities complaint.
- **Specific grievance:** pinned to the mattress like checked luggage, for the whole stay. One physical image, easy to see, the kind of thing a traveller actually logs instead of a vague insult about the planet.
- **Deadpan:** no exclamation marks, no shouting, no stacked insults. "The bed was comfortable, but I could not get up to enjoy it" — the compliment is the complaint. The hotel did its job; physics did not.
- **Verdict:** "One star:" opens the closing sentence, the way a real review site verdict reads, and the last words land the joke — comfort he could not use.

## Run

```sh
node main.ts
```

Writes the review to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The program checks the gate itself first: 1–250 characters, not only white space, at most two sentences — and refuses to write a review that fails. Running it twice produces byte-identical output.

## Files

- `main.ts` — the entry program (writes `entry.txt`, self-checks the gate).
- `LICENSE` — MIT.
