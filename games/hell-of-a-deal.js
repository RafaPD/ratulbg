BGWiki.register({
  id: "hell-of-a-deal",
  name: "Hell of a Deal",
  subtitle: "Co-op Texas Hold'em against the bosses of Hell",
  blurb: "Team up at the poker table, beat each demon boss's hand, and cheat your way out — but every cheat has a price.",
  color: "#9c1c1c",
  players: "1–4",
  time: "90–120 min",
  age: "14+",
  type: "Co-op",
  tags: ["Co-op"],
  weight: "Medium",
  designer: "Cameron Reid",
  publisher: "Smirk & Dagger",
  sections: {
    guide: `
# Goal
Survive **4 Minions → Nick Hauss → The Devil Himself**. Win if at least one player beats The Devil. Each of you plays your own hand **vs the Boss** (not vs each other).

# A round
1. **Reveal Boss** — read its rule and **minimum hand**.
2. **Resolve Curses** (not round 1).
3. **Deal**: you get **3** hole cards, the Boss **2**.
4. **Pre-flop → Flop (3) → Turn (1) → River (1)** — burn 1 face-up before each. At each step everyone still in must **Bet one chip** or **Fold** (no checking). After betting you may play **Favor cards**.
5. **Showdown**: best 5 from **1 or 2** hole cards + board. Boss uses the better of its real hand (≥1 hole card) or its printed minimum.
6. Compare individually: beat it = win; lose = penalties; exact tie = **push**.

# Your 7 chips (one per betting step)
| Chip | Bonus when bet | Penalty if you lose |
|---|---|---|
| Earn a Soul ×2 | +1 Soul to pot if you win | 1 Temptation |
| Heal | Any player −1 Temptation | 2 Temptation |
| Devilish Offering | Use a shared Offering | 2 Temptation |
| Draw a Favor | Draw a Favor (max 3) | Curse |
| Reveal 2 | Show 2 of your cards | Curse |
| Wild | Acts as any chip (pay 1 Temptation now) | Curse |

**Folding** = you lose: all bet chips' penalties + roll the **Bones** die.

# Losing to a Boss
Minion: **−2 Souls** per losing player. Nick / Devil: **−4 Souls** each — can't pay = **team loses**.

# Team loses if
Two players reach **10 Temptation**, or you can't pay Souls to Nick/Devil.

# Table talk
Only public info (board, discard, revealed cards). Vague vibes OK ("feeling good").
`,
    rules: `
> [!NOTE]
> Summarised from a transcription of the official rulebook plus a published review. Exact Boss and Favor card wording is on the cards — card text beats this page.

# Components
52-card deck, 35 Favor cards, 16 Curse cards, 14 Boss cards (10 Minions, Nick Hauss, 3 versions of The Devil Himself), 4 player chip sets (7 chips each), 4 player mats, community board mats, Dealer button, 4 Devilish Offering tokens, Soul chips (1s and 6s), 4 Temptation tokens, Bones die.

# Setup
1. Community board out; Favor and Curse decks shuffled face-down; standard deck shuffled.
2. Each player's Temptation token on **0**.
3. Four Devilish Offering tokens ready-side up.
4. Put **1 Soul per player** in the Souls pot; the rest is the supply.
5. Boss stack: four Minions (suggested first game, top to bottom: Dedly Aloor, Eenie Meanie, Miss Fortune, Demona), then Nick Hauss, then one random face-down Devil Himself. Later games may choose Minions freely.
6. Each player takes a mat and chip set (2 Earn a Soul chips stacked on their spaces).
7. Deal each player 1 Favor card face-down (look privately).
8. Dealer button to the host / most recent poker player.

# Boss progression
- Each round faces the top Boss. A Minion is discarded after one round **whether or not** anyone beat it.
- Nick Hauss and The Devil Himself stay until **at least one player beats them**.

# Round sequence
1. **Reveal the Boss** — read its rules; note its **default (minimum) hand** printed in the centre.
2. **Resolve Curses** — flip face-down Curses and apply them (skip on the first Boss).
3. **Deal** — 3 face-down cards per player; 2 to the Boss unless stated otherwise.
4. **Betting steps**, starting left of the Dealer, each player completely acting before the next:
   - **Pre-flop:** bet one chip or fold.
   - Burn 1 card **face-up** into the public discard, deal the **Flop** (3). Bet or fold.
   - Burn, deal the **Turn** (1). Bet or fold.
   - Burn, deal the **River** (1). Bet or fold.
   - After you bet in a step, you may play any number of Favor cards (paying their price). Favors with the **Instant** icon can be played any time.
5. **Showdown:** each remaining player makes their best 5-card hand using **one or two** hole cards plus community cards (never all three unless a Favor allows). The Boss uses the stronger of: its best hand using at least one hole card, or its printed default hand. The default hand is a fixed hand — it never combines with board cards.
6. **Compare** each player separately vs the Boss: stronger wins, weaker loses. Normal poker kickers break ties; an unbreakable tie is a **push** (no reward, no penalty, Boss not beaten). A Boss on its default hand has no kickers.
7. **Collect** rewards/penalties per chip, pay Souls for losses, then **Cleanup**: discard active Curses, flip Offerings back, reset chips, pass the Dealer button.

# Bets and chips
- Betting = moving one unused chip from your mat to your Bet area. One chip per betting step (so up to 4 per round), unless an effect says otherwise. Each chip once per round.
- Each chip has a benefit on the front (immediately on betting) and a penalty on the back (only if you lose the hand).
- No money changes hands — chips only drive Souls, Temptation and Curses.

## The chips
- **Earn a Soul** (×2): win → add 1 Soul to the pot. Lose → 1 Temptation.
- **Heal:** move any player's Temptation back 1 (can't cross a Flame Barrier they've passed). Lose → 2 Temptation.
- **Devilish Offering:** use one of the four shared Offerings (each once per round, by anyone). Lose → 2 Temptation.
  - Reveal one of the Boss's hole cards (stays face-up).
  - Look at the top 2 deck cards, keep 1 in hand, discard the other face-up.
  - Swap one of your cards (including a Favor) with a willing player — no discussing what.
  - Take one card from the discard into your hand.
- **Draw a Favor:** draw a Favor (hold max 3; discard down if you'd have 4). Lose → gain a face-down Curse.
- **Reveal 2 Cards:** put any two of your cards (playing or Favor) face-up on your mat — they become public. Lose → Curse.
- **Wild:** counts as any chip; pay 1 Temptation immediately. Lose → Curse.

## Folding
Folding counts as losing: flip all chips in your Bet area for their penalties, then roll the **Bones** die (outcomes: draw a Favor, 1 Temptation, or a Curse).

# Temptation
- Track 0–10 with **Flame Barriers at 5 and 10**: Heal can't move you back past a barrier you've crossed.
- At 10 you can never go below 10. Any further Temptation you'd take must be assigned by the team to other players.
- **Two players at 10 = the team loses.**

# Curses
- Gained face-down; they activate at the next round's Resolve Curses step.
- Max 3 Curses (active + face-down). A 4th becomes 1 Temptation instead.
- Active Curses are discarded at Cleanup.

# Souls
- Losing to a Minion: −2 Souls per losing player (if the pot runs dry, no further penalty).
- Losing to Nick Hauss or The Devil: −4 Souls per losing player — if you can't pay, the team loses.

# Communication
- Never reveal or hint at hidden cards (hole cards, unrevealed Favors, Boss cards you peeked at).
- No specific hand-strength talk; broad comments are fine.
- Public info — board, discard, revealed cards — can be discussed freely.

# Hand ranking
Standard: Royal Flush > Straight Flush > Four of a Kind > Full House > Flush > Straight > Three of a Kind > Two Pair > Pair > High Card. Aces high or low. Wild effects can make **Five of a Kind** (best possible).

# Bosses (examples)
- **Dedly Aloor** (default 10-9-8-7-6): you may draw extra cards by taking 1 Temptation each; if you don't, Dedly draws one too.
- **Eenie Meanie:** the board's current high card value can't be used by anyone.
- **Jack Potts:** after each community reveal, flip 3 cards; ones matching a board value stack onto it.
- **Miss Fortune:** each Favor played gives you a face-down Curse.
- **Demona:** each heart on the board forces 1 Temptation or a fold; those who stay may bet two chips next.
- **The Boatman:** a face-up Toll value can't be used without paying 1 Soul per card.
- **Red Jack:** a blackjack side game (over 21 = Temptation + Curse; exactly 21 = +1 Soul).
- **Nick Hauss:** gets 3 hole cards, all usable; no healing; losing costs 4 Souls.
- **The Devil Himself:** 3 hole cards, all usable; previously drawn Favors are discarded; **no folding**; losing costs 4 Souls.
`,
    faq: `
# Do players compete against each other?
No. Everyone compares only against the Boss, so several can win or lose in one round.

# Can I check?
No. Every betting step is bet-one-chip or fold.

# A push — did we beat the Boss?
No. A push has no reward and no penalty, and doesn't count as beating Nick or The Devil.

# Can I use all three hole cards?
Only if a Favor says so. Normally one or two.

# The Boss's default hand is Q-Q-10-10 and there's a Queen on the board — full house?
No. The default hand is fixed and never combines with community cards.

# I folded after betting two chips. What happens?
Both chips' penalties apply, then roll the Bones die.

# I'm at 10 Temptation and take more?
You stay at 10; the team decides which other player(s) take it — it must all be assigned.

# Our first game was brutal — any advice?
A reviewer noted the publisher suggested a gentler opening lineup (The Brothers Dreadful, The Boatman, Demona, Burnie) for reprints; consider it if your copy includes those Minions.
`,
  },
  sources: [
    { label: "Rulebook transcription — RulesPal", url: "https://rulespal.com/hell-of-a-deal/rulebook" },
    { label: "Review (Opinionated Gamers)", url: "https://opinionatedgamers.com/2026/08/30/dale-yu-review-of-hell-of-a-deal/" },
  ],
});
