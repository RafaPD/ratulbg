BGWiki.register({
  id: "ra",
  name: "Ra",
  subtitle: "Reiner Knizia's push-your-luck auction classic · with Traders",
  blurb: "Bid sun disks on growing lots of Egyptian tiles across three epochs — wait too long and Ra ends the epoch on you.",
  color: "#d1a128",
  players: "2–5",
  time: "45–60 min",
  age: "12+",
  type: "Competitive",
  tags: ["Competitive"],
  weight: "Medium-light",
  designer: "Reiner Knizia",
  publisher: "25th Century Games (current edition)",
  expansionsOwned: ["Traders"],
  sections: {
    guide: `
# Goal
Most points after **3 epochs**. Points come from tiles you win at auction.

# Your turn — do ONE
1. **Draw a tile** from the bag:
   - normal tile → add it to the **auction track**;
   - **Ra tile** → place on the Ra track and start an auction (**forced**).
2. **Invoke Ra** → start an auction voluntarily (if the track is full, this or a God is your only option).
3. **Use God tile(s)** → each God takes one non-God tile from the track.

# Auction
- Starting left of whoever triggered it, each player **bids once** with one face-up **sun disk** (higher than current bid) or passes. The triggering player bids last.
- On a forced (Ra-drawn) auction where everyone passes, the tiles are discarded (if the track is full).
- Winner takes **all tiles** on the track, puts their disk **in the middle**, takes the **centre disk face-down** (used next epoch).

# Epoch ends when
The Ra track fills, **or** all players have used all their face-up disks.

# Scoring cheat-sheet (each epoch)
| Tile | Points |
|---|---|
| God | 2 each |
| Gold | 3 each |
| Pharaohs | most +5, fewest −2 |
| Nile + Flood | 1 per tile, but only if you have **≥1 Flood** |
| Civilization | none −5 · 1–2 types 0 · 3 types +5 · 4 +10 · 5 +15 |
| Disasters | discard 2 matching tiles each |

**Game end** also scores: **Monuments** (types & sets) and **sun-disk total** (most +5, least −5).
`,
    rules: `
> [!NOTE]
> Base Ra summarised from general knowledge of the published rules and the RulesPal transcription; check the scoring reference card in your box for exact values in your edition.

# Components
Board with Ra track and auction track, ~180 tiles in a bag (Gods, Gold, Pharaohs, Nile, Floods, Civilizations, Monuments, Disasters, Ra tiles), sun disks numbered 1–16, Ra figure/epoch marker, point tokens.

# Setup
1. Put all tiles in the bag.
2. Deal sun disks by player count (disk 1 goes face-up in the centre of the board):

| Players | Disk sets |
|---|---|
| 2 | 9-6-5-2 · 8-7-4-3 |
| 3 | 13-8-5-2 · 12-9-6-3 · 11-10-7-4 |
| 4 | 13-6-2 · 12-7-3 · 11-8-4 · 10-9-5 |
| 5 | 16-7-2 · 15-8-3 · 14-9-4 · 13-10-5 · 12-11-6 |

3. Each player starts with 10 points. The player with the highest disk starts.

# Turn
Do exactly one:
- **Draw a tile:** if it's a Ra tile, place it on the next Ra-track space and an auction begins (players must bid or pass). Otherwise place it on the next auction-track space.
- **Invoke Ra:** start an auction now. Mandatory if the auction track is full (8 tiles) — then you can only invoke Ra or use a God.
- **Play God tile(s)** from your collection: each God you discard takes one non-God tile from the auction track.

# Auctions
- Starting with the player to the left of the one who called the auction, each player has one chance to bid one face-up sun disk higher than the current high bid, or pass. The caller goes last.
- If you called Ra voluntarily and everyone passes, you **must** bid if you can (in most editions the voluntary invoker must bid). In a Ra-tile auction everyone may pass; if the track was full the tiles are discarded.
- The winner takes all tiles on the auction track, places their winning disk face-up in the centre, and takes the old centre disk **face-down** (it becomes usable next epoch).

# Disasters (when won)
- **Funeral:** discard 2 Pharaohs. **Drought:** discard 2 Nile/Flood (Floods first). **Civil War:** discard 2 Civilizations. **Earthquake:** discard 2 Monuments. Discard what you can if you have fewer.

# End of an epoch
The epoch ends immediately when the Ra tile that fills the last Ra-track space is drawn (no auction happens), or when every player has turned all their disks face-down. Tiles still on the auction track are discarded. A player with no face-up disks skips turns for the rest of the epoch; if only one player still has disks, they keep taking turns alone.

## Epoch scoring
- **Gods:** 2 points each (then discarded).
- **Gold:** 3 points each (discarded).
- **Pharaohs:** most +5, fewest −2 (kept between epochs).
- **Nile & Flood:** if you have at least one Flood, 1 point per Nile + Flood; no Flood → 0. Floods are discarded; Niles stay.
- **Civilization:** no Civilization tiles −5; 3 different types +5; 4 types +10; 5 types +15 (discarded).
- Flip your sun disks face-up for the next epoch.

# Final scoring (after epoch 3)
- **Monuments:** by number of different types and by sets of identical monuments (see board table).
- **Sun disks:** total value — highest +5, lowest −5.
- Highest score wins.
`,
    faq: `
# Can I bid when I have no face-up disks?
No. Players with no face-up disks are out for the rest of the epoch.

# Do Pharaohs reset every epoch?
No — Pharaohs and Niles stay all game. Floods, Gods, Gold and Civilizations are discarded after each epoch's scoring.

# A Disaster comes with tiles I need — do I lose the good tiles too?
Disasters resolve against tiles you already own and the ones in the lot; you choose which matching tiles to discard (where a choice exists).

# What does the face-down centre disk do?
Nothing this epoch. Flip it face-up for the next epoch — it may be a big upgrade or a downgrade.

# The auction track is full. What can I do?
Only invoke Ra or play a God tile.
`,
    expansions: `
# Ra: Traders
Adds a new tile type and personal harbor boards. A copy of Ra is required. (Regular edition fits the cardboard-tile Ra; Pharaoh edition fits the deluxe version.)

## Components
5 harbor (dock) boards, 20 Trader tiles, 30 small cargo crates (1), 10 large crates (3), 10 ten-point markers.

## Setup changes
1. Each player puts a harbor board above their player area.
2. Put all 20 Trader tiles into the bag with the normal tiles.
3. Crates within reach. Ten-point markers join the point supply.

## How Traders work
- Trader tiles come out of the bag like other auction tiles.
- You can gain a Trader by **winning an auction** that contains it or by **spending a God** to take it.
- When you receive Trader tile(s): **every other player** places **1 small crate on their harbor** for **each Trader tile they already own**. Then you place your new tile(s) on the right side of your harbor board.
- You get no crates for Traders you just received.
- A large crate equals 3 small crates (exchange freely). There's no limit to crates on a harbor.

## Scoring (each epoch)
- 1 point per Trader tile you own, 1 per small crate, 3 per large crate.
- Then **all Trader tiles are removed** from the game and all crates return to the supply.

## Example
You win an auction containing 2 Traders. You get no crates. A rival who already owns 1 Trader receives 2 crates (1 per Trader they own, for each of the 2 tiles you received); a rival owning 3 Traders receives 6.

> [!TIP]
> Quick formula for each *other* player: **crates = Traders they own × Trader tiles just received.** Late Traders are worth more to everyone else, so think twice before grabbing one.
`,
  },
  sources: [
    { label: "Ra rulebook transcription — RulesPal", url: "https://rulespal.com/ra/rulebook" },
    { label: "Ra: Traders rulebook transcription — RulesPal", url: "https://rulespal.com/ra-traders/rulebook" },
    { label: "25th Century Games — Ra: Traders", url: "https://25thcenturygames.com/products/ra-traders-expansion-regular-edition" },
  ],
});
