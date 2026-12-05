/* TEMPLATE — copy this file to games/<your-game-id>.js and add the filename to games/manifest.js.
   Sections are Markdown. Use "#" for section headings, "##" for sub-headings.
   Callouts: start a line with "> [!TIP]", "> [!WARN]" or "> [!NOTE]".
   Avoid backtick characters inside the text (they end the string). */
BGWiki.register({
  id: "my-game",                 // must be unique, used in the URL
  name: "My Game",
  subtitle: "Short tagline",
  blurb: "One-sentence description shown on the home card.",
  color: "#4a7",                 // accent colour for the card
  players: "2–4",
  time: "45 min",
  age: "10+",
  type: "Competitive",           // Co-op | Competitive | Party | Family ...
  tags: ["Competitive"],         // used by the home-page filters
  weight: "Medium",
  designer: "",
  publisher: "",
  expansionsOwned: [],
  sections: {
    guide: `
# Goal
...
# Your turn
...
`,
    rules: `
# Setup
...
`,
    faq: `
# Is X allowed?
Answer.
`,
    expansions: ``,
  },
  sources: [
    { label: "Official rulebook (PDF)", url: "https://..." },
  ],
});
