BGWiki.register({
  id: "codenames",
  name: "Codenames",
  subtitle: "Team word-association party game",
  blurb: "Spymasters give one-word clues to lead their team to their agents — and away from the assassin.",
  color: "#c0392b",
  players: "2–8+",
  time: "15 min",
  age: "14+",
  type: "Party",
  tags: ["Party"],
  weight: "Light",
  designer: "Vlaada Chvátil",
  publisher: "Czech Games Edition",
  sections: {
    guide: `
# Goal
Your team contacts **all its agents** first. Touch the **assassin** → you lose instantly.

# Setup
- 25 word cards in a 5×5 grid. Two teams (red/blue), each with a **spymaster** on the same side of the table.
- Spymasters draw a **key card** (stand) showing which words are red, blue, bystanders (beige) and the assassin (black).
- The team with **4 lights** around the key card goes first and has **9 agents**; the other has 8.

# Spymaster's clue
**One word + one number**: "Ocean: 3". The word relates to the meaning of your words; the number = how many it refers to.

# Guessers
Touch one word at a time; the spymaster covers it:
- **Your agent** → keep guessing (up to **number + 1**), or stop.
- **Bystander** → turn ends.
- **Enemy agent** → turn ends (and helps them).
- **Assassin** → you lose.
Must guess at least once.

# Spymaster etiquette
Poker face. No gestures, no reactions, no extra words.
`,
    rules: `
# Setup
1. Shuffle the word cards; lay out 25 in a 5×5 grid.
2. Split into two teams of roughly equal size; each picks a spymaster. Spymasters sit on one side, field operatives on the other.
3. Spymasters randomly pick a key card and slide it into the stand so both can see it, but nobody else.
4. Lights on the key card's edges show the starting team. That team gets 9 agent cards; the other gets 8. Bystander cards and the assassin to the side.

# Giving clues
- A clue is **exactly one word** and **one number**.
- The word must be about the **meaning** of the words, not their letters or position.
- You can't say any word visible on the table (or part of a compound — e.g., no "horse" if HORSESHOE is uncovered); words become legal once covered.
- Number can be **0** ("none of our words relate to this — avoid it") — guessers may then guess unlimited times. **Unlimited** (∞) is also allowed: guess as many as you like.

# Guessing
- The team must make at least one guess, by touching a card.
- The spymaster covers it with the matching card: own agent → may keep guessing; bystander → turn ends; opponent's agent → turn ends; assassin → game over, that team loses.
- Maximum guesses = clue number + 1 (the +1 lets you catch up on earlier clues).
- Teams may discuss freely; the spymaster must stay silent and expressionless.

# Ending the game
- A team wins when all its agents are covered — even if the opponent covered the last one for them.
- A team loses immediately if it touches the assassin.

# Variants
- **Two players / co-op:** play against a "dummy" team, or use Codenames Duet rules.
- **Timer:** use the sand timer to speed up slow spymasters.
`,
    faq: `
# Are homophones or spelling clues allowed?
Clues must relate to meaning. Rhymes, letter counts and positions aren't allowed. Different languages, made-up words and proper names are usually fine if the group agrees.

# Can I give a two-word clue like "New York"?
Proper names count as one word if they're a single name (e.g., "New York" is often allowed). Agree as a table.

# A guesser touched a card but didn't mean it?
Touching is choosing — once a card is clearly pointed at/touched, it counts.

# What if the spymaster gives an illegal clue?
The turn ends immediately, and the other spymaster may cover one of their own agents.

# Can the spymaster smile when we're right?
No reactions at all — not even when you're about to hit the assassin.

# Is "0" ever useful?
Yes: it warns teammates off a theme and grants unlimited guesses.
`,
  },
  sources: [
    { label: "Official rules (PDF) — Czech Games Edition", url: "https://czechgames.com/files/rules/codenames-rules-en.pdf" },
    { label: "Rulebook transcription — RulesPal", url: "https://rulespal.com/codenames/rulebook" },
    { label: "Codenames online (official)", url: "https://codenames.game" },
  ],
});
