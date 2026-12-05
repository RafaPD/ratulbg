BGWiki.register({
  id: "party-panda-pirates",
  name: "Party Panda Pirates",
  subtitle: "Dexterity launch + 24 minigames party game",
  blurb: "Launch pandas from a turtle ship onto islands to pick the next minigame, then race the treasure map for chests.",
  color: "#2aa39a",
  players: "2–6",
  time: "45–60 min",
  age: "8+",
  type: "Party",
  tags: ["Party", "Family"],
  weight: "Light",
  sections: {
    guide: `
# Goal
Most **chests** after **6 rounds**. Tie → most coins → earliest in turn order.

# Each round
**1. Navigation** — From the Captain, each player **launches** a panda from the **Turtle Ship** at an island with a party card. Touching an island's **centre circle** = +1 coin. Captain picks a party card from the island with **most pandas** (ties: Captain chooses among them).

**2. Pirate Prediction** — only if the card shows it: place your prediction token in front of someone you think will finish **first** (or **last**, per card). Correct = +1 coin.

**3. Party!** — Play the minigame (Navigation Log or QR video). Place pandas on the **Position track** by result; eliminated players go on as soon as they're out. Ties → earlier in turn order. The card leaves the game.

**4. Treasure Hunt** — From 1st place down: take your place bonus, roll a die, move on the Treasure Map (skip occupied spaces).
- Reach/pass a chest → take it; new chest on the next empty numbered space.
- End on **red arrow** → roll: 1–2 lose a coin.
- End on **black arrow** / empty number → +1 coin.
- Any time: **7 coins → 1 chest**.

Pass the Captain left.
`,
    rules: `
# Components
12 panda pirate meeples (2 per player), 30 dice (5 per player), 6 prediction tokens, 6 captain cards (player powers variant), 24 party cards (minigames), 48 map cards (used by minigames), 20 chests, 56 coins (1s and 3s), Treasure Map board with Position track, Sea board with islands, Turtle Ship launcher, Captain marker, 30-second sand timer, Navigation Log (all minigame rules), variant reference card.

# Setup
1. Sea board in the middle with the Turtle Ship in its centre; Treasure Map above it.
2. Shuffle party cards and map cards into separate decks; chests, coins and timer within reach.
3. Each player: 2 coins, 3 party cards, 2 pandas, 5 dice and a prediction token in their colour.
4. Treasure Map: one chest on space 1, one on space 2; each player's panda on space 5.
5. The player who most recently went to a kids' party is Captain.
6. From the Captain clockwise, each player places a party card from hand next to an island until 6 cards are out, spread equally across islands. Return the rest to the box.
- First game: use party cards 1–6. Later: remove party cards whose suggested player count doesn't match.

# Round (×6)
## Phase 1 — Navigation
- From the Captain clockwise, each player launches one of their pandas with the Turtle Ship toward the centre of an island that still has a party card. Pandas may share islands.
- The Turtle Ship may be repositioned anywhere inside the large central circle, as long as it doesn't touch an island.
- After all launches, each panda touching an island's centre circle earns its owner 1 coin.
- The Captain chooses one party card from the island with the most pandas (ties: from any tied island).
- Everyone takes their pandas back.

## Phase 2 — Pirate Prediction
If the chosen card shows a prediction: from the Captain clockwise, each player puts their token (first-place or last-place side, per the card) in front of another player.

## Phase 3 — Party!
- Read the minigame in the Navigation Log or scan the card's QR code for a video, then play.
- Put each player's panda on the Position track at their finishing place. In elimination games, a panda goes on the track as soon as its player is out.
- Ties: the tied player earlier in turn order gets the better place.
- Retrieve prediction tokens; each correct prediction earns 1 coin.
- Return the party card to the box.

## Phase 4 — Treasure Hunt
- In Position-track order (1st to last), each player takes the bonus printed for their place, rolls a die and moves their panda along the arrows. Spaces occupied by other pandas are skipped.
- Reaching or passing a chest: take it, then put a new chest from the supply on the next higher-numbered empty space (after 5 comes 1).
- Ending on a red arrow: roll; 1 or 2 = lose 1 coin.
- Ending on a black arrow or an empty numbered space: gain 1 coin.
- Any player may trade **7 coins for 1 chest**, as often as they can afford.
- Pass the Captain marker clockwise; players take their pandas back.

# End
After round 6, the most chests wins. Ties: most coins, then earliest in turn order.

# Variants
- **Alternate Islands:** flip the Sea board; islands give rewards from the variant card.
- **Player Powers:** deal each player a random captain card, usable once per game.
`,
    faq: `
# Captain card vs Captain marker?
Different things. The marker = first player and party-card chooser. Captain *cards* are one-shot powers used only in the Player Powers variant.

# What if no panda lands on any island?
Not covered by the rules — house rule: relaunch, or let the Captain pick any party card.

# Pandas knocked off the board?
Not covered — they simply don't count as on an island. Don't touch the board while launching.

# Do coins score points?
No, only chests. Coins buy chests (7 → 1) and break ties.

# Do skipped (occupied) spaces count toward my roll?
Treat them as jumped over, not counted.
`,
  },
  sources: [
    { label: "Rulebook transcription — RulesPal", url: "https://rulespal.com/party-panda-pirates/rulebook" },
    { label: "Review — Meeple Mountain", url: "https://www.meeplemountain.com/reviews/party-panda-pirates/" },
  ],
});
