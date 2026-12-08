BGWiki.register({
  id: "ra-dice",
  name: "Ra: The Dice Game",
  subtitle: "Knizia's Egyptian classic as a quick roll-and-keep",
  blurb: "Roll five dice up to three times to build pharaohs, Nile floods, civilizations and monuments — but every Sun you roll pushes Ra closer to ending the epoch.",
  color: "#2b5ca8",
  players: "2–4",
  time: "45 min",
  age: "10+",
  type: "Competitive",
  tags: ["Competitive", "Family"],
  weight: "Light",
  designer: "Reiner Knizia",
  publisher: "25th Century Games (current edition)",
  expansionsOwned: [],
  sections: {
    guide: `
# Goal
Most points after **3 epochs**. Push your Pharaoh and Nile tracks, collect Civilizations each epoch and build Monuments for the end of the game.

# Your turn
1. **Roll all 5 dice.** Every **Sun** goes onto the Sun track in front of Ra — Suns are locked.
2. **Reroll** any dice you like, **up to 2 more times**. New Suns are locked too.
3. **Use the dice**, in any order, each die once.

# What the faces do
| Face | Effect |
|---|---|
| Pharaoh | +1 on the Pharaoh track per die |
| Nile | +1 on the Nile track per die — or **3 Nile = Flood** (extra marker on your Nile space) |
| Civilization | 3 dice = 1 marker · 4 = 2 · 5 = 3 (die colour = space colour) |
| Monument | 1 die = 1 marker on an empty space of that colour; +2 dice per extra marker |
| Ankh | wild for Pharaoh, Nile, Civ or Monument (needs at least one real die of that kind) — or **2 Ankhs = 2 points** |
| Sun | 1–2 Suns: Ra moves that many spaces · 3 Suns: **+3 points**, Ra stays · 4–5 Suns: Ra stays, you may call a **Disaster** |

# The epoch ends when
Ra reaches the end of the Sun track. Finish your turn, then score.

# Epoch scoring
| Track | Points |
|---|---|
| Pharaoh | furthest **+5** (then back 2) · last **−2** (then forward 1) |
| Nile | only if you flooded: score the space value, then keep just one marker |
| Civilization | 0 markers **−5** · 1–2 → 0 · 3 → +5 · 4 → +10 · 5 → +15, then clear them |

# Game end
After epoch 3 also score **Monuments**: by how many columns you're in (up to 6 → 1 point each, 7 → 10, 8 → 15) plus **+5 / +10 / +15** for 3 / 4 / 5 of your markers in one column. Most points wins.

> [!TIP]
> Ra only moves on 1 or 2 Suns. A 3-Sun roll is free points and buys everyone time — and 4+ Suns lets you hit everyone else with a Disaster.
`,
    rules: `
> [!NOTE]
> Summarised from the RulesPal rulebook transcription and FAQ. A few board details (Ra's start space per player count, the Monument table between 2 and 6 columns) are printed on the board — check it if in doubt.

# Components
Board (Sun track, Pharaoh track, Nile track, score track, Civilization area, Monument area), 5 dice in five colours, 1 Ra figure, wooden markers in player colours, summary cards.

## The dice
Each die shows a **Sun**, **Pharaoh**, **Nile**, **Civilization**, **Monument** and **Ankh**. Civilization and Monument faces take the **colour of the die**, which decides which coloured space you can mark.

# Setup
1. Put Ra on the Sun-track space marked with your **number of players**.
2. Each player takes a summary card and markers in their colour.
3. Everyone puts one marker on space **0** of the Pharaoh track and one on space **0** of the Nile track (to the left of the first printed space).
4. On the score track: first player on **10**, the next on **11**, then **12**, and so on.

# A turn
1. Roll all 5 dice. Place every Sun on the Sun track, one per space, starting in front of Ra (past the end if needed). Suns can't be rerolled.
2. You may reroll any of the other dice. New Suns go to the track.
3. You may reroll once more (3 rolls in total). New Suns go to the track.
4. Use your dice in any order. Each die is used once; you don't have to use every die.

# Using the dice
## Pharaoh
Each Pharaoh moves your Pharaoh marker 1 space forward (maximum 12). If you use at least one real Pharaoh, Ankhs can add more steps.

## Nile and Flood
- Each Nile moves your Nile marker 1 space forward (maximum 12). Ankhs can add steps if at least one real Nile is used.
- **Flood:** instead of moving, spend **3 Nile** (Ankhs can replace 1 or 2 of them) to put an **extra marker** on top of your Nile marker. You may flood more than once, also while still on space 0.

## Civilization
- **3** Civilization dice → place **1** marker; **4** → **2** markers; **5** → **3** markers. Ankhs can count, but at least one die must be a real Civilization.
- Each marker goes on a space whose colour matches one of the real Civilization dice you used.
- At most one of your markers per colour space, and a space holds at most **players − 1** markers.

## Monument
- **1** Monument die of a colour → 1 marker on an **empty** Monument space of that colour.
- Each further marker this turn costs **2 more dice** (2 Monuments, or 1 Monument + 1 Ankh). It must go in a column where you don't have a marker yet, on a colour matching one of the real Monument dice. Two Ankhs alone can't pay for it.

## Ankh
Wild: counts as a Pharaoh, Nile, Civilization or Monument (one use per die), following the rules above. Or spend **2 Ankhs** together for **2 points** right away.

## Sun
| Suns this turn | Effect |
|---|---|
| 1 or 2 | Ra moves forward 1 or 2 spaces |
| 3 | +3 points; Ra does **not** move |
| 4 or 5 | Ra does not move; you may call **one Disaster** |

# Disasters
Disasters hit **every other player**:
- **Pharaoh:** move back 2 on the Pharaoh track (not below 0).
- **Nile:** give back one flood marker. If you only have your single Nile marker, move back 2 instead (not below 0).
- **Civilization:** take back 2 of your Civilization markers (your choice; 1 if you only have 1).
- **Monument:** take back 2 of your Monument markers (your choice; 1 if you only have 1).

# End of an epoch
When Ra reaches or passes the last Sun-track space, the current player finishes the turn, then the epoch is scored:
- **Pharaoh:** furthest marker scores **+5** and moves back 2 spaces; the least advanced loses **2** points and moves forward 1 space. Ties all score or all lose. If everyone is tied, nothing happens.
- **Nile:** each player with more than one marker on the Nile track (i.e. who flooded) scores the value of their space, then takes back all but one marker. A player with a single marker scores nothing and stays put.
- **Civilization:** count your markers in the area: 0 → **−5**, 1–2 → 0, 3 → **+5**, 4 → **+10**, 5 → **+15**. Then all Civilization markers are cleared.
- Monuments stay and are **not** scored yet.

Ra returns to its starting space. The player who ended the epoch passes the dice to the next player, who starts the new epoch.

# Game end
After the third epoch's scoring, score **Monuments**:
| Different columns with your markers | 1–6 | 7 | 8 |
|---|---|---|---|
| Points | 1 per column | 10 | 15 |

Plus, for each column where you have **3 / 4 / 5** markers: **+5 / +10 / +15**.

Most points wins.
`,
    faq: `
# Do Pharaoh and Nile markers start on 0 or 1?
On **0**, the space just before the first printed number. A setup picture showing 1 is a misprint.

# Can I flood while my Nile marker is on 0?
Yes, even on your first turn.

# What if my track marker is already at 12?
It stops there. It still scores normally at the end of the epoch.

# Does Ra move on 3 Suns?
No. Only 1 or 2 Suns move Ra. Three Suns give 3 points; four or five allow a Disaster.

# Can two Ankhs pay for a second Monument?
No. Each extra Monument needs 2 dice with at least one real Monument, and the marker's colour must match a real Monument die.

# Who is hit by a Disaster?
Everyone except the player who rolled it. Usually resolved in turn order starting on the roller's left.

# I ran out of markers.
Markers are meant to be unlimited — use any substitute.

# How is this different from Ra?
Same themes and scoring ideas (Pharaohs, Nile and Floods, Civilizations, Monuments, three epochs ended by Ra), but no auctions or tiles: you roll and keep dice. It's shorter and easier to teach.
`,
    expansions: ``,
  },
  sources: [
    { label: "Ra: The Dice Game rulebook transcription — RulesPal", url: "https://rulespal.com/ra-the-dice-game/rulebook" },
    { label: "Ra: The Dice Game FAQ — RulesPal", url: "https://rulespal.com/ra-the-dice-game/faq" },
    { label: "25th Century Games — Ra: The Dice Game", url: "https://25thcenturygames.com/products/ra-the-dice-game" },
    { label: "BoardGameGeek — Ra: The Dice Game", url: "https://boardgamegeek.com/boardgame/56692/ra-the-dice-game" },
  ],
});
