BGWiki.register({
  id: "fate-of-the-fellowship",
  name: "The Lord of the Rings: Fate of the Fellowship",
  subtitle: "Matt Leacock's co-op Pandemic-system journey to Mount Doom",
  blurb: "Sneak Frodo to Mordor while the free peoples hold back the shadow, complete objectives and destroy the Ring.",
  color: "#4f6b3a",
  players: "1–5",
  time: "60–150 min",
  age: "14+",
  type: "Co-op",
  tags: ["Co-op"],
  weight: "Medium-heavy",
  designer: "Matt Leacock",
  publisher: "Z-Man Games (2025)",
  aka: ["LOTR", "Fate of the Fellowship", "FotF"],
  sections: {
    guide: `
# Goal
Complete every **objective**, then get Frodo to **Mount Doom** and destroy the Ring. Lose if **Hope reaches 0**.

# Your turn
**1. Actions** — up to **4 with one character + 1 with your other** (finish one before starting the other).

| Action | What it does |
|---|---|
| **Travel** | Move to a connected location (paths, special paths cost symbols, battle lines either way). Bring troops/characters along. **Moving Frodo:** spend a symbol **or roll a search** at the destination |
| **Fellowship** | Give/take a card **matching your region** with a character in your location (both agree) |
| **Prepare** | At a **haven**, discard a region card → take a token of its symbol |
| **Muster** | At a coloured location, spend 1 symbol → add 1 troop of that colour |
| **Attack** | Friendly + shadow troops here → shift the **Eye** here, roll battle (1 die per friendly troop, 1–3) |
| **Capture** | At a shadow stronghold with your troop and no shadow troops: spend 3 → it becomes a haven, **+2 Hope** |

**2. Draw 2 player cards** (hand limit 7, open hands). **Skies Darken** card → threat +1 · Eye: if already on Frodo's region **−2 Hope**, else move it there · +3 shadow troops at the shown location · shuffle shadow discard on top of the deck.

**3. Shadow cards** = threat rate. Resolve the **top** half if a red flag shows on the deck, the **bottom** if a black banner:
- **Advance** troops along a battle line → battles.
- **Reinforce** a location, then a special order (Eye to Frodo / Nazgûl closer / deploy Nazgûl to the Eye).

# Losing Hope
Search result −1 each · Skies Darken while Eye on Frodo −2 · haven falls −3 · can't place shadow troop −1 each · can't draw player card −1 each.
`,
    rules: `
> [!NOTE]
> Built from the Esoteric Order of Gamers rules summary (v1.1). Symbol icons (friendship, valor, stealth, resistance) are shown on your reference cards — which symbol each action costs is printed there.

# Setup
1. Threat-rate and Hope markers on their dotted starting spaces.
2. Put the 2 special shadow cards (*The Drums of War*, *The Wheels of Saruman*) in the shadow discard; shuffle the rest as the shadow deck.
3. **Friendly troops:** Dwarves (grey) 1 each in Ered Luin, Erebor, Iron Hills · Elves (green) 1 each in Grey Havens, Rivendell, Lórien, Woodland Realm · Rohirrim (brown) 1 each in Helm's Deep, Edoras, Eastemnet · Gondor (blue) 2 Minas Tirith, 2 Dol Amroth, 1 Pelargir. Rest to supply (5 of each left).
4. **Shadow troops (18):** Dunland 1, Isengard 1, Moria 2, Dol Guldur 1, Rhûn 3, Minas Morgul 2, Barad-dûr 2, Núrn 3, Umbar 1, Near Harad 2. Then draw 9 shadow cards one at a time and add 1 shadow troop to each card's red location (ignore other text); discard them. 21 shadow troops stay in supply. No limit per location.
5. **Nazgûl (9):** Eriador 2, Rhudaur 1, Misty Mountains 1, Gondor 1, Mordor 4. **Eye of Sauron** on Eriador.
6. **Objectives:** *Destroy the One Ring* plus 3 random objectives (or a suggested scenario); follow their setup text.
7. **Characters:** include any required by objectives, fill randomly to 2 per player, deal 2 to each player. Frodo & Sam count as one character, as do Merry & Pippin. Figures on their starting locations; 2 reference cards each.
8. **Player deck:** set aside the 12 Skies Darken cards. Shuffle a number of the 14 events by player count (5p: 9 · 4p: 7 · 3p: 6 · 2p: 6 · 1p: 5) into the 48 region cards. Deal hands (5p/4p: 2 each · 3p: 3 · 2p: 4 · 1p: 4). Hands are **always face-up**.
9. Split the rest into stacks by difficulty (Introductory 4, Standard 5…), shuffle 1 Skies Darken into each, stack them (bigger piles on top).
10. The player with the lowest-numbered region card starts.

# Cards and symbols
- Region cards show a symbol (friendship, valor, stealth, resistance). To **spend a symbol**, discard a card with it or return a matching token.
- Event cards can be played by anyone at any time (not an action).
- Both your characters share your hand and tokens.

# 1. Do actions
Up to **4 actions with one character and 1 with the other**, in either order but finishing one character first. If you only have one character, it takes 4. Actions may repeat.

## Travel
Move along a normal path, special path (pay its extra symbols) or battle line (either direction; arrows are only for shadow troops). Characters and friendly troops in your starting location may come with you (ask other players). Friendly troops never move on their own.
**Frodo:** whenever Frodo travels (or is brought along), the traveller must spend the required symbol **or** roll a search for Frodo's destination.

## Fellowship
With another player's character in your location (both agree): give them a card matching your region, or take one matching your region from them. Over 7 cards → discard or play an event immediately.

## Prepare
At a haven, discard a region card to take a token of that card's symbol (if any are left).

## Muster
At a grey/green/brown/blue location, spend 1 symbol to add a troop of that colour (not at white or red locations; supply permitting).

## Attack
If your location has friendly and shadow troops: shift the Eye of Sauron to this region, then roll a battle.

## Capture
At a shadow stronghold with at least 1 friendly troop and no shadow troops: spend 3 symbols. Printed strongholds get a haven token; former havens lose the stronghold token. Shift the Eye here and **gain 2 Hope**. Capturing Moria, Isengard, Dol Guldur or Umbar stops shadow troops from appearing there.

## Destroy the One Ring
Only after all other objectives: Frodo at Mount Doom spends 5 symbols and makes a final search — 1 die per Nazgûl and shadow troop present, **+1 die per Hope missing** from the track (max 7). If at least 1 Hope remains after the roll, you win.

# 2. Draw 2 player cards
Draw 2 together. If the deck can't supply them, lose 1 Hope per missing card. Hand limit 7 (resolve Skies Darken first).

## Skies Darken
1. **The Shadow Grows:** threat rate +1.
2. **I See You!:** Eye already in Frodo's region → lose 2 Hope; otherwise move the Eye there.
3. **Under Cover of Darkness:** add 3 shadow troops to the location shown (−1 Hope per troop you can't place). Friendly troops there → roll a battle.
4. **The Danger Intensifies:** shuffle the shadow discard and put it on top of the shadow deck.
Two at once: do all four steps twice. Then remove them from the game.

# 3. Draw shadow cards
Flip shadow cards equal to the threat rate. For each, check the top of the shadow deck: **red flag → resolve the card's top half; black banner → bottom half.** The two special cards replace Advance/Reinforce with their own text.

## Advance
Move every shadow troop on the shown battle line one step forward, frontmost first. Troops at the line's end don't move. Then roll a battle in each location with both sides, front to back. A haven with shadow troops and no friendly troops becomes a stronghold: **−3 Hope**.

## Reinforce
Add 1 shadow troop at the location (−1 Hope if none left; skip if captured as a haven). Friendly troops there → battle. Then the **special order**:
- **Shift the Eye to Frodo's region** — if already there, roll a search.
- **Move 2 Nazgûl closer to Frodo** — the 2 closest (outside his region), one region each.
- **Deploy 3 Nazgûl from Mordor to the Eye** — if Mordor runs out, take from the largest groups (not the Eye's region). If the Eye is in Mordor, instead recall 3 Nazgûl to Mordor from the largest group.
The current player breaks ties.

# Rolling a search
1 search die per Nazgûl in Frodo's **region** and per shadow troop in his **location** (destination if travelling), max 7. None present → no roll.
- **Slip by:** nothing. **Weary:** −1 Hope. **Exposed:** −1 Hope (ignored in a haven). **Recall:** send 1 Nazgûl present to Mordor.
- Characters in Frodo's location may spend a symbol to reroll 1 die, repeatedly.
- **Frodo puts on the Ring:** −1 Hope, Eye to his region, then search ignoring shadow troops (not Nazgûl).

# Rolling a battle
- From an attack action: 1 die per friendly troop (min 1, max 3). From a shadow/Skies Darken card: 1 per shadow troop (max 3); the Eye doesn't move.
- **Rout:** −1 shadow troop. **Exchange:** −1 shadow, −1 friendly. **Overrun:** −1 friendly (ignored in a haven). **Nazgûl!:** if Nazgûl present, −2 friendly.
- Characters present may spend a symbol to reroll a die, and spend symbols afterward to remove 1 shadow troop each (**show valor**).
- Excess removals are ignored. The current player picks which friendly army loses troops.

# Win / loss
- **Win:** Frodo completes *Destroy the One Ring* (only possible once every other objective is done). Completed objectives: apply "When Completed", flip face-down.
- **Lose:** Hope reaches 0.

# Difficulty
| Level | Skies Darken | Objectives |
|---|---|---|
| Introductory | 4 | 4 |
| Standard | 5 | 4 |
| Heroic | 5 | 5 |
| Epic | 6 | 5 |
| Legendary | 6 | 6 |
Solo/2p: if objectives require too many characters (max 5 solo / 4 for 2p), redraw.

# Suggested scenarios
- **First game:** Attain the Blessing of the Elves · "Saruman, Your Staff Is Broken" · Challenge Sauron · Destroy the One Ring.
- **Keep the Darkness at Bay:** Confront the Balrog · Oathbreakers Fulfill Their Duty · Subdue Umbar · Destroy the One Ring.
- **Riders of Rohan** (5): Ride with the Eored · Free Theoden's Mind · Deal with Freca's Heirs · Shieldmaiden No Longer · Destroy the One Ring.
- **Fate of the Elves** (5): "That Makes Six!" · Arwen Unfurls the Banner · Lay Bare the Pits · Bring Light to Mirkwood · Destroy the One Ring.
- **Sons of the Steward** (5): Boromir Reclaims His Honor · Secure the Crossing of the Anduin · Unseat Denethor · Infiltrate Minas Morgul · Destroy the One Ring.
- **No Hero Too Small** (6): Avenge Balin! · Lift Shadow from Dwarven Lands · Rangers Secure Eriador · Hobbits Pledge Their Loyalty · Shelob's Lair · Destroy the One Ring.

# Solo
- Frodo & Sam card beside the board; 4 other random characters in a row (first game: Merry & Pippin, Éowyn, Legolas, Gandalf). Solo token on the leftmost.
- Each turn: the token-holder takes up to 4 actions, plus 1 bonus action for Frodo & Sam before or after. Then the rest of the turn as normal; move the token right (wrapping). Frodo & Sam never get a 4-action turn.
- One shared hand. **Prepare** also requires being in the card's region. **Fellowship** isn't used.
`,
    faq: `
# Can other characters carry Frodo?
Yes — anyone travelling from Frodo's location can bring him along, but the traveller pays the symbol (or a search is rolled at the destination).

# Does attacking move the Eye?
Yes, characters' attack actions shift the Eye to that region (useful to pull it away from Frodo). Battles started by shadow/Skies Darken cards do not.

# Can I play events on other players' turns?
Yes, any time except while a search, battle or another effect is resolving (unless the card says otherwise).

# Can we look at the discard piles?
Both discard piles, any time. You may only see the top back of the shadow draw pile.

# Region on a card vs where I am?
You can spend a card's symbol anywhere. The region matters only for Fellowship, some abilities, and Prepare in solo.

# Two effects at once?
Players choose the order.

# Do I need to roll a search if there are no Nazgûl or shadow troops?
No — no dice, no roll.

# What if I must remove more troops than are present?
Remove what you can; ignore the rest.
`,
  },
  sources: [
    { label: "Rules summary & reference — Esoteric Order of Gamers (v1.1)", url: "https://www.orderofgamers.com/downloads/LOTRFateoftheFellowship_v1.1.pdf", note: "Read in full for this page" },
    { label: "Designer page — Leacock", url: "https://leacock.com/the-lord-of-the-rings-fate-of-the-fellowship" },
    { label: "Review — Wargamer", url: "https://www.wargamer.com/lord-of-the-rings-fate-of-the-fellowship/review" },
  ],
});
