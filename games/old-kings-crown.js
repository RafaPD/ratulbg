BGWiki.register({
  id: "old-kings-crown",
  name: "The Old King's Crown",
  subtitle: "Asymmetric deck-building fight for the throne",
  blurb: "Four factions bid for kingdom cards, clash over three regions each summer, and race for Influence across 5 seasons-long years.",
  color: "#8a6d2b",
  players: "2–4",
  time: "60–120 min",
  age: "14+",
  type: "Competitive",
  tags: ["Competitive"],
  weight: "Medium-heavy",
  designer: "Pablo Clark",
  publisher: "Eerie Idol Games",
  sections: {
    guide: `
# Goal
Most **Influence** in your Supply after the last round (Standard = **5 rounds**). Ties → holder of the **Kingdom's Favour**, then highest on the Order Track.

# A round = one year
**Start of the Year** (skip round 1): draw to Hand Size (empty deck → **Attrition**: shuffle discard, Hand Size −1). Re-order turn order by Influence (highest first).

**Spring**
1. **Bid**: everyone places 1 card face-down; reveal; resolve highest Strength first. Take a Kingdom Card from the Great Road, **steal** an opponent's (must beat its occupant's Strength), or take your card back.
2. **Heralds**: in turn order, place your Herald on a Location.
3. **Deploy**: simultaneously place **one face-down card beside each of the 3 Regions**.
4. **Action step**: activate Actions/Commands (e.g., place Supporters: +1 Strength in their first Clash).

**Summer — Clashes** (last player assigns order I, II, III)
Per Region: reveal → **Day** actions (turn order) → **Night** effects (simultaneous, e.g. Deadly) → total Strength → winner chooses a Location: **Herald reward** (+1 Influence and steal 1 from each other Herald there) + **Location reward**.

**Autumn** (turn order): **Govern** once (card with Votes → a Council), **Journey** once (card with Lore → Lost Pile, gain Lore; spend Lore on your Site of Power), activate Actions.

**Winter**: effects, cleanup (Heralds home, Supporters → Lost Pile, Active cards → discard unless holding Influence), advance round.

# Commands cheat-sheet
| Command | When | Effect |
|---|---|---|
| Ambush | Day | Add a face-down card from hand to this Clash |
| Retreat | Day | Pull your cards/Herald/Supporters out of this Region |
| Flank | Day | Move this card to another unresolved Region |
| Deadly | Night | Eliminate all opponents' Active cards here |
| Rally | Autumn | Return Active card(s) to hand |
| Deploy (X) | Autumn | Play from hand face-up with X Influence on it |
`,
    rules: `
> [!NOTE]
> Summarised from a transcription of the official rulebook. Card text always overrides the rulebook ("Ruling Rule").

# Overview
2–4 players, each leading a Faction — **Nobility, Clans, Uprising, Gathering** — with its own deck, board, Site of Power and Tactics. Each round is a year with five phases. Most Influence wins.

# Components
Kingdom Board (Order Track, Great Road, Map of 3 Regions with 2 Locations each, Round Track, Kingdom Discard, Lost Pile, Reserve), Councils tile (Relics, Secrets, Oaths), 51 Kingdom Cards, 4 Player Boards, 4 Faction decks (19 cards), 4 Sites of Power, 16 Tactic tiles, Faction Markers, Heralds, Order markers, Hand Size markers, Supporters (5 per faction), Influence (1s and 5s), Lore tokens, Clash markers I–III, Kingdom's Favour disc, Round and Season markers.

# Setup
1. Board, Councils tile above it. Shuffle Kingdom Cards; reveal 4 onto the Great Road.
2. Influence and Lore to the Reserve; Kingdom's Favour on the Harvest Field; Season marker on Spring; Round marker on 1; Clash markers stacked III (bottom) to I (top).
3. Each player: Faction board, Herald + 5 Supporters on the board, Hand Size marker at the starting value, 4 Tactic tiles unexhausted, Faction markers nearby.
4. Site of Power: move your Advanced Faction cards and HQ cards (they have a Lore cost) onto it, face up (5 per faction).
5. Take your **Heir** into hand, shuffle the rest as your deck, draw up to 6.
6. Order Track by age (oldest first) or random; first player takes the Active Player marker.

# Core concepts
- **Steps** are simultaneous (everyone, mandatory parts) or in turn order (one at a time from the top of the Order Track).
- **Actions** (round border): optional, in Action steps; each once per round per player.
- **Effects** (hex border): mandatory and automatic in Effect steps; can trigger many times.
- **Commands:** Ambush, Retreat, Flank, Rally, Deploy, Deadly (below).
- "Activate" = optional, turn order. "Trigger" = mandatory, simultaneous. "Player" includes you; "opponent" never does.

# Round structure
## Start of the Year (from round 2)
1. **Draw** up to Hand Size simultaneously. If you must draw from an empty deck → **Attrition**: shuffle your Discard into a new deck, reduce Hand Size by 1, then draw.
2. **Turn order**: re-order the Order Track by Influence in Supply, highest first; ties reverse the tied players' previous relative order.

## Spring
1. **Place bids** — each player puts one card face-down.
2. **Resolve bids** — reveal; Bidding Strength = card Strength + bid bonuses (Archetype, Traits, Commands are ignored). Resolve from highest to lowest (ties: higher on the Order Track). Each bid:
   - takes a face-up Kingdom Card and **Occupies** it with the bid card, or
   - **steals** an opponent's Occupied Kingdom Card if your Strength beats the occupant's (they take their card back to hand), or
   - returns to your hand.
   - Occupying: you have 2 Kingdom slots; if full, discard one (its occupant returns to its owner's hand). Bold text on a Kingdom Card must be followed.
   - **Repopulate the Great Road:** if any card was taken, discard the rightmost remaining card; if none was taken, discard the two rightmost. Slide right and refill to 4.
3. **Heralds and cards** — in turn order place your Herald on any Location (stacking allowed). Then simultaneously place one face-down card next to each of the three Regions (players with fewer than 3 cards place first, in turn order).
4. **Spring Action step** — e.g., move Supporters to Regions (each gives +1 Strength in the first Clash it joins in that Region this round).

## Summer
1. The **last** player on the Order Track places Clash markers I, II, III on the Regions (resolution order).
2. For each Region in order:
   - **Reveal** all face-down cards there (they become Active).
   - **Day Action step** (turn order): activate Actions/Commands on Active cards. Cards added face-down (Ambush) are revealed after everyone passes, then their Actions may be used.
   - **Night Effects step** (simultaneous): Effects and Commands like Deadly trigger.
   - **Tally**: Strength of your Active cards that haven't clashed in this Region this round + Supporters not yet used here + other bonuses. Highest wins.
   - **Ties:** in turn order, tied players may add a face-down card from hand or pass. If anyone adds, a fresh Clash among the tied players starts (old contributions don't count). If all pass, nobody wins the Region.
   - **Rewards (winner):** choose one of the Region's two Locations. **Herald reward** if your Herald is there: gain 1 Influence and steal 1 from each opponent whose Herald is also there. Then the **Location reward** (printed Influence + optional text).
   - Flip the Clash marker to resolved.

## Autumn (turn order, any sequence)
- **Govern** (once): move a hand card with Votes into a Council.
- **Journey** (once): move a hand card with Lore icons to the Lost Pile (Pathfinder → Discard instead) and gain that much Lore.
- Activate Actions/Commands.
- Whenever Lore enters your Supply you may spend Lore on Site of Power cards. Advanced Faction cards go to hand (or top of deck if hand is full); HQ cards go to your Supply.

## Winter
1. **Winter Effects step** (simultaneous).
2. **Cleanup:** Heralds return home; Supporters on the map go to the Lost Pile; Clash markers reset; Active cards without Influence go to their Discard; Active cards with Influence lose 1 Influence instead.
3. **Advance the Round Track** — if it was on the last space, the game ends.

# Keywords
- **Active:** a face-up card next to a Region. Influence on an Active card is lost if it stops being Active.
- **Occupy:** a card under a Kingdom Card; its text is off.
- **Eliminate:** card goes to the Lost Pile (**Resilient** → Discard; **Invulnerable** can't be Eliminated).
- **Burn:** removed from the game.
- **Steal:** from an opponent's Supply only. Influence can't go below 0.
- **Hand Size:** 3–8. Overflow cards go to the top of your deck.
- **Lost Pile:** public, never reshuffled.
- **Printed vs gained:** effects that target printed text ignore gained abilities.

# Commands
- **Ambush** (Day): once per Clash per card, add a face-down card from hand to this Clash.
- **Retreat** (Day): return any of your Active cards here to hand and/or Herald and Supporters to your board.
- **Flank** (Day): move this card to another unresolved Region.
- **Rally** (Autumn): Self — return this card to hand; Any X — return up to X Active cards.
- **Deploy X** (Autumn): from hand, place face-up next to a Region with X Influence from the Reserve on it (removed in Winter).
- **Deadly** (Night): Eliminate all opponents' Active cards in this Clash. Simultaneous, so mutually Deadly cards eliminate each other.

# Councils
- **Relics:** when claiming a Herald reward, discard cards/markers here to gain Influence equal to the Votes discarded.
- **Secrets** (Action): place Faction markers equal to your Votes on Locations; 4+ of yours on one Location → remove them and claim its Location reward (not Influence, not Herald reward). Markers persist between rounds.
- **Oaths** (Action): return Supporters equal to your Votes from the map/Lost Pile to your board; most Votes (≥1) → +1 more.

# Locations of note
- **Harvest Field:** +1 Influence and claim the Kingdom's Favour (even from another player; resets its uses to III). The Favour holds a faction-specific Action; each use turns the disc down; after the third use it returns to the Harvest Field.
- **Castle:** Govern with an Active or hand card; clears all other cards from that Council.
- **Wilderness:** Journey with an Active or hand card.
- **Necropolis:** access to the Discard pile.

# End of game & scoring
After the final Winter: if your Site of Power is empty, gain 1 Influence per 2 Lore. Most Influence wins; ties → Kingdom's Favour holder, then highest on the Order Track.

# Game length
Short: 4 rounds · **Standard: 5 rounds** · Extended: 6 rounds.

# Advanced setup (optional)
Deal each player 5 secret Kingdom Cards; one mulligan allowed; each player chooses one Kingdom Card to start with, Occupied by a hand card; reveal and resolve bold text in turn order; draw to Hand Size.
`,
    faq: `
# What counts for a bid?
Only Strength (plus effects that specifically boost bids). Traits, Archetype and Commands are ignored.

# Do my Supporters add Strength twice if a Region ties?
No. In a tie-Clash, cards and Supporters that already clashed don't count again.

# When does Attrition trigger?
Only when you must draw from an empty deck — including via an ability you chose to use. Having an empty deck alone does nothing.

# Can an Eliminated card still trigger its Night effect?
Yes. Night effects are simultaneous, so a card Eliminated by Deadly still resolves its own Effects in that step.

# Do I get the Herald reward if I only claim a Location via Council of Secrets?
No. Herald rewards only come from winning a Clash.

# Govern/Journey: once or unlimited?
Once each per Autumn by default; cards can grant extra uses.

# Does Deploy Influence count toward my score?
No — it sits on the card, not in your Supply, and returns to the Reserve in Winter.

# Can I steal Influence from the Reserve?
No, steals only come from opponents' Supplies.
`,
  },
  sources: [
    { label: "Rulebook transcription — RulesPal", url: "https://rulespal.com/the-old-kings-crown/rulebook" },
    { label: "Publisher product page (Eerie Idol Games)", url: "https://www.waylandgames.co.uk/the-old-kings-crown-eerieg001", note: "Retailer listing" },
    { label: "Review — Shut Up & Sit Down", url: "https://www.shutupandsitdown.com/?p=334118" },
  ],
});
