BGWiki.register({
  id: "ranking-top",
  name: "Ranking Top",
  subtitle: "31 Minutos · card race to build your Top 5 → 1",
  blurb: "Play songs 5-4-3-2-1 into your personal chart while rivals shout “TOP!” to cancel your cards.",
  group: "31 Minutos",
  color: "#d9302c",
  players: "3–5",
  time: "20 min",
  age: "8+",
  type: "Party",
  tags: ["Party", "Competitive"],
  weight: "Light",
  designer: "Diego Burgos",
  publisher: "Fractal Juegos (2024)",
  sections: {
    guide: `
# Goal
Be the first to complete your **Ranking Top**: five song cards in order **5 → 4 → 3 → 2 → 1** in front of you.

# Your turn
1. **Draw** up to your starting hand size (3p: 5 · 4p: 4 · 5p: 3). Already at/over it? Draw nothing. No hand limit.
2. **Play one card**, either:
   - **to your Ranking** (must be the next number down; its effect is *not* used), or
   - **to the discard pile** to use its **effect**.

# “TOP!” — cancelling
- Any opponent can cancel your card by discarding a card **with the same number** (any song) or a **Top card** and shouting **“¡Top!”**. Both cards go to the discard.
- A Top can itself be Topped (same rules) — which revives the original card. Chains can go on and on.
- A card only counts once nobody Tops it.

# Song effects (when discarded)
| Song | Effect |
|---|---|
| Mi muñeca me habló | Everyone passes their whole hand to the **right** |
| Severlá | Reverse turn order, you draw 1 |
| La señora interesante | Everyone discards hand, draws 4 |
| Objeción Denegada | Play another card that **can't be Topped** |
| Diente blanco, no te vayas | Draw 2, then play another card (can be Topped) |
| Mi mamá me lo teje todo | You draw 3, everyone else draws 2 |
| Arwrarwrirwrarwro | Take the 3 cards played before this one from the discard |
| El Dinosaurio Anacleto | Discard your hand except 1 card, draw 4 |

# Specials
- **Top (Policarpo)**: cancels anything (except a card played via Objeción Denegada). Never goes in your Ranking.
- **Regla Primordial**: wild for your Ranking (any number). Can be Topped by a Top, another Regla Primordial, or the number it represents. Only Tops other Reglas.

# Win
Successfully play your **1** (or a Regla as 1) without it being Topped.
`,
    rules: `
# Components
80 song cards (8 songs × values 1–5, two of each value), 9 **Top** cards (Policarpo Avendaño), 5 **Regla Primordial** cards (Retrete Navarrete y los bulliciosos).

# Setup
1. Shuffle **all** cards together.
2. Deal starting hands: **3 players → 5 cards, 4 → 4, 5 → 3**.
3. The rest form the draw deck; leave room for a discard pile.
4. The last person to listen to a 31 Minutos song starts. Play goes clockwise (until reversed).

# Turn structure
## 1. Draw (if needed)
Draw until you hold as many cards as your starting hand. If you already have that many or more, draw nothing. There is **no maximum** hand size. When the draw deck runs out, shuffle the discard pile into a new deck.

## 2. Play one card
Face-up, either:
- **Into your Ranking Top** — build strictly 5, 4, 3, 2, 1. You can't repeat or skip a number. The same artist can appear more than once. **No effect** triggers.
- **Onto the discard pile** — you **must** try to apply its effect (text + icon).

Either way, the play only counts if it is **not Topped**.

# Topping ("topear")
- To cancel a card, another player discards **a card with the same number** (any song) **or a Top card**, and says **"top"**.
- Both cards go to the discard pile; the original card is cancelled (a Ranking card is removed, an effect doesn't happen).
- **Counter-topping:** anyone — including the original player — may Top the Top, which makes the original succeed again. This can repeat any number of times; resolve the whole chain, then see who "won".
- After your card is resolved and nobody else wants to Top, the turn passes.

# Song effects (only when played successfully to the discard)
- **Mi muñeca me habló** (Flor Bovina): everyone hands their entire hand to the player on their **right**. Someone with no cards gives nothing but still receives.
- **Severlá** (Otto y los sarcófagos del ritmo): reverse direction of play; you draw 1.
- **La señora interesante** (Cucky): everyone discards their whole hand, then each draws 4.
- **Objeción Denegada** (Juan Pablo Sopa): play another card (to your Ranking or the discard). That second card **cannot be Topped in any way**. The Objeción card itself *can* be Topped.
- **Diente blanco, no te vayas** (John Quijada): draw 2, then play one more card (Ranking or effect). Unlike Objeción, that card **can** be Topped.
- **Mi mamá me lo teje todo** (Lana y Lino): you draw 3; every other player draws 2.
- **Arwrarwrirwrarwro** (Bombi): take the 3 most recent cards in the discard pile into your hand — ignoring this card and any cards used to Top it. If fewer than 3, take what's there.
- **El Dinosaurio Anacleto** (Dinosaurio Roberto): discard your hand except 1 card, then draw 4.

# Special cards
- **Top** (Policarpo Avendaño): Tops any card **except** one played through Objeción Denegada. Cannot be placed in your Ranking. Played to the discard on your turn it does nothing.
- **Regla Primordial**: a wildcard for your Ranking, taking whatever value you need. It can be Topped by another Regla Primordial, a Top, or a card of the number it represents. It can only Top other Regla Primordial cards. Played to the discard, it does nothing.

# End of the game
The game ends immediately when someone successfully (un-Topped) plays the **1** of their Ranking — or a Regla Primordial standing in as the 1.
`,
    faq: `
# Can I Top my own card's Top?
Yes. Anyone, including you, can Top the card that Topped you, reviving your play.

# Does a Top have to match anything?
No — a Top card cancels any card (except one protected by Objeción Denegada). A normal song card must match the **number** of the card it Tops; the song doesn't matter.

# Can I Top on someone else's turn?
Yes, that's the only way Topping happens: you react to another player's play.

# Do I draw back up after Topping?
Not immediately. You only draw at the start of *your* turn, up to your starting hand size.

# If my Ranking 5 is Topped, does my Ranking reset?
Only the card you just played is cancelled; earlier cards in your Ranking stay.

# Can a Regla Primordial be Topped by a normal number card?
Yes, by a card of the number it is currently representing (e.g., a Regla used as your 3 can be Topped with any 3).

# Arwrarwrirwrarwro — which cards do I take?
The three cards played to the discard immediately before it, not counting the Bombi card itself or any cards used in a Top chain against it.

# Can I play a song to the discard just to cycle it, ignoring its effect?
No — discarding a song means you must try to apply its effect.
`,
  },
  sources: [
    { label: "Official rulebook (Spanish PDF) — Fractal Juegos", url: "https://fractaljuegos.cl/wp-content/uploads/2025/12/Ranking-top.pdf", note: "Read in full for this summary" },
    { label: "Fractal Juegos product page", url: "https://fractaljuegos.cl/juegos/ranking-top/" },
  ],
});
