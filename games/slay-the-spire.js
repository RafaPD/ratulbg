BGWiki.register({
  id: "slay-the-spire",
  name: "Slay the Spire: The Board Game",
  subtitle: "Co-op deck-building roguelike",
  blurb: "Climb the Spire together: build your deck, pick your path, and beat each Act's boss. If anyone falls, everyone loses.",
  color: "#b8322a",
  players: "1–4",
  time: "45 min per Act",
  age: "12+",
  type: "Co-op",
  tags: ["Co-op"],
  weight: "Medium",
  publisher: "Contention Games",
  sections: {
    guide: `
# Goal
Beat the **Act III boss** (Act IV with all 3 keys). **Any player at 0 HP = everyone loses.**

# The climb
Move the boot up the map one room at a time: **Encounter · Elite · Event (?) · Campfire (rest 3 HP or upgrade) · Treasure (relic) · Merchant · Boss**.

# Combat round
**Players (simultaneous)**
1. Energy **3**, Block **0**, draw **5**.
2. **Roll the die once** — it sets all die-based enemy intents this round.
3. Play cards, potions, abilities in any order. Talk freely!
4. End: end-of-turn effects, discard hand (Retain stays; Ethereal exhausts).

**Enemies** — enemy block clears → rows act top-down, left→right, **boss last**. Enemies hit the player **in their row**.

# Targeting
You can target **any** enemy. "ALL enemies" hits one row **+ the boss**.

# Tokens (board-game values)
| Token | Effect | Max |
|---|---|---|
| Block | Prevents damage; resets each turn | 20 |
| Strength | +1 per hit | 8 |
| Vulnerable | Double next hit's damage, −1 token | 3 |
| Weak | −1 damage per hit, −1 token | 3 |
| Poison | Lose 1 HP per token at end of player turn | 30 total |
| Shiv | 1-damage attack, free to use | 5 |
| Miracle | +1 Energy | 5 |

Weak + Vulnerable on the same attack → **cancel**: neither applies, remove one of each.

# Rewards
Card (top 3 of your reward deck, pick 1) · gold · potions (max 3) · relics (elites/treasure) · boss relic + rare after bosses.
`,
    rules: `
# Components
4 player boards & minis (Ironclad, Silent, Defect, Watcher), Act maps, merchant board, HP board, die, boot meeple; encounter, elite, summon, event, status, daze, Neow's Blessing and boss decks per Act; 381 player cards; relics, boss relics, potions; tokens and cubes. Ascension cards start locked.

# Setup
1. Each player picks a character: board, mini, **starter deck**, **card rewards deck** and **rare rewards deck** (shuffle each).
2. On your board, cubes at Energy 3, Block 0, and HP at the highest printed value.
3. Prepare Act I decks (encounter, elite, event, relic, potion, boss relic, daze, status, curse). **Don't shuffle the summons deck.**
4. Pick a random Act I map; shuffle map tokens face-down onto matching dark/light spaces and flip them.
5. Random Act I boss face-down on the boss icon; boot meeple at the bottom.
6. **Neow's Blessing:** each player draws one, takes the red reward and chooses one of three blue options.
7. Solo: also gain gold and the **Loaded Die** solo relic.
8. Set up the first encounter (use the "1st Encounter!" cards).

New Act: swap in that Act's decks, new map and boss, everyone **heals to full**, reshuffle card reward decks (including skipped cards; rares aren't shuffled).

# Map rooms
- **Encounter:** each player draws an encounter for their row.
- **Elite:** draw one; elites take the bottom row; everyone gets the rewards.
- **Event:** one card; each player resolves their own choice. Yellow-bracketed options: each player picks one.
- **Campfire:** each player either **Rests** (heal 3) or **Smiths** (upgrade a card).
- **Treasure:** each player gains a relic.
- **Merchant:** 3 relics and 3 potions on the board; each player reveals 3 cards from their card deck; top-left relic is 1 gold cheaper; one card removal per player per visit.
- **Boss:** defeat it to finish the Act; everyone gets the rewards.

# Combat
## Layout
Each player has a row of enemies. Bosses aren't in a row: they count as present in every row and sit to the right. Enemies with a green summon bar put summons into play at combat start (random among same-named summons).

## Player turn (everyone at once)
1. **Start:** Energy to 3, Block to 0, draw 5 (no hand limit; reshuffle discard when needed). **Roll the die once** for the round (die-changing abilities first). Resolve start-of-turn / start-of-combat / die relic effects.
2. **Play:** cards, potions, abilities in any order. To play a card: pay its cost, choose targets, resolve top to bottom, then clean up (discard / Power in play / Exhaust pile). Triggers wait until the card finishes.
3. **End:** end-of-turn effects in any order, then discard your hand.

## Enemy turn
1. Enemy block is removed.
2. Enemies act from the top row, left to right; bosses (and "acts last" enemies) last.
3. Cube-pattern enemies slide their cube.

## Enemy intent patterns
- **Single:** same action every turn.
- **Die:** do the action next to this round's die result.
- **Cube:** cube starts at the top slot; each turn do the action beside it, then slide down; at the bottom it returns to the topmost red slot (gray actions don't repeat).
Bosses with modes (e.g., Guardian) only use the current mode's actions.

## Targeting
Players may target any enemy. Area effects hit every enemy in one row and always include the boss. Enemies attack the player in their row; enemy area effects hit all players.

## End of combat
When all enemies are dead (and no on-death summon pending): end-of-combat effects → rewards (encounter rewards from the enemy in the row where combat ended; elite/boss rewards to everyone) → powers, discard and exhaust piles back into your deck; status/daze cards return to their decks → reset Block/Energy, lose all tokens except gold, Defect loses Orbs, Watcher goes Neutral. Players may switch rows before the next fight.

# Keywords
- **Block:** prevents damage 1:1 (max 20). Doesn't stop "lose X HP".
- **Strength:** +1 damage per hit per token (max 8). Enemies can have it too.
- **Vulnerable** (max 3): each hit's damage is doubled (after Strength); then remove one token. Multi-hit attacks remove one token after the whole attack.
- **Weak** (max 3): each hit deals 1 less; the attacker then removes one token (one per attack).
- **Weak + Vulnerable together:** neither applies; remove one of each.
- **Multi-hit:** all hits on one target; Strength/Weak/Vulnerable apply to each.
- **Exhaust:** removed for the rest of combat. **Retain:** stays in hand. **Ethereal:** exhausts if still in hand at end of turn.
- **Daze:** put a Daze on top of your draw pile. **Status:** use only the effect matching the giving enemy's icon; goes to your discard. **Unplayable:** if forced to play, just discard.
- **Scry X:** look at top X, discard any, return the rest in order.
- **Energy:** max 6. X-cost cards can be played for 0.

## Character mechanics
- **Ironclad:** Strength and Exhaust synergies; highest HP.
- **Silent — Poison:** tokens on enemies; at end of the player turn, lose 1 HP per token (ignores Block; never decays). Max 30 across all enemies. **Shivs:** tokens (max 5) — each a separate 1-damage attack usable whenever you could play a card; they aren't cards. Out of tokens? Deal the damage immediately or skip.
- **Defect — Orbs:** Channel puts an Orb cube in an empty slot (yellow Lightning, blue Frost, purple Dark); if full, Evoke one first. Evoke removes a chosen Orb for its effect (slots aren't ordered). Lightning/Frost have end-of-turn effects.
- **Watcher — Miracles** (max 5): spend for +1 Energy any time (can exceed 6 if spent immediately). **Stances:** start Neutral; can't re-enter your current stance. Leaving **Calm** = +2 Energy. **Wrath** = +1 damage per hit, but take 1 damage at end of turn if still in Wrath.

# Rewards
Take them in any order, skip any; potions may be traded between players outside combat — nothing else can.
- **Card:** reveal top 3 of your reward deck, add 1 or skip (rest to the bottom). Golden Ticket adds the top rare to the choice.
- **Rare:** reveal 3 from the rare deck.
- **Potion:** max 3 (2 at Ascension 4).
- **Relic / Boss relic:** boss relics reveal one per player + 1 (3 solo); each player may take one.
- **Gold:** can pay for another player's purchase.
- **Remove / Upgrade / Transform** (Transform: remove a non-Curse card, add the top card of your reward deck).

# Act IV
Requires all three keys by the end of Act III: **Ruby** (everyone takes no action at one Campfire), **Sapphire** (everyone skips a relic at one treasure/merchant), **Emerald** (beat the Burning Elite). The Act IV map is on the boss card.

# Ascension
Unlock A1 by beating an Act II boss (Act III solo). Each level adds a modifier and includes all lower ones: 1 harder elites · 2 −1 max HP · 3 harder events · 4 potion limit 2 · 5 Ascender's Bane curse · 6 heal only 4 after bosses · 7 harder encounters · 8 removes cost 4 · 9 start damaged · 10 harder bosses · 11 harder Act IV · 12 harder elites · 13 double Act III boss.

# Winning, losing, saving
- **Win:** defeat the final boss you're playing to.
- **Lose:** the moment **any** player reaches 0 HP.
- **Optional — The Last Stand:** if a player dies in a boss fight, the others continue; if anyone survives, the Act counts as beaten but you can't go further.
- **Save:** between Acts, bag up each player's deck/relics/potions/gold and resume later.

# Variants
Daily Climb (two random modifiers) · Custom Run · Quick Start (begin in Act II+) · Sequential Turns (lane 1 first; die rolled once per round) · Choose Your Relic (party picks from one relic per player).
`,
    faq: `
# Can I attack an enemy in another player's row?
Yes, you can target any enemy. Only enemies attack within their own row.

# Is the die rolled for each player?
No — once per round, and that result drives every die-based enemy.

# Does Block stop "lose HP"?
No. Only damage can be blocked.

# What if I run out of a token (e.g., Poison tokens)?
The effect is ignored (Shivs can still be dealt as immediate damage).

# Summoner died — do the summons leave?
No, they stay in combat.

# Buffer vs multi-hit?
Buffer applies to each hit separately.

# Copies of cards (e.g., Burst, Double Tap)?
Copies cost nothing, use the original's X, and are affected separately by Vulnerable/Weak. Copies can't be copied, and only one multi-play effect applies to a card.

# Forced to play a card that can't be played (Clash, etc.)?
The effect is ignored and the card is discarded.

# Cards from other characters?
They work normally using their tokens (limits are shared). Gaining Orbs or Stances this way gives you the Prismatic Shard relic.

# Can we trade cards or gold?
Only potions can be traded (outside combat). Gold can pay for someone else's purchase.
`,
  },
  sources: [
    { label: "Rulebook transcription — RulesPal", url: "https://rulespal.com/slay-the-spire/rulebook" },
    { label: "Rulebook PDF (via RulesPal)", url: "https://www.rulespal.com/rulebooks/slay-the-spire.pdf" },
    { label: "Kickstarter page — Contention Games", url: "https://www.kickstarter.com/projects/contentiongames/slay-the-spire-the-board-game" },
  ],
});
