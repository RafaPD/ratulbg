BGWiki.register({
  id: "nippon-zaibatsu",
  name: "Nippon: Zaibatsu",
  subtitle: "Meiji-era industrial conglomerates (reimplementation of Nippon)",
  blurb: "Take workers, build and run factories, ship goods to regions for influence — and time your consolidations.",
  color: "#b23a48",
  players: "1–4",
  time: "60–120 min",
  age: "14+",
  type: "Competitive",
  tags: ["Competitive"],
  weight: "Heavy",
  designer: "Nuno Bizarro Sentieiro & Paulo Soledade",
  publisher: "CrowD Games (2026)",
  aka: ["Nippon", "Zaibatsu"],
  sections: {
    guide: `
> [!WARN]
> The Zaibatsu rulebook PDF was too large to read online, so this page uses the **original Nippon** rules as the backbone, with known Zaibatsu changes flagged. Double-check costs against your rulebook and player aid.

# Goal
Most **VP** after the **3rd scoring**. Points from regional influence majorities, ships, contracts, rewards and end-game achievements.

# Your turn — do ONE
- **Take a worker** from an action slot and do that action (only if you can complete it). Board holds **6 workers** max.
- **Consolidate** (mandatory once you have 6 workers).

# Actions (1–3 times each)
| Action | Idea |
|---|---|
| Invest | Build a factory (needs knowledge level; blueprints cover shortfall) |
| Machinery | Add/upgrade +1/+2 machines on factories |
| Produce | Run factories: pay coal → goods cubes |
| Knowledge / Mines | Raise knowledge or coal track |
| Trains / Ships | Place on map regions (different regions per action) |
| Export | Fulfil a contract with goods |
| Local market | Spend goods → place influence tiles in one region |

# Consolidate
1. **Budget:** lose leftover money & coal, take new income from your tracks.
2. **Emperor's Reward** (if 3+ workers): take a reward tile up to your rightmost worker's level.
3. **Workforce:** pay per **different worker colour**; return workers.

# Scoring (×3)
Each region: influence tiles + trains (only with an influence tile there) vs. other players and the "overseas" dummy. Top 3 score; ships pay their VP to the top two.
`,
    rules: `
> [!WARN]
> Backbone = original **Nippon** rules (verified source). Zaibatsu-specific points come from a review and are marked *(Zaibatsu)*. Treat the latter as unverified until checked against your rulebook.

# Overview
Players run zaibatsu in Meiji-era Japan: build factories, run them to produce goods, export to contracts or supply local markets for influence in four regions. Three scorings; the game ends after the third.

# Setup (original Nippon)
1. Each player picks a colour: 8 contracts (face-up), a value-1 blueprint, 10 influence tiles (values 1–7).
2. Random first player; VP markers at 10/11/12/13 in turn order.
3. Player board: starting money and 2 cubes in the budget area, ships and trains on their starting side, level markers at coal 2, money 12, knowledge 1.
4. Factories sorted by good (6 goods) blueprint-side up; reward tiles in stacks by level; random city tiles on city slots.
5. All 48 workers (6 colours) in the bag; 3 on each action slot and 3 on each worker row.
6. Machinery, blueprints, cubes, money as general supply.

# Turn
Clockwise. Either **take one worker** (from an action slot, then perform that action fully — you may only take it if you can complete it; choose one if the slot shows two) **or consolidate**.
- Your board holds up to 6 workers; after placing the 6th, you must consolidate next turn.
- **Anytime:** discard blueprints worth 3 to raise money, coal or knowledge by 1 step.
- **Refill:** if the slot you took from is empty, refill it from the uppermost non-empty worker row. When no row can refill: top up all action slots to 3 from the bag, refill rows from the top, and **move the scoring marker 1 step**. That's what drives the game clock.

# Actions
- **Invest (build a factory):** pay the cost, take any factory (no two of the same good). Knowledge is a **requirement**, not a cost: level 1 needs 2, level 2 needs 4, level 3 needs 6; blueprints can cover a shortfall. *(Zaibatsu: an R&D track sets factory level.)*
- **Machinery (1–3):** install +1 machines on empty slots or upgrade +1 → +2. Must improve existing factories if possible; otherwise buy machines into supply for your next factory.
- **Produce (run 1–3 factories):** pay the coal shown, add 1 goods cube to that factory's storage plus its machinery bonus, up to storage capacity. Each factory once per turn.
- **Knowledge / Mines (1–3 steps):** escalating cost; raise knowledge or coal.
- **Trains / Ships (1–3):** take tiles from your board left to right, place on empty train/ship slots on the map; multiple in one action go to **different regions**. Revealing a whole column may bump your money track. *(Zaibatsu: trains/ships can be paid partly with steel.)*
- **Export (fulfil 1–3 contracts):** discard the exact goods from storage in one go, gain the bonus (money or VP) and any money-track bump, flip the contract.
- **Local market (1–3 influence tiles, one region):** discard 1–3 cubes of one good matching a city, place an influence tile of suitable value next to that city (empty slot, or one with a lower-value tile — which returns to its owner), and immediately take the region bonus (money, coal, blueprints or VP).

# Consolidate
1. **Budget:** discard leftover money and coal, then take money and coal equal to your track levels.
2. **Emperor's Reward:** with at least 3 workers, take a reward tile no higher than your rightmost occupied worker slot; take its bonus and place it VP-side up on an achievement space. No suitable tile → take a 2× multiplier (if any).
3. **Workforce:** pay per **different colour** of worker on your board (lose VP per colour you can't pay). Return all workers to the bag.
*(Zaibatsu: consolidation unlocks marker tiles that drive end-game scoring; worker colour may also affect income.)*

# Scoring
Triggered by the scoring marker reaching scoring symbols; when it hits the gold slot, everyone gets exactly 3 more turns before the third scoring.
- **Each region:** each player's strength = their influence tile values + their trains there (trains count only if they have at least one influence tile there). "Overseas companies" act as an extra player with strength equal to the empty influence slots' values. Top three positions score per the board; ties split rounded down.
- **Ships:** players 1st and 2nd in a region also score the VP on their ships there.
- **Final:** achievement spaces (with multipliers), minus penalties. Tie → player who took the last turn, then closest counter-clockwise.

# Solo *(Zaibatsu)*
An automa with three difficulty levels; beat-your-score framing. See the rulebook.

# Optional modules *(Zaibatsu)*
Shared objective board, late-game factories, private contracts, Iwakura mission ships for overseas trade.
`,
    faq: `
# Is knowledge spent when I build?
No — it's a requirement. Only blueprints used to cover a shortfall are spent.

# Can I run the same factory twice in one turn?
No. And it can't run without free storage.

# Can I take a worker if I can't fully do the action?
No — you must be able to complete it.

# Do trains help if I have no influence tile in that region?
No. Trains only add strength where you have at least one influence tile.

# What happens to an influence tile I cover?
Placing a higher tile over a lower one returns the lower tile to its owner (could be you).

# When does the game clock advance?
Only when a slot can't be refilled from worker rows — then the scoring marker moves one step.
`,
  },
  sources: [
    { label: "Zaibatsu Kickstarter rulebook (PDF, large)", url: "https://igromaster.by/content/Pravila_igr/Nippon_Zaibatsu_Rulebook_Kickstarter_EN.pdf", note: "Not readable online — check this first" },
    { label: "Original Nippon rules — UltraBoardGames", url: "https://ultraboardgames.com/nippon/game-rules.php" },
    { label: "Nippon: Zaibatsu review — Punchboard", url: "https://punchboard.co.uk/nippon-zaibatsu-board-game-review/" },
    { label: "Original Nippon rulebook (PDF)", url: "https://www.tesera.ru/images/items/639363/Nippon_rulesENGlow.pdf" },
  ],
});
