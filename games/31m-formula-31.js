BGWiki.register({
  id: "formula-31",
  name: "Fórmula 31",
  subtitle: "31 Minutos · push-your-luck race (Alex Randolph's Mahé)",
  blurb: "Roll up to three dice without going over 7, stack on rivals and grab Christmas presents at the finish line.",
  group: "31 Minutos",
  color: "#7b3fb8",
  players: "2–7",
  time: "20 min",
  age: "7+",
  type: "Family",
  tags: ["Family", "Competitive"],
  weight: "Light",
  designer: "Alex Randolph (adapted by Jorge Larraín & Simón Weinstein)",
  publisher: "Fractal Juegos (2025)",
  aka: ["Mahé", "Formula 31", "Formula31"],
  sections: {
    guide: `
# Goal
Collect the most **presents** (gift cards). Crossing the finish line (space 21) wins you the face-up gift card — being first doesn't matter, *crossing often* does.

# Your turn
1. Roll **one die**.
2. Decide: stop, or roll another die. You may roll up to **3 dice** total.
3. If at any point the sum of your dice is **over 7 → bust**: take your car off the board (it restarts from before space 1).
4. If you stop safely, move counter-clockwise:

| Dice rolled | Movement |
|---|---|
| 1 die | the number shown |
| 2 dice | **2 ×** the sum |
| 3 dice | **3 ×** the sum |

# Stacks
- Ending exactly on another car → you **climb on top**.
- When a car with cars on top moves, it **carries everything above it**; cars below stay.
- The player on **top** of the stack decides whether the car underneath rolls a 2nd/3rd die. Bust = the mover **and everything on top of it** leave the board.

# Presents
- Whenever a car/stack reaches or passes **space 21**, the **topmost** player takes the face-up gift card (face-down), then reveal the next.
- After the last card, the board's **7-present space** is the final prize: the next car to cross takes it and the game ends.

# Winning
Most presents. Tie → most cards. Still tied → shared win.
`,
    rules: `
# Components
Titirilquén board (circular track 1–21), 7 car tokens, 7 character cards, 24 gift cards (values 1–6), 3 dice.

# Setup
1. Board in the middle.
2. Each player takes a car and its matching character card.
3. Shuffle the gift cards into a pile on the board's 7-present space; reveal the top card.
4. Last person to watch an episode of 31 Minutos starts; play clockwise.

# Rolling
- Always roll the first die. You may then choose to roll a second; if the total is still 7 or less you may roll a third.
- If the second or third die makes the total **greater than 7**, your car is removed from the board and your turn ends.
- One die can never bust.

# Movement
- Cars move **counter-clockwise** around a loop: after 21 comes 1.
- A car that is off the board enters by counting space **1** as its first step.
- Movement = sum (1 die), 2 × sum (2 dice), 3 × sum (3 dice). Example: 2 + 4 then stop → 12 spaces. 2 + 1 + 4 → 21 spaces = a full lap back to the same space (or space 21 if starting off-board).
- You may pass other cars freely.

# Stacking (acarrear autos)
- If you **end** your move exactly on an occupied space you **must** place your car on top, forming a stack. Stacks can grow to any height.
- On the turn of a car that has cars on top of it: it rolls the first die itself, but the player whose car is **on the very top** of the stack decides whether the mover rolls a second or third die.
- Successful roll: the moving car carries every car **above** it. Cars **below** stay on the space.
- Bust: the moving car and every car **above** it are removed from the board; cars below stay.

# Gift cards
- When a car or stack reaches or crosses space 21, the player whose car is **on top** of that stack takes the visible gift card face-down; nobody else in the stack gets anything. Reveal the next card.
- When the last card is taken, the 7-present space is exposed. The game continues until another car/stack crosses the finish; that car is placed on the 7 presents, its (top) owner scores 7, and the game ends.

# Scoring & tie-breaks
Sum all presents (plus the final 7 if you took it). Most presents wins; tie → more cards; still tied → share the win.

# 2–3 players
Each player controls **two cars**. Announce at the start of your turn which car you're trying first, roll for it, then roll for the other. Gift cards from both cars go into one pile.

# Variant: Motor alternativo (alternative engine)
Instead of rolling the 2nd or 3rd die you may play one of your collected gift cards as that die's value (never for the first die; max one card per turn; total still can't exceed 7). The card is then removed from the game and won't score. When you are on top of a stack you may use *your* card to replace the die of the car below you — so a car in the middle of a stack can never be forced to spend its own cards.
`,
    faq: `
# Can I bust with one die?
No. Busting only happens when the 2nd or 3rd die pushes the total above 7.

# Who decides how many dice a stacked car rolls?
The owner of the car on the **very top** of the stack, after the mover has rolled the first die. The mover has no say — that's the whole trick.

# If I'm in the middle of a stack and it's my turn, who comes with me?
Only cars above you. Cars below you stay on the space.

# A stack busts — who leaves the board?
The moving car and everything above it. Anything below stays.

# Who gets the present when a stack crosses 21?
Only the player on top of the stack.

# I rolled 7 × 3 = 21 starting from space 5 — where do I land?
A full lap brings you back to space 5, and you crossed 21 along the way, so you collect the present (if you're the top car).

# Starting from off the board, where does a 21 put me?
On space 21 — the first step is space 1.

# Does landing exactly on 21 count?
Yes — "reaches or passes" 21.
`,
  },
  sources: [
    { label: "Official rulebook (Spanish PDF) — Fractal Juegos", url: "https://fractaljuegos.cl/wp-content/uploads/2025/12/Formula-31.pdf", note: "Read in full for this summary" },
    { label: "Fractal Juegos product page", url: "https://fractaljuegos.cl/juegos/formula-31/" },
    { label: "31 Minutos codex: board games", url: "https://31minutosoficial.cl/codex/juegos-de-mesa/" },
  ],
});
