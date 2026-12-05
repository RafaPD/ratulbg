BGWiki.register({
  id: "elder-scrolls-betrayal",
  name: "The Elder Scrolls: Betrayal of the Second Era",
  subtitle: "Co-op campaign adventure in Tamriel · with the Chef class",
  blurb: "Build an adventurer from race, class and skill-line dice, take guild quests across a province, and survive dice-driven battles.",
  color: "#7d6a43",
  players: "1–4",
  time: "2–3 h per session (3-session campaign)",
  age: "14+",
  type: "Co-op",
  tags: ["Co-op"],
  weight: "Heavy",
  publisher: "Chip Theory Games",
  expansionsOwned: ["Chef Class"],
  aka: ["Elder Scrolls", "TES", "Betrayal of the Second Era"],
  sections: {
    guide: `
# Campaign at a glance
**3 sessions:** two guild-quest sessions + an **endgame**. Finish each guild quest within **12 days** or the campaign is lost (one **Guild Assist** per campaign can rescue you).

# A day (5 phases)
1. **New Day** — advance the Day dial.
2. **Overland** — move the party up to **3 hexes** (extra hexes cost light fatigue). Trigger **one** encounter: quest → town → landmark.
3. **Encounter** — peaceful, or a **battle** (Clash / Delve / Dungeon).
4. **Reward** — XP dial up; everyone gains XP; buy advancements (max 3 saved XP).
5. **End of Day** — province effect, then **Adventurers Rest** (heal/recover by difficulty).

# Town (2 actions each)
Shop · Trainer (new skill lines) · **Inn** (full heal & recovery) · Quest board (side quests) · Guild kiosk · Town square · Alchemy station (refresh a potion).

# Battle round
Adventurers (clockwise) → companions → enemies (highest level first) → end of round. After round 5 every round is a **fatigue round** (overfatigue + true damage).

# Your battle turn
**Recovery:** clear dice from the left of your cooldown track = your **Cooldown** stat. Then:
- **Move** up to Stamina hexes (move before *or* after an engage, not both)
- **Engage:** pick a **battle form**, roll skill dice (limited by Stamina/Magicka) → results. Extra engages cost light fatigue.
- **Class ability** (spend **tenacity**)
- **Explore** (delves only)

# Remember
- Used dice go to the **cooldown track** (13 slots). Full track = trouble.
- **Tenacity** only comes from **engage** rolls.
- Inventory: 8 items, 4 **ready**.
`,
    rules: `
> [!NOTE]
> Summarised from a transcription of the official rulebook. Race stats, class abilities, skill lines and item text are on their components. Precedence: errata > component text > province gazetteer > rulebook.

# Setup
- Choose a province (Black Marsh recommended first). Sort enemy chips into level bags (1/5 and 10/20); two-letter codes restrict enemies to provinces.
- Build the **Peaceful** and **Conflict** overland decks (4 general + 8 province cards each), the **Delve** deck, and shuffle the Common and Legendary item decks and the Side Quest deck.
- XP dial usually starts at 2. First session: draw 3 Guild cards, keep 1 (gives a Guild Kiosk town action).

# Adventurer creation
- **Race sheet & chip** (double-sided — two players can share a race): base **Health** plus HP chips; **Stamina** and **Magicka** tokens. Stamina limits movement, explore range, engage range and dice rolled; Magicka limits magic-form range and dice. Magicka may be untrained.
- **Combat** skill line with the race's Combat dice, plus one **starting skill line** with two level-1 dice (Bow, Destruction Staff, One Hand and Shield, or Two Handed recommended).
- Pegs: battle form, **cooldown stat**, tenacity, saved XP.
- **Class** (novice side up) — permanent for the campaign.

## Jailbreak introduction (recommended)
A small clash where each adventurer faces a level-1 enemy. Achievements in the fight unlock class pairs to choose from, e.g. High Elf Bandit → Arcanist/Sorcerer · Argonian Bandit → Acrobat/Scout · Skeever Pup → Nightblade/Warden · Skeleton → Necromancer/Spellsword · Spriggan → Pilgrim/Templar · succeed at a cache lockpick → Burglar/Rogue · escape first → Bard/Ranger · first turn → Dragonknight · last turn → Healer · first hit at range 2+ → Archer · first hit at range 1 → Knight.

# Adventurer mat
- **Skill dice** in lines; constellations Mage (blue), Thief (yellow), Warrior (red). Each line can be trained once.
- **Cooldown track:** 13 slots. Exhausted skill dice, light fatigue, overfatigue and status dice go here. If full: skill dice become drained, fatigue/status return, and the rightmost non-overfatigue die becomes overfatigue.
- **Cooldown stat:** dice removed from the track each turn (Recovery).
- **Active slots:** up to 4 dice with ongoing effects.
- **Tenacity:** gained when an engage roll shows the tenacity face (exhaust that die, +1). Spent on class abilities.
- **Inventory:** 8 items; up to 4 **ready** (usable in battle).

# The day
## 1. New Day
Advance the Day dial. A guild quest must finish by day 12.
## 2. Overland
Base move 3 hexes; each extra hex costs 1 light fatigue (overfatigue if none), up to +3, and you must stop if anyone's cooldown track is full. Trigger at most one encounter, in priority: quest encounter → town → landmark (peaceful card / conflict card / unstable die).
## 3. Encounter
Peaceful outcomes resolve automatically unless noted; battles go to the battle map. Success = at least one adventurer standing and the objective done.
- **Social checks:** roll Speech (or listed) dice, add tenacity, compare to difficulty. One attempt; failure still gives the base outcome.
## 4. Reward
- Raise the XP dial by the encounter's XP; each adventurer gains that much saved XP.
- **Untrain** freely (no refund) to make room — not Health, Stamina or Combat.
- **Advancements:** add stat tokens/skill dice (cost by slot), raise Cooldown (XP = new value), buy temporary tenacity (1 XP), promote your class to **Master** when its requirement is met.
- Saved XP above 3 converts to tenacity.
## 5. End of Day
Province effect, discard/cycle cards, then **Adventurers Rest** by difficulty: Apprentice — remove 2 cooldown dice and heal 2; Adept — 1 and 1; Expert — 1 and 1 and discard an item. Trade and rearrange items.

# Towns
Resolve the town effect, reveal the shop and trainer, complete eligible side quests, then each adventurer takes up to **2 town actions**: **Shop** (take one revealed item), **Trainer** (add skill lines), **Inn** (full heal; clear fatigue/overfatigue/status; recover dice), **Quest Board** (draw 2 side quests, accept 1), **Guild Kiosk**, **Town Square** (once per encounter), **Alchemy Station** (refresh an expended item). Towns can close.

# Quests
- **Guild quest:** one at a time, lettered steps A, B, C… Don't read ahead. Failing a step or day 12 = session and campaign lost. The epilogue grants a major keyword.
- **Side quests:** up to 4 active (shared); discarded at session end.

# Battles
## Modes
**Clash** (one tile), **Delve** (explore tile by tile), **Dungeon** (gazetteer map).
## Enemy pool
**EP = party XP × number of adventurers.** Draw enemies, subtracting their level, until the pool can't afford more. Final quest steps use the end-of-session table.
## Setup
Tiles → caches → enemies (clash/dungeon) → adventurers on the entrance (placement order = turn order; set battle form and ready items) → companions. Round counter at 1.
## Round
1. Start of round (after round 5, every round is a **fatigue round**: each adventurer gains an overfatigue die then takes true damage equal to their overfatigue).
2. Adventurer turns (clockwise) → 3. companions → 4. enemies (quest units first, then highest level) → 5. end of round (retreat / end checks).

## Adventurer turn
- **Recovery:** remove dice from the left of your cooldown track equal to your Cooldown stat.
- **Move:** up to Stamina hexes. A second Move only if you don't engage. Move before or after an engage, not both. Can't move and explore in one turn.
- **Engage:** (extra engages after the first cost 1 light fatigue, 2 on Expert) choose a **battle form** — Light Weapon (adjacent), Heavy Weapon (adjacent), Defensive (prevent damage with Combat dice), Ranged (up to Stamina range), Magic (up to Magicka range; no Combat dice) — declare a target in sight and range, gather dice (limited by Stamina/Magicka), choose weapon ability, roll, resolve results in any order.
- **Class ability:** spend tenacity (once per turn each unless enduring).
- **Explore** (delve): once per turn, an explorable hex in sight within Stamina range.

## Damage
Each unit's damage is prevented point by point by its Defense; **true damage** can't be prevented and ignores bonus HP. A unit at 0 HP is defeated. A defeated adventurer is revived when healed above 0.

## Enemy turn
Move up to 2 hexes only if nothing is targetable; engage up to its Targets value using its **priority** (strongest/weakest by HP; ties chosen by the party), roll its Combat dice once and apply the total to each target.

## Caches and lockpicking
Entering a cache hex triggers a lockpick check: the next item card's back shows the number of attempts and a digit code. Roll 3d6, then you may spend 1 light fatigue per pip to adjust dice (no wrapping); match all digits to succeed. Later attempts may keep dice. Success → take the item; failure → discard the chip and cycle the card. **Traps** (delve cards) force a lockpick check before anything else in that hex.

## Delves
Draw a matching tile when exploring; place caches and enemies (from the tile's EP) farthest from the explored hex. **Skyshards** (usually 3) — Survey: collect them all; Uncover: collect them all then retreat.

## Ending a battle
At round end if the objective is met, the party retreated (= failure unless Uncover after collecting skyshards), or everyone is down. Full-party defeat: the party moves to the nearest town; Reward still resolves (without success rewards).

# Guild Assist (once per campaign, not in the endgame)
At the end of a battle round or during Adventurers Rest: everyone fully heals and recovers, draws a common and a legendary item; in battle you may reset the round counter and redeploy. Replaces that session's major keyword.

# Between sessions
Keep cooldown stat, saved XP and your class side. Discard fatigue/status dice, expended and HP-chip items, and reset tenacity to 0.
`,
    faq: `
# Can I move, engage, then move again?
No. Move before or after an engage — not both. A second Move is only allowed if you don't engage at all.

# Where does tenacity come from?
Only engage rolls (tenacity face). Social checks and other rolls don't give it.

# What happens after round 5?
Every round is a fatigue round: gain an overfatigue die, then take true damage equal to your overfatigue.

# Rounding?
Down, unless stated.

# Two interrupts at once?
The party decides the order.

# Enemies removed by an ability (not defeated)?
They go back into their bag, not the defeated pile.

# Expert rest — do I discard an item?
Yes, Expert's Adventurers Rest requires discarding an item (consumables can be used first). The full-party-defeat text is slightly different — follow the Rest rule unless the book says otherwise.

# Lockpicking — do I keep failed digits?
You may keep dice between attempts, but failing the last attempt loses everything.
`,
    expansions: `
# Chef Class
A class pack with a Chef class sheet, a legendary food and food-themed side quests.

## Chef class sheet
- **Novice upgrade:** you may start a battle with expended food in your ready slots; when you would refresh a potion, you may refresh an expended food instead.
- **Master upgrade:** when you would refresh a potion, you may refresh **2** expended food instead.
- **Connoisseur** (1, interrupt): when you'd gain an item from lockpicking a cache, draw items until you hit a food; gain that instead, then shuffle.
- **Gourmand** (interrupt): when you'd discard an unexpended food, you may expend it instead.
- **Forager** (2, interrupt): in a town encounter, discard one shop item and replace it with the top food of the item deck, then gain it.
- **Recipe Book** (2): discard a food to deal 1 true damage to an adjacent enemy (2 if the item type matches a damaged icon).
- **Brewer** (3, enduring): after resolving a food effect, gain 1 bonus HP, heal 1, or remove up to 2 light fatigue.
- **Master Provisioner** (4): resolve an unexpended food's effect without discarding it.

> [!WARN]
> Parts of the Master face text were illegible in the online source — check your physical card.

## Legendary food — Frosted Brains
Discard to heal 4 HP and gain +4 Magicka for the rest of your turn.

## Side quest — Myriad Realms of Flavor (SQ-CH-08)
Put 5 food from the item deck under the card. Before each town or peaceful encounter, draw one at random; everyone rolls a d6; the highest (rerolling ties) resolves the food and gains an overfatigue. When all 5 are gone, the quest completes: each adventurer chooses 5 tenacity, 1 bonus XP or +1 Health star (if everyone forgoes, gain the minor keyword "Dark Blessing").
`,
  },
  sources: [
    { label: "Rulebook transcription — RulesPal", url: "https://rulespal.com/the-elder-scrolls-betrayal-of-the-second-era/rulebook" },
    { label: "Chef Class transcription — RulesPal", url: "https://rulespal.com/the-elder-scrolls-betrayal-of-the-second-era-chef-class/rulebook" },
    { label: "Interactive rules — Dized", url: "https://rules.dized.com/game/uA1IUAmrROyhokhzHGBvTg/ILMaBhweRjatbyMzuK7N2w/introduction" },
    { label: "Support / errata — Chip Theory Games", url: "https://chiptheorygames.com/support" },
  ],
});
