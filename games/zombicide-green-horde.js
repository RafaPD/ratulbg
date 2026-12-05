BGWiki.register({
  id: "zombicide-green-horde",
  name: "Zombicide: Green Horde",
  subtitle: "Co-op medieval zombie-orc survival",
  blurb: "Survivors fight off waves of orc zombies with swords, spells, dragon fire and a trebuchet across outdoor quests.",
  color: "#4e8a2e",
  players: "1–6",
  time: "60–180 min",
  age: "14+",
  type: "Co-op",
  tags: ["Co-op"],
  weight: "Medium",
  publisher: "CMON (2018)",
  aka: ["Zombicide", "Green Horde"],
  sections: {
    guide: `
# Round
1. **Players** — each Survivor takes **3 actions** (4 at Yellow+).
2. **Zombies** — all **attack**, then the rest **move**; then **Spawn**.
3. **End** — remove Noise; pass the First Player token left.

# Survivor actions
| Action | Notes |
|---|---|
| **Move** 1 zone | +1 action per zombie in the zone you leave; entering a zombie zone ends the move |
| **Search** | Once per turn, in a building, no zombies |
| **Open door** | Needs a door-opening melee weapon (roll if it shows dice); first opening spawns the building |
| **Reorganize / Trade** | With one Survivor in your zone |
| **Melee / Ranged / Magic** | Roll dice ≥ Accuracy; each hit = Damage |
| **Enchantment**, **Objective**, **Make Noise**, **Do nothing** | |

# Combat essentials
- **Ranged/Magic target a zone**, priority: **Walker → Fatty/Abomination → Runner → Necromancer**.
- **Friendly fire:** ranged/magic misses hit Survivors in the target zone.
- Damage 2 kills Fatties; Abominations need **Damage 3** (Trebuchet boulder or **Dragon Fire**).

# Zombies
| Type | Damage to kill | XP | Notes |
|---|---|---|---|
| Walker | 1 | 1 | |
| Fatty | 2 | 1 | |
| Runner | 1 | 1 | 2 actions |
| Abomination | 3 | 5 | 3 wounds per attack, **ignores armor** |
| Necromancer | 1 | 1 | Runs to escape |

Each zombie attack always hits (see the dashboard/zombie card for wounds; Abominations deal 3).

Zombies move toward **visible Survivors**, else the **noisiest** zone.

# Danger levels
Blue 0–6 · **Yellow 7** (+1 action) · **Orange 19** · **Red 43**. Spawns use the **highest** Survivor's level.

# Lose
All Survivors dead, or a Necromancer escapes when there are already 6 spawn zones.
`,
    rules: `
> [!NOTE]
> Summarised from a transcription of the CMON rulebook plus a few community-sourced FAQ answers. Quest-specific rules always win.

# Setup
1. Choose a Quest; place tiles, doors, objectives and tokens as shown.
2. Players split the Survivors (1–6 each) — one team. Each Survivor: dashboard, ID card, coloured base, trackers. Danger at 0 (Blue), wounds at 0, first Skill marked.
3. Set aside **Starting Equipment** (grey backs: Spiked Bow, Norse Sword, Telekinetic Blast, 3 Short Swords) and **Vault** cards (blue backs: Bone Kukri, Bone Sword, Dwarven Axe, Lava Burst, Steel Bow, War Cleaver). Deal Starting Equipment as the team likes (at least one per Survivor).
4. Shuffle the Zombie and Equipment decks. Survivors on the starting zone(s). First Player token to whoever you like. Trebuchet reference card where everyone can see it.

# Game round
1. **Players' Phase** — first player activates each of their Survivors (any order), then the next player clockwise, etc.
2. **Zombies' Phase** — Activation (attack or move), then Spawn.
3. **End Phase** — remove all Noise tokens; pass the First Player token clockwise.

# Survivor actions
3 actions per turn (a 4th once at Yellow). Most can be repeated.
- **Move:** to an adjacent zone (never through walls or closed doors). Leaving a zone costs 1 extra action per zombie in it. Entering a zone with zombies ends that Move.
- **Search:** once per turn, in a building zone with no zombies: draw an Equipment card (keep or discard).
- **Open a door:** must have a door-opening melee weapon. If it shows a die symbol, roll that many dice; any die meeting Accuracy opens it (this isn't a Melee action — no Dual/Skill bonuses). Noisy equipment makes Noise. Opening a building for the first time spawns zombies in every dark zone of that building.
- **Reorganize/Trade:** 1 action to rearrange your inventory and/or trade with one Survivor in your zone (they reorganize for free; trades needn't be equal).
- **Melee / Ranged / Magic** (see Combat). **Enchantment:** cast an equipped enchantment (usually once per turn).
- **Take/activate an Objective** in your zone (usually 5 XP).
- **Make Noise:** place a Noise token. **Do nothing:** end your turn.

# Combat
- Roll the weapon's dice; each die ≥ Accuracy is a hit dealing the weapon's Damage to one target. **Dual** weapons (two identical with the Dual symbol, one in each hand) fire together for one action. Damage doesn't add up across hits; a hit too weak for the target does nothing.
- **Melee:** assign hits to zombies in your zone, any way you like. No friendly fire.
- **Ranged / Magic:** choose a target **zone** in range and line of sight (inside buildings: adjacent zones only; hedges block sight). Zombies in intervening zones are ignored. Hits are assigned by **targeting priority**: 1 Walker → 2 Fatty or Abomination (shooter chooses) → 3 Runner → 4 Necromancer; finish each group before the next.
- **Friendly fire:** each **miss** of a ranged/magic attack hits a Survivor in the target zone (never the shooter). Armor rolls apply.
- **Reload:** weapons like the Hand Crossbow need an action to reload; all reload free in the End Phase.

# Wounds and armor
- 3 wounds = eliminated (equipment discarded).
- **Armor:** roll one die per zombie attack; each die ≥ Armor value cancels one attack. **Abomination attacks and Dragon Fire ignore Armor.**
- **Shield:** gives an Armor roll even without armor; with armor, reroll the Armor dice once.

# Zombies' Phase
## Activation
Every zombie gets 1 action: **attacks first (all of them), then moves**.
- **Attack:** any zombie in a zone with a Survivor attacks — always hits. Every activated zombie joins in (**Feeding Frenzy**); players split the wounds among Survivors in the zone.
- **Move:** toward the zone with visible Survivors and the most Noise (each Survivor counts as 1 Noise). No Survivor visible → noisiest zone. Shortest path; locked doors still stop them.
- **Splitting:** if routes or targets tie, the group splits evenly (add zombies of the same type to even it up). Abominations and Necromancers never split.
- **Runners** take 2 actions (the second after everyone's first).

## Spawn
- For each active spawn zone (clockwise order), draw a Zombie card and read the line for the **highest Danger Level** among living Survivors.
- **Horde symbol:** also put 1 extra zombie of that type into **the Horde** (off-board). Necromancer cards add a Walker, a Fatty and a Runner to the Horde.
- **Enter the Horde!:** the whole Horde spawns in that zone, and the Spawn step ends.
- **Extra Activation** cards: zombies of that type activate again (not at Blue).

# Zombie types
| Type | Damage needed | XP | Notes |
|---|---|---|---|
| Walker | 1 | 1 | Basic |
| Fatty | 2 | 1 | Damage-1 hits do nothing |
| Runner | 1 | 1 | Two actions per activation |
| Abomination | 3 | 5 | Attacks ignore Armor; no core weapon has Damage 3 — use the Trebuchet boulder or Dragon Fire |
| Necromancer | 1 | 1 | Flees to escape (see below) |

# Necromancers
- Spawns with its own spawn token in its entry zone, then that token spawns normally right away.
- Every later Necromancer card gives all Necromancers an extra activation.
- With no Survivor in its zone, it moves toward the nearest active **escape** spawn zone (ignoring Survivors). If it activates there, it escapes: replace its token with a standard spawn token.
- **Lose:** a Necromancer escapes while there are already **6 spawn tokens** on the board.
- **Killing one:** remove one spawn zone of your choice (may be its own).

# Siege — the Trebuchet
- Siege engine, not an actor. **Move** it: 3 actions (you and it move 1 zone). Destroyed if placed in a waterhole.
- **Fire:** 3 actions; any zone at range 2+ or **the Horde** (as one zone); no line of sight needed; no Noise; not a combat action.
- **Ammo:** Scattershot 6 dice / 4+ / Damage 1 · Grapeshot 3 / 4+ / 2 · Boulder 1 / 4+ / 3. **Accuracy becomes 3+** if any Survivor has line of sight to the target zone. Targeting priority and friendly fire apply.

# Dragon Fire
1 action: discard **Dragon Bile** to place a bile pool at range 0–1 with line of sight. 1 action: discard a **Torch** to ignite a pool at range 0–1 → everything in that zone (actors and siege engines) is killed. No Noise; no effect in waterholes. The torch thrower gets the XP.

# Terrain
- **Barriers:** block movement, not sight. Zombies path around (or break through if no route).
- **Hedges:** block line of sight. A Survivor crossing into a zone no Survivor can see rolls a die — success spawns a Walker there.
- **Waterholes:** leaving into another waterhole or over a ledge costs Survivors +1 action; zombies can't cross ledges.

# Noise
Noisy weapons/spells/door openings make 1 Noise token per action (regardless of dice). Silent actions make none. Noise stays in its zone and is removed in the End Phase.

# Danger levels & skills
- **Blue 0–6** (starting skill) · **Yellow 7–18** (+1 action) · **Orange 19–42** (choose 1 of 2) · **Red 43+** (choose 1 of 3). Skills stack.
- **Ultrared (optional):** at Red, reset XP to 0 and keep climbing to earn the unchosen skills.

# 7+ Survivors
Add 1 Starting Equipment per extra Survivor; 1 extra spawn token per 2 extra Survivors; the Necromancer-escape loss threshold rises (7–8 Survivors: 7 tokens; 9–10: 8; 11–12: 9).

# Quests in the box
Q0 Evil Shrine · Q1 Dragon Bile · Q2 Orc Necromancers · Q3 Know Your Enemy · Q4 River of the Dead · Q5 Cleansing Flood · Q6 Siege Breakers · Q7 Fire in the Horde · Q8 Culling the Herd · Q9 Fallen Fortress · Q10 A New Home.
`,
    faq: `
# How much do Abominations hurt?
3 wounds per attack, and Armor can't stop it. (Older Black Plague values don't apply.)

# Trebuchet accuracy?
4+ normally; 3+ if any Survivor (not just the shooter) can see the target zone.

# Can zombies open doors?
No, unless a Quest says so.

# How do zombies split when routes tie?
Count distinct first zones on the equal shortest routes; split evenly among them (routes through the same first zone count once).

# Does opening a door count as a Melee action?
No — no Dual or skill melee bonuses; just roll the dice printed on the weapon.

# Can I shoot through a zone full of zombies?
Yes. Only the target zone matters.

# Does damage stack — two Damage-1 hits on a Fatty?
No. Each hit must be strong enough by itself.

# Do I get XP for killing a Survivor with friendly fire?
No.
`,
  },
  sources: [
    { label: "Rulebook transcription — RulesPal", url: "https://rulespal.com/zombicide-green-horde/rulebook" },
    { label: "FAQ — RulesPal", url: "https://rulespal.com/zombicide-green-horde/faq" },
    { label: "Rulebook PDF (via RulesPal)", url: "https://www.rulespal.com/rulebooks/zombicide-green-horde.pdf" },
  ],
});
