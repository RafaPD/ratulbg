BGWiki.register({
  id: "ra-dice",
  name: "Ra: The Dice Game",
  subtitle: "Knizia's Egyptian classic as a quick roll-and-keep",
  blurb: "Roll five dice up to three times to build pharaohs, Nile floods, civilizations and monuments — but every Ra symbol you roll pushes Ra closer to ending the epoch.",
  color: "#2b5ca8",
  players: "1–4",
  time: "45 min",
  age: "10+",
  type: "Competitive",
  tags: ["Competitive", "Family", "Solo"],
  weight: "Light",
  designer: "Reiner Knizia",
  publisher: "25th Century Games (2025 edition)",
  expansionsOwned: [],
  sections: {
    guide: `
# Goal
Most points after **3 epochs**. Push your Pharaoh and Nile tracks, grow your Civilization each epoch and build Monuments for the end of the game.

# Your turn
1. **Roll all 5 dice.** Every **Ra** symbol goes onto the Ra track, right of the Ra figure — those dice are locked.
2. **Reroll** any of the other dice, **up to 2 more times**. New Ra symbols are locked too.
3. **Apply the dice** to the scoring areas. Each die is used once; dice you can't use are wasted.

# What the symbols do
| Symbol | Effect |
|---|---|
| Pharaoh | +1 on the Pharaoh track per die |
| Nile | +1 on the Nile track per die — or **3 dice = Flood the Nile** (a marker in the Flood Catchment area) |
| Civilization | 3 dice = 1 marker · 4 = 2 · 5 = 3, on spaces matching the colours of real Civilization dice |
| Monument | 1 die = 1 marker on an empty space of that colour; each extra Monument this turn costs 2 more dice |
| Ankh | wild: an extra die of a symbol you **really rolled** this turn (not Ra) — or **2 Ankhs = 2 points** |
| Ra | 1–2: Ra moves that many spaces · 3: **+3 points**, Ra stays · 4–5: Ra stays, you may call a **Disaster** |

# The epoch ends when
Ra reaches or passes the end of the Ra track. Finish your turn, then score.

# Epoch scoring
| Area | Points |
|---|---|
| Pharaoh | most advanced **+5** (then back 2) · least advanced **−2** (then forward 1) |
| Nile | only with **≥1 Flood marker**: score your Nile space value, then remove your Flood markers |
| Civilization | 0 markers **−5** · 1–2 → 0 · 3 → +5 · 4 → +10 · 5 → +15, then clear them |

# Game end
After epoch 3 also score **Monuments**: columns you're in (1–6 → 1 point each, 7 → 10, 8 → 15) plus **+5 / +10 / +15** for every column holding 3 / 4 / 5 of your markers. Most points wins.

> [!TIP]
> Ra only moves on 1 or 2 Ra symbols. Three at once is free points and buys everyone time — and four or more lets you hit everyone else with a Disaster.
`,
    rules: `
> [!NOTE]
> From the official 25th Century Games rulebook (2025 edition), which also adds a solo mode.

# Components
Game board, Ra figure, 5 dice, rulebook. For each of 4 colours (blue, green, red, yellow): 22 player markers, 1 scoring disc and 1 reference card.

## The board
- **Ra track** along the top, with starting spaces for each player count.
- **Pharaoh track** and **Nile track**, with the **Flood Catchment area** to the left of the Nile track.
- **Civilization area** (coloured spaces) and **Monument area** (8 columns of coloured spaces).
- **Points track** around the edge.

## The dice
Symbols: **Ra**, **Pharaoh**, **Nile**, **Civilization**, **Monument** and **Ankh**. Each die has its own colour, and that colour decides where Civilization and Monument markers can go.

# Setup
1. Board in the centre; dice within reach.
2. Put the Ra figure on the Ra-track space matching the **number of players**.
3. Each player takes 22 markers, the scoring disc and the reference card of one colour.
4. Each player puts a marker on the **first space** of the Pharaoh track and of the Nile track.
5. Pick a random start player. Scoring discs go on the points track: start player on **10**, the next player clockwise on **11**, and so on.

# A turn
1. Roll all five dice. Immediately place every die showing **Ra** on the Ra track, one per space, to the right of the Ra figure (past the end of the track if needed).
2. You may reroll any or all of the remaining dice. Place new Ra dice the same way.
3. You may reroll the remaining dice once more, placing Ra dice as usual.
4. Apply the dice to the scoring areas. Each die is used for one action only. A die you can't use is wasted — you can't save it for a later turn.

## How the reference card shows costs
- **Required:** dark symbol — the die must show exactly that symbol.
- **Ankh permitted:** split symbol — that symbol or an Ankh.
- **Permitted, not required:** light symbol — optional extra die that increases the effect.

# Actions
## Pharaoh
Each die applied moves your Pharaoh marker one space forward. It can't go past the end of the track.

## Nile
- **Advance:** each die applied moves your Nile marker one space forward (not past the end).
- **Flood the Nile:** with 3 dice (Nile, plus Ankhs if needed), place one of your markers in the **Flood Catchment area**. You can flood again on later turns, and you can do both Nile actions in the same turn if you have enough dice.
- Flood markers don't move when your Nile marker moves.

## Civilization
| Dice | Action |
|---|---|
| 3 | Grow by 1 level: place 1 marker |
| 4 | Grow by 2 levels: place 2 markers, in different spaces |
| 5 | Grow by 3 levels: place 3 markers, in different spaces |
- Each marker goes on a space matching the colour of a **real** Civilization die (never an Ankh's colour).
- Only one of your markers per space, and each space holds at most **players − 1** markers in total.

## Monument
- **1st Monument this turn (1 die):** place a marker in any **empty** Monument space matching the die's colour — any column, regardless of your earlier markers.
- **2nd and 3rd Monument this turn (2 extra dice each):** same, but the marker must go in a column that has **none of your markers** yet.
- Ankhs can make up the numbers, but their colour can't be used.

## Ankh
- Wild: counts as an extra die of a symbol you **really rolled** this turn (never Ra). You can't use it as a symbol you didn't roll. Each Ankh is used once.
- Or apply **2 Ankhs together** to score **2 points** immediately.

## Ra
You must use the Ra action matching the number of Ra symbols you rolled. Ankhs never count as Ra.
| Ra symbols | Action |
|---|---|
| 1 or 2 | Advance the Ra figure 1 space per die |
| 3 | Ra doesn't move; score **3 points** |
| 4 or 5 | Ra doesn't move; you may declare a **Disaster** in the area of your choice (same effect for 4 or 5) |

# Disasters
They affect **only your opponents**:
- **Pharaoh:** each opponent moves back 2 spaces on the Pharaoh track (not past the first space).
- **Nile:** each opponent **without** Flood markers moves back 2 on the Nile track (not past the first space); each opponent **with** Flood markers removes one of them.
- **Civilization:** each opponent removes 2 of their Civilization markers of their choice (1 if they only have 1).
- **Monument:** each opponent removes 2 of their Monument markers of their choice (1 if they only have 1).

# End of an epoch
When the Ra figure reaches or passes the end of the Ra track, the epoch ends after the current turn. Everyone scores:

## Pharaoh
1. If all markers are on the same space, nobody scores or loses anything.
2. Most advanced (including ties): **+5 points**.
3. Least advanced (including ties): **−2 points**.
4. Then, if you scored 5, move back 2 spaces; if you lost 2, move forward 1 space. (Score everyone first, then move.)

## Nile
- No Flood markers: no points.
- At least one Flood marker: score the **value of your Nile marker's space**, then remove all your Flood markers.
- Your Nile marker stays where it is.

## Civilization
| Your markers | 0 | 1–2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Points | −5 | 0 | 5 | 10 | 15 |
Then remove all your Civilization markers.

## Monument
Not scored now — markers stay between epochs.

## The next epoch
After epochs 1 and 2, move the Ra figure back to its starting space. Play continues with the next player in turn order.

# Game end
After the third epoch is scored, also score the **Monuments**:
1. Different columns with at least one of your markers:
| Columns | 1–6 | 7 | 8 |
|---|---|---|---|
| Points | 1 each | 10 | 15 |
2. Markers in each column:
| Your markers in a column | 0–2 | 3 | 4 | 5 |
|---|---|---|---|---|
| Points | 0 | 5 | 10 | 15 |

Most points wins.

# Solo mode
Play alone against a God: **Amun** (standard), **Hapi** (hard), **Thoth** or **Anubis** (very hard).
- **Setup:** place the Ra figure, markers and scoring disc in the God's colour as shown on that God's page in the rulebook. Take another colour for yourself: markers at the start of the Pharaoh and Nile tracks, scoring disc on 10.
- **Play:** the God takes no turns — you play turn after turn and try to out-score it.
  - Each Civilization space holds only **one** marker.
  - You may add Ankhs to the Ra track, but only together with real Ra symbols (making Disasters easier). You choose which of the God's Civilization and Monument markers a Disaster removes.
  - Whatever you roll, Ra advances exactly **one space** per turn: 5 turns per epoch against Amun or Hapi, 4 against Thoth or Anubis.
- **Scoring:** most advanced Pharaoh scores 5, the other nothing, and nobody moves. On the Nile, if only one of you has Flood markers, that Nile score is **doubled**.
- **Next epoch:** reset Ra; move the God's Pharaoh marker to its next position (arrows on its layout); clear Flood and Civilization markers and reset the God's markers to its layout.
- Beat the God's score after epoch 3 and Monuments to win.
`,
    faq: `
# Can I use an Ankh as a symbol I didn't roll?
No. An Ankh only adds to a symbol you really rolled this turn — and never to Ra (except in solo mode, alongside real Ra symbols).

# Can I keep a die for next turn?
No. Dice you can't or don't use are simply wasted.

# Does Ra move on 3 Ra symbols?
No. Only 1 or 2 move Ra. Three give 3 points; four or five allow a Disaster. You must take the action that matches how many you rolled.

# Can I flood and advance on the Nile in the same turn?
Yes, if you have enough dice — each die is used once.

# Do Flood markers move with my Nile marker?
No. They sit in the Flood Catchment area until scored or removed by a Disaster.

# My Nile marker doesn't go back after scoring?
Correct. Only the Flood markers are removed; the Nile marker stays for the next epoch.

# Can my first Monument this turn go in a column I'm already in?
Yes. Only the 2nd and 3rd Monuments in the same turn must go in a column with none of your markers.

# Can I use an Ankh's colour for Civilization or Monument?
No — the colour must come from a real Civilization or Monument die.

# Pharaoh scoring with ties?
All tied leaders score 5 and move back 2; all tied last lose 2 and move forward 1. If everyone is on the same space, nothing happens.

# How is this different from Ra?
Same themes and scoring ideas (Pharaohs, Nile and Floods, Civilizations, Monuments, three epochs ended by Ra), but no auctions or tiles: you roll and keep dice. It's shorter, easier to teach, and has a solo mode.
`,
    expansions: ``,
  },
  sources: [
    { label: "Official rulebook, 25th Century Games 2025 edition (PDF) — BoardGameGeek files", url: "https://boardgamegeek.com/filepage/323992/25th-century-en-rulebook" },
    { label: "BoardGameGeek — Ra: The Dice Game", url: "https://boardgamegeek.com/boardgame/35503/ra-the-dice-game" },
    { label: "Ra: The Dice Game FAQ — RulesPal", url: "https://rulespal.com/ra-the-dice-game/faq" },
    { label: "25th Century Games — Ra: The Dice Game", url: "https://25thcenturygames.com/products/ra-the-dice-game" },
  ],
});
