BGWiki.register({
  id: "deep-rock-galactic",
  name: "Deep Rock Galactic: The Board Game",
  subtitle: "Co-op dungeon crawl · with Space Rig & Biome expansions",
  blurb: "Four dwarves mine, shoot and dig their way through Hoxxes IV, then race back to the drop pod. Rock and Stone!",
  color: "#c8861b",
  players: "1–4",
  time: "60–120 min",
  age: "14+",
  type: "Co-op",
  tags: ["Co-op"],
  weight: "Medium",
  publisher: "Mood Publishing",
  expansionsOwned: ["Space Rig", "Biome"],
  aka: ["DRG"],
  sections: {
    guide: `
# Goal
Complete the mission objectives, then get **every dwarf back to the drop pod**. Lose if **all dwarves are unconscious** at once, or the **swarm marker** must advance past its last space (if objectives are done and ≥1 dwarf is in the pod = modest success).

# Your turn
**Action phase — up to 3 actions** (any order, repeats OK):

| Action | Notes |
|---|---|
| **Move** up to 3 | Pass through dwarves/specials; can't end on them; no walls, stalagmites, creatures, deep pits |
| **Attack** | 1 ammo (even if you roll blanks); range + line of sight |
| **Pickaxe** | Roll white die: each pick = 1 chop → mine wall/mineral, hit adjacent creature, dig a 1-space cave, smash stalagmite |
| **Throw** | Throwable (one use); only walls block; blasts hit dwarves too |
| **Overclock secondary** | 1 gold, flip permanently (max ammo 5) |
| **Call supply pod** | 3 Nitra (or gold) |
| **Collect supplies** | Adjacent to pod |
| **Exchange** | Trade ammo/throwables/upgrades/R&S cards with adjacent dwarf |
| **Revive** | Adjacent unconscious dwarf stands with 1 health |

**Free:** Rock 'n' Stone cards (not mid-creature move/attack).

**Event phase:** draw **1 event card** (swarm card if triggered).

# Status
- **Knocked over:** first 2 actions to stand (1 if a friend helps). Can still be attacked.
- **Unconscious:** no actions, no event draw, **swarm +1** at your turn start.
- **Stunned:** 1 action next turn. **Webbed:** no move next turn.

# Creatures
Activate low → high number. Attack if a dwarf is in range, else move toward the nearest. **Reaction attacks:** allies in range/LOS fire once (ammo spent) when creatures spawn/move.
`,
    rules: `
> [!NOTE]
> Summarised from a transcription of the official rulebook (and five FAQ answers). Mood Publishing uploaded updated rulebooks to BoardGameGeek to fix clarity issues — prefer those if anything conflicts.

# Components (base)
Board/cave segments, 4 dwarves (Scout, Driller, Gunner, Engineer), 38 Glyphids and other creatures, sentry gun, BOSCO, resupply pod, M.U.L.E., drop pod, tunnel exits, 50 event cards, 13 swarm cards, 18 Rock 'n' Stone cards, 16 throwables, 9 supply pod cards, 9 secondary weapons, weapon upgrades, minerals (Morkite, gold, Nitra, Aquarqs), custom dice, ammo, health and damage cubes, status tokens (stunned, frozen, webbed).

# Setup
1. Build the mission from the mission book. Shuffle event, swarm, Rock 'n' Stone and supply-pod decks; shuffle throwables; secondary weapons face-up.
2. **Hazard level 1–5:** set the swarm marker accordingly. Hazard 4–5: +1 Grunt at each tunnel exit. Hazard 5: Grunts also deal 1 damage on [!].
3. Mission types: **Mining Expedition, Egg Hunt, Drone Retrieval, Elimination**. Mission 1 is the recommended first game.
4. Place face-down pickups on flare symbols; hidden caves get their pickups/upgrades when revealed.
5. **Each dwarf:** 5 primary ammo, a secondary weapon (standard side) with 3 ammo, 5 health, 1 Rock 'n' Stone card, 1 throwable, plus class gear — Engineer: sentry gun + platforms; Gunner: shield + 3 ziplines; Scout: 2 flares; Driller: 6 flame tokens.
6. Whoever shouts "Rock and Stone!" most convincingly starts.

# Turn
**Action phase (3 actions)** then **Event phase (draw 1 event)**.
- Stunned: 1 action. Knocked over: first 2 actions are spent standing. Unconscious: no actions, no event, advance the swarm marker 1 at the start of your turn. Dwarves in the pod after objectives are complete draw no events.

## Actions
- **Move:** up to 3 spaces. Through dwarves, special minis and tunnel exits but can't end there. Never into walls, stalagmites, creatures or deep pits.
- **Attack:** spend 1 ammo of that weapon (even if you roll blanks). Range and line of sight from any part of your space to any part of the target. LOS is blocked by creatures, standing dwarves, walls, flames and stalagmites — **not** by Grunts, lying dwarves, BOSCO, the pod or the sentry gun.
  - Assign the first die to the target; extra dice may go to it or to an adjacent in-range target in LOS. A double symbol must go to one target.
  - Each hit = 1 damage; **scare** = no damage (pushes). Stun/freeze only apply on a hit (even if resistance cancels damage).
  - **Resistance** icons cancel hits. Killing a Spitball Infector, Praetorian or Oppressor gives the active dwarf a Rock 'n' Stone card.
- **Pickaxe:** roll the white die; each pickaxe symbol is one chop, split as you like: mine an adjacent mineral (to the **shared** supply), farm a pickup, hit an adjacent creature (no ammo; resistance applies; doubles may split), dig an adjacent wall (place a single-space cave), destroy an adjacent stalagmite (roll the mineral die).
- **Throw:** throwables are one-shot; only walls block; only the target space must be in range; blasts hit dwarves too. A throwable that destroys a stalagmite gives no mineral roll.
- **Overclock secondary:** 1 action + 1 gold → flip permanently; max ammo 5 (no free refill).
- **Call supply pod:** 1 action + 3 Nitra (or gold equivalent): place on empty cave floor; draw a supply card.
- **Collect supplies:** adjacent to the pod; take what fits; empty pod is removed.
- **Exchange:** with an adjacent dwarf (even downed/unconscious): ammo, throwables, unattached upgrades, Rock 'n' Stone cards — never health.
- **Stand / help / revive:** stand yourself 2 actions; help an adjacent knocked-over dwarf 1 action; revive an adjacent unconscious dwarf 1 action (stands with 1 health).
- **Rock 'n' Stone cards:** free, any turn, except during a creature's move or attack.

## Minerals & pickups
- Morkite, gold, Nitra, Aquarqs go to the shared supply and can be spent immediately (each use is its own action). Aquarqs: one per dwarf, delivered to a mine head.
- **Alien eggs:** to the supply; then each revealed tunnel exit rolls 2 creature dice and spawns a Grunt per [!].
- **Loot bug:** +1 gold and roll the mineral die. **Red sugar:** heal up to 3 (rest stays). **Barley bulb:** draw a Rock 'n' Stone card. Apoca blooms/fossils: to the supply.

# Event phase & swarms
- Event types: mission-specific, optional (ignored if you're lying down), swarm threat (advance marker; reaching a creature symbol triggers a **swarm** — flip a swarm card, place creatures, activate all), spawning.
- **Spawning:** at the named exit, nearest the active dwarf (they break ties). Exit missing → nothing. Creature type out → a Grunt per missing creature; no Grunts → nothing more.
- **Reaction attacks:** allies in range and LOS may each fire once in turn order with single-action ranged weapons (ammo still spent).
- **Activation:** in ascending activation number. A creature attacks if a target is in range; otherwise it moves toward the nearest dwarf and stops once in range. Ties → the dwarf who most recently took a turn. Creatures can't jump pits (can enter them), can't enter the drop pod, can pass but not end on others.
- **Brood Nexus:** never moves; roll 2 dice, a Grunt per [!].

# Status tokens
- Stunned dwarf: 1 action on their next turn (token removed at the end of that turn).
- Webbed dwarf: no movement next turn.
- Frozen creature: takes double damage (resistance still applies), skips its next activation; frozen flyers die.
- Stunned creature: skips its next activation.

# Downed and unconscious
Knocked-over dwarves can play Rock 'n' Stone but not act; creatures still attack them. Unconscious dwarves are ignored by creatures.

# Extraction
When objectives are met, the drop pod returns: creatures and objects on its segment are crushed; dwarves there are moved beside it and knocked over. Dwarves inside can't be attacked but can shoot out. All conscious dwarves aboard = success.

# Classes
- **Scout (M-1000):** regular shot (1 action, range 6) or aimed shot (2 actions, range 8, 2 dice at one target). *Light-footed:* after each move, a free ranged/throwable attack or Flare Shot (ammo still paid; not with aimed shot). *Grappling hook:* cross creatures, stalagmites, pits (can't end there; not through walls/flames). *Flare Shot:* flare on any LOS space; ranged attacks against creatures on/next to it may reroll one die; returns at the start of your next turn.
- **Driller (Flamethrower):** fire haze (3 flame dice, range 3, dice may spill to adjacent spaces). *Flaming ground* (max twice/turn): 2 flame dice + up to 3 connected flame tokens that block creature movement and LOS (even flyers) until your next turn. *Drill move:* drill into an empty wall (not minerals) or stalagmite, leaving a 1-space cave — ends the move. *Drill attack:* melee ignoring pickaxe resistance.
- **Gunner (Minigun):** burst 3 bullet dice, range 5; immediately following bursts need no action (ammo each). *Zipline* (next to a pit): place in a straight line; crossing costs 1 move. *Shield:* own or adjacent space; protects dwarves on it and adjacent; creatures can't move in; returned at your next turn start, regained at the next supply pod/mission.
- **Engineer (Grenade launcher):** high-explosive — 3-space triangle within range 4, explosive die each; scare pushes 2. Armor-piercing — 2 dice, keep one, single target. *Sentry gun:* 1 action + 1 ammo to place/relocate; 1 health; range 3; free shot per creature per event/swarm phase. *Platform gun:* up to 3 platforms on pit spaces in LOS.

# Weapon upgrades
Attach to an empty slot: double one die's damage, ignore resistance, +1 range, reroll one die, stun on hit, bonus dice. Replacing discards the old one. Overclocking keeps upgrades.

# Solo — BOSCO
After your 3 actions BOSCO takes 2: move (flies), pickaxe (minerals need a dwarf to collect), machine gun (1 bullet die, range 3), rocket launcher (both actions, explosive die, range 4). BOSCO can't be attacked, has unlimited ammo, and can revive you from anywhere once (then is removed).

# Difficulty variants
*Constant critters* (remove 3 named events) · *Climactic ending* (swarm when the pod returns) · *Overwhelming odds* (swarm cards at the last marker space; empty swarm deck = failure).

# Deep Dive campaign
Missions back-to-back; carry over health, ammo, cards, throwables, overclocks and upgrades; only class tokens restock. Discard upgrades to fully heal or fully reload one weapon. Unspent gold → buy 1 health/1 ammo/throwable/R&S card each. Unconscious dwarves on a success start the next mission at 1 health. A failure ends the dive.

# Creature reference
| Creature | HP / Range / Move | Notes |
|---|---|---|
| Grunt | 1 / 1 / 3 | — |
| Web Spitter | 2 / 5 / 3 | Webs |
| Exploder | 1 / 1 / 3 | Explodes next to dwarf or sentry |
| Mactera Spawn | 2 / 3 / 3 | Flies; stun |
| Slasher | 2 / 1 / 3 | Knocks over |
| Brood Nexus | 5 / – / 0 | Spawns Grunts |
| Spitball Infector | 5 / 7 / 0 | Immobile |
| Praetorian | 6 / 2 / 3 | No resistance from behind |
| Oppressor | 7 / 1 / 3 | 2 tiles, smashes walls, no resistance from behind |
| Warden | 2 / 3 / 3 | Shields creatures within 3 (−2 dmg per attack) |
`,
    faq: `
# Does mining an egg spawn Grunts?
Yes — each revealed tunnel exit rolls 2 creature dice; one Grunt per [!].

# When is a stun removed?
At the end of the stunned dwarf's next turn (after its event phase). They still get 1 action that turn.

# How often does the sentry gun shoot?
Once per creature per event or swarm phase — a creature that spawns and then moves doesn't get shot twice.

# Scout's Light-footed: every move?
Yes, after each Move action — free ranged/throwable attack or Flare Shot (ammo still paid). Not with the aimed shot.

# Do minerals need an extra step before spending?
No, they're usable right away, but each *use* (e.g., calling a pod) is its own action.

# Can I split a double hit?
Weapon doubles must go to one target. Pickaxe doubles may be split.

# Do my throwables hurt teammates?
Yes, blasts hit dwarves too.

# Can I give health to a teammate?
No, only ammo, throwables, unattached upgrades and Rock 'n' Stone cards.

# Can the Driller drill into a wall with minerals?
No — only empty walls or stalagmites.
`,
    expansions: `
# Space Rig expansion
Adds **Assignments** (4-mission campaigns), gear upgrades, a reward track, challenge cards, beer cards, mission modifiers, achievements, small hidden caves with new pickups, and 3 new mission types (missions graded Novice / Experienced / Veteran).

## Assignment setup
Rig board out; shuffle mission cards, draw 2 keep 1; 2 challenge cards face-up; shuffle beer; shuffle the three gear-upgrade stacks (**pickaxe, armor, helmet HUD**) onto the memorial hall; trackers on their first spaces; draw the starting anomaly; each dwarf adds an upgrade board.

## Between missions (in order)
1. Reward track +1 (+1 more for a full success with all dwarves); grant unlocked rewards.
2. Discard challenge, beer, mission and modifier cards. Draw 2 new challenges and 2 missions (keep 1).
3. **Discard all minerals** in the shared supply.
4. Advance the assignment track; set new modifiers (from yellow on the reward track, add an extra anomaly).
5. Malt Star or unlocked beer → draw 2 beer, keep 1 (one active).
6. A failed mission is replayed (assignment doesn't advance; other steps still happen).
7. Character prep: keep your upgrade board and gear; discard weapon upgrades (except one permanent upgrade); pick a new secondary (standard side) and a primary; refill health and ammo.

## Rewards
Gear upgrade (from the top of a stack; same type replaces) · Rock 'n' Stone card · beer card · throwable · permanent weapon upgrade (one per dwarf carried between missions). No credits or shop — currency stays Nitra and gold.

## Mission modifiers
- **Anomalies (yellow):** Hard Stalagmites (2 hits; no drilling them) · Worthless Stalagmites · Fast Critters (Grunts +2 move) · More Bugs (+2 Grunts per exit at setup) · Tough Swarms (+1 Grunt per exit per swarm).
- **Warnings (red):** Hungry Grunts (2 attack dice) · Lethal Enemies (+1 damage) · Toxic Creatures (adjacent kills may hurt) · Hyperactive Creatures · **Low Oxygen** (4 oxygen; a 3rd action costs 1; empty = 1 damage; refill at pods).

## Gear upgrades
- **Pickaxe:** +1 pickaxe damage; R&S card for pickaxe kills; extra gold/Nitra; +1 move.
- **Armor:** stand up for 1 action; immune to web/stun/knockover; creatures roll 1 die vs you; heal fully at a pod once.
- **Helmet HUD:** extra throwables; second primary or secondary sharing ammo; +1 R&S card at start; overclock reloads the secondary.

## New pickups
Gold Bug (2 gold + mineral roll) · Abandoned Gear (1 of each ammo + 1 health) · Yeast Cone (2 R&S cards) · Malt Star (beer between missions, or 1 R&S card).

## New missions
- **On-Site Refining:** build pipes from pumpjacks to the refinery (1 action per segment group), activate pumps; crystals travel 2 segments/turn, may burst pipes or spawn Grunts; repair adjacent for 1 action. Three crystals → swarm, then to the pod.
- **Escort Duty:** the **Drilldozer** moves 1 space toward the Heartstone after each dwarf turn, carving a tunnel. 5 damage = failure; repair 1 per action. Then Ommoran event cards; expose the gem, pick it up, return to the pod.
- **Underground Deposits:** explosive damage on a deposit releases minerals onto accessible spaces (first 3 Aquarqs, rest gold).

# Biome expansion
Adds 4 biomes with terrain and hazards, new creatures, 4 alternative primary weapons, Salvage missions and 18 missions.

## General rules
Biome elements are immune to freeze and stun. Only the Scout and flyers cross them safely. Only miniature-represented elements block LOS. **Hypothermia** (frozen token from a mission event): costs 1 action each later turn until removed at an oasis pit.

## Biomes
- **Azure Weald:** glowing pillars block LOS/movement and prevent freeze/stun/web nearby; magic holes cost no movement.
- **Fungus Bogs:** poison spores (roll when a dwarf moves adjacent; [!] = 1 damage), sticky goo ends movement, exploding plants (chain within 2), Glyphid cocoons that hatch on "Hatching" events.
- **Magma Core:** hot rivers (roll a flame die on entry, 1 damage per flame), lava geysers erupt on adjacent figures.
- **Glacial Strata:** smooth ice (slide until you leave the patch), heavy snow ends movement, cryo bulbs (damage, freeze, hypothermia), oasis pits cure frost.

## Alternative primaries
Scout DRAK-25 plasma carbine (overheats, unjam action) · Gunner Hurricane rocket system (no LOS rockets, big area) · Engineer Shard Diffractor (laser at any distance) · Driller Corrosive Sludge Pump (lingering sludge damage).

## New creatures
Naedocyte Hatchlings & Breeder · Q'ronar Shellback (rams, knock-back) · Rammer · Glyphid Stingtail (hooks dwarves) · **Dreadnought** (15 HP, 3 spaces, max 1 damage per turn, immune to scare/freeze/stun, own event deck while present).

## Salvage Operation
Find 3 legs per Mini M.U.L.E. (pickaxe), attach them (1 action each), repair the pod with 6 pickaxe hits; afterward swarm cards replace event cards each turn. Only 3 dwarves fit the platform — success triggers when the 4th tries to board.
`,
  },
  sources: [
    { label: "Base rulebook transcription — RulesPal", url: "https://rulespal.com/deep-rock-galactic/rulebook" },
    { label: "FAQ — RulesPal", url: "https://rulespal.com/deep-rock-galactic/faq" },
    { label: "Space Rig rulebook transcription — RulesPal", url: "https://rulespal.com/deep-rock-galactic-space-rig-expansion/rulebook" },
    { label: "Biome rulebook transcription — RulesPal", url: "https://rulespal.com/deep-rock-galactic-biome-expansion/rulebook" },
    { label: "Updated official rulebook (BoardGameGeek file)", url: "https://boardgamegeek.com/filepage/247243/deep-rock-galactic-the-boardgame-rulebook-updated" },
  ],
});
