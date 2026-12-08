/* The owner's own photos of each game (assets/img/photos/<game-id>.webp, max 1600px, WebP).
   Each becomes the game's main picture (home card + page banner). "pos" is the focal point used
   when the banner/card crops the photo (CSS object-position). Older Wikimedia "mood art" is dropped
   for games that have a photo; Commons photos of the actual game stay in the gallery.
   To add one: save the photo as assets/img/photos/<game-id>.webp and add a line below. */
(function () {
  const PHOTOS = {
    "arcs": "50% 45%",
    "arte-moderno": "50% 45%",
    "bomb-busters": "50% 40%",
    "bookshelf": "50% 55%",
    "codenames": "50% 55%",
    "death-may-die": "50% 50%",
    "deep-rock-galactic": "50% 50%",
    "dinosaur-island": "50% 50%",
    "dodos-riding-dinos": "50% 62%",
    "elder-scrolls-betrayal": "60% 50%",
    "eternal-decks": "50% 40%",
    "exploding-kittens": "50% 45%",
    "feria-de-las-pulgas": "50% 55%",
    "flamecraft": "50% 45%",
    "formula-31": "50% 35%",
    "hell-of-a-deal": "50% 45%",
    "leviathan-wilds": "50% 40%",
    "fate-of-the-fellowship": "50% 45%",
    "magical-athlete": "50% 35%",
    "nippon-zaibatsu": "50% 50%",
    "no-puedo-parar": "50% 50%",
    "old-kings-crown": "50% 45%",
    "pandemic": "50% 50%",
    "party-panda-pirates": "50% 45%",
    "ra": "50% 50%",
    "ra-dice": "50% 40%",
    "ranking-top": "50% 30%",
    "salsacia-vs-conservia": "50% 40%",
    "slay-the-spire": "50% 45%",
    "zombicide-green-horde": "50% 45%"
  };
  const all = window.IMAGES = window.IMAGES || {};
  Object.keys(PHOTOS).forEach(id => {
    const rest = (all[id] || []).filter(i => i.kind === "photo");
    all[id] = [{ file: "assets/img/photos/" + id + ".webp", kind: "own", pos: PHOTOS[id] }].concat(rest);
  });
})();
