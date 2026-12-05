BGWiki.register({
  id: "magical-athlete",
  name: "Magical Athlete",
  subtitle: "Draft-and-race with absurd racer powers",
  blurb: "Draft a team of four bizarre racers, then send one into each of four races where powers chain into chaos.",
  color: "#e05a8b",
  players: "2–5 (6 w/ variant)",
  time: "30–45 min",
  age: "10+",
  type: "Party",
  tags: ["Party", "Competitive"],
  weight: "Light",
  designer: "Yoshiteru Shinohara",
  publisher: "",
  sections: {
    guide: `
# Goal
Score the most points over **4 races**. 1st place in a race takes the top **gold** chip, 2nd the top **silver**. Later races are worth more.

# Draft (twice)
- Reveal **2 × players** racer cards. Roll off; highest picks first.
- **Snake draft**: A-B-C-D-D-C-B-A → 2 racers each.
- Repeat with a fresh line (start player shifts left) → **4 racers each**.

# Each race
1. Everyone **secretly picks** a racer, reveal together, tokens on Start.
2. On your turn: **roll your die and move** = your **main move**.
3. Powers trigger constantly. "Can" = optional; everything else is mandatory.
4. Race ends the instant the **2nd racer** crosses the finish.

# Power timing
When several trigger together: **track spaces → current player → others clockwise**.

# Between races
Flip the track (Mild → Wild → Mild → Wild). Racer farthest behind last race goes first. Each racer is used **once per game**.

# Key terms
- **Main move** ≠ any move. Only some powers care about main moves.
- **Pass** = start behind, end ahead. **Warp** = placed, not moved (doesn't pass anyone).
- **Trip** = skip your next main move (lay token down).
- Moving 0 is not moving.
`,
    rules: `
# Components
Double-sided track (Mild Mile / Wild Wilds), gold trophy & silver rosette point chips, bronze 1-point chips, racer cards and tokens, one die per player.

# Setup
1. Track in the middle, Mild side up.
2. Stack gold and silver chips in order, largest value at the bottom (so the first race pays least).
3. Shuffle the racer deck. Each player takes a die.

# Recruiting (draft)
1. Flip racer cards equal to **twice the number of players**.
2. Everyone rolls; highest drafts first (ties: next highest; all tied: reroll).
3. Snake draft clockwise: the last player picks twice in a row, then order reverses. Everyone ends with 2 racers.
4. Repeat with a fresh line of cards, starting with the player left of the previous start player. Everyone ends with 4 racers.

# Racing
- Before race 1, roll off for first player.
- Each player **simultaneously** chooses one racer from their hand and reveals it; place tokens on Start. Each racer runs only once per game.
- Turns go clockwise: roll your die, move that many spaces — your **main move**.
- The race ends the moment the **second** racer crosses the finish. First across = 1st place, second = 2nd.

# Powers
- "Can" powers are optional; all others are mandatory.
- Simultaneous triggers resolve: racetrack spaces first, then the current player, then others clockwise.
- Powers stop working once a racer finishes or leaves the race, unless the card says otherwise.

# After each race
1. 1st place takes the top gold chip; 2nd the top silver.
2. Remove that race's racer cards and tokens.
3. Flip the track (order Mild, Wild, Mild, Wild — or agree another order before the game).
4. Simultaneously reveal new racers. The player whose racer was farthest behind (or eliminated first) in the previous race goes first.
5. Wild track stars award bronze 1-point chips.

# End
After race 4, most points wins; ties share the win.

# Definitions
- **Ahead/behind:** closer to the finish = ahead. Same space = neither.
- **Move vs. main move:** only movement counts as "moving"; a 0 move isn't a move.
- **Warp:** placed on a new space; not a move, doesn't pass.
- **Pass:** you started a move behind a racer and ended ahead of it.
- **Trip:** skip your next main move (powers still trigger; tripping doesn't interrupt the current move). Lay the token down, stand it up on your next turn instead of moving.
- **Rerolls:** only the latest roll counts.
- "Before my main move" powers happen once per turn.
- Start counts as a space; anything past the finish does not.
- **Infinite loops:** run the loop once, then stop. Chains (e.g., Scoocher + Suckerfish) aren't loops.
- **Disputes:** roll off.

# Variants
- **2 players:** each player uses two racers and two dice per race, with adjusted draft/order rules.
- **3 players, double racers:** draft 8 racers each and run 2 per race, moving them in any order.
`,
    faq: `
# Does Gunk stop Lackey triggering on a 6?
No. Gunk reduces the *movement*, not the die result, so the 6 was still rolled.

# Is Legs' "move 5 instead" a main move?
Yes — so Gunk and Coach modify it.

# Does Scoocher trigger on Magician's rerolls?
Yes, Scoocher moves 1 whenever another racer's power triggers, including each reroll, even if the reroll isn't used.

# Copycat vs Huge Baby contradiction?
Huge Baby's power wins.

# Romantic with Suckerfish moving together?
Romantic triggers once per racer that stops on the qualifying space.

# Can a tripped racer still use its power?
Yes. Tripping only skips the next main move.

# Example racer powers
| Racer | Power (paraphrased) |
|---|---|
| Alchemist | Roll of 1 or 2 on main move → move 4 instead |
| Banana | Trips any racer that passes her |
| Blimp | +3 main move before the second corner, −1 after |
| Centaur | When it passes a racer, that racer moves −2 |
| Cheerleader | Before her main move: last place moves 2, she moves 1 |
| Coach | Everyone on her space (incl. her) +1 main move |
| Copycat | Copies the current leader's power |
| Dicemonger | Anyone may reroll their main move once; he moves 1 when they do |
| Duelist | Sharing a space → duel; higher roll moves 2 (Duelist wins ties) |
| Flip Flop | Skip roll to swap places with another racer |
| Genius | Predict your roll; if right, take an extra turn |
| Gunk | Other racers −1 main move |
| Hare | +2 main move, but skips if alone in the lead |
| Huge Baby | Nobody can share its space (except Start) |
| Hypnotist | Before main move, warp a racer to its space |
| Inchworm | When another racer rolls a 1, they don't move and Inchworm moves 1 |
| Lackey | When another racer rolls 6, Lackey moves 2 first |
| Leaptoad | Skips occupied spaces while moving |
| Legs | May skip rolling to move 5 |
| Magician | May reroll main move up to twice (must use last) |
| Mastermind | Predict the winner on first turn; if right, race ends and he takes 2nd |
| Rocket Scientist | May move double the roll, then is tripped |
| Romantic | Moves 2 whenever a racer stops on a space with exactly one other racer |
| Scoocher | Moves 1 whenever another racer's power triggers |
| Sisyphus | Starts with 4 chips; rolling a 6 warps him to Start and costs a chip |
| Skipper | When anyone rolls a 1, Skipper goes next |
| Stickler | Must hit the finish exactly |
| Suckerfish | Moves along with racers that start a move on its space |
| Third Wheel | Before main move, may warp to a space with exactly two racers |
`,
  },
  sources: [
    { label: "Rulebook transcription — RulesPal", url: "https://rulespal.com/magical-athlete/rulebook" },
  ],
});
