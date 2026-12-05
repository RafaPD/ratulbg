BGWiki.register({
  id: "arcs",
  name: "Arcs",
  subtitle: "Cole Wehrle's trick-taking space opera · Blighted Reach + Leaders & Lore",
  blurb: "Lead, surpass, copy or pivot with action cards, declare ambitions and fight for power across a collapsing Reach.",
  color: "#5b3fa0",
  players: "2–4",
  time: "60–120 min (campaign: 3 sessions)",
  age: "14+",
  type: "Competitive",
  tags: ["Competitive"],
  weight: "Heavy",
  designer: "Cole Wehrle",
  publisher: "Leder Games / Buried Giant Studios",
  expansionsOwned: ["The Blighted Reach", "Leaders & Lore"],
  sections: {
    guide: `
# Goal
First to **27 / 30 / 33 Power** (4p / 3p / 2p) at a chapter end, or most Power after **chapter 5**.

# A round (trick-like)
- **Lead** (initiative): play a card face-up → take actions = its **pips** in its suit. May **declare an ambition** (2–6 = that ambition; 7 any; 1 none).
- Others, clockwise:
  - **Surpass** — same suit, higher number → all pips.
  - **Copy** — any card face-down → **1** action of the lead suit.
  - **Pivot** — other suit face-up → **1** action of that suit.
- **Seize initiative** once per round: play an extra card face-down, or surpass with a **7**.
- Highest surpasser takes initiative (if nobody seized).

# Suits → actions
| Suit | Actions |
|---|---|
| Administration | Tax · Repair · Influence |
| Aggression | Battle · Move · Secure |
| Construction | Build · Repair |
| Mobilization | Move · Influence |

# Ambitions (scored at chapter end)
| Ambition | Most… |
|---|---|
| Tycoon | material + fuel |
| Tyrant | captives |
| Warlord | trophies |
| Keeper | relics |
| Empath | psionics |

# Prelude
Before your first pip: spend resources for extra actions (Material = Build/Repair, Fuel = Move, Weapon = Battle, Relic = Secure, Psionic = any lead-card action) and use Court cards.

# Control
More **fresh** ships than every rival = control. Ties = nobody.
`,
    rules: `
# Setup (base)
- **Action deck:** cards 2–6 of each suit; add the 1s and 7s with 4 players.
- **Court deck:** 6 Vox + 25 Guild cards; court row of 3 (2 players) or 4 (3–4 players).
- Draw a **setup card**: its marked clusters are out of play (markers on planets; the gate's path marker links neighbouring gates).
- In initiative order place starting pieces: system **A** (3 ships + city), **B** (3 ships + starport), **C** (2 ships; two C systems with 2 players). Gain resources matching your A and B planets.
- Deal 6 cards each. 2 players: the non-initiative player may mulligan once; out-of-play resources go on ambition boxes.

# Map and control
6 clusters of 3 planets + 1 gate. You **control** a system if you have more fresh (undamaged) ships than each rival; ties mean no control.

# Chapters and rounds
Up to 5 chapters. In each round every player with cards takes one turn, from the initiative holder clockwise. A chapter ends when everyone is out of cards or everyone with cards passes in a row.

# Turn
1. **Lead:** the initiative holder plays any card face-up; pips = actions of its suit.
2. **Declare (optional, lead only, before acting):** 2–6 declare the matching ambition; 7 declares any; 1 nothing. Take the highest available ambition marker for it and cover the led number with the zero marker. One declaration per card.
3. **Follow** (clockwise): **Surpass** (higher number, same suit, face-up: full pips) · **Copy** (any card face-down: 1 action of the led suit) · **Pivot** (other suit, face-up, any number: 1 action of that suit).
4. **Seize initiative** (not the holder; once per round): before your actions, play an extra card face-down (no actions from it) or surpass with a **7** (keeps its actions).
5. **Initiative:** if nobody seized, the highest surpassing card takes it; if nobody surpassed, the holder keeps it.
6. Discard played cards face-down.

# Prelude
From playing your card until you spend its first pip. Spend resources for extra actions: **Material** — Build or Repair; **Fuel** — Move; **Weapon** — add Battle; **Relic** — Secure; **Psionic** — any action on the lead card. Outraged resources can't be spent for Prelude actions (they still tax and score).

# Actions
- **Tax:** at a loyal city (or a rival city you control): gain its planet's resource. Taxing a rival city also **captures** one of their agents. Each city once per turn.
- **Build:** a building in an empty slot of a system with a loyal piece, or a ship at a loyal starport (one ship per starport per turn). Builds in systems controlled by others start damaged.
- **Move:** loyal ships to an adjacent system. From a loyal starport you may **catapult**: keep moving and dropping ships until you reach a gate controlled by someone else or any planet.
- **Repair:** one damaged loyal ship (stand it up) or building (flip it), anywhere.
- **Influence:** place an agent from your supply on any Court card.
- **Secure:** take a Court card where you have more loyal agents than each rival. Return your agents, capture rival agents there, resolve "When secured", refill the slot.
- **Battle:** choose a system with your ships and one rival there. Take dice per attacking ship (max 6 of each type, mix freely):
  - **Skirmish** (safe, low damage) · **Assault** (big damage, costs you) · **Raid** (steal resources/cards, may damage; allowed if the defender has buildings anywhere or you have none).
  - Resolve: self-hits on your ships → defender **intercept** (once per battle: 1 hit per fresh defending ship, attacker chooses which of their ships) → hits on defending ships, then buildings once no ships remain → raid keys (if attackers survive).
  - Fresh → damaged; damaged → destroyed. Destroyed enemy pieces become your **trophies**.
- **Destroying a city:** the owner suffers **Outrage** (discard matching resources and Guild cards; cover that resource's outrage slot) and you may **Ransack** (secure a Court card holding their agents, taking them as trophies).

# Ambitions
Tycoon (material + fuel), Tyrant (captives), Warlord (trophies), Keeper (relics), Empath (psionics). Each marker gives first- and second-place Power. You need at least one of the counted thing to score. Tie for first: all tied score second place. Tie for second: nobody scores second. Uncovered city bonus slots give +2 / +5 Power on ambitions you win outright.

# End of chapter
1. Score declared ambitions.
2. Return trophies if Warlord was scored, captives if Tyrant was; markers back to Available; flip the lowest-Power marker.
3. Game end check (27/30/33 Power or chapter 5). Ties: earliest in turn order.
4. Shuffle the action deck and deal 6 each.

# Fine print
No ships and no starport at the end of your turn → place 3 fresh ships at any gate. Unspecified ties → turn order. Card text beats the rules; "cannot" is absolute unless a card says "ignore".
`,
    faq: `
# Intercept — how does it work?
Once per battle the defender deals 1 hit per **fresh** defending ship. The attacker chooses which of their ships take them. Intercept never hits buildings.

# Does a tie in ships give control?
No. You need strictly more fresh ships than each rival.

# Copy vs Pivot?
Copy: face-down, any card, 1 action of the **led** suit. Pivot: face-up card of a **different** suit, 1 action of **that** suit.

# Can I declare an ambition when following?
No, only when leading.

# Tie for first in an ambition?
All tied players get the second-place reward; nobody else gets second.

# Taxing a rival city — do I need control?
Yes, you must control the system. You capture an agent even if no resource is gained.

# (Blighted Reach) Does the Empire control a system?
The Empire controls systems with a fresh imperial ship. A regent uses that control on their turn if they have a loyal piece there; the First Regent counts it for ambitions/missions/events.

# (Blighted Reach) Can a destiny C player win without finishing the final mission?
Yes — the final mission is an extra win path. Most total Power after Act III still wins otherwise.
`,
    expansions: `
# Leaders & Lore
(Included in the base box.) Replaces the standard start:
- Lay out **players + 1** Leader cards and Lore cards.
- In **reverse turn order** (counter-clockwise from the player right of initiative), each player takes one Leader and one Lore.
- Place starting pieces on the A/B/C spaces shown on your Leader and take its listed resources; resolve leader-specific setup in turn order.
- **Leaders** give a unique power and asymmetric start. **Lore** gives a persistent power (no guild icon, no raid cost, doesn't count for ambitions, can't be stolen).
- Optional: each player takes a second Lore.
> [!TIP]
> Play base + Leaders & Lore at least once before starting the Blighted Reach campaign.

# The Blighted Reach (campaign)
## Structure
Three **Acts** (I and II: 3 chapters each; III: 4 chapters). Don't end an Act early for Power. Each player follows a **Destiny** (A in Act I, B in Act II, C in Act III) with a **mission** track. Winner after Act III: **most total Power across all three Acts** (ties: A destiny over B over C, then turn order). A destiny-C **final mission** completed with its marker at 0 and ≥1 Power also wins.

## Act setup
No setup card. Court from the KD court deck (10 Guilds + 5 Lore), plus one random **edict** per player shuffled in; **Imperial Council** card leftmost. Roll the number die: 2 adjacent imperial regions with 1 imperial ship per system. Roll the event die: free cities on matching planets outside imperial regions. Damaged **Blight** in every system outside imperial regions. Each player picks one of two destiny cards secretly. Place 3 ships, a building and a resource on your starting planets. First Regent token to the initiative player.

## The Empire
Everyone starts as a **regent**; the **First Regent** commands the Empire and holds the **imperial fund**.
- **Law of presence:** a regent commands imperial ships only where they have a loyal piece.
- **Law of movement:** each imperial ship moved needs a loyal ship moving with it to the same place.
- **Law of enmity:** imperial ships stop regents damaging or taxing each other (renegades are exempt).
- A player can **leave the Empire** to become a **renegade** (at a summit).

## Events, Council and summits
- Event cards can't lead, copy or seize. At the end of each round the initiative holder may call a **summit**, then rolls the event and number dice: crisis symbol → **crises**; edict symbol → **edicts**. One event per round; a Council claim overrides it.
- **Imperial Council:** claim it (tuck under your played card). At round end: regents take the First Regent token and fund; renegades steal fund resources. Then choose crises or edicts.
- **Summits:** spend favours (rival agents on your destiny card) to force negotiations: cede rule, delegate authority, promise a favour, transfer values, invite into the Empire; or petition, leave or revive the Empire.

## Crises and Blight
- Order: blight crises → destiny crises → court crises. Undamaged Blight deals 3 hits, damaged 1 (imperial ships first, then players' ships).
- **Blight** needs 2 hits, is only hit by the ★ face in battle, doesn't defend, stops hyperjumps at its gate; destroyed Blight becomes a trophy.

## Edicts & policies
Resolve lowest number first. The First Regent reinforces or changes the policy: **Peace** (regents pay a relic/psychotech; imperial actions earn Power per open city slot), **Escalation** (material/fuel/weapon), **War** (trophy or captive; imperial actions give weapons). Can't pay → give an agent as a favour, or become a renegade. Fund resources are frozen.

## Free states and flagships
- **Free cities/starports:** whoever rules them can tax, build, hyperjump and repair there. Taxing a free city captures no agent.
- **Flagships** (from some destinies): your buildings move onto a 6-slot flagship board. Upgrades (Lifting Crane, Defence Panel, Vortex Engine, Control Panel, Grapple Beam, Hull) need matching planets; armour absorbs hits first.

## Interlude (after Acts I and II)
A score outcomes (failed missions lose Power) · B clear the court (keep the Council) · C return trophies, captives, frozen resources · D repair Blight; destroy damaged pieces and buildings in empty blighted systems · E initiative to most Power; everyone with >1 Power **halves it** (round in their favour) · F completers take one next-act destiny; failers return theirs and take two; pick secretly · G continue or save.
`,
  },
  sources: [
    { label: "Base rulebook transcription — RulesPal", url: "https://rulespal.com/arcs/rulebook" },
    { label: "Blighted Reach rulebook transcription — RulesPal", url: "https://rulespal.com/arcs-the-blighted-reach-expansion/rulebook" },
    { label: "FAQ index — RulesPal", url: "https://rulespal.com/arcs/faq" },
    { label: "Official resources — Buried Giant", url: "https://buriedgiant.com/resources" },
    { label: "Card library with rulings — Leder Games", url: "https://cards.ledergames.com" },
  ],
});
