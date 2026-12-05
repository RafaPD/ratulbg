BGWiki.register({
  id: "pandemic",
  name: "Pandemic",
  subtitle: "Matt Leacock's co-op classic",
  blurb: "Fly around the world treating diseases and building cures before outbreaks and epidemics overwhelm humanity.",
  color: "#2a7ab8",
  players: "2–4",
  time: "45 min",
  age: "8+",
  type: "Co-op",
  tags: ["Co-op"],
  weight: "Medium-light",
  designer: "Matt Leacock",
  publisher: "Z-Man Games",
  sections: {
    guide: `
# Goal
Discover **cures for all 4 diseases**. Lose if **8 outbreaks**, a disease runs out of **cubes**, or the **player deck** runs out.

# Your turn
**1. Four actions:**
| Action | Effect |
|---|---|
| Drive/Ferry | Move to an adjacent city |
| Direct Flight | Discard a city card → go there |
| Charter Flight | Discard **your current city's** card → go anywhere |
| Shuttle Flight | Research station → research station |
| Build station | Discard current city card |
| Treat | Remove 1 cube (all if cured) |
| Share Knowledge | Give/take the card of the city you're both in |
| Discover Cure | At a station, discard **5 same-colour** cards |

**2. Draw 2 player cards** (hand limit **7**). **Epidemic:** infection rate +1 → infect the bottom card with **3** cubes → shuffle infection discard onto the infection deck.

**3. Infect** cities = infection rate (1 cube each).

# Outbreak
A 4th cube in a city → **outbreak**: +1 to every connected city (chains, but each city outbreaks once per chain). Outbreak marker +1.

# Eradicated
Cured + no cubes on the board → that colour is never placed again.
`,
    rules: `
# Setup
1. Board; research station in **Atlanta**; all pawns in Atlanta.
2. Outbreak marker at 0; infection rate marker at the first space (2).
3. Infect 9 cities: flip 3 cards → 3 cubes each; 3 cards → 2 each; 3 cards → 1 each. Discard them to the infection discard.
4. Give each player a random role card and pawn.
5. Deal player cards (city + events, no epidemics): **4 players 2 each, 3 players 3, 2 players 4.**
6. Divide the rest into piles by difficulty — **4 Epidemics (intro), 5 (standard), 6 (heroic)** — shuffle one Epidemic into each pile and stack them.
7. The player with the highest-population city card starts.

# Actions (4 per turn, may repeat)
- **Drive/Ferry:** to a city connected by a line.
- **Direct Flight:** discard a city card to move to that city.
- **Charter Flight:** discard the card of the city you're in to move anywhere.
- **Shuttle Flight:** from a research station to any other research station.
- **Build a Research Station:** discard the card of your current city (max 6 stations; move one if out).
- **Treat Disease:** remove 1 cube of a colour from your city; if that disease is cured, remove all of that colour.
- **Share Knowledge:** you and another player in the same city; give or take the card **matching that city**. Hand limit applies immediately.
- **Discover a Cure:** at a research station, discard 5 cards of the same colour.

# Draw
Draw 2 player cards. If you can't, you lose. Hand limit 7 — discard or play events immediately.

## Epidemic
1. **Increase:** move the infection rate marker forward.
2. **Infect:** draw the **bottom** card of the infection deck, put 3 cubes there (outbreak if it would exceed 3), discard it.
3. **Intensify:** shuffle the infection discard pile and put it on top of the infection deck.
Two epidemics at once: resolve both in order.

# Infect
Flip infection cards equal to the infection rate; add 1 cube of the card's colour to each city. Eradicated colours add nothing.

# Outbreaks
A city that would get a 4th cube of a colour instead outbreaks: move the outbreak marker +1 and add 1 cube of that colour to every connected city. Chain reactions are possible, but a city outbreaks only once per chain.

# Cures and eradication
- Cured: the disease still spreads but Treat removes all cubes of it.
- Eradicated: cured and no cubes on the board — further infections of that colour do nothing.

# Win / lose
- **Win:** all 4 cures discovered (immediately — no need to remove cubes).
- **Lose:** 8th outbreak; you need to place cubes and none of that colour remain; a player must draw and the player deck is empty.

# Roles (base game)
| Role | Ability |
|---|---|
| Contingency Planner | Take an event from the discard as an action; store 1 |
| Dispatcher | Move others' pawns as your own; move a pawn to another pawn |
| Medic | Treat removes all cubes; auto-removes cured cubes where he is |
| Operations Expert | Build a station without a card; once per turn fly from a station anywhere by discarding any city card |
| Quarantine Specialist | Prevents cube placement and outbreaks in her city and connected cities |
| Researcher | Can give any city card with Share Knowledge |
| Scientist | Cures with 4 cards |

# Events (examples)
Airlift, Forecast, Government Grant, One Quiet Night, Resilient Population — playable any time, not an action.
`,
    faq: `
# Can I play an event during the infection step?
Yes. Events can be played at any time (even on other players' turns), just not in the middle of resolving another card. Classic trick: play **Resilient Population** between the Infect and Intensify steps of an Epidemic to remove the card you just drew.

# Does the Medic need to spend an action to clear cured cubes?
No, it's passive: entering a city (or being there) removes cubes of cured diseases.

# Share Knowledge with the Researcher — whose turn?
Either player's turn; the Researcher can give any city card, but receiving still has to match your city.

# Can we look at the infection discard pile?
Yes, discard piles are public.

# Do we lose if the player deck has exactly 1 card when I must draw 2?
Yes — you lose as soon as you can't draw the 2 cards.

# Can I cure at any research station?
Yes, any station; the cards' colour must match the disease, not the station's location.
`,
  },
  sources: [
    { label: "Rulebook transcription — RulesPal", url: "https://rulespal.com/pandemic/rulebook" },
    { label: "Z-Man Games product page", url: "https://www.zmangames.com/game/pandemic/" },
  ],
});
