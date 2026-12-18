# arcane-hand-duel

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/awann-bit/arcane-hand-duel/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/awann-bit/arcane-hand-duel/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

**Arcane Hand — Duel of Suits** is a turn-based card duel against Morvain, the
Suitbreaker, played with a standard 52-card deck. Both mages start at 30 HP
with a hand of five cards. Your energy grows every round — spend it to play
cards, chain combos, and be the last mage standing.

## How to play

- Pick a difficulty (Easy / Normal / Hard — it changes Morvain's HP, energy
  and how sharply he plays), then **Begin the Duel**.
- Click a card in your hand to preview its effect, then press **Play Card**
  (or click the card again). You may play several cards while your energy
  lasts, then press **End Turn**. If no card is affordable, ending your turn
  draws you a bonus card.
- Suits decide what a card does:
  - ♠ **Spades** — heavy damage.
  - ♥ **Hearts** — heal yourself and sting the foe.
  - ♣ **Clubs** — raise a shield and strike.
  - ♦ **Diamonds** — draw cards and gain score.
- Rank sets strength and energy cost (2–4 cost 1, 5–7 cost 2, 8–Q cost 3,
  K/A cost 4). Face cards carry extra magic: **J** tears a card from the
  foe's hand and refunds energy, **Q** heals and draws, **K** guards with
  bonus shield, and **A** crits for double damage.
- Playing the **same suit back-to-back** builds a combo multiplier
  (up to ×2) on damage and score. Morvain heals when hurt, guards when you
  build a combo, and goes for the kill when he can.
- Reduce Morvain to 0 HP to win. Your final score rewards damage, healing,
  shields, diamonds, combos, leftover HP and a fast finish.

## Running it

The game is one self-contained file with no external assets or network
requests — just open it in a browser:

```
open game/index.html
```

To build the make.fun submission dossier instead (Node 22+):

```
node main.ts
```

That copies `game/`, `screenshots/` and this README into `./out`
(or `$MAKEFUN_OUTPUT_DIR`) and writes `out/dossier.json`.

Built for the [make.fun "Make the best card game" bounty](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000).
