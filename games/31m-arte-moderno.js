BGWiki.register({
  id: "arte-moderno",
  name: "Arte Moderno",
  subtitle: "31 Minutos · Reiner Knizia's Modern Art",
  blurb: "Run a gallery, auction paintings by Titirilquén's trendiest artists and cash in on whoever's hot this season.",
  group: "31 Minutos",
  color: "#e0a21b",
  players: "3–5",
  time: "45 min",
  age: "10+",
  type: "Competitive",
  tags: ["Competitive"],
  weight: "Medium-light",
  designer: "Reiner Knizia",
  publisher: "Fractal Juegos (2023)",
  aka: ["Modern Art"],
  sections: {
    guide: `
# Goal
Have the **most money** after 4 rounds. Buy paintings at auction, then sell them to the bank for what the artist is worth.

# Your turn (as auctioneer)
Put one painting from your hand up for auction. Its **icon** sets the auction type:

| Icon | How it works |
|---|---|
| **Open** | Everyone shouts bids in any order; ends when nobody raises |
| **Once around** | Starting left of you, each player bids once or passes; you bid last |
| **Sealed** | Everyone secretly hides a bid in their fist; reveal together |
| **Fixed price** | You name a price; going left, first to accept buys. Nobody? **You must buy it** (pay the bank) |
| **Double** | Add a 2nd card of the **same artist**; both are sold together using the 2nd card's auction type |

- Winner pays **the auctioneer**. If the auctioneer wins, they pay **the bank**.
- No bids → the auctioneer gets it **free** (except fixed price).

# End of a round
When the **5th painting of one artist** is offered, the round ends at once — that card is **not** auctioned.

# Scoring a round
1. Count paintings of each artist played this round (including the unsold 5th).
2. Top 3 artists get **30 / 20 / 10** value tokens (ties → the artist more to the **left** on the board).
3. Each painting of a top-3 artist sells for the **sum of all that artist's tokens so far**. Others are worth **0** this round.
4. Discard all paintings on the table; keep your hand.

# Cards dealt per round
| Players | R1 | R2 | R3 | R4 |
|---|---|---|---|---|
| 3 | 10 | 6 | 6 | 0 |
| 4 | 9 | 4 | 4 | 0 |
| 5 | 8 | 3 | 3 | 0 |

**Artists (tie-break order, left → right):** Rosario Central (12 cards), Leonardo DaviCingo (13), Jacobo Fotonolovsky (14), Lucía la Sandía (15), Denis Danis (16).
`,
    rules: `
# Components
Board with market-value grid, 70 painting cards (5 artists), 94 coins, 12 market-value tokens (four each of 30/20/10), 5 screens, 5 player aids, easel, auction hammer.

# Setup
1. Board in the middle.
2. Shuffle and deal paintings: **3 players 10 each, 4 players 9, 5 players 8**. The rest is a face-down draw pile.
3. Choose a banker. Each player gets **$100** (1×$50, 1×$20, 1×$10, 3×$5, 5×$1). Money is always hidden behind your screen until game end.
4. Each player takes a screen and an aid. Place the easel near the board.
5. The youngest player takes the hammer and is the first auctioneer.

# Auctions — general rules
- On your turn, offer one painting from your hand: put it on the easel. The icon in the corner sets the auction type.
- Bids are whole numbers, minimum $1, each higher than the last. You can't bid more than the money you have. Passing is always allowed.
- The highest bidder pays **the auctioneer** and places the painting face-up in front of them.
- If the auctioneer wins their own auction, they pay **the bank**.
- If nobody bids, the auctioneer gets the painting **for free** (fixed price excepted).
- Then the hammer passes to the left.

# Auction types
## Open (Subasta Abierta)
Anyone, including the auctioneer, calls out higher bids in any order. The auctioneer runs it ("$12 going once, twice… sold!").

## Once around (Subasta de Una Vuelta)
Starting with the player to the auctioneer's left and going around once, each player may bid (higher than the current bid) or pass. The auctioneer has the final chance.

## Sealed (Subasta Cerrada)
Everyone (auctioneer included) secretly puts a bid in a closed fist (empty fist = no bid). Reveal together. Highest wins. **Ties:** the tied player closest to the auctioneer in clockwise order — with the auctioneer winning if they're among the tied.

## Fixed price (Subasta Precio Fijo)
The auctioneer announces a price (no more than their own money). Going left, each player may buy at that price or pass. If nobody buys, **the auctioneer must buy it**, paying the bank.

## Double (Subasta Doble)
- The auctioneer may add a **second painting of the same artist** that is **not** a Double card. That second card's icon sets the auction type, and the winner gets **both**.
- If the auctioneer can't or won't add one, the offer goes left: the first player who adds a matching non-double card becomes the **new auctioneer** (takes the hammer, receives the payment). Players between the old and new auctioneer lose their turn — play continues left of the new auctioneer.
- If it goes all the way round with no second card, the original auctioneer gets the Double card for free.

# End of a round
- When the **fifth** painting of any one artist is offered, the round ends immediately. That fifth card is **not** auctioned (nobody gets it), but it **counts** for popularity.
- If the **second** card of a Double is the fifth of that artist, both cards go unsold.
- If the **first** card of a Double is the fifth, the round ends immediately; no second card is played.
- Unplayed cards stay in hand for later rounds.

# Market value
- Count the paintings of each artist on the table (bought and unsold-fifth).
- 1st most popular gets the **30** token, 2nd the **20**, 3rd the **10**, placed in that round's row on the board.
- Ties: the artist further **left** on the board ranks higher (left = fewer cards in the deck: Rosario Central 12, Leonardo DaviCingo 13, Jacobo Fotonolovsky 14, Lucía la Sandía 15, Denis Danis 16).
- Tokens stay on the board for the whole game, so values accumulate.

# Selling
- Each painting of an artist in **this round's** top 3 sells for the **sum of all tokens that artist has on the board** (all rounds so far).
- Paintings of artists not in this round's top 3 are worth **nothing** — even if they scored in earlier rounds.
- The banker pays each player; then discard all paintings on the table.

# Next round
Deal new cards (3p: 6/6/0 for rounds 2/3/4; 4p: 4/4/0; 5p: 3/3/0). The player left of the last auctioneer starts. A player with no cards can't auction but can still bid. If everyone runs out of cards before round 4 ends, the game ends after the last card is auctioned; do a final scoring.

# End of the game
After scoring round 4, cards left in hand are worthless. Reveal money — richest player wins. Ties share the win.
`,
    faq: `
# Who gets paid when I win my own auction?
The bank. Otherwise the winner always pays the auctioneer.

# Nobody bid on my fixed-price painting. What now?
You must buy it at your announced price, paying the bank. That's why you can't name a price higher than your cash.

# Does the unsold 5th painting count for popularity?
Yes. It's not sold to anyone but it counts toward that artist's total.

# An artist scored 30 in round 1 but is not top 3 in round 2. What are their paintings worth in round 2?
Zero. Paintings only pay if the artist is in the top 3 **this** round; then they're worth the artist's accumulated total.

# Ties in popularity?
Artist further left on the board wins the tie.

# Sealed bid tie?
Closest to the auctioneer clockwise wins; the auctioneer wins any tie they're part of.

# Can I bid more money than I have?
No. And keep your money hidden — nobody may know your total until the end.

# Double auction: who's the auctioneer if someone else adds the 2nd card?
The player who added it. They receive the payment, and play continues to *their* left.
`,
  },
  sources: [
    { label: "Official rulebook (Spanish PDF) — Fractal Juegos", url: "https://fractaljuegos.cl/wp-content/uploads/2025/11/Arte-moderno.pdf", note: "Read for this summary" },
    { label: "Fractal Juegos product page", url: "https://fractaljuegos.cl/juegos/arte-moderno/" },
  ],
});
