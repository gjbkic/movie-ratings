// Verified against archived Letterboxd RSS and the review assignment audit.
(function (root) {
  'use strict';
  const wrongAssignments = [
    ["rss:letterboxd-review-1523033962", ["custom-1791113241627-mf17"]],
    ["rss:letterboxd-review-1523149890", ["custom-1791113241266-l3xb"]],
    ["rss:letterboxd-review-1522095691", ["custom-1791113241748-xivg"]],
    ["rss:letterboxd-review-1522093506", ["custom-1791113242089-wnyx"]],
    ["rss:letterboxd-review-1523384888", ["custom-1791122852357-22zp"]],
    ["rss:letterboxd-review-1523432514", ["custom-1791122852357-22zp", "custom-1791139748091-0goj"]],
    ["rss:letterboxd-review-1527147732", ["custom-1791139747386-vy04", "custom-1791139748091-0goj"]],
    ["rss:letterboxd-review-1527260886", ["custom-1791139747386-vy04", "custom-1791353624251-egky"]],
    ["rss:letterboxd-review-1527314714", ["custom-1791353624251-egky", "custom-1791362786595-8onp"]],
    ["rss:letterboxd-review-1527410502", ["custom-1791362786595-8onp", "custom-1791374649583-3zqi"]],
    ["rss:letterboxd-review-1527414969", ["custom-1791374649583-3zqi", "custom-1791382999848-25pc"]],
    ["rss:letterboxd-review-1527422553", ["custom-1791377114135-l3hd", "custom-1791382999848-25pc"]],
    ["rss:letterboxd-review-1527435634", ["custom-1791377114135-l3hd", "custom-1791377844608-310l"]],
    ["rss:letterboxd-review-1527442877", ["custom-1791377844608-310l", "custom-1791379032352-50zf"]],
    ["rss:letterboxd-review-1527595314", ["custom-1791379032352-50zf", "custom-1791381276187-mxp2"]],
    ["rss:letterboxd-review-1527604345", ["custom-1791381276187-mxp2", "custom-1791392810098-rjyg"]],
    ["rss:letterboxd-review-1527666410", ["custom-1791392809782-lca8", "custom-1791393440445-arl6"]],
    ["rss:letterboxd-review-1527667717", ["custom-1791382461963-kb93", "custom-1791393440445-arl6"]],
    ["rss:letterboxd-review-1527669748", ["custom-1791382461963-kb93", "custom-1791392809656-3sql"]],
    ["rss:letterboxd-review-1527670832", ["custom-1791392809656-3sql", "custom-1791393440445-arl6"]],
    ["rss:letterboxd-review-1527634938", ["custom-1791392809782-lca8", "custom-1791392810098-rjyg"]],
    ["rss:letterboxd-review-1527672976", ["custom-1791393440445-arl6", "custom-1791394775097-fjc5"]],
    ["rss:letterboxd-review-1527695582", ["custom-1791394775097-fjc5", "custom-1791396105970-bm2m"]],
    ["rss:letterboxd-review-1527712560", ["custom-1791396105970-bm2m", "custom-1791397387325-yqut"]],
    ["rss:letterboxd-review-1528433518", ["custom-1791397387325-yqut", "custom-1791398329125-3r8f"]],
    ["rss:letterboxd-review-1528519693", ["custom-1791398329125-3r8f", "custom-1791447953969-ah3e"]],
    ["rss:letterboxd-review-1528552817", ["custom-1791447953969-ah3e", "custom-1791449338315-twqr"]],
    ["rss:letterboxd-review-1528714702", ["custom-1791449338315-twqr", "custom-1791469824035-6gcd"]],
    ["rss:letterboxd-review-1528740267", ["custom-1791469823654-dpbh", "custom-1791469824035-6gcd"]],
    ["rss:letterboxd-review-1528829250", ["custom-1791469823654-dpbh", "custom-1791476522907-cd9b"]],
    ["rss:letterboxd-review-1528879786", ["custom-1791476522514-wpj8", "custom-1791476522907-cd9b"]],
    ["rss:letterboxd-review-1529941273", ["custom-1791476522514-wpj8", "custom-1791480095339-p808"]],
    ["rss:letterboxd-review-1530087324", ["custom-1791480095339-p808", "custom-1791553824276-cl9b"]],
    ["rss:letterboxd-review-1530090180", ["custom-1791553824276-cl9b", "custom-1791563602274-2p5j"]],
    ["rss:letterboxd-review-1530165831", ["custom-1791563602274-2p5j", "custom-1791567440043-bmc8"]],
    ["rss:letterboxd-review-1530254741", ["custom-1791567440043-bmc8", "custom-1791570909341-auj1"]],
    ["rss:letterboxd-review-1531175356", ["custom-1791570909341-auj1", "custom-1791576150006-qu8m"]],
    ["rss:letterboxd-review-1531262418", ["custom-1791576150006-qu8m", "custom-1791627813752-lf6s"]],
    ["rss:letterboxd-review-1531624887", ["custom-1791627813752-lf6s", "custom-1791636834270-874l"]],
    ["rss:letterboxd-review-1531632764", ["custom-1791636834270-874l", "custom-1791664055911-cuz4"]],
    ["rss:letterboxd-review-1531654548", ["custom-1791664054514-pksv", "custom-1791664055006-96rv"]],
    ["rss:letterboxd-review-1534442741", ["custom-1791664054005-kkyc", "custom-1791664054514-pksv"]],
    ["rss:letterboxd-review-1534558654", ["custom-1791664054005-kkyc", "custom-1791802127938-6mow"]],
    ["rss:letterboxd-review-1531651964", ["custom-1791664055006-96rv", "custom-1791664055469-au2b"]],
    ["rss:letterboxd-review-1531646459", ["custom-1791664055469-au2b", "custom-1791664055911-cuz4"]],
    ["rss:letterboxd-review-1534621132", ["custom-1791802127464-uge5", "custom-1791802127938-6mow"]],
    ["rss:letterboxd-review-1535139086", ["custom-1791802126132-vr9o", "custom-1791802127464-uge5"]],
    ["rss:letterboxd-review-1535157574", ["custom-1791802126132-vr9o", "custom-1791823398409-njce"]],
    ["rss:letterboxd-review-1535341239", ["custom-1791823398409-njce", "custom-1791863527797-qm90"]],
    ["rss:letterboxd-review-1536101060", ["custom-1791834369925-gy7y", "custom-1791863527797-qm90"]],
    ["rss:letterboxd-review-1536523784", ["custom-1791834369925-gy7y", "custom-1792067620393-qnt8"]],
    ["rss:letterboxd-review-1536661803", ["custom-1791903545078-e1rc", "custom-1792067620393-qnt8"]],
    ["rss:letterboxd-review-1536735574", ["custom-1791903545078-e1rc", "custom-1791913497181-nqp6"]],
    ["rss:letterboxd-review-1537823838", ["custom-1791913497181-nqp6", "custom-1791921346893-dshj"]],
    ["rss:letterboxd-review-1538730109", ["custom-1791921346893-dshj", "custom-1792067619800-hky7"]],
    ["rss:letterboxd-review-1540575757", ["custom-1792067619800-hky7", "custom-1792354037608-u33d"]],
    ["rss:letterboxd-review-1540677847", ["custom-1792173022533-1kos", "custom-1792354037608-u33d", "custom-1793382511630-rbdf"]],
    ["rss:letterboxd-review-1542192038", ["custom-1792173022533-1kos", "custom-1792179458643-m8hx", "custom-1793382511630-rbdf"]],
    ["rss:letterboxd-review-1543256393", ["custom-1792179458643-m8hx", "custom-1792272124188-0j6i"]],
    ["rss:letterboxd-review-1543375367", ["custom-1792272124188-0j6i", "custom-1792310002695-j7ls"]],
    ["rss:letterboxd-review-1543852049", ["custom-1792310002695-j7ls", "custom-1792318978542-vitq"]],
    ["rss:letterboxd-review-1544978774", ["custom-1792318978542-vitq", "custom-1792346885016-a70t"]],
    ["rss:letterboxd-review-1545261983", ["custom-1792346885016-a70t", "custom-1793008410429-0253"]],
    ["rss:letterboxd-review-1545533582", ["custom-1792414087140-7n1k"]],
    ["rss:letterboxd-review-1545672023", ["custom-1792433176003-xjc7"]],
    ["rss:letterboxd-review-1546888727", ["custom-1792439512307-ncav"]],
    ["rss:letterboxd-review-1547111921", ["custom-1792519359060-7ic5"]],
    ["rss:letterboxd-review-1548243593", ["lb-377-azew"]],
    ["rss:letterboxd-review-1549214670", ["custom-1792609955834-8gl0"]],
    ["rss:letterboxd-review-1552093388", ["custom-1792673965168-5akq"]],
    ["rss:letterboxd-review-1552401285", ["custom-1792862353309-lggc"]],
    ["rss:letterboxd-review-1553620323", ["custom-1792873754553-ugfj"]],
    ["rss:letterboxd-review-1553934884", ["custom-1792924028576-16ig"]],
    ["rss:letterboxd-review-1554299401", ["custom-1793003365384-pli4"]]
  ];

  function repairWatchHistory(state) {
    const metadata = state.letterboxdMeta || {};
    let removed = 0;
    for (const [recordId, filmIds] of wrongAssignments) {
      for (const filmId of filmIds) {
        const film = metadata[filmId];
        if (!Array.isArray(film?.watchHistory)) continue;
        const incorrect = film.watchHistory.filter(row =>
          row.id === recordId && row.source === 'letterboxd-rss' && !row.manualEdited);
        if (!incorrect.length) continue;
        const backup = film.watchAssignmentRepairBackup ||= [];
        backup.push(...incorrect);
        film.watchHistory = film.watchHistory.filter(row => !incorrect.includes(row));
        if (!film.watchHistory.some(row => row.id === recordId)) {
          const deleted = film.watchHistoryDeleted ||= [];
          if (!deleted.includes(recordId)) deleted.push(recordId);
        }
        removed += incorrect.length;
      }
    }
    return removed;
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = repairWatchHistory;
  else root.movie30RepairWatchHistory = repairWatchHistory;
})(typeof window !== 'undefined' ? window : globalThis);
