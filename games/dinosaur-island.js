BGWiki.register({
  id: "dinosaur-island",
  name: "Dinosaur Island",
  subtitle: "Build a dino theme park — and try not to feed the visitors to it",
  blurb: "Draft DNA dice, cook up dinosaurs, build attractions and keep security ahead of threat in a retro-90s park builder.",
  color: "#2f9a4b",
  players: "1–4",
  time: "90–120 min",
  age: "14+",
  type: "Competitive",
  tags: ["Competitive"],
  weight: "Medium-heavy",
  designer: "Jonathan Gilmour & Brian Lewis",
  publisher: "Pandasaurus Games",
  sections: {
    guide: `
# Goal
Most **VP**. The game ends at the end of the round when **only one objective** is left unclaimed.

# Round = 5 phases
**1. Research** — roll the dice pool onto the research center. Taking turns, place your **3 scientists** (one at a time): gain DNA (symbols × scientist level), raise cold storage, take a **dino recipe**, or pass (that scientist becomes a worker).

**2. Market** — 2 actions each in turn order: hire **specialist**, build **attraction**, buy **lab upgrade**, buy **DNA**, or pass (+$2).

**3. Workers** (simultaneous) — place workers on lab slots: refine DNA, **create dinosaurs**, raise **security**, upgrade paddocks, venture capital…

**4. Park**
1. Draw visitors = **excitement**; $1 per patron (hooligans pay 0).
2. Fill attractions & exhibits (hooligans first; 1 visitor per dinosaur in an exhibit).
3. **Threat vs security:** if threat > security, that many visitors get **eaten** (−1 VP each, patrons first).
4. Each patron inside scores **1 VP** (or $2 at food attractions).

**5. Cleanup** — lowest VP goes first next round; market slides; new recipes; workers & visitors return.

# Final scoring
Attraction VP · exhibits: VP × dinos (**empty exhibit −10**) · objectives · $5 = 1 VP.
`,
    rules: `
# Setup
1. Marketplace, research center and track board out; bank, dinosaurs, paddocks and modifiers as supply; all 80 visitors (70 patrons, 10 hooligans) in the bag.
2. **Dice pool:** 2 DNA dice per player + 1.
3. **Market:** shuffle specialists face-down; shuffle attractions and lab upgrades (remove "4+" tiles at 3 players, "3+" and "4+" at 2). Dino Research II and DNA Refinement II stacks face-up. Seed the $5/$4/$3/$2 rows with 1 attraction, 1 lab upgrade and 1 specialist each.
4. **Recipes:** 3 face-down stacks (large carnivore, small carnivore, herbivore), top of each flipped.
5. **Objectives:** pick the short, medium or long stack; reveal players + 1 cards.
6. **Plot twists:** reveal 2 (redraw a contradiction). They apply all game.
7. Each player: lab board, park board, 9 workers, 3 scientists, 5 corporation tokens, marker and limit cubes. 4 workers in your pool, 4 in supply, 1 on turn order. DNA limits: 4 for basic (blue, pink, purple), 2 for advanced (green, red, orange); start with 1 of each basic. One starting dinosaur in your starting paddock; excitement 1, VP 10, threat 1, security 1.
8. First player gets $15, each subsequent player $1 more.

# Phase 1 — Research
- The first player rolls the dice pool and places one die per slot of the research center.
- In turn order, place one scientist at a time (one per slot) until each player has placed 3:
  - **Research DNA:** DNA symbols on the die × scientist level, of that type, up to your cold storage. Rare faces (extra worker, paddock upgrade) need your level-3 scientist and aren't multiplied.
  - **Increase cold storage:** raise DNA limits by the scientist's level, split as you like.
  - **Procure a recipe:** each slot has a minimum scientist level. The recipe goes into your park (2 zones).
  - **Pass:** move a scientist to your worker pool for this round (you still take all 3 turns).
- The unclaimed die with the most threat pips goes to the holding area; its pips add to threat in the Park phase.

# Phase 2 — Market
Two actions each, in turn order (passing gives $2 and you still get your second action):
- **Hire a specialist:** pay the row cost; max 3 (hiring a 4th fires one).
- **Build an attraction:** its own cost + the row cost; place in an empty park zone.
- **Lab upgrade:** pay the row cost; place on a lab space (new upgrades fill empty spaces first, then may cover old ones).
- **Buy DNA:** pay $2–$5 per the marketplace, then discard one non-special item from that row.

# Phase 3 — Workers (simultaneous)
Assign workers from your pool to lab slots (usually one worker per slot per round unless marked unlimited).
- **DNA Refinement:** 2 basic DNA → 1 advanced of the listed type.
- **Dino Research:** spend the DNA on a recipe in your park to add a dinosaur to its paddock (needs room). **Excitement** rises by the recipe value (max 20); **threat** rises by the recipe's threat.
- **Security:** pay to raise security (above 10 costs $5 per level; use the +10 modifier).
- **Paddock upgrade:** pay to raise a paddock's capacity (max 4 dinosaurs).
- **Venture capital:** gain money.

# Phase 4 — Park
1. **Attract visitors:** draw visitors equal to your excitement. Gain $1 per patron, even if there's no room for them.
2. **Manage lines:** hooligans placed first. Attractions hold their listed visitors; exhibits hold one visitor per dinosaur. Leftovers wait at the entrance.
3. **Dinos on the loose:** threat (park threat + holding-area die pips) − security = visitors eaten (if positive). Patrons are eaten before hooligans; park visitors before the entrance line. Each eaten visitor returns to the bag and costs **1 VP** (VP can go negative).
4. **Score:** each patron at an attraction or exhibit scores 1 VP (food attractions: $2 instead if you prefer). Hooligans and the entrance line score nothing.

# Phase 5 — Cleanup
1. New turn order: lowest VP first (ties keep previous order).
2. Discard the $2 market row, slide items down a row, refill.
3. Flip new recipe tiles where needed.
4. Return workers and scientists; return all visitors to the bag.
5. Resolve end-of-round plot twists.

# Objectives
Meet an objective's requirement → claim it with a corporation token. Others who also meet it before the end of that phase may also claim it. Objectives pay 6–8 VP at game end.

# Game end and final scoring
When only one unclaimed objective remains, finish the round, then:
- Attractions: printed VP.
- Exhibits: VP × dinosaurs in the paddock; **an empty exhibit is −10 VP**.
- Objectives at face value.
- $5 = 1 VP. Ties → most money.

# Solo
5 DNA dice; 22 patrons + 3 hooligans in the bag. Draw 10 solo objectives, keep 7 face-up; the rest form the AI deck that removes market/research items each round. Eaten patrons leave the game. Score objectives by round (10/10/7/5/3/2/1); if none scored in a round, discard one objective. 7 rounds; +10 VP if you never discarded an objective.

# Variants
*Predictable Systems* — no plot twists. *Chaos Threat Theory* — reroll the holding-area die in the Park phase.
`,
    faq: `
# Does passing in Research waste a scientist?
No — it becomes an extra worker for this round, and you still take all three research turns.

# Do I get $1 for a patron with no space?
Yes. Every patron drawn pays $1. Hooligans pay nothing.

# How many visitors does an exhibit hold?
One per dinosaur in that paddock.

# Who gets eaten first?
Patrons before hooligans; park visitors before those waiting at the entrance.

# Is an empty exhibit really −10?
Yes, at game end. Don't buy recipes you won't fill.

# Excitement and threat — when do they change?
Immediately when a dinosaur is created.

# Passing in the Market
Gives $2 and you still get your second action.
`,
  },
  sources: [
    { label: "Rulebook transcription — RulesPal", url: "https://rulespal.com/dinosaur-island/rulebook" },
    { label: "Rulebook PDF (via RulesPal)", url: "https://www.rulespal.com/rulebooks/dinosaur-island.pdf" },
    { label: "Rulebook files — 1jour-1jeu", url: "https://en.1jour-1jeu.com/table-game/2019-dinosaur-island/files" },
  ],
});
