BGWiki.register({
  id: "bomb-busters",
  name: "Bomb Busters",
  subtitle: "Co-op deduction · defuse the bomb wire by wire",
  blurb: "Everyone holds a sorted row of numbered wires; cut matching pairs across players without saying what you hold.",
  color: "#1f6fb2",
  players: "2–5",
  time: "30 min",
  age: "10+",
  type: "Co-op",
  tags: ["Co-op"],
  weight: "Light-medium",
  designer: "Hisashi Hayashi",
  publisher: "Cocktail Games / Pegasus Spiele",
  sections: {
    guide: `
# Goal
Cut **every wire** on every stand before the detonator reaches the skull — and **never cut a red wire**.

# Setup (short)
- Wires: 48 blue (1–12, four each) + the red/yellow wires the mission asks for. Deal all face-down to the stands; each player **sorts ascending**, facing themselves.
- Each player places 1 **info token** showing the value of one of their own blue wires.
- Dial set for the number of players. Equipment cards laid out (one per player) but locked.

# Your turn — do ONE
**Dual Cut** — point at a teammate's wire and name a value **you also hold**.
- Right → they reveal it, you reveal one of yours with that value.
- Wrong & blue/yellow → **dial +1** and they put an info token showing its real value.
- Wrong & **red** → **BOOM**, mission lost.

**Solo Cut** — if **all remaining** wires of a value are in your hand, cut them (2 or 4).

**Reveal reds** — only if every uncut wire you have is red.

# Yellow wires
Cut like blue but named simply "yellow" (their number only sorts them).

# Talking
❌ No talking about your wires, hints, recalling earlier info, or guessing out loud.
✅ General tactics, equipment, special rules.

# Equipment
A card unlocks when **2 wires of its value** are cut. One use each, usable by anyone, any time.

# Lose
Red wire cut, or dial hits the skull → restart the mission with a new captain.
`,
    rules: `
> [!NOTE]
> Summarised from a transcription of the official rulebook. Missions are meant to be played in order — each Mission card's back can add or change rules.

# Components
70 wire tiles (48 blue 1–12 ×4; 11 red 1.5–11.5; 11 yellow 1.1–11.1 — decimals only matter for sorting), board with detonator dial, 12 Equipment cards, 5 Character cards, 26 Info tokens (2 yellow), 12 Validation tokens, "=" and "≠"-style special tokens, 8 Mission cards, 5 tile stands, 7 markers (4 yellow, 3 red), Surprise boxes for later missions.

# Missions
- **Novice 1–3:** learn the basics. **Intermediate 4–7:** advanced concepts. **Expert 8:** the "final exam". Beating 8 opens the first Surprise box (missions 9+).
- Read the Mission card's front aloud; its back holds special rules.

# Setup
1. Choose the mission. Pick a **Captain** (random first, then rotate left each mission). The Captain takes the Captain character; others choose characters.
2. **Stands:** 2 players → 2 each. 3 players → Captain 2, others 1. 4–5 players → 1 each.
3. **Wires:** take the blue wires (training missions specify which), plus the red and yellow wires the mission lists. Place matching markers on the board blank-side up. Missions saying "1 of 2", "2 of 3" etc. draw that many candidates, shuffle in only some of them unseen, and set the rest aside — so you don't know exactly which colored values are in play.
4. Shuffle all wires face-down and deal them as evenly as possible to all stands.
5. Each player sorts their stand **ascending left to right**, information facing themselves. A player with two stands sorts each separately but they're one hand.
6. Lay out as many Equipment cards as players over the checkmark area (locked). Set the dial for the player count. Info and Validation tokens to the board.
7. Starting with the Captain, each player places one **blue** info token in front of a blue wire in their own stand showing its value (yellow info tokens can't be used here; a player with two stands places only one).

# Turn
Starting with the Captain, clockwise. You must take one action:

## Dual Cut
Point at a specific wire on a teammate's stand and announce a value that you also have in your hand.
- **Correct:** the teammate places that wire face-up in front of their stand (without reordering), and you reveal one of your wires of that value. You never have to say *which* of your tiles you used beforehand.
- **Wrong, wire is blue or yellow:** advance the dial one space (skull = explosion). The teammate puts an Info token in front of that wire showing its real value.
- **Wrong, wire is red:** the bomb explodes. Mission failed.

## Solo Cut
If **all remaining uncut wires of one value** are in your hand, cut them without a teammate: all four if none of that value has been cut, or the remaining two if a pair already was.

## Reveal your red wires
Only allowed if every uncut wire in your hand is red. Reveal them all.

# Yellow wires
Yellow numbers only matter for sorting. To Dual Cut a yellow, you must hold a yellow; point and say "yellow". Wrong → yellow Info token shows its value and the dial advances. A Solo Cut on yellow needs every remaining yellow in your hand.

# Validation
When all four copies of a blue value have been cut, put a Validation token on that number on the board as a reminder.

# Equipment
- Each card has a value. When **two wires of that value** have been cut, slide it up — it's usable.
- One use per card (flip face-down). Most can be used by anyone at any time, even off-turn, and several can chain. X-ray/Y-ray can combine with the Double/Triple/Super Detector.

# Characters
Each has a personal equipment usable once per mission. Example — **Double Detector:** in a Dual Cut, name one value and point at two wires on a teammate's stand. If either matches, success (if both match, the teammate picks which). If neither: dial +1 and the teammate marks one of them with an Info token. If exactly one of the two is red, the bomb does **not** explode — the teammate marks the non-red wire instead.

# Empty stand
If you have no wires left, skip your turns.

# Communication
Forbidden: talking about your wires, hinting at values, recalling info from earlier turns, voicing guesses. Allowed: general tactics, equipment, mission rules, reminding someone to use equipment.

# Win / loss
**Win:** every stand is empty. **Lose:** a red wire is cut or the dial reaches the skull. On a loss, pass the Captain left and retry the mission.
`,
    faq: `
# Do I have to say which of my wires I'm matching with?
No. You just name the value; you reveal a matching wire only if the cut succeeds.

# Can I Dual Cut a value I don't have?
No — the value you announce must be one you hold.

# Do I reveal *where* my wires are when I get an info token?
Info tokens go in front of the specific wire, so position is public information from then on.

# The teammate has two wires of the value I named next to each other. Which one is revealed?
You point at one specific wire; that's the one checked.

# Can equipment be used on someone else's turn?
Most of it, yes, and several can be used in a row — check each card.

# Can we discuss what a teammate's info token probably means?
No — recalling past information or reasoning aloud about hidden wires isn't allowed. Read the table silently.

# Red wire pointed at in a failed Double Detector where only one target is red?
No explosion; the teammate marks the non-red one.
`,
  },
  sources: [
    { label: "Rulebook transcription — RulesPal", url: "https://rulespal.com/bomb-busters/rulebook" },
    { label: "Rulebook PDF (via RulesPal)", url: "https://www.rulespal.com/rulebooks/bomb-busters.pdf" },
  ],
});
