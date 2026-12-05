BGWiki.register({
  id: "exploding-kittens",
  name: "Exploding Kittens",
  subtitle: "Kitty-powered Russian roulette card game",
  blurb: "Draw until someone pulls an Exploding Kitten — unless they have a Defuse. Skip, attack and peek to survive.",
  color: "#e4572e",
  players: "2–5",
  time: "15 min",
  age: "7+",
  type: "Party",
  tags: ["Party", "Family"],
  weight: "Light",
  designer: "Elan Lee, Matthew Inman, Shane Small",
  publisher: "Exploding Kittens",
  sections: {
    guide: `
# Goal
Be the **last player not exploded**.

# Your turn
1. Play **as many cards as you like** (or none).
2. **End your turn by drawing** 1 card.
- Draw an **Exploding Kitten** → play a **Defuse** and secretly put the kitten back **anywhere** in the deck. No Defuse → you're out.

# Cards
| Card | Effect |
|---|---|
| **Defuse** | Save yourself; reinsert the kitten anywhere |
| **Skip** | End your turn without drawing |
| **Attack** | End turn without drawing; next player takes **2 turns** (stacks) |
| **See the Future** | Peek at the top 3 |
| **Shuffle** | Shuffle the deck |
| **Favor** | Someone gives you a card of their choice |
| **Nope** | Cancel any action (not Kittens/Defuse); can Nope a Nope |
| **Cat cards** | No effect alone; play a **pair** → steal a random card from someone |

# Combos
- **Pair** of matching cards → steal a random card.
- **Three of a kind** → name a card; if they have it, they give it to you.
- **5 different** cards → take any card from the discard.
`,
    rules: `
# Setup
1. Remove all Exploding Kittens and Defuses.
2. Deal 7 cards to each player, then give each player **1 Defuse** (8 cards total).
3. Shuffle Exploding Kittens back into the deck: **one fewer than the number of players**. Remove the extras.
4. Put the remaining Defuses into the deck (2 extra in a 2–3 player game in the original rules; with 4–5 put them all in).
5. Shuffle; the deck goes face-down in the middle.

# Turn
- Play cards from your hand onto the discard pile and follow their instructions, as many as you want, in any order.
- End your turn by drawing the top card of the deck (unless a card like Skip or Attack ended your turn without drawing).

# Exploding Kittens
When you draw one, you must immediately show it. If you have a Defuse, play it, then put the Kitten back into the deck at any position you like, secretly. If you don't, you explode and are out — keep the Kitten face-up in front of you.

# Card details
- **Attack:** your turn ends without drawing; the next player takes 2 turns in a row. If the victim plays an Attack on any of those turns, the attacks stack: the next player must take the remaining turns plus 2.
- **Skip:** ends one turn without drawing. If you were attacked, a Skip only ends one of your two turns.
- **Favor:** target player chooses a card from their hand to give you.
- **Shuffle:** shuffle the draw pile.
- **See the Future:** privately look at the top 3 cards and return them in the same order.
- **Nope:** stop any action except an Exploding Kitten or a Defuse. Can be played at any time, even out of turn. A Nope can be Noped (Yup).
- **Cat cards** (Tacocat, Cattermelon, etc.): powerless alone; use in combos.

# Combos
- **Two of a kind:** pick a player and steal a random card from them.
- **Three of a kind:** name a card; if the target has it they must give it to you (if not, you get nothing).
- **Five different cards** (any five with different titles): take any card from the discard pile.
- Combos can be Noped. Any matching cards work — not just cat cards — but they lose their normal effect when used as a combo.

# End
The last player alive wins.
`,
    faq: `
# Can I play a card after drawing?
No. Drawing ends your turn.

# Attack on an Attack — how many turns?
They stack: the next player takes the remaining turns plus 2 (e.g., you were attacked for 2, play Attack immediately → next player takes 4 in the current rules).

# Can I Nope a Defuse?
No. Defuse and Exploding Kittens can't be Noped.

# Can I lie about where I put the Kitten?
You don't have to say anything. Hide where you put it.

# Do I have to show a Favor target my hand?
No — they choose which card to give.

# Can I use two Skips as a pair?
Yes, any two identical cards make a pair, but they lose their Skip effect.
`,
  },
  sources: [
    { label: "Official rules — Exploding Kittens", url: "https://www.explodingkittens.com/pages/rules-kittens" },
    { label: "Rulebook transcription — RulesPal", url: "https://rulespal.com/exploding-kittens/rulebook" },
  ],
});
