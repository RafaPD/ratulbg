BGWiki.register({
  id: "leviathan-wilds",
  name: "Leviathan Wilds",
  subtitle: "Co-op climbing adventure · with Deepvale",
  blurb: "Climb colossal leviathans, manage grip and health, and shatter their binding crystals before the threat deck overwhelms you.",
  color: "#2b8c8c",
  players: "1–4",
  time: "45–75 min",
  age: "12+",
  type: "Co-op",
  tags: ["Co-op"],
  weight: "Medium",
  publisher: "Moon Crab Games",
  expansionsOwned: ["Deepvale"],
  sections: {
    guide: `
# Goal
Break **every binding crystal** (dice on the map) + any scenario goals. Lose if a climber is defeated and the **Last Chance** turns don't finish the job.

# Your turn (4 steps)
1. **Reveal** the leftmost face-down threat card (don't resolve yet).
2. **Activate:** play 1 card into your AP slot → its number = **AP**. Skill ignored. (Empty hand = 2 AP, no protection.)
3. **Resolve** the revealed threat (top→bottom, left→right).
4. **Discard any, draw to 3** (no reshuffle — empty deck while drawing = fall; you may stop short: "Hanging by a Thread").

# AP actions
| Action | Cost |
|---|---|
| Climb 1 (orthogonal) | 1 |
| Jump 2 (only landing space counts) | 3 |
| Glide X (down / down-diagonal) | X |
| Strike X (reduce crystal die by X) | X |
| Rest (on a ledge: discard pile → under deck) | 2 |
| Mend 1 health | 1 |

**Free, anytime:** play a card for its **skill**, let go, forage mushrooms.

# Your deck = your grip
Losing grip = discard from top of deck. **Empty deck = you fall.**

# Terrain
**Harmful** −1 health · **Difficult** −1 grip · **Open** → fall · **Ledge** stops falls, needed to Rest. Protection icons on your AP card ignore those for the activation.

# Health & blight
Red marker moves right (damage), teal moves left (blight from **teal crystals**). They meet → defeated.

# Round end
Reshuffle threat row; threat marker +1; **enrage** cards (teal side up — nastier).
`,
    rules: `
> [!NOTE]
> Summarised from a transcription of the official rulebook. Individual leviathan rules are in the Leviathan Book; climber/class details are on their cards.

# Overview
Climbers are healers of frenzied leviathans. The leviathan's map is the open Leviathan Book; binding crystals are dice. Each climber's deck = 1 character set + 1 class set.

# Setup
1. **Leviathan:** pick one (Leviathan #1, the Sage, is the tutorial). Open its book. Place crystal dice of matching colour on their spaces, showing the printed number. Shuffle 6 random mushroom tokens face-down onto mushroom spaces. Attack markers and the injury deck nearby.
2. **Threat:** threat board below the map, story card nearby, scenario cards per instructions. Shuffle the 5 threat cards and deal them face-down in a row, purple (normal) halves up.
3. **Difficulty:** Casual, Normal (recommended first), Hard, Expert — threat marker on the matching space. Hard: rotate the leftmost threat card (teal up). Expert: rotate the two leftmost.
4. **Climbers:** each player takes a board and chooses any character set and class set. Shuffle their action cards together as a deck; apply cover-card setup text. Health marker (red) and blight marker (teal) on the track, focus token, etc. Draw 3.
5. **Placement:** random first player; clockwise, each climber starts on any space of the starting row (bottom row unless stated). Read the story intro.

# Turn
1. **Reveal threat** — flip the leftmost face-down threat card; only its upright half matters. Wait for step 3.
2. **Activate climber** — play one card to your AP slot: its top-left number is your AP for this activation. Mix actions freely. Unspent AP is lost. Empty hand → 2 AP with no protection.
3. **Resolve threat** — top to bottom, left to right.
4. **Draw to 3** — discard any number first, then draw to 3. Decks don't reshuffle. Running out while drawing makes you fall — unless you choose to stop drawing early (**Hanging by a Thread**).

## Round end
After the last threat card resolves: shuffle all threat cards into a new face-down row (normal side up), advance the threat marker 1 step, then enrage cards left-to-right equal to the track's value (rotate to the teal side).

# Actions
- **Climb 1** (1 AP): orthogonally adjacent.
- **Jump 2** (3 AP): to a space within 2 (orthogonal count); only the landing space is entered — skip gaps and harmful terrain.
- **Glide X** (X AP): straight down or down-diagonal up to X; only the landing space counts.
- **Strike X** (X AP): reduce the crystal die on your space by X; at 0 it breaks (remove it). Striking a teal (blighted) die gives **1 blight** regardless of X.
- **Rest** (2 AP, on a ledge): shuffle your discard and put it under your deck (the AP card isn't included).
- **Mend 1** (1 AP): +1 health, anywhere.

## Anytime (no AP)
- **Skill:** play a card from hand (or character card, or a mushroom) for its skill, then discard. Skills affect only you unless they say "any climber".
- **Let go:** start falling.
- **Forage:** pick up a mushroom on your space; use one (discard to resolve); or toss one to a climber within 3.
Anytime actions can be used during anyone's turn, before a leviathan effect resolves, and while falling.

# Health, blight, grip
- One track: damage moves the red marker right, blight moves the teal marker left. If they meet or cross → **defeated**: your activation ends, discard all cards, you're out.
- **Last Chance:** once a climber is defeated, finish the current turn steps; every surviving climber gets one more full turn; then the game ends — you lose unless you've won by then.
- **Grip = your deck.** Losing grip discards the top cards of your deck face-up. Gaining grip shuffles random cards from your discard and places them under your deck. Empty deck = you fall (immediately and continuously).

# Terrain
- **Normal:** nothing. **Harmful:** entering costs 1 health. **Difficult:** entering costs 1 grip. **Ledge:** stops a fall (optional); required for Rest. **Open:** entering starts a fall.
- **Protection icons** (blight/harmful/difficult) under your AP card's number protect you for the whole activation (not against threat cards).

# Focus
Focused (token face-up): when you use any skill, add +1 to one number on it, then flip the token down. Can't change grip or blight costs.

# Injuries
"+1 Injury" draws an injury card with its own ongoing effect and removal condition. Removed injuries are shuffled back.

# Falling
You fall one space at a time straight down until a ledge (you choose to stop) — terrain entered applies, the fall itself does no damage. You can use anytime actions while falling but not spend AP. **Anchor** stops a fall without a ledge (needs a non-empty deck and a non-open space).

# Threat cards
- **Events** name a target (Active, Highest, etc.) decided at resolution.
- **Attacks** show an area: place an attack marker on reveal; anyone in the area when it resolves suffers it (you can move out on your activation). Overlapping areas hit once.
- **Swift:** resolve on reveal. **Delayed:** marker placed in step 3 then resolve. **Enrage:** rotate the leftmost face-down normal card. **Miss:** bonus effect if the attack hits nobody (a fully blocked attack counts as a hit).

# Keywords
Block X (reduce health loss/grip loss/push; not blight or injury) · Push X · Secure (if discarded for grip, goes to hand instead) · Exhaust/Ready · Strike +X (can't split) · Range (orthogonal distance) · Highest/Lowest/Leftmost/Rightmost (players break ties) · Next (next climber clockwise).

# Crystal pools
A big crystal made of several dice; all must be removed. Blighted pool dice still give 1 blight per strike.

# Solo
Two climber figures share **one deck** built from 2 characters + 1 class, and one hand. Alternate turns between them; each tracks its own health/blight/focus/injuries/mushrooms. Resting gains **7 grip** instead of shuffling. If the deck empties, both fall (your order).

# Priority
Leviathan & scenario rules > player cards > rulebook. Hands and discards are open information. Climbers can share spaces and can't leave the map edge.
`,
    faq: `
# Do protection icons protect me from threat cards?
No — only from terrain/crystal effects you trigger during your own activation.

# Does falling hurt?
Not by itself, but every space you fall into applies its terrain (harmful/difficult).

# Can I reshuffle when my deck runs out?
No. Only Rest (or effects) put cards back. An empty deck means you fall.

# Hornet/Magus striking a blighted crystal with a skill?
Still +1 blight. Any strike on a teal die gains blight.

# Savvy's "Scope It Out" vs blighted crystals?
Doesn't avoid the blight.

# Herald's "Onward!"
Only works during your own activation.

# Breaker and crystal pools?
Removing a pool die counts as breaking a crystal.

# Watcher's eye when the pool is empty?
It can still be struck closed.

# Vortex falls?
Falls follow the current gravity direction; no wrap-around movement.

# Can two climbers be on the same space?
Yes.
`,
    expansions: `
# Deepvale
Pure expansion (needs the base game). Adds **7 leviathans, 1 climber (Edge), 1 class (Harvester)**, 49 threat cards and 7 story cards. Win/loss conditions are unchanged; each leviathan's Special Rules card modifies them.

## New leviathans
- **Keeper:** climbers start at the **top** and descend into the lair.
- **Ravager:** a priority token marks which climber takes the brunt.
- **Flux:** special terrain whose effects change each round (Special Rules card). If you're falling, "Instability" Push 1 (up) resolves only once. Backlash tokens are revealed once and applied to all affected climbers.
- **Dwelling:** map overlays flip back and forth, reshaping the map.
- **Infestation:** vermin spawn across the map (even on climbers) tied to a big crystal pool. "Smash!" can't remove several vermin with one strike. Vermin effects still apply after the pool is empty.
- **Architect:** special terrain (harmful costs 1 health, difficult costs 1 grip, open = fall). Its tongue pulls climbers; if left behind when it flees, you enter the space underneath and apply its terrain.
- **Anomaly:** zero gravity — climbers have a **facing**; jumps use facing; pushes use normal map directions, then rotate the figure.

## Edge (climber)
Focus-centric: "Embrace the Void" makes focus easy to keep. "Beyond Limits" focus can boost cards drawn or kept (your choice).

## Harvester (class)
**Harvest** builds value on the harvester die. At 6, choose a side of the Unleash / Reality Rift card and put it in your hand: use it for 6 AP or as a powerful skill. Once in hand it counts toward hand size and can't be flipped; if the die reaches 6 again while you still hold it, reset the die to 1.

## Notes
New climbers/classes combine with any core or expansion sets. Deepvale's trays ("wells", "bays") are storage only.
`,
  },
  sources: [
    { label: "Base rulebook transcription — RulesPal", url: "https://rulespal.com/leviathan-wilds/rulebook" },
    { label: "Deepvale rulebook transcription — RulesPal", url: "https://rulespal.com/leviathan-wilds-deepvale/rulebook" },
    { label: "Deepvale review — Board Game Quest", url: "https://www.boardgamequest.com/leviathan-wilds-deepvale-expansion-review/" },
  ],
});
