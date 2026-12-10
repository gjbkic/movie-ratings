(() => {
  'use strict';
  // Snapshot of all 77 entries from both pages of the public Letterboxd likes list.
  const capturedAt = Date.parse("2026-12-10T16:35:03+00:00");
  const likes = [
    ["custom-1796841284476-j05j", "The Good, the Bad and the Ugly", 1966, "the-good-the-bad-and-the-ugly"],
    ["custom-1796756081810-h1ap", "Himizu", 2011, "himizu"],
    ["custom-1790322766063-ab5l", "First Love", 2022, "first-love-2022-1"],
    ["custom-1796210163789-73sg", "Harakiri", 1962, "harakiri"],
    ["custom-1795356835537-a9y2", "Godzilla Minus Zero", 2026, "godzilla-minus-zero"],
    ["custom-1795119763181-r9ye", "When Marnie Was There", 2014, "when-marnie-was-there"],
    ["custom-1795029484389-i64e", "Why Don't You Play in Hell?", 2013, "why-dont-you-play-in-hell"],
    ["custom-1794245493414-8mj7", "Love Letter", 1995, "love-letter"],
    ["custom-1793799815264-djtv", "A Scene at the Sea", 1991, "a-scene-at-the-sea"],
    ["lb-383-22mQ", "Fireworks", 1997, "fireworks-1997"],
    ["lb-382-20TI", "Sonatine", 1993, "sonatine"],
    ["custom-1793274150349-1cex", "Ran", 1985, "ran"],
    ["custom-1793008410429-0253", "Utada United 2006", 2006, "utada-united-2006"],
    ["custom-1792873754553-ugfj", "Noriko's Dinner Table", 2005, "norikos-dinner-table"],
    ["custom-1792519359060-7ic5", "Boogie Nights", 1997, "boogie-nights"],
    ["custom-1792354037608-u33d", "Utada Hikaru in Budokan 2004", 2004, "utada-hikaru-in-budokan-2004"],
    ["custom-1792346885016-a70t", "Kamikaze Girls", 2004, "kamikaze-girls"],
    ["custom-1790254612541-iyij", "Brazil", 1985, "brazil"],
    ["added-anchor-577", "The Lives of Others", 2006, "the-lives-of-others"],
    ["lb-564-29Wm", "Life Is Beautiful", 1997, "life-is-beautiful"],
    ["custom-1792318978542-vitq", "A Separation", 2011, "a-separation"],
    ["custom-1792067619800-hky7", "Utada Hikaru: Unplugged", 2001, "utada-hikaru-unplugged"],
    ["custom-1791863527797-qm90", "BOHEMIAN SUMMER ~Utada Hikaru Circuit Live 2000", 2000, "bohemian-summer-utada-hikaru-circuit-live-2000"],
    ["custom-1791802127464-uge5", "Black Mirror: Hang the DJ", 2017, "black-mirror-hang-the-dj"],
    ["custom-1791664054005-kkyc", "HIKARU UTADA SCIENCE FICTION TOUR 2024", 2024, "hikaru-utada-science-fiction-tour-2024"],
    ["custom-1791664054514-pksv", "Luv Live", 2014, "luv-live"],
    ["custom-1791664055006-96rv", "Utada Hikaru: Wild Life", 2011, "utada-hikaru-wild-life-2011"],
    ["custom-1791664055469-au2b", "Hikaru Utada Laughter in the Dark Tour 2018", 2018, "hikaru-utada-laughter-in-the-dark-tour-2018"],
    ["custom-1791664055911-cuz4", "Hikaru Utada Live Sessions from Air Studios", 2022, "hikaru-utada-live-sessions-from-air-studios"],
    ["custom-1791576150006-qu8m", "Black Mirror: San Junipero", 2016, "black-mirror-san-junipero"],
    ["custom-1791476522907-cd9b", "Black Mirror: White Bear", 2013, "black-mirror-white-bear"],
    ["custom-1791396105970-bm2m", "Tales of the Bizarre: 2021 Summer Special", 2021, "tales-of-the-bizarre-2021-summer-special"],
    ["custom-1791374649583-3zqi", "The Substance", 2024, "the-substance"],
    ["custom-1791057232858-35ld", "Sound of Metal", 2019, "sound-of-metal"],
    ["custom-1791023391963-vdu9", "The Iron Giant", 1999, "the-iron-giant"],
    ["custom-1791018448927-b4o3", "ドラえもん誕生日スペシャル 「走れドラえもん！ 銀河グランプリ」", 2011, "film:1566389"],
    ["custom-1790971112940-kuhf", "Summer Time Machine Blues", 2005, "summer-time-machine-blues"],
    ["lb-358-6uNS", "Doraemon: Nobita's Secret Gadget Museum", 2013, "doraemon-nobitas-secret-gadget-museum"],
    ["custom-1790508958519-2edt", "Monster", 2023, "monster-2023"],
    [null, "Attack on Titan The Final Chapters: Special 1", 2023, "attack-on-titan-the-final-chapters-special-1-2023"],
    [null, "Attack on Titan: The Final Chapters: Special 2", 2023, "attack-on-titan-the-final-chapters-special-2"],
    ["custom-1790508959663-6kld", "Attack on Titan: THE LAST ATTACK", 2024, "attack-on-titan-the-last-attack"],
    ["custom-1790458138074-p8hs", "Rashomon", 1950, "rashomon"],
    ["lb-396-251c", "Ikiru", 1952, "ikiru"],
    ["custom-1790420198451-g42l", "The Elephant Man", 1980, "the-elephant-man"],
    ["custom-1790423279439-sn81", "Strawberry Night", 2010, "strawberry-night-2010"],
    ["custom-1790185844116-j1vu", "Perfect Blue Lecture Series", 2008, "perfect-blue-lecture-series"],
    ["lb-253-SVAW", "SPEC ~ First Blood", 2010, "spec-first-blood"],
    ["lb-378-26E0", "Nobody Knows", 2004, "nobody-knows"],
    ["lb-558-1pDe", "Love Exposure", 2008, "love-exposure"],
    ["lb-549-iEBG", "Jojo Rabbit", 2019, "jojo-rabbit"],
    ["lb-493-28No", "Pan's Labyrinth", 2006, "pans-labyrinth"],
    ["lb-487-28JG", "The Virgin Suicides", 1999, "the-virgin-suicides"],
    ["lb-467-ptEI", "Neon Genesis Evangelion", 1995, "neon-genesis-evangelion"],
    ["lb-471-8LnQ", "Evangelion: 3.0+1.0 Thrice Upon a Time", 2021, "evangelion-3010-thrice-upon-a-time"],
    ["lb-468-1GRM", "Neon Genesis Evangelion: The End of Evangelion", 1997, "neon-genesis-evangelion-the-end-of-evangelion"],
    ["lb-463-4Xuw", "Mei and the Kittenbus", 2002, "mei-and-the-kittenbus"],
    ["lb-559-abBm", "Our Little Sister", 2015, "our-little-sister"],
    ["lb-562-3utM", "The Amazing Spider-Man 2", 2014, "the-amazing-spider-man-2"],
    ["lb-49-27US", "Star Wars: Episode III – Revenge of the Sith", 2005, "star-wars-episode-iii-revenge-of-the-sith"],
    ["lb-491-29R2", "Oldboy", 2003, "oldboy"],
    ["lb-279-215a", "Matchstick Men", 2003, "matchstick-men"],
    ["lb-123-29I0", "Face/Off", 1997, "face-off"],
    ["lb-488-294O", "The Thing", 1982, "the-thing"],
    ["lb-331-26e2", "Identity", 2003, "identity"],
    ["lb-54-3sAw", "The Hunger Games: Catching Fire", 2013, "the-hunger-games-catching-fire"],
    ["lb-318-84xS", "Zootopia", 2016, "zootopia"],
    ["lb-322-2aeA", "One Flew Over the Cuckoo's Nest", 1975, "one-flew-over-the-cuckoos-nest"],
    ["lb-154-1Mn4", "The Castle of Cagliostro", 1979, "the-castle-of-cagliostro"],
    ["lb-492-2bcA", "Blade Runner", 1982, "blade-runner"],
    ["lb-138-2bc6", "Nausicaä of the Valley of the Wind", 1984, "nausicaa-of-the-valley-of-the-wind"],
    ["lb-160-2b8e", "Back to the Future", 1985, "back-to-the-future"],
    ["lb-112-1W4G", "Castle in the Sky", 1986, "castle-in-the-sky"],
    ["lb-88-1RUM", "Grave of the Fireflies", 1988, "grave-of-the-fireflies"],
    ["lb-97-2a7u", "Die Hard", 1988, "die-hard"],
    ["lb-349-2aGY", "Terminator 2: Judgment Day", 1991, "terminator-2-judgment-day"],
    ["lb-334-1Tp2", "Porco Rosso", 1992, "porco-rosso"]
  ];

  function filmSlug(uri) {
    try {
      const url = new URL(uri);
      if (url.hostname.toLowerCase() !== 'letterboxd.com') return '';
      return url.pathname.match(/^\/(?:[^/]+\/)?film\/([^/]+)\/?$/)?.[1] || '';
    } catch (_) {
      return '';
    }
  }

  window.__movie30ApplyLetterboxdLikesBackfill = () => {
    const films = allFilms();
    const unmatched = [];
    let changed = false;
    for (const [id, title, year, slug] of likes) {
      let film = id && filmById(id);
      if (!film) {
        const candidates = films.filter(item => filmSlug(item.uri) === slug);
        if (candidates.length === 1) film = candidates[0];
      }
      if (!film) {
        unmatched.push({title, year, slug});
        continue;
      }
      const metadata = state.letterboxdMeta[film.id] ||= {};
      if (metadata.letterboxdLike?.publishedAt >= capturedAt) continue;
      metadata.letterboxdLike = {liked: true, publishedAt: capturedAt};
      changed = true;
    }
    const panel = document.getElementById('gptSyncPanel');
    if (panel && unmatched.length && !document.getElementById('letterboxdLikesUnmatched')) {
      const details = document.createElement('details');
      details.id = 'letterboxdLikesUnmatched';
      const summary = document.createElement('summary');
      summary.textContent = 'サイト未登録のLetterboxdお気に入り（' + unmatched.length + '件）';
      details.append(summary);
      const list = document.createElement('ul');
      for (const {title, year, slug} of unmatched) {
        const row = document.createElement('li');
        const link = document.createElement('a');
        link.href = 'https://letterboxd.com/film/' + slug + '/';
        link.textContent = title + ' (' + year + ')';
        row.append(link);
        list.append(row);
      }
      details.append(list);
      panel.append(details);
    }
    return changed;
  };
})();
