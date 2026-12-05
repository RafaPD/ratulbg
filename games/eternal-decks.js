BGWiki.register({
  id: "eternal-decks",
  name: "Eternal Decks",
  subtitle: "Co-op limited-communication card puzzle across six stages",
  blurb: "Play numbered cards into rows with tricky placement rules to revive cursed Eternals and earn Stars and Keys.",
  color: "#3e6fb0",
  players: "1–4",
  time: "30–60 min per stage",
  age: "10+",
  type: "Co-op",
  tags: ["Co-op"],
  weight: "Medium",
  designer: "Hiroken",
  publisher: "Tricktakers Games",
  sections: {
    guide: `
# Goal
Each **Stage (A–F)** is its own game. Stage A: gain **4 Stars**. Stages B–F: gain **4 Keys** (each stage explains how).

# You lose if
A player **can't take an action** on their turn, or the **Game Over** card comes out of the River bonus.

# Your turn — one action, then refill to 3
1. **Play to the Field** — leftmost empty space of a row:
   - Neighbours can't share **colour** or **number**.
   - MOUNTAIN: ascending · CAVE: descending · CAMP: no extra rule.
   - **Rares** ignore all placement rules.
   - Filling the space next to the Eternals **revives** one: it moves to the Revival Area and its 8-card deck goes to the **bottom of your deck**. Row clears.
2. **Play to the River** — any card, no rules. 5th card → take a **River Rare** (if none left → Game Over).
3. **Use an Ability card**.
4. **Make a Jewel** — spend hand cards on an unused recipe; give it to a revived Eternal to **remove its Curse**. Cards used go to the River.
5. **Give a card** to a teammate — costs a **Heart**.

# Curses
While an Eternal's Curse is active, the shown number/colour/Rare can't be played to the Field (still OK for River and Jewels).

# Communication
Move your **2 discs** to show where you *could* play. Never say the numbers or colours in your hand. You may talk about Rares, Abilities, played cards and plans.
`,
    rules: `
> [!NOTE]
> Summarised from a transcription of the official rulebook. Later stages (especially F), Advanced stages, Solo and Creative modes are summarised more lightly — check the printed book for those.

# Components
24 Eternals with 8-card decks (128 cards), 40 Random cards, 4 Starting decks (5 cards each), 16 Field cards (MOUNTAIN, CAVE, CAMP, FOREST, LAKE, GRASSLAND, RIVERSIDE…), 4 River Rare cards, 2 Game Over cards, 8 Communication discs, 12 Jewels, 6 Stars, 3 Hearts, d4, 4 Keys, Gatekeeper pieces, Puzzle/Task/Star cards, Stage cards, board.

# Setup (Stage A, beginner)
- **Eternal decks:** shuffle each 8-card deck with its Eternal card on top, face-down. Top row: Phoenix, Mermaid, King. Middle: Ghost, Skeleton, Witch. Bottom: Medusa, Minotaur, Kraken.
- **Stars:** 3 in the Revival Area, 1 in the Jewel Area, 1 in the Stage Card Area, 1 in the 4th-Lap Bonus Area.
- **Jewels:** 8 in the Jewel Area. **Hearts:** 3 in the middle row of the 4th-Lap Bonus Area.
- **Field cards:** MOUNTAIN top row, CAVE middle, CAMP bottom; second CAMP in the 4th-Lap Bonus Area's top row.
- **River:** Game Over card face-up in the River Bonus Area with the 3 River Rares on top.
- Each player: a colour, their 5-card Starting deck shuffled, draw 3, take 2 Communication discs. Agree on a first player; play clockwise.

# Actions (exactly one per turn)
## Play a card to the Field
- Choose a row; play to its **leftmost empty** space. Max one Field play per turn. Played cards can't be moved or rotated until the row clears.
- **Common rules:** adjacent cards may not share a colour, and may not share a number.
- **Field card rules:** MOUNTAIN — numbers must ascend left to right. CAVE — must descend. CAMP — nothing extra.
- **Two-colour cards** (red/green, blue/yellow) can be oriented either way; the colour rule applies on both sides.
- **Rares** ignore common and Field rules and adopt whatever colour/number fits (e.g., after a 9 on MOUNTAIN).
- **Revival:** playing into the space directly left of the Eternal slots revives one Eternal of that row (your choice). Flip it into the leftmost empty Revival space; its 8-card deck goes face-down to the **bottom of your Player Deck**. That row's played cards go to the Discard; remaining Eternals slide right. Reviving the **9th** Eternal gains a Star.
- **Clearing / laps:** in laps 1–3, when a row clears, its top Field card is discarded and the next one is revealed. On the **4th** clearing the row closes and grants a bonus: top row — play the CAMP bonus card into another row; middle row — recover all spent Hearts; bottom row — gain a Star.

## Play a card to the River
No placement restrictions (cursed cards allowed). When the 5th card is added, take a River Rare into your hand and discard the five. If no River Rare remains, you take the Game Over card — everyone loses.

## Use an Ability card
Resolve its effect, then discard it (or play it to the River instead, without the effect).

## Generate a Jewel
Requires a revived Eternal without a Jewel. Use hand cards to fulfil one unused recipe (each recipe once per game):
- any 2 cards · any 3 cards · 3 of one colour · 3 different colours · one 1 or 9 · two of one number · three of one number · a 1, a 5 and a 9 (**also earns a Star**).
Two-colour cards count as the colour you name; Rares are wild; Ability cards only count for "any 2/3 cards". Give the Jewel to that Eternal, covering its Curse (curse removed). The cards used go to the River (if it reaches 5+, pay the River bonus once and discard all).

## Give a card to a teammate
Spend a Heart to hand any card face-down to another player.

# Refill
After your action, draw from your Player Deck to 3 cards (fewer if it's empty). A Revival that empties your deck makes the Eternal's 8 cards your deck immediately.

# Curses
Each Eternal's Curse forbids a number, colour or Rares on the Field while active. Cursed cards can still go to the River or into Jewels.

# Communication
Discs can be moved any time, even off-turn, to indicate where a card in your hand could be played. You may not state numbers or colours of cards in hand. You may discuss Rares and Ability cards in hand, played cards, Jewel plans and rules.

# Winning and losing
- **Win:** the 4th Star (Stage A) or 4th Key (B–F). A win and loss on the same turn = win.
- **Lose:** a player can't take an action, or the Game Over card is drawn.

# Stages
- **A — Nature Star:** Stars from the 9th revival, the 1-5-9 Jewel, the bottom row's 4th lap, playing the three A-Eternal abilities to the Stage area, and giving Jewels to specific Revival slots. Standard mode replaces the bottom CAMP with random terrain Field cards.
- **B — Ghost Town:** revive all four B Eternals; each gives a Key. Their Curses only lift via particular Jewels. Stars grant Purple Star cards.
- **C — Labyrinth:** complete 4 puzzles (4 levels × 2) by matching patterns exactly as the final card is played.
- **D — Gate Keeper:** damage the Gatekeeper (20 HP) by playing numbers onto matching-colour Skull cards; each 20 damage (and thresholds) yields Keys. The Gatekeeper takes a turn after each player, adding Skull cards to rows.
- **E — Silent:** restricted talking; complete Task cards to move your Key.
- **F — Dragon:** final stage with personal Revival areas, River recipes and a Dragon.

# Solo
One player runs three Golems (Alpha, Beta, Gamma) with limited disc uses; a Story Mode scores out of 100.
`,
    faq: `
# Can I play a cursed number to the River?
Yes. Curses only restrict the Field. Cursed cards are also fine in Jewels.

# Can a Rare follow a 9 on MOUNTAIN?
Yes — Rares ignore placement rules entirely and take whatever value fits.

# Does the colour rule apply to both halves of a two-colour card?
Yes. Once placed, its orientation (and therefore colours) is fixed.

# My Revival empties my deck — do I draw normally?
Yes. The Eternal's 8 cards become your deck right away, then refill to 3.

# Win and loss on the same turn?
Win takes priority.

# Can I hint "I can play on Mountain"?
Only with your discs. Verbally you can't reveal numbers or colours.

# Can I look through the discard?
Allowed but discouraged beyond your own Starting cards or a named card; a stricter variant forbids it.
`,
  },
  sources: [
    { label: "Rulebook transcription — RulesPal", url: "https://rulespal.com/eternal-decks/rulebook" },
    { label: "Review — Frontline Gaming", url: "https://frontlinegaming.org/2025/11/12/eternal-decks-board-game-review/" },
  ],
});
