BGWiki.register({
  id: "death-may-die",
  name: "Cthulhu: Death May Die",
  subtitle: "Co-op episodic monster-bashing · Seasons 1–3",
  blurb: "Investigators go mad on purpose to get stronger, disrupt the ritual, then punch an Elder One to death.",
  color: "#2f6b5e",
  players: "1–5",
  time: "90–120 min",
  age: "14+",
  type: "Co-op",
  tags: ["Co-op"],
  weight: "Medium",
  designer: "Rob Daviau & Eric M. Lang",
  publisher: "CMON",
  expansionsOwned: ["Season 1", "Season 2", "Season 3"],
  aka: ["DMD", "Death May Die"],
  sections: {
    guide: `
# Goal
**Disrupt the ritual** (episode tasks) → the Elder One is summoned and becomes attackable → **defeat its Final Stage**.

# You lose if
- An investigator **dies or goes insane before** the Elder One is summoned, **or**
- **All** investigators die/go insane after it's summoned, **or**
- The **Progression** token reaches the end of the Summoning track.

# Your turn
**1. Take 3 actions** (repeats OK)
| Action | Effect |
|---|---|
| **Run** | Up to 3 spaces. Enemies in the space you leave **follow you**; leaving Fire = take Fire tokens |
| **Attack** | Roll vs an enemy in your space; each ★ = 1 wound |
| **Rest** | Only in a **safe** space (no enemies): heal 3 stress and/or wounds |
| **Trade** | Items/companions with investigators in your space |
| **Episode actions** | 2 special actions on the episode card |

**2. Draw a Mythos card** (resolve top to bottom).

**3. Investigate or fight**: safe space → draw a **Discovery**; otherwise **every enemy in your space attacks you**.

**4. End of turn**: effects → roll **Fire** → if 3 summon symbols in Mythos discard: Elder One advances (reshuffle) → summoning check → Elder One effects.

# Dice
3 black dice + green bonus dice. ★ success · Elder Sign (skills/cards) · **Tentacle = lose 1 sanity (every roll!)**.
**Reroll:** take 1 stress per die.

# Going insane is good
Each sanity **threshold** → trigger your **insanity** card, **level up a skill**, and some thresholds give a **permanent bonus die**.
`,
    rules: `
> [!NOTE]
> Base (Season 1) rules are summarised from the CMON rulebook. Season 2 and Season 3 rulebooks couldn't be read online — see the Expansions tab for what's known and check those boxes' books for new keywords.

# Overview
Each game combines an **Episode** (map, 8 episode Mythos cards, 15 Discovery cards, tokens, 2 special actions, ritual-disruption tasks) with an **Elder One** (figure, Stage cards, 8 Mythos cards, minions).

# Setup
1. Pick an Elder One: figure on the start of the Summoning track; its Stage cards in order face-up.
2. Pick an Episode: build its map. Shuffle its 8 Mythos cards with the Elder One's 8 → 16-card Mythos deck. Its 15 Discovery cards face-down.
3. Enemy figures and tokens per the episode and reference cards.
4. Each player: investigator board and figure; 6 tentacle markers — 3 on the first level of your skills, 3 at the left of the wound, stress and sanity tracks.
5. Deal each player 1 **Insanity** card face-up.
6. Random first player. **Solo:** control 2 investigators, alternating turns.

# Investigator board
- **Wounds:** reaching the skull = dead.
- **Stress:** take 1 stress to reroll 1 die (any number of times, until stress is maxed). At max stress you can't take more (some effects then wound you).
- **Sanity:** moves right as you lose it; reaching the end = insane (eliminated).
- **Skills:** a unique signature skill + two common skills, starting at level 1.

# Dice
Roll **3 black dice + bonus green dice**.
- **Success:** each = 1 wound in attacks (or counts toward a target number).
- **Elder Sign:** nothing unless a skill/card uses it.
- **Tentacle:** lose 1 sanity — on **any** roll (attacking, defending, anything). Green dice have no tentacles.
- **Blank:** nothing.
Order: apply successes, then other effects, then tentacles.

# Sanity and insanity
- Sanity thresholds are marked on the track. Sanity loss **stops** at the next threshold (excess ignored).
- Reaching a threshold: (a) your **Insanity** card's symptom activates (and again at each later threshold), (b) **level up one skill**, (c) on thresholds marked with a green die, gain a **permanent +1 bonus die**.
- Sanity can't be healed by Rest.

# Turn
## 1. Take 3 actions
- **Run:** move up to 3 spaces through passages (stairs/tunnel tokens connect matching spaces). **When you leave a space with enemies, all of them follow you.** Leaving a space with Fire: take 1 Fire token per Fire there.
- **Attack:** one enemy in your space; roll; each success = 1 wound. The Elder One can only be attacked after the ritual is disrupted.
- **Rest:** only in a safe space: heal up to 3 total stress and/or wounds.
- **Trade:** exchange Items and Companions (not Conditions) with investigators in your space.
- **Episode actions:** the 2 listed on the Episode card.

## 2. Draw a Mythos card
Resolve top to bottom, then discard face-up. Effects include Summoning symbols (counted at end of turn — keep visible), enemy movement (shortest path), and **Summon Enemies** at a coloured Gate (if figures remain).

## 3. Investigate or fight
- **Safe space** (no enemies): draw a Discovery card — choices, stress costs, items, companions, conditions.
- **Not safe:** each enemy in your space attacks you (your choice of order). Roll its listed dice for it: each success = 1 wound, each tentacle = 1 sanity. You may spend stress to reroll and use defensive skills.

## 4. End of turn (in order)
1. Your end-of-turn effects.
2. **Fire:** roll 1 die per Fire token on your board — success = wound, tentacle = sanity — then discard them.
3. **Check Mythos discard:** if it shows **3 Summoning symbols**, the Elder One advances 1 (or the Progression token, once summoned); resolve Stage/Episode advance effects; shuffle the discard back into the deck.
4. **Check summoning:** if the Elder One reached the first red space, **or** the ritual was disrupted this turn, it's summoned: reveal its next Stage card, resolve reveal effects, place the Progression token.
5. Elder One end-of-turn effects from visible Stages.

# The Elder One
- Until the ritual is disrupted it can't be damaged.
- Once on the map it attacks investigators who **end their turn in its space**, rolling the dice of all revealed Stages.
- Each Stage has its own health, a reveal effect, an ongoing effect and extra dice. Defeating a Stage reveals the next (excess wounds are lost; earlier Stage effects stay).
- Defeat the **Final Stage** to win (a win beats any simultaneous loss).

# Death
- Before the Elder One is summoned: any death or insanity = **immediate loss**.
- After: the others fight on; discard the fallen investigator's cards. If it happened on their turn, skip the rest of it except the Mythos-discard check.

# Enemies, Gates, Fire
3 Gates (red, yellow, blue) per map. No figure limit per space. A space with no enemies is **safe**. Fire tokens punish anyone who walks through them.

# Items, companions, conditions
From Discovery cards, slid under your board. Companions absorb wounds and are discarded when full. Conditions can't be traded.
`,
    faq: `
# Do enemies really follow me when I run?
Yes — all enemies in the space you leave come with you (keep them pinned with a tank!).

# Can I heal sanity?
Not by resting. Sanity loss is the engine for levelling up.

# Excess sanity loss past a threshold?
It stops at the threshold; the rest is ignored. Thresholds are safe stepping stones.

# Can I reroll the enemy's dice?
Yes, you roll for enemies and can spend stress to reroll their dice too.

# Can I attack the Elder One before the ritual is disrupted?
No, it can't be damaged until then.

# Two investigators die at once after summoning?
You only lose when **all** are gone (after summoning).

# Which boxes need a core?
Season 2 needs a core box (Season 1 or Fear of the Unknown) for tiles, tokens and rules. Season 3 is described by the community as standalone.
`,
    expansions: `
# Season 2
Adds new **Episodes**, **Elder Ones** and **investigators**; it uses the Season 1 core rules and components. New monsters spawn and activate through the Elder One / Episode Mythos cards like Season 1 monsters. Ritual disruption varies per episode: some episodes say to ignore remaining effects after disruption, others keep tokens active — follow each episode's text.

# Season 3
A further set of Episodes, Elder Ones and investigators with its own core components. New keywords and effects are defined in that box's rulebook and cards.

> [!TIP]
> Mixing seasons is supported: any Episode can be paired with any Elder One. Investigators from every season are compatible.
`,
  },
  sources: [
    { label: "Base rulebook transcription — RulesPal", url: "https://rulespal.com/cthulhu-death-may-die/rulebook" },
    { label: "Base rulebook PDF (via RulesPal)", url: "https://www.rulespal.com/rulebooks/cthulhu-death-may-die.pdf", note: "Text verified for key rules" },
    { label: "FAQ — RulesPal", url: "https://rulespal.com/cthulhu-death-may-die/faq" },
  ],
});
