BGWiki.register({
  id: "no-puedo-parar",
  name: "¡No Puedo Parar!",
  subtitle: "31 Minutos · Sid Sackson's Can't Stop",
  blurb: "Roll four dice, pair them up and push your horses up the tracks — but bust and you lose the whole turn.",
  group: "31 Minutos",
  color: "#2e9a6b",
  players: "2–4",
  time: "30 min",
  age: "8+",
  type: "Family",
  tags: ["Family", "Competitive"],
  weight: "Light",
  designer: "Sid Sackson",
  publisher: "Fractal Juegos (2024)",
  aka: ["Can't Stop", "No puedo parar"],
  sections: {
    guide: `
# Goal
Be the first to **win 3 tracks** (reach the top space of 3 of the 11 tracks numbered 2–12).

# Your turn
1. Roll **all 4 dice**.
2. Split them into **two pairs**; each pair's sum names a track.
3. Place/advance a **horse** (white runner) one space on each named track.
   - You have only **3 horses** per turn. Once all 3 are out, you can only use sums matching those tracks.
   - If both pairs can be used, you must use both — but you may pick a pairing that uses only one.
4. Choose:
   - **Roll again**, or
   - **Stop**: replace each horse with one of your discs (keep your progress).
5. **Bust**: if no pairing lets you place or move a horse, your turn ends and **all progress this turn is lost**.

# Claiming a track
Reach the top space and then **stop** → you win that track. Remove other players' discs from it; nobody can use that track again.

# Key tips
- Middle tracks (6–8) are long but common; edges (2, 12) are short but rare.
- Stop *before* you get greedy — hence the name.
`,
    rules: `
# Components
Board with 11 tracks (2 to 12; shorter tracks for less likely sums), 4 dice, 3 horses (the shared temporary runners), 44 discs (11 per colour).

# Setup
Board in the middle. Each player takes the 11 discs of their colour. The last person to see a horse takes the 4 dice and 3 horses and starts; play goes clockwise.

# Taking a turn
- Roll all four dice and form two combinations of two dice. Each sum indicates a track.
- For each combination you use, place a horse on that track (on the first space, or on the space after your disc if you already have one there) — or, if a horse is already on that track this turn, move it up one space.
- If the same sum appears twice (e.g., 7 and 7), the horse moves twice on that track.
- If your two combinations would let you place/move **two** horses, you must do both. However, you can choose a different pairing of the dice that only moves one.
- You can have at most **3 horses active** in a turn. When you need a 4th track, that combination is ignored.
- After resolving, you may roll again as many times as you like, as long as you can keep placing or moving at least one horse.

# Stopping vs. busting
- **Stop voluntarily:** swap each horse for one of your discs. You can have only **one disc per track** — if you already had a disc there, move that disc up to where the horse is.
- **Forced stop (bust):** if after a roll you cannot place or move any horse, remove all horses. Nothing you did this turn counts; no discs are placed or advanced.
- Opponents' discs never block you. If you land on a space with someone else's disc, just stack on top.

# Winning a track
- If a horse reaches the **last space** of a track, you may keep rolling, but that horse can't move again (that number becomes useless this turn) — increasing your bust risk. Usually stop.
- When you stop with a disc on the top space, you have **won that race**. Return all other players' discs on that track to their owners. No one (including you) may place horses on that track for the rest of the game.
- You can win more than one track in the same turn.

# End of the game
The moment a player wins their **third** track, they win the game.

# Variants
- **Extended (2–3 players):** need 4 tracks (3 players) or 5 tracks (2 players) to win.
- **A toda marcha (full speed):** you must place horses as early as possible — on your first roll pick pairings that place two horses if you can, and place the third horse as soon as possible.
- **¡Ninguna más, jamás! (never again):** you may not stop voluntarily while any of your horses is on a space occupied by an opponent's disc; keep rolling until all horses are on empty spaces (or you bust).
- **Caballos al galope (galloping):** faster game — a horse can never stop on a space with another player's disc; it jumps ahead to the next free space (possibly several spaces at once).
`,
    faq: `
# My roll is 1-1-6-6. What can I do?
Pairings: 2 & 12, or 7 & 7. With 7 & 7 a single horse goes up 2 spaces on track 7.

# I have three horses on 4, 6 and 9. I roll sums of 6 and 10. What happens?
You move the 6 horse; the 10 is ignored (no 4th horse). You did not bust because one horse moved.

# Can I choose to use only one pair if both are usable?
Only by choosing a different way of pairing the dice. If your chosen pairing gives two usable sums, you must use both.

# Does a won track still count if I bust later the same turn?
No. You only win a track when you **stop** with a disc on its top space. A bust removes everything from that turn.

# Can my disc share a space with an opponent's disc?
Yes, stack them. Discs never block (unless you're playing the "galloping" variant).

# What happens to other players' discs on a track I win?
They go back to their owners, and the track is closed to everyone.
`,
  },
  sources: [
    { label: "Official rulebook (Spanish PDF) — Fractal Juegos", url: "https://fractaljuegos.cl/wp-content/uploads/2025/11/%C2%A1No-puedo-parar.pdf", note: "Read in full for this summary" },
    { label: "Fractal Juegos product page", url: "https://fractaljuegos.cl/juegos/no-puedo-parar/" },
  ],
});
