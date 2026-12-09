# Rulebook Shelf

A small personal wiki for the board games in my collection: one-page **player guides**, **full rules**, **FAQ & edge cases**, **expansions**, and links to the **official sources** — with full-text search across every game.

No build step, no dependencies, works offline.

## Opening it

- **On this PC:** run `node serve.js` in this folder, then open <http://localhost:8765>.
- **On your phone (same Wi-Fi):** run `node serve.js`, find your PC's IP (`ipconfig` → IPv4), then open `http://<that-ip>:8765` on the phone. Add it to your home screen for one-tap access.
- Opening `index.html` directly by double-click won't work in most browsers (they block loading the game files from disk) — use the server.

## Online copy (GitHub Pages)

- Site: <https://rafapd.github.io/ratulbg/> · Repo: <https://github.com/RafaPD/ratulbg>
- This folder is a git clone of that repo. A Windows scheduled task, **"Rulebook Shelf - GitHub sync"**, runs `tools/sync-to-github.ps1` every 15 minutes: it pulls, commits any changes and pushes. GitHub Pages republishes a minute or two later.
- Sync right now: run `tools/sync-to-github.ps1` (or `git add -A`, `git commit -m "..."`, `git push`). Problems are logged to `tools/sync.log`.
- Turn it off: Task Scheduler → delete "Rulebook Shelf - GitHub sync" (or `Unregister-ScheduledTask "Rulebook Shelf - GitHub sync"` in PowerShell).

## Using it

