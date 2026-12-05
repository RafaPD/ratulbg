BGWiki.register({
  id: "dodos-riding-dinos",
  name: "Dodos Riding Dinos",
  subtitle: "Dexterity kart racer with projectiles",
  blurb: "Secretly pick movement cards, race dodos on dinos and throw bananas, eggs and meteorites at your rivals.",
  color: "#e0782a",
  players: "1–8",
  time: "30–45 min",
  age: "8+",
  type: "Party",
  tags: ["Party", "Family"],
  weight: "Light",
  sections: {
    guide: `
# Goal
Be **furthest past the finish line** at the end of the round in which someone completes the lap. Tie → most cards in hand → shared.

# Your hand = your energy
Damage = discard that many cards. **0 cards** → go back **3 hexes** and draw **5**.

# Round
**1. Scheming** — everyone picks a **Normal** or **Aggressive** card face-down; reveal together. If **2+ Aggressive** cards (3+ with 6 players), those players are **enraged**: their Aggressive effects are cancelled.

**2. Running** — from the first player clockwise:
1. Move your **Speed**.
2. Anyone may play **Reaction** cards.
3. Resolve your card's effect (if not cancelled), discard it.

**3. End of round** — End-of-round powers → **leader +1 hex** → everyone else **draws 1** → empty hands recover → first player passes left.

# Projectiles (each hits for the card's damage)
| Item | Throw |
|---|---|
| **Meteorite** | Drop from ~30 cm; hits all it touches (incl. you) |
| **Egg** | Flick with one finger from your hex |
| **Banana** | Elbow on table, wrist-only throw; hits incl. you |
| **Feather** | Toss from your palm; hits only the first racer |
| **Log** | Roll it off your open hand, fingers touching your racer |

**Block / Megablock** (Reaction) cancel a card's *effect*, never its Speed.
`,
    rules: `
> [!NOTE]
> Summarised from a transcription of the official rulebook. Individual card effects are printed on the cards.

# Components
2 double-sided boards (4 tracks, each with inner and outer lanes), 64 Movement cards (Normal, Aggressive, Reaction), 16 Power-up cards, 12 Racer cards with miniatures, 2 dice, projectile tokens (banana, egg, meteorite, feather, log), first-player marker.

# Setup
1. Board in the middle; choose the inner track (5–6 players) or outer (≤4).
2. Each player takes a Racer card and miniature. With fewer than 3 players, add Challenger racers (see variants).
3. The fastest real-life runner takes the first-player marker.
4. Counter-clockwise from the last player, place racers behind the finish line: the last two on the first hex behind it, the next two on the second, the rest on the third.
5. Deal 6 Movement cards to each player; the rest is the draw deck.

# Round structure
## Scheming phase
- Simultaneously choose one **Normal** or **Aggressive** card and place it face-down (Reactions can't be chosen). Reveal together.
- If two or more Aggressive cards are revealed (three or more at 6 players), their owners are **enraged**: those Aggressive cards' effects are cancelled this round (their Speed still counts).

## Running phase
From the first player clockwise, each player:
1. Advances by the card's Speed.
2. Any player may play Reaction cards (even off-turn), discarding them.
3. Resolves the card's effect if it wasn't cancelled.
4. Discards the played card.
5. If they have no cards in hand, they **recover** at the end of the turn: move back 3 hexes and draw 5.

## End of round
1. Resolve "End of Round" abilities from the first player clockwise.
2. The **Lead Racer** advances 1 hex.
3. Everyone else draws 1 card (starting with the first player, or the player to their left if they're the leader).
4. Players with no cards recover (back 3, draw 5).
5. Pass the first-player marker left.

# Damage and cards
- Taking X damage = you choose and discard X cards.
- If an effect would deal more damage than your hand size, that damage effect is cancelled; a racer damaged while holding fewer cards than the damage discards everything and recovers at the end of the turn.
- No hand limit. Empty deck → shuffle the discard.
- "Steal" effects take a random card without looking unless stated.

# Block & Megablock
Reaction cards that cancel the *effect* of any Movement card (including another Block). They never cancel Speed, and can't undo a projectile/die already thrown or damage already discarded.

# Projectiles
Before launching you may shift your racer within its hex. All but the Feather deal the card's damage to each racer hit.
- **Meteorite:** hold about a foot above the board and let go; any racer it touches is hit — including yours.
- **Egg:** set aside racers sharing your hex, put the egg there and flick it with one finger (no thumb support).
- **Banana:** elbow on the table, forearm upright, throw with the wrist only; can hit you.
- **Feather:** rest it on your palm about a foot from the table edge and toss it in an arc; only the first racer touched is hit.
- **Log:** hold above your racer, open your fist so it rolls over your hand, fingers touching your racer.

# Racer abilities
Agree before the game whether to use them. When triggered, the owner chooses to resolve before, during or after the triggering card. Simultaneous triggers resolve clockwise from the first player.

# End of the race
At the end of any round in which at least one racer has completed the lap, the racer furthest past the finish wins. Ties: most cards in hand; then shared.

# Tracks
- **Dodino Island:** no special hexes.
- **Boreal Sky (glass ramps):** to cross, flick an egg from the ramp toward the paw-marked landing hexes; each attempt costs 1 movement. On a hit, place your racer there and keep moving. If every attempt fails: take 2 damage and move to the smallest-paw landing hex, or stop on the ramp.
- **Ignis Volcano (flames):** enter a flame hex only by moving exactly into it (never backward). Ending on one: take any card from the discard (**Ashes**) or deal 1 damage to all racers within 2 hexes (**Fireballs**).
- **Polaria Iceberg (shortcuts):** landing on a shortcut sign, roll a die: 4–6 take the shortcut, 1–3 take 1 damage and stay on the normal path. Inner-track deep snow reduces card Speed by 1.

# Cup mode (4 races)
Dodino Island → Ignis Volcano → Polaria Iceberg → Boreal Sky. 1st: 2 Fans; 2nd: 1 Fan; 3rd–6th: draw a Power-up card (kept face-up, no limit; e.g., Coconut, Watermelon). Race winner starts the next race. Most Fans wins (ties: unspent Power-ups, then cards in hand).

# 1–2 players: Challengers
Add Challenger racers (two with 1 player, one with 2). Each round reveal the top card of each Challenger's hand: Normal → Speed + blue modifier; Aggressive → Speed × red modifier, and if not enraged all other racers take 2 damage; Reaction → roll dice equal to its green value and move that much. Challengers ignore effects, abilities and special hexes, and recover by drawing 6.

# 8-player Derby
Teams of two (players 1&5, 2&6…); players 1–4 race the inner track, 5–8 the outer. Same card type from both teammates → both +1 hex. Five Aggressive cards needed to enrage. End of round: each track's leader +2 hexes, 2nd +1 and draws 1, others draw 2.
`,
    faq: `
# Can my own meteorite or banana hit me?
Yes.

# The racer who crossed the line got sent back — is the race over?
No, the race continues.

# I have no cards for Scheming.
Go back 3 hexes and draw 5.

# A card has 0 or negative Speed?
You simply don't move.

# How many racers per hex?
No limit.

# Do rerolls retrigger abilities?
No.

# Can I play Reactions on someone else's turn?
Yes, Reactions can be played on any turn.

# What if a racer is knocked over or off the board?
Not covered by the rules — stand it back up in the hex it came from.
`,
  },
  sources: [
    { label: "Official English rules (PDF)", url: "https://gamers-hq.de/media/pdf/cf/e6/fa/Rules-DRD-ENG.pdf" },
    { label: "Rulebook transcription — RulesPal", url: "https://rulespal.com/dodos-riding-dinos/rulebook" },
  ],
});