- Home page: **What should we play?** finder — filter by how many are playing, time available, complexity and style (Co-op / Competitive / Party / Family / 31 Minutos), or hit **Surprise me**. Recently opened games show up as shortcuts.
- Each game has tabs: **Player guide** (printable one-pager), **Full rules**, **FAQ & edge cases**, **Expansions** (when you own any), **Table tools**, **Sources**. The header shows a **complexity** rating (from the game's weight) and an estimated **time to teach**.
- **Learn step by step** (`#<game>--learn--0`): a slide-by-slide teach for newcomers — what the game is, how a game goes, then one slide per section of the Player guide, ending with tips. Arrow keys or swipe to move.
- **Table tools** (`#tools`, and a tab on every game): a "whose turn is it?" tracker (round and turn count, undo), player list, first-player picker and random seating, dice (d4–d20) and coin, countdown timer with a beep, and a score pad saved per game on the device. *Keep screen on* stops the phone from sleeping mid-game (where the browser supports it).
- **Play log** (`#plays`): log a game by hand, or press *Game over: save to play log* on a game's score pad. Shows games played, this month, what's never been played, most-played games and wins by player. Each game's header shows how often and when it was last played. Saved on the device.
- **Ask about this game**: the round button on every game page opens a chat that only looks at that game's rules.
- **Share at the table**: shows a QR code for the game's page (always the live GitHub Pages address) so others can open it on their phones. The encoder is `assets/qr.js` (no external library).
- **If you like this, try**: the bottom of each Player guide suggests four similar games from the shelf.
- **Install / offline**: the site is an installable app (`manifest.webmanifest`, icons in `assets/app-icons/`). `sw.js` caches every game file and photo after the first visit, so it works with no signal at the table; pages and scripts are fetched fresh whenever there's a connection. If you add a new core script, list it in `CORE` in `sw.js`.
- **Glossary** (`#glossary`, terms in `assets/glossary.js`): board-game jargon in plain words. The first time a term appears in an intro, guide or teach slide it gets a dotted underline you can tap for the explanation.
- **Setup lists** in the Player guide and Full rules can be ticked off as you set up (saved on the device; *Reset* clears them).
- Each game also links to a YouTube how-to-play search.
- **Design**: the home page is a felt game table with every box photo standing on a wooden shelf; each game page opens like its box, with the lid photo full width and a printed "box side" strip (players, time, age, complexity, time to teach, type) in the game's colour. Headings use Archivo, body text Atkinson Hyperlegible; interface icons are line drawings in `assets/icons.js`. All colours are tokens at the top of `assets/styles.css`.
- Press **/** anywhere to search all rules; results jump straight to the matching section.
- **Find your place**: on long pages the side contents highlight the section you're reading; on phones (and on the Player guide) a round button in the bottom-left shows the current section and a reading-progress ring, and opens a "Jump to" list.
- **Link to a rule**: every heading has a small link icon that copies a link straight to that part (always the live address), handy for settling an argument over chat.
- **Our table's notes** (top of each Player guide): house rules, rules you always forget, where the pieces go. Saved on the device, printed with the guide and shown on the last slide of *Learn step by step*.
- **Text size** (Aa in the header): normal, large, extra large, for reading the phone from across the table.
- **Read aloud**: each *Learn step by step* slide can be read out loud (Spanish or English voice, where the browser has one).
- **What to play next** (top of the Play log): with nothing logged it lists the easiest, shortest games for newcomers; once you log games and say how they went (*Loved it / It was OK / Not for us*), it suggests unplayed games in the style your table liked, at most one step more complex.
- ◐ toggles light/dark.

## Adding a game

1. Copy `games/_template.js` to `games/<game-id>.js`.
2. Fill in the fields and the Markdown sections (`guide`, `rules`, `faq`, optional `expansions`) and the `sources` list.
3. Add the filename to `games/manifest.js`.
4. (Optional) create `games/content/<id>.js` with `BGWiki.registerContent({ id, en: { guide }, es: { subtitle, blurb, guide, rules, faq, expansions } })` for an expanded English one-pager and the Spanish (Mexican) text, and list it in the manifest. Anything missing in Spanish can still be translated on demand by Claude on the published page.
5. (Optional) intro: add a "What is this game?" entry for the id in `games/intros.js` (kind, about, play, you, like — EN and ES). It shows at the top of the Player guide.
6. (Optional) photo: save it as `assets/img/photos/<id>.webp` (about 1600 px wide) and add the id, with a focal point, to `assets/img/photos.js`. It becomes the card and banner image.
7. (Optional) extra images: put freely licensed images in `assets/img/` and list them, with credit and licence, in `assets/img/credits.js`. Current images all come from Wikimedia Commons (CC or public domain); "photo" ones show the actual game (or the classic it adapts), "art" ones are public-domain artwork that sets the mood.
8. Reload the page.

## Language, chat and design

- **EN / ES** toggle in the header (remembered per browser). UI text lives in `assets/i18n.js`.
- **Ask the shelf** (home page): on the published claude.ai page it sends your question plus the best-matching rules sections to Claude and answers only from them, with links to the sections it used. Locally (no Claude) it shows the best-matching sections instead.
- Page URLs look like `#arcs`, `#arcs--rules`, `#arcs--faq--some-heading`.
- `index.html` is written as a page fragment (claude.ai adds the document wrapper); `serve.js` adds the same wrapper locally.

Markdown supported: `#`/`##`/`###` headings, lists, **bold**, *italic*, tables, links, and callouts (`> [!TIP]`, `> [!WARN]`, `> [!NOTE]`). Don't use backtick characters inside the text.

## Where the content came from

Every page lists its sources. In short:

| Source | Games |
|---|---|
| Official rulebook PDFs read in full | Fórmula 31, Ranking Top, ¡No Puedo Parar!, Arte Moderno, Salsacia vs Conservia (Fractal Juegos); Ra: The Dice Game (25th Century Games, via BoardGameGeek files) |
| Esoteric Order of Gamers rules summary | LOTR: Fate of the Fellowship |
| RulesPal rulebook transcriptions | Old King's Crown, Eternal Decks, Party Panda Pirates, Dodos Riding Dinos, Hell of a Deal, Bookshelf, Ra & Traders, Leviathan Wilds & Deepvale, Deep Rock Galactic & Space Rig & Biome, Bomb Busters, Magical Athlete, Flamecraft, Dinosaur Island, Slay the Spire, Zombicide: Green Horde, Death May Die (S1), Arcs & Blighted Reach & Leaders and Lore, Elder Scrolls: Betrayal of the Second Era & Chef |
| General knowledge + RulesPal links | Codenames, Pandemic, Exploding Kittens |

### Known gaps (worth checking against the box)

- **La Feria de las Pulgas de Titirilquén** — rulebook not found online; page uses standard *Pit* rules.
- **Nippon: Zaibatsu** — the Kickstarter rulebook was too large to read; page is built on the original *Nippon* rules with known Zaibatsu changes flagged.
- **Death May Die Seasons 2 & 3** — no online rulebook; the Expansions tab only covers what's known.
- **Chef class (Elder Scrolls)** — part of the Master-side text was illegible in the online source.

These are summaries for my own table. The official rulebook always wins.
