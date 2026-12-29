window.__movie30BulkBoot=true;
const BASE_FILMS=[{"id":"lb-0-hTha","title":"パラサイト","lbTitle":"Parasite","year":2019,"uri":"https://boxd.it/hTha","category":"サスペンス、ミステリー","order":19,"star":4.0,"oldScore":89,"added":false,"_seq":0,"englishTitle":"Parasite","originalTitle":"기생충"},{"id":"lb-1-4VZ8","title":"インターステラー","lbTitle":"Interstellar","year":2014,"uri":"https://boxd.it/4VZ8","category":"SF","order":13,"star":3.5,"oldScore":86,"added":false,"_seq":1,"englishTitle":"Interstellar"},{"id":"lb-2-2a9q","title":"ファイト・クラブ","lbTitle":"Fight Club","year":1999,"uri":"https://boxd.it/2a9q","category":"マフィア、クライム","order":3,"star":4.5,"oldScore":93,"added":false,"_seq":2,"englishTitle":"Fight Club"},{"id":"lb-3-a5fa","title":"ラ・ラ・ランド","lbTitle":"La La Land","year":2016,"uri":"https://boxd.it/a5fa","category":"恋愛、ミュージカル","order":6,"star":4.0,"oldScore":91,"added":false,"_seq":3,"englishTitle":"La La Land"},{"id":"lb-4-jUk4","title":"エブリシング・エブリウェア・オール・アット・ワンス","lbTitle":"Everything Everywhere All at Once","year":2022,"uri":"https://boxd.it/jUk4","category":"コメディ","order":9,"star":3.5,"oldScore":86,"added":false,"_seq":4,"englishTitle":"Everything Everywhere All at Once"},{"id":"lb-5-wUow","title":"オッペンハイマー","lbTitle":"Oppenheimer","year":2023,"uri":"https://boxd.it/wUow","category":"戦争、歴史","order":5,"star":3.0,"oldScore":81,"added":false,"_seq":5,"englishTitle":"Oppenheimer"},{"id":"lb-6-29Pq","title":"パルプ・フィクション","lbTitle":"Pulp Fiction","year":1994,"uri":"https://boxd.it/29Pq","category":"マフィア、クライム","order":4,"star":4.0,"oldScore":89,"added":false,"_seq":6,"englishTitle":"Pulp Fiction"},{"id":"lb-7-h4cS","title":"ジョーカー","lbTitle":"Joker","year":2019,"uri":"https://boxd.it/h4cS","category":"マフィア、クライム","order":8,"star":4.0,"oldScore":88,"added":false,"_seq":7,"englishTitle":"Joker"},{"id":"lb-8-6YK","title":"エターナル・サンシャイン","lbTitle":"Eternal Sunshine of the Spotless Mind","year":2004,"uri":"https://boxd.it/6YK","category":"恋愛、ミュージカル","order":5,"star":4.5,"oldScore":97,"added":false,"_seq":8,"englishTitle":"Eternal Sunshine of the Spotless Mind"},{"id":"lb-9-1skk","title":"インセプション","lbTitle":"Inception","year":2010,"uri":"https://boxd.it/1skk","category":"SF","order":5,"star":5.0,"oldScore":98,"added":false,"_seq":9,"englishTitle":"Inception"},{"id":"lb-10-kSz4","title":"アクロス・ザ・スパイダーバース","lbTitle":"Spider-Man: Across the Spider-Verse","year":2023,"uri":"https://boxd.it/kSz4","category":"スパイダーマン作品","order":7,"star":4.5,"oldScore":94,"added":false,"_seq":10,"englishTitle":"Spider-Man: Across the Spider-Verse"},{"id":"lb-11-29zs","title":"セブン","lbTitle":"Se7en","year":1995,"uri":"https://boxd.it/29zs","category":"サスペンス、ミステリー","order":1,"star":4.5,"oldScore":96,"added":false,"_seq":11,"englishTitle":"Se7en"},{"id":"lb-12-728","title":"フォレストガンプ","lbTitle":"Forrest Gump","year":1994,"uri":"https://boxd.it/728","category":"ドラマ","order":7,"star":3.5,"oldScore":84,"added":false,"_seq":12,"englishTitle":"Forrest Gump"},{"id":"lb-13-1JzG","title":"イングロリアス・バスターズ","lbTitle":"Inglourious Basterds","year":2009,"uri":"https://boxd.it/1JzG","category":"戦争、歴史","order":7,"star":3.0,"oldScore":82,"added":false,"_seq":13,"englishTitle":"Inglourious Basterds"},{"id":"lb-14-29Nu","title":"シャイニング","lbTitle":"The Shining","year":1980,"uri":"https://boxd.it/29Nu","category":"スリラー、ホラー","order":3,"star":3.5,"oldScore":85,"added":false,"_seq":14,"englishTitle":"The Shining"},{"id":"lb-15-6hQu","title":"ゴーンガール","lbTitle":"Gone Girl","year":2014,"uri":"https://boxd.it/6hQu","category":"サスペンス、ミステリー","order":10,"star":3.0,"oldScore":82,"added":false,"_seq":15,"englishTitle":"Gone Girl"},{"id":"lb-16-70w","title":"キル・ビル Vol.1","lbTitle":"Kill Bill: Vol. 1","year":2003,"uri":"https://boxd.it/70w","category":"アクション","order":16,"star":3.0,"oldScore":83,"added":false,"_seq":16,"englishTitle":"Kill Bill: Vol. 1"},{"id":"lb-17-1U82","title":"シャッターアイランド","lbTitle":"Shutter Island","year":2010,"uri":"https://boxd.it/1U82","category":"サスペンス、ミステリー","order":33,"star":3.5,"oldScore":86,"added":false,"_seq":17,"englishTitle":"Shutter Island"},{"id":"lb-18-2ahY","title":"グッドウィルハンティング","lbTitle":"Good Will Hunting","year":1997,"uri":"https://boxd.it/2ahY","category":"ドラマ","order":16,"star":5.0,"oldScore":98,"added":false,"_seq":18,"englishTitle":"Good Will Hunting"},{"id":"lb-19-2cCk","title":"ジャンゴ 繋がれざるもの","lbTitle":"Django Unchained","year":2012,"uri":"https://boxd.it/2cCk","category":"ドラマ","order":24,"star":3.0,"oldScore":82,"added":false,"_seq":19,"englishTitle":"Django Unchained"},{"id":"lb-20-9vEe","title":"アベンジャーズ/インフィニティ・ウォー","lbTitle":"Avengers: Infinity War","year":2018,"uri":"https://boxd.it/9vEe","category":"MCU作品","order":9,"star":3.5,"oldScore":85,"added":false,"_seq":20,"englishTitle":"Avengers: Infinity War"},{"id":"lb-21-bhF2","title":"ベイビー・ドライバー","lbTitle":"Baby Driver","year":2017,"uri":"https://boxd.it/bhF2","category":"アクション","order":29,"star":2.5,"oldScore":79,"added":false,"_seq":21,"englishTitle":"Baby Driver"},{"id":"lb-22-2a1m","title":"マトリックス","lbTitle":"The Matrix","year":1999,"uri":"https://boxd.it/2a1m","category":"SF","order":1,"star":5.0,"oldScore":100,"added":false,"_seq":22,"englishTitle":"The Matrix"},{"id":"lb-23-2b8y","title":"タクシードライバー","lbTitle":"Taxi Driver","year":1976,"uri":"https://boxd.it/2b8y","category":"マフィア、クライム","order":14,"star":3.0,"oldScore":82,"added":false,"_seq":23,"englishTitle":"Taxi Driver"},{"id":"lb-24-2aHi","title":"ショーシャンクの空に","lbTitle":"The Shawshank Redemption","year":1994,"uri":"https://boxd.it/2aHi","category":"ドラマ","order":1,"star":4.5,"oldScore":93,"added":false,"_seq":24,"englishTitle":"The Shawshank Redemption"},{"id":"lb-25-17ue","title":"ソーシャルネットワーク","lbTitle":"The Social Network","year":2010,"uri":"https://boxd.it/17ue","category":"ドラマ","order":25,"star":3.5,"oldScore":86,"added":false,"_seq":25,"englishTitle":"The Social Network"},{"id":"lb-26-4O24","title":"her／世界でひとつの彼女","lbTitle":"Her","year":2013,"uri":"https://boxd.it/4O24","category":"SF","order":37,"star":3.0,"oldScore":83,"added":false,"_seq":26,"englishTitle":"Her"},{"id":"lb-27-2b2A","title":"ドニー・ダーコ","lbTitle":"Donnie Darko","year":2001,"uri":"https://boxd.it/2b2A","category":"サスペンス、ミステリー","order":25,"star":3.0,"oldScore":81,"added":false,"_seq":27,"englishTitle":"Donnie Darko"},{"id":"lb-28-4KHC","title":"インサイドヘッド","lbTitle":"Inside Out","year":2015,"uri":"https://boxd.it/4KHC","category":"ピクサー・ディズニー作品","order":9,"star":3.5,"oldScore":85,"added":false,"_seq":28,"englishTitle":"Inside Out"},{"id":"lb-29-2a2k","title":"タイタニック","lbTitle":"Titanic","year":1997,"uri":"https://boxd.it/2a2k","category":"恋愛、ミュージカル","order":1,"star":4.0,"oldScore":90,"added":false,"_seq":29,"englishTitle":"Titanic"},{"id":"lb-30-AO8q","title":"教皇選挙","lbTitle":"Conclave","year":2024,"uri":"https://boxd.it/AO8q","category":"サスペンス、ミステリー","order":35,"star":2.0,"oldScore":72,"added":false,"_seq":30,"englishTitle":"Conclave"},{"id":"lb-31-2uds","title":"ハンガーゲーム","lbTitle":"The Hunger Games","year":2012,"uri":"https://boxd.it/2uds","category":"ファンタジー、アドベンチャー","order":20,"star":3.0,"oldScore":82,"added":false,"_seq":31,"englishTitle":"The Hunger Games"},{"id":"lb-32-bYJQ","title":"リメンバー・ミー","lbTitle":"Coco","year":2017,"uri":"https://boxd.it/bYJQ","category":"ピクサー・ディズニー作品","order":3,"star":2.5,"oldScore":80,"added":false,"_seq":32,"englishTitle":"Coco"},{"id":"lb-33-29Qy","title":"アズカバンの囚人","lbTitle":"Harry Potter and the Prisoner of Azkaban","year":2004,"uri":"https://boxd.it/29Qy","category":"ハリーポッター シリーズ","order":3,"star":4.0,"oldScore":90,"added":false,"_seq":33,"englishTitle":"Harry Potter and the Prisoner of Azkaban"},{"id":"lb-34-23De","title":"ハウルの動く城","lbTitle":"Howl's Moving Castle","year":2004,"uri":"https://boxd.it/23De","category":"スタジオジブリ系作品","order":7,"star":3.5,"oldScore":84,"added":false,"_seq":34,"englishTitle":"Howl's Moving Castle"},{"id":"lb-35-29QS","title":"ハリーポッターと賢者の石","lbTitle":"Harry Potter and the Philosopher's Stone","year":2001,"uri":"https://boxd.it/29QS","category":"ハリーポッター シリーズ","order":1,"star":3.0,"oldScore":83,"added":false,"_seq":35,"englishTitle":"Harry Potter and the Philosopher's Stone"},{"id":"lb-36-29FA","title":"グッドフェローズ","lbTitle":"GoodFellas","year":1990,"uri":"https://boxd.it/29FA","category":"マフィア、クライム","order":5,"star":4.0,"oldScore":87,"added":false,"_seq":36,"englishTitle":"GoodFellas"},{"id":"lb-37-72s","title":"スターウォーズ4","lbTitle":"Star Wars","year":1977,"uri":"https://boxd.it/72s","category":"スターウォーズシリーズ","order":4,"star":4.0,"oldScore":87,"added":false,"_seq":37,"englishTitle":"Star Wars"},{"id":"lb-38-4E5i","title":"プリズナーズ","lbTitle":"Prisoners","year":2013,"uri":"https://boxd.it/4E5i","category":"サスペンス、ミステリー","order":13,"star":3.5,"oldScore":85,"added":false,"_seq":38,"englishTitle":"Prisoners"},{"id":"lb-39-2DjO","title":"マッドマックス 怒りのデス・ロード","lbTitle":"Mad Max: Fury Road","year":2015,"uri":"https://boxd.it/2DjO","category":"アクション","order":18,"star":4.5,"oldScore":96,"added":false,"_seq":39,"englishTitle":"Mad Max: Fury Road"},{"id":"lb-40-aboM","title":"スパイダーマン/ホームカミング","lbTitle":"Spider-Man: Homecoming","year":2017,"uri":"https://boxd.it/aboM","category":"MCU作品","order":16,"star":2.5,"oldScore":77,"added":false,"_seq":40,"englishTitle":"Spider-Man: Homecoming"},{"id":"lb-41-cjr4","title":"トップガン マーヴェリック","lbTitle":"Top Gun: Maverick","year":2022,"uri":"https://boxd.it/cjr4","category":"アクション","order":34,"star":4.5,"oldScore":93,"added":false,"_seq":41,"englishTitle":"Top Gun: Maverick"},{"id":"lb-42-1xFW","title":"アベンジャーズ","lbTitle":"The Avengers","year":2012,"uri":"https://boxd.it/1xFW","category":"MCU作品","order":7,"star":3.0,"oldScore":82,"added":false,"_seq":42,"englishTitle":"The Avengers"},{"id":"lb-43-2awY","title":"エイリアン","lbTitle":"Alien","year":1979,"uri":"https://boxd.it/2awY","category":"SF","order":15,"star":3.5,"oldScore":85,"added":false,"_seq":43,"englishTitle":"Alien"},{"id":"lb-44-2bf0","title":"2001年宇宙の旅","lbTitle":"2001: A Space Odyssey","year":1968,"uri":"https://boxd.it/2bf0","category":"SF","order":39,"star":4.0,"oldScore":90,"added":false,"_seq":44,"englishTitle":"2001: A Space Odyssey"},{"id":"lb-45-29VS","title":"キャッチミーイフユーキャン","lbTitle":"Catch Me If You Can","year":2002,"uri":"https://boxd.it/29VS","category":"マフィア、クライム","order":7,"star":3.5,"oldScore":86,"added":false,"_seq":45,"englishTitle":"Catch Me If You Can"},{"id":"lb-46-29Fg","title":"ホームアローン 1","lbTitle":"Home Alone","year":1990,"uri":"https://boxd.it/29Fg","category":"コメディ","order":3,"star":3.0,"oldScore":82,"added":false,"_seq":46,"englishTitle":"Home Alone"},{"id":"lb-47-2aA2","title":"ジュラシックパーク","lbTitle":"Jurassic Park","year":1993,"uri":"https://boxd.it/2aA2","category":"ファンタジー、アドベンチャー","order":12,"star":3.0,"oldScore":83,"added":false,"_seq":47,"englishTitle":"Jurassic Park"},{"id":"lb-48-27Vw","title":"スターウォーズ5","lbTitle":"The Empire Strikes Back","year":1980,"uri":"https://boxd.it/27Vw","category":"スターウォーズシリーズ","order":5,"star":4.0,"oldScore":89,"added":false,"_seq":48,"englishTitle":"The Empire Strikes Back"},{"id":"lb-49-27US","title":"スターウォーズ3","lbTitle":"Star Wars: Episode III – Revenge of the Sith","year":2005,"uri":"https://boxd.it/27US","category":"スターウォーズシリーズ","order":3,"star":4.0,"oldScore":91,"added":false,"_seq":49,"englishTitle":"Star Wars: Episode III – Revenge of the Sith"},{"id":"lb-50-28dA","title":"アイアンマン","lbTitle":"Iron Man","year":2008,"uri":"https://boxd.it/28dA","category":"MCU作品","order":1,"star":3.0,"oldScore":81,"added":false,"_seq":50,"englishTitle":"Iron Man"},{"id":"lb-51-1XLm","title":"インクレディブル・ファミリー","lbTitle":"The Incredibles","year":2004,"uri":"https://boxd.it/1XLm","category":"ピクサー・ディズニー作品","order":16,"star":2.5,"oldScore":77,"added":false,"_seq":51,"englishTitle":"The Incredibles"},{"id":"lb-52-2b5E","title":"ロード・オブ・ザ・リング二つの塔","lbTitle":"The Lord of the Rings: The Two Towers","year":2002,"uri":"https://boxd.it/2b5E","category":"ファンタジー、アドベンチャー","order":18,"star":3.5,"oldScore":86,"added":false,"_seq":52,"englishTitle":"The Lord of the Rings: The Two Towers"},{"id":"lb-53-29QI","title":"秘密の部屋","lbTitle":"Harry Potter and the Chamber of Secrets","year":2002,"uri":"https://boxd.it/29QI","category":"ハリーポッター シリーズ","order":2,"star":3.5,"oldScore":86,"added":false,"_seq":53,"englishTitle":"Harry Potter and the Chamber of Secrets"},{"id":"lb-54-3sAw","title":"ハンガーゲーム2:燃え広がる炎","lbTitle":"The Hunger Games: Catching Fire","year":2013,"uri":"https://boxd.it/3sAw","category":"ファンタジー、アドベンチャー","order":21,"star":3.5,"oldScore":86,"added":false,"_seq":54,"englishTitle":"The Hunger Games: Catching Fire"},{"id":"lb-55-2a46","title":"モンスターズインク","lbTitle":"Monsters, Inc.","year":2001,"uri":"https://boxd.it/2a46","category":"ピクサー・ディズニー作品","order":17,"star":2.0,"oldScore":73,"added":false,"_seq":55,"englishTitle":"Monsters, Inc."},{"id":"lb-56-72i","title":"ファインディング・ニモ","lbTitle":"Finding Nemo","year":2003,"uri":"https://boxd.it/72i","category":"ピクサー・ディズニー作品","order":23,"star":2.5,"oldScore":78,"added":false,"_seq":56,"englishTitle":"Finding Nemo"},{"id":"lb-57-15gO","title":"ラプンツェル","lbTitle":"Tangled","year":2010,"uri":"https://boxd.it/15gO","category":"ピクサー・ディズニー作品","order":11,"star":2.0,"oldScore":76,"added":false,"_seq":57,"englishTitle":"Tangled"},{"id":"lb-58-293w","title":"プレステージ","lbTitle":"The Prestige","year":2006,"uri":"https://boxd.it/293w","category":"サスペンス、ミステリー","order":7,"star":4.5,"oldScore":93,"added":false,"_seq":58,"englishTitle":"The Prestige"},{"id":"lb-59-780m","title":"ナイトクローラー","lbTitle":"Nightcrawler","year":2014,"uri":"https://boxd.it/780m","category":"サスペンス、ミステリー","order":31,"star":3.5,"oldScore":85,"added":false,"_seq":59,"englishTitle":"Nightcrawler"},{"id":"lb-60-2a88","title":"スパイダーマン2","lbTitle":"Spider-Man 2","year":2004,"uri":"https://boxd.it/2a88","category":"スパイダーマン作品","order":2,"star":2.5,"oldScore":77,"added":false,"_seq":60,"englishTitle":"Spider-Man 2"},{"id":"lb-61-297o","title":"マルホランド・ドライブ","lbTitle":"Mulholland Drive","year":2001,"uri":"https://boxd.it/297o","category":"サスペンス、ミステリー","order":28,"star":2.5,"oldScore":78,"added":false,"_seq":61,"englishTitle":"Mulholland Drive"},{"id":"lb-62-2b4w","title":"もののけ姫","lbTitle":"Princess Mononoke","year":1997,"uri":"https://boxd.it/2b4w","category":"スタジオジブリ系作品","order":1,"star":5.0,"oldScore":100,"added":false,"_seq":62,"englishTitle":"Princess Mononoke"},{"id":"lb-63-8MxC","title":"ガーディアンズ・オブ・ギャラクシー:リミックス","lbTitle":"Guardians of the Galaxy Vol. 2","year":2017,"uri":"https://boxd.it/8MxC","category":"MCU作品","order":12,"star":3.5,"oldScore":84,"added":false,"_seq":63,"englishTitle":"Guardians of the Galaxy Vol. 2"},{"id":"lb-64-leq4","title":"TENET テネット","lbTitle":"Tenet","year":2020,"uri":"https://boxd.it/leq4","category":"SF","order":6,"star":3.5,"oldScore":85,"added":false,"_seq":64,"englishTitle":"Tenet"},{"id":"lb-65-2auI","title":"12人の怒れる男","lbTitle":"12 Angry Men","year":1957,"uri":"https://boxd.it/2auI","category":"サスペンス、ミステリー","order":27,"star":4.0,"oldScore":89,"added":false,"_seq":65,"englishTitle":"12 Angry Men"},{"id":"lb-66-2aq2","title":"シンドラーのリスト","lbTitle":"Schindler's List","year":1993,"uri":"https://boxd.it/2aq2","category":"戦争、歴史","order":1,"star":4.0,"oldScore":90,"added":false,"_seq":66,"englishTitle":"Schindler's List"},{"id":"lb-67-1RYk","title":"死の秘宝Part2","lbTitle":"Harry Potter and the Deathly Hallows: Part 2","year":2011,"uri":"https://boxd.it/1RYk","category":"ハリーポッター シリーズ","order":8,"star":4.0,"oldScore":88,"added":false,"_seq":67,"englishTitle":"Harry Potter and the Deathly Hallows: Part 2"},{"id":"lb-68-201Q","title":"ライオンキング","lbTitle":"The Lion King","year":1994,"uri":"https://boxd.it/201Q","category":"ピクサー・ディズニー作品","order":18,"star":2.0,"oldScore":75,"added":false,"_seq":68,"englishTitle":"The Lion King"},{"id":"lb-69-ipeM","title":"僕たちはどう生きるか","lbTitle":"The Boy and the Heron","year":2023,"uri":"https://boxd.it/ipeM","category":"スタジオジブリ系作品","order":15,"star":3.0,"oldScore":82,"added":false,"_seq":69,"englishTitle":"The Boy and the Heron"},{"id":"lb-70-29FU","title":"謎のプリンス","lbTitle":"Harry Potter and the Half-Blood Prince","year":2009,"uri":"https://boxd.it/29FU","category":"ハリーポッター シリーズ","order":6,"star":3.5,"oldScore":85,"added":false,"_seq":70,"englishTitle":"Harry Potter and the Half-Blood Prince"},{"id":"lb-71-27Vm","title":"スターウォーズ6","lbTitle":"Return of the Jedi","year":1983,"uri":"https://boxd.it/27Vm","category":"スターウォーズシリーズ","order":6,"star":4.0,"oldScore":88,"added":false,"_seq":71,"englishTitle":"Return of the Jedi"},{"id":"lb-72-20Z2","title":"ゼア・ウィル・ビー・ブラッド","lbTitle":"There Will Be Blood","year":2007,"uri":"https://boxd.it/20Z2","category":"ドラマ","order":27,"star":2.5,"oldScore":79,"added":false,"_seq":72,"englishTitle":"There Will Be Blood"},{"id":"lb-73-27Vc","title":"スターウォーズ 1","lbTitle":"Star Wars: Episode I – The Phantom Menace","year":1999,"uri":"https://boxd.it/27Vc","category":"スターウォーズシリーズ","order":1,"star":4.0,"oldScore":90,"added":false,"_seq":73,"englishTitle":"Star Wars: Episode I – The Phantom Menace"},{"id":"lb-74-70G","title":"パイレーツ・オブ・カリビアン","lbTitle":"Pirates of the Caribbean: The Curse of the Black Pearl","year":2003,"uri":"https://boxd.it/70G","category":"ファンタジー、アドベンチャー","order":9,"star":3.0,"oldScore":82,"added":false,"_seq":74,"englishTitle":"Pirates of the Caribbean: The Curse of the Black Pearl"},{"id":"lb-75-dgSy","title":"スプリット","lbTitle":"Split","year":2016,"uri":"https://boxd.it/dgSy","category":"スリラー、ホラー","order":12,"star":2.5,"oldScore":77,"added":false,"_seq":75,"englishTitle":"Split"},{"id":"lb-76-4vru","title":"スターウォーズ7","lbTitle":"Star Wars: The Force Awakens","year":2015,"uri":"https://boxd.it/4vru","category":"スターウォーズシリーズ","order":7,"star":3.5,"oldScore":84,"added":false,"_seq":76,"englishTitle":"Star Wars: The Force Awakens"},{"id":"lb-77-2aNq","title":"ゴッドファーザー PART II","lbTitle":"The Godfather Part II","year":1974,"uri":"https://boxd.it/2aNq","category":"マフィア、クライム","order":2,"star":4.0,"oldScore":88,"added":false,"_seq":77,"englishTitle":"The Godfather Part II"},{"id":"lb-78-2aHM","title":"ファーゴ","lbTitle":"Fargo","year":1996,"uri":"https://boxd.it/2aHM","category":"サスペンス、ミステリー","order":14,"star":3.0,"oldScore":83,"added":false,"_seq":78,"englishTitle":"Fargo"},{"id":"lb-79-27PI","title":"アメイジング・スパイダーマン","lbTitle":"The Amazing Spider-Man","year":2012,"uri":"https://boxd.it/27PI","category":"スパイダーマン作品","order":4,"star":2.5,"oldScore":77,"added":false,"_seq":79,"englishTitle":"The Amazing Spider-Man"},{"id":"lb-80-29XY","title":"トレインスポッティング","lbTitle":"Trainspotting","year":1996,"uri":"https://boxd.it/29XY","category":"マフィア、クライム","order":18,"star":2.0,"oldScore":75,"added":false,"_seq":80,"englishTitle":"Trainspotting"},{"id":"lb-81-2aqc","title":"戦場のピアニスト","lbTitle":"The Pianist","year":2002,"uri":"https://boxd.it/2aqc","category":"戦争、歴史","order":3,"star":4.5,"oldScore":96,"added":false,"_seq":81,"englishTitle":"The Pianist"},{"id":"lb-82-8SeG","title":"オデッセイ","lbTitle":"The Martian","year":2015,"uri":"https://boxd.it/8SeG","category":"SF","order":21,"star":3.5,"oldScore":84,"added":false,"_seq":82,"englishTitle":"The Martian"},{"id":"lb-83-2b8S","title":"レオン","lbTitle":"Léon: The Professional","year":1994,"uri":"https://boxd.it/2b8S","category":"アクション","order":1,"star":4.5,"oldScore":95,"added":false,"_seq":83,"englishTitle":"Léon: The Professional"},{"id":"lb-84-29ro","title":"プライベート・ライアン","lbTitle":"Saving Private Ryan","year":1998,"uri":"https://boxd.it/29ro","category":"戦争、歴史","order":2,"star":4.0,"oldScore":88,"added":false,"_seq":84,"englishTitle":"Saving Private Ryan"},{"id":"lb-85-1GjK","title":"ハングオーバー","lbTitle":"The Hangover","year":2009,"uri":"https://boxd.it/1GjK","category":"コメディ","order":7,"star":4.0,"oldScore":88,"added":false,"_seq":85,"englishTitle":"The Hangover"},{"id":"lb-86-cUqs","title":"君の名は。","lbTitle":"Your Name.","year":2016,"uri":"https://boxd.it/cUqs","category":"ほかアニメ","order":25,"star":4.5,"oldScore":93,"added":false,"_seq":86,"englishTitle":"Your Name."},{"id":"lb-87-27V2","title":"スターウォーズ2","lbTitle":"Star Wars: Episode II – Attack of the Clones","year":2002,"uri":"https://boxd.it/27V2","category":"スターウォーズシリーズ","order":2,"star":3.5,"oldScore":85,"added":false,"_seq":87,"englishTitle":"Star Wars: Episode II – Attack of the Clones"},{"id":"lb-88-1RUM","title":"火垂るの墓","lbTitle":"Grave of the Fireflies","year":1988,"uri":"https://boxd.it/1RUM","category":"スタジオジブリ系作品","order":5,"star":4.5,"oldScore":97,"added":false,"_seq":88,"englishTitle":"Grave of the Fireflies"},{"id":"lb-89-5RFA","title":"バードマンあるいは無知がもたらす予期せぬ奇跡","lbTitle":"Birdman or (The Unexpected Virtue of Ignorance)","year":2014,"uri":"https://boxd.it/5RFA","category":"ドラマ","order":30,"star":3.5,"oldScore":86,"added":false,"_seq":89,"englishTitle":"Birdman or (The Unexpected Virtue of Ignorance)"},{"id":"lb-90-71Y","title":"アメリカン・ビューティー","lbTitle":"American Beauty","year":1999,"uri":"https://boxd.it/71Y","category":"ドラマ","order":8,"star":4.0,"oldScore":90,"added":false,"_seq":90,"englishTitle":"American Beauty"},{"id":"lb-91-29Js","title":"シックス・センス","lbTitle":"The Sixth Sense","year":1999,"uri":"https://boxd.it/29Js","category":"スリラー、ホラー","order":1,"star":4.0,"oldScore":88,"added":false,"_seq":91,"englishTitle":"The Sixth Sense"},{"id":"lb-92-xjfE","title":"スマイル","lbTitle":"Smile","year":2022,"uri":"https://boxd.it/xjfE","category":"スリラー、ホラー","order":8,"star":1.5,"oldScore":66,"added":false,"_seq":92,"englishTitle":"Smile"},{"id":"lb-93-2au4","title":"キル・ビル Vol.2","lbTitle":"Kill Bill: Vol. 2","year":2004,"uri":"https://boxd.it/2au4","category":"アクション","order":17,"star":3.0,"oldScore":81,"added":false,"_seq":93,"englishTitle":"Kill Bill: Vol. 2"},{"id":"lb-94-5rje","title":"ベイマックス","lbTitle":"Big Hero 6","year":2014,"uri":"https://boxd.it/5rje","category":"ピクサー・ディズニー作品","order":6,"star":2.5,"oldScore":78,"added":false,"_seq":94,"englishTitle":"Big Hero 6"},{"id":"lb-95-2a7Y","title":"スパイダーマン3","lbTitle":"Spider-Man 3","year":2007,"uri":"https://boxd.it/2a7Y","category":"スパイダーマン作品","order":3,"star":1.5,"oldScore":63,"added":false,"_seq":95,"englishTitle":"Spider-Man 3"},{"id":"lb-96-1WZM","title":"アイアンマン2","lbTitle":"Iron Man 2","year":2010,"uri":"https://boxd.it/1WZM","category":"MCU作品","order":2,"star":2.0,"oldScore":73,"added":false,"_seq":96,"englishTitle":"Iron Man 2"},{"id":"lb-97-2a7u","title":"ダイ・ハード","lbTitle":"Die Hard","year":1988,"uri":"https://boxd.it/2a7u","category":"アクション","order":23,"star":4.5,"oldScore":94,"added":false,"_seq":97,"englishTitle":"Die Hard"},{"id":"lb-98-2bbs","title":"インディ・ジョーンズ レイダース失われたアーク","lbTitle":"Raiders of the Lost Ark","year":1981,"uri":"https://boxd.it/2bbs","category":"ファンタジー、アドベンチャー","order":15,"star":4.0,"oldScore":87,"added":false,"_seq":98,"englishTitle":"Raiders of the Lost Ark"},{"id":"lb-99-4hk0","title":"ハンガーゲーム FINAL:レボリューション","lbTitle":"The Hunger Games: Mockingjay – Part 2","year":2015,"uri":"https://boxd.it/4hk0","category":"ファンタジー、アドベンチャー","order":23,"star":3.5,"oldScore":85,"added":false,"_seq":99,"englishTitle":"The Hunger Games: Mockingjay – Part 2"},{"id":"lb-100-aZes","title":"レディ・プレイヤー1","lbTitle":"Ready Player One","year":2018,"uri":"https://boxd.it/aZes","category":"SF","order":10,"star":4.0,"oldScore":90,"added":false,"_seq":100,"englishTitle":"Ready Player One"},{"id":"lb-101-ce74","title":"フォードvsフェラーリ","lbTitle":"Ford v Ferrari","year":2019,"uri":"https://boxd.it/ce74","category":"ドラマ","order":28,"star":4.0,"oldScore":87,"added":false,"_seq":101,"englishTitle":"Ford v Ferrari"},{"id":"lb-102-1Y2i","title":"トゥモロー・ワールド","lbTitle":"Children of Men","year":2006,"uri":"https://boxd.it/1Y2i","category":"SF","order":34,"star":3.5,"oldScore":86,"added":false,"_seq":102,"englishTitle":"Children of Men"},{"id":"lb-103-bVG","title":"メリダとおそろしの森","lbTitle":"Brave","year":2012,"uri":"https://boxd.it/bVG","category":"ピクサー・ディズニー作品","order":24,"star":1.5,"oldScore":65,"added":false,"_seq":103,"englishTitle":"Brave"},{"id":"lb-104-4n0g","title":"ジュラシックワールド","lbTitle":"Jurassic World","year":2015,"uri":"https://boxd.it/4n0g","category":"ファンタジー、アドベンチャー","order":13,"star":3.0,"oldScore":83,"added":false,"_seq":104,"englishTitle":"Jurassic World"},{"id":"lb-105-2bfk","title":"パイレーツ・オブ・カリビアン2","lbTitle":"Pirates of the Caribbean: Dead Man's Chest","year":2006,"uri":"https://boxd.it/2bfk","category":"ファンタジー、アドベンチャー","order":10,"star":3.0,"oldScore":81,"added":false,"_seq":105,"englishTitle":"Pirates of the Caribbean: Dead Man's Chest"},{"id":"lb-106-29Ik","title":"Vフォー・ヴェンデッタ","lbTitle":"V for Vendetta","year":2005,"uri":"https://boxd.it/29Ik","category":"アクション","order":37,"star":2.0,"oldScore":75,"added":false,"_seq":106,"englishTitle":"V for Vendetta"},{"id":"lb-107-2a0I","title":"メン・イン・ブラック","lbTitle":"Men in Black","year":1997,"uri":"https://boxd.it/2a0I","category":"SF","order":7,"star":3.5,"oldScore":85,"added":false,"_seq":107,"englishTitle":"Men in Black"},{"id":"lb-108-29d2","title":"ミッション:インポッシブル","lbTitle":"Mission: Impossible","year":1996,"uri":"https://boxd.it/29d2","category":"アクション","order":2,"star":3.5,"oldScore":84,"added":false,"_seq":108,"englishTitle":"Mission: Impossible"},{"id":"lb-109-28wi","title":"ナイトミュージアム","lbTitle":"Night at the Museum","year":2006,"uri":"https://boxd.it/28wi","category":"ファンタジー、アドベンチャー","order":6,"star":3.0,"oldScore":81,"added":false,"_seq":109,"englishTitle":"Night at the Museum"},{"id":"lb-110-2aGu","title":"パイレーツ・オブ・カリビアン3","lbTitle":"Pirates of the Caribbean: At World's End","year":2007,"uri":"https://boxd.it/2aGu","category":"ファンタジー、アドベンチャー","order":11,"star":2.5,"oldScore":78,"added":false,"_seq":110,"englishTitle":"Pirates of the Caribbean: At World's End"},{"id":"lb-111-4pD0","title":"オール・ユー・ニード・イズ・キル","lbTitle":"Edge of Tomorrow","year":2014,"uri":"https://boxd.it/4pD0","category":"アクション","order":22,"star":2.5,"oldScore":80,"added":false,"_seq":111,"englishTitle":"Edge of Tomorrow"},{"id":"lb-112-1W4G","title":"天空の城ラピュタ","lbTitle":"Castle in the Sky","year":1986,"uri":"https://boxd.it/1W4G","category":"スタジオジブリ系作品","order":3,"star":4.5,"oldScore":94,"added":false,"_seq":112,"englishTitle":"Castle in the Sky"},{"id":"lb-113-5rI4","title":"ミッション:インポッシブル ローグ・ネイション","lbTitle":"Mission: Impossible – Rogue Nation","year":2015,"uri":"https://boxd.it/5rI4","category":"アクション","order":6,"star":3.0,"oldScore":81,"added":false,"_seq":113,"englishTitle":"Mission: Impossible – Rogue Nation"},{"id":"lb-114-psI","title":"ミッション:インポッシブル ゴースト・プロトコル","lbTitle":"Mission: Impossible – Ghost Protocol","year":2011,"uri":"https://boxd.it/psI","category":"アクション","order":5,"star":3.0,"oldScore":81,"added":false,"_seq":114,"englishTitle":"Mission: Impossible – Ghost Protocol"},{"id":"lb-115-2aWi","title":"マイノリティ・リポート","lbTitle":"Minority Report","year":2002,"uri":"https://boxd.it/2aWi","category":"SF","order":33,"star":3.5,"oldScore":86,"added":false,"_seq":115,"englishTitle":"Minority Report"},{"id":"lb-116-1YYc","title":"GHOST IN THE SHELL／攻殻機動隊","lbTitle":"Ghost in the Shell","year":1995,"uri":"https://boxd.it/1YYc","category":"ほかアニメ","order":13,"star":4.0,"oldScore":92,"added":false,"_seq":116,"englishTitle":"Ghost in the Shell"},{"id":"lb-117-27A4","title":"トレーニングデイ","lbTitle":"Training Day","year":2001,"uri":"https://boxd.it/27A4","category":"マフィア、クライム","order":23,"star":3.0,"oldScore":83,"added":false,"_seq":117,"englishTitle":"Training Day"},{"id":"lb-118-29cS","title":"ミッション:インポッシブル2","lbTitle":"Mission: Impossible II","year":2000,"uri":"https://boxd.it/29cS","category":"アクション","order":3,"star":2.5,"oldScore":80,"added":false,"_seq":118,"englishTitle":"Mission: Impossible II"},{"id":"lb-119-25zS","title":"バトルロワイヤル","lbTitle":"Battle Royale","year":2000,"uri":"https://boxd.it/25zS","category":"邦画","order":8,"star":3.5,"oldScore":85,"added":false,"_seq":119,"englishTitle":"Battle Royale"},{"id":"lb-120-26EO","title":"ボーン・アイデンティティー","lbTitle":"The Bourne Identity","year":2002,"uri":"https://boxd.it/26EO","category":"アクション","order":11,"star":3.5,"oldScore":84,"added":false,"_seq":120,"englishTitle":"The Bourne Identity"},{"id":"lb-121-29BS","title":"プラトーン","lbTitle":"Platoon","year":1986,"uri":"https://boxd.it/29BS","category":"戦争、歴史","order":10,"star":3.5,"oldScore":85,"added":false,"_seq":121,"englishTitle":"Platoon"},{"id":"lb-122-azpu","title":"怪盗グルーの大脱走","lbTitle":"Despicable Me 3","year":2017,"uri":"https://boxd.it/azpu","category":"ほかアニメ","order":7,"star":1.5,"oldScore":70,"added":false,"_seq":122,"englishTitle":"Despicable Me 3"},{"id":"lb-123-29I0","title":"フェイス/オフ","lbTitle":"Face/Off","year":1997,"uri":"https://boxd.it/29I0","category":"アクション","order":27,"star":3.5,"oldScore":86,"added":false,"_seq":123,"englishTitle":"Face/Off"},{"id":"lb-124-103U","title":"メン・イン・ブラック3","lbTitle":"Men in Black 3","year":2012,"uri":"https://boxd.it/103U","category":"SF","order":9,"star":3.5,"oldScore":84,"added":false,"_seq":124,"englishTitle":"Men in Black 3"},{"id":"lb-125-26Eu","title":"ボーン・アルティメイタム","lbTitle":"The Bourne Ultimatum","year":2007,"uri":"https://boxd.it/26Eu","category":"アクション","order":13,"star":3.5,"oldScore":85,"added":false,"_seq":125,"englishTitle":"The Bourne Ultimatum"},{"id":"lb-126-2b9Q","title":"アルマゲドン","lbTitle":"Armageddon","year":1998,"uri":"https://boxd.it/2b9Q","category":"SF","order":23,"star":3.0,"oldScore":82,"added":false,"_seq":126,"englishTitle":"Armageddon"},{"id":"lb-127-28zw","title":"ダイ・ハード2","lbTitle":"Die Hard 2","year":1990,"uri":"https://boxd.it/28zw","category":"アクション","order":24,"star":3.0,"oldScore":82,"added":false,"_seq":127,"englishTitle":"Die Hard 2"},{"id":"lb-128-nyLU","title":"鬼滅の刃無限列車編","lbTitle":"Demon Slayer -Kimetsu no Yaiba- The Movie: Mugen Train","year":2020,"uri":"https://boxd.it/nyLU","category":"ほかアニメ","order":32,"star":1.5,"oldScore":70,"added":false,"_seq":128,"englishTitle":"Demon Slayer -Kimetsu no Yaiba- The Movie: Mugen Train"},{"id":"lb-129-24Nu","title":"トランスポーター","lbTitle":"The Transporter","year":2002,"uri":"https://boxd.it/24Nu","category":"アクション","order":35,"star":0.5,"oldScore":40,"added":false,"_seq":129,"englishTitle":"The Transporter"},{"id":"lb-130-3VH2","title":"ガーディアンズ・オブ・ギャラクシー","lbTitle":"Guardians of the Galaxy","year":2014,"uri":"https://boxd.it/3VH2","category":"MCU作品","order":11,"star":2.5,"oldScore":78,"added":false,"_seq":130,"englishTitle":"Guardians of the Galaxy"},{"id":"lb-131-1OEc","title":"カールじいさんの空飛ぶ家","lbTitle":"Up","year":2009,"uri":"https://boxd.it/1OEc","category":"ピクサー・ディズニー作品","order":2,"star":2.0,"oldScore":76,"added":false,"_seq":131,"englishTitle":"Up"},{"id":"lb-132-aPvy","title":"ローグワン","lbTitle":"Rogue One: A Star Wars Story","year":2016,"uri":"https://boxd.it/aPvy","category":"スターウォーズシリーズ","order":9,"star":4.0,"oldScore":88,"added":false,"_seq":132,"englishTitle":"Rogue One: A Star Wars Story"},{"id":"lb-133-2a1G","title":"E.T.","lbTitle":"E.T. the Extra-Terrestrial","year":1982,"uri":"https://boxd.it/2a1G","category":"SF","order":29,"star":3.5,"oldScore":84,"added":false,"_seq":133,"englishTitle":"E.T. the Extra-Terrestrial"},{"id":"lb-134-aPvo","title":"アナと雪の女王 2","lbTitle":"Frozen II","year":2019,"uri":"https://boxd.it/aPvo","category":"ピクサー・ディズニー作品","order":15,"star":1.5,"oldScore":70,"added":false,"_seq":134,"englishTitle":"Frozen II"},{"id":"lb-135-1ZLI","title":"ジュマンジ","lbTitle":"Jumanji","year":1995,"uri":"https://boxd.it/1ZLI","category":"ファンタジー、アドベンチャー","order":8,"star":2.5,"oldScore":78,"added":false,"_seq":135,"englishTitle":"Jumanji"},{"id":"lb-136-1YVC","title":"グーニーズ","lbTitle":"The Goonies","year":1985,"uri":"https://boxd.it/1YVC","category":"ファンタジー、アドベンチャー","order":7,"star":3.0,"oldScore":81,"added":false,"_seq":136,"englishTitle":"The Goonies"},{"id":"lb-137-2a1c","title":"マトリックス リローデッド","lbTitle":"The Matrix Reloaded","year":2003,"uri":"https://boxd.it/2a1c","category":"SF","order":2,"star":4.5,"oldScore":95,"added":false,"_seq":137,"englishTitle":"The Matrix Reloaded"},{"id":"lb-138-2bc6","title":"風の谷のナウシカ","lbTitle":"Nausicaä of the Valley of the Wind","year":1984,"uri":"https://boxd.it/2bc6","category":"スタジオジブリ系作品","order":4,"star":4.5,"oldScore":97,"added":false,"_seq":138,"englishTitle":"Nausicaä of the Valley of the Wind"},{"id":"lb-139-1Sz6","title":"不思議の国のアリス","lbTitle":"Alice in Wonderland","year":1951,"uri":"https://boxd.it/1Sz6","category":"ピクサー・ディズニー作品","order":4,"star":2.0,"oldScore":76,"added":false,"_seq":139,"englishTitle":"Alice in Wonderland"},{"id":"lb-140-27Wk","title":"カラテ キッド","lbTitle":"The Karate Kid","year":1984,"uri":"https://boxd.it/27Wk","category":"ドラマ","order":19,"star":2.5,"oldScore":78,"added":false,"_seq":140,"englishTitle":"The Karate Kid"},{"id":"lb-141-2a12","title":"マトリックス レボリューションズ","lbTitle":"The Matrix Revolutions","year":2003,"uri":"https://boxd.it/2a12","category":"SF","order":3,"star":4.0,"oldScore":90,"added":false,"_seq":141,"englishTitle":"The Matrix Revolutions"},{"id":"lb-142-2bde","title":"宇宙戦争","lbTitle":"War of the Worlds","year":2005,"uri":"https://boxd.it/2bde","category":"SF","order":24,"star":2.5,"oldScore":79,"added":false,"_seq":142,"englishTitle":"War of the Worlds"},{"id":"lb-143-15HA","title":"カラテ キッド","lbTitle":"The Karate Kid","year":2010,"uri":"https://boxd.it/15HA","category":"ドラマ","order":19,"star":2.5,"oldScore":78,"added":false,"_seq":143,"englishTitle":"The Karate Kid"},{"id":"lb-144-1Mne","title":"猫の恩返し","lbTitle":"The Cat Returns","year":2002,"uri":"https://boxd.it/1Mne","category":"スタジオジブリ系作品","order":13,"star":2.5,"oldScore":80,"added":false,"_seq":144,"englishTitle":"The Cat Returns"},{"id":"lb-145-1S0A","title":"崖の上のポニョ","lbTitle":"Ponyo","year":2008,"uri":"https://boxd.it/1S0A","category":"スタジオジブリ系作品","order":11,"star":3.0,"oldScore":83,"added":false,"_seq":145,"englishTitle":"Ponyo"},{"id":"lb-146-3GNa","title":"アナと雪の女王","lbTitle":"Frozen","year":2013,"uri":"https://boxd.it/3GNa","category":"ピクサー・ディズニー作品","order":14,"star":2.5,"oldScore":78,"added":false,"_seq":146,"englishTitle":"Frozen"},{"id":"lb-147-1WYO","title":"リトルマーメイド","lbTitle":"The Little Mermaid","year":1989,"uri":"https://boxd.it/1WYO","category":"ピクサー・ディズニー作品","order":27,"star":2.0,"oldScore":71,"added":false,"_seq":147,"englishTitle":"The Little Mermaid"},{"id":"lb-148-17uy","title":"耳をすませば","lbTitle":"Whisper of the Heart","year":1995,"uri":"https://boxd.it/17uy","category":"スタジオジブリ系作品","order":6,"star":3.5,"oldScore":86,"added":false,"_seq":148,"englishTitle":"Whisper of the Heart"},{"id":"lb-149-AF4","title":"借り物ぐらしのアリエッティ","lbTitle":"The Secret World of Arrietty","year":2010,"uri":"https://boxd.it/AF4","category":"スタジオジブリ系作品","order":9,"star":2.5,"oldScore":80,"added":false,"_seq":149,"englishTitle":"The Secret World of Arrietty"},{"id":"lb-150-b5EQ","title":"シング","lbTitle":"Sing","year":2016,"uri":"https://boxd.it/b5EQ","category":"ほかアニメ","order":9,"star":2.5,"oldScore":77,"added":false,"_seq":150,"englishTitle":"Sing"},{"id":"lb-151-uvFS","title":"呪術廻戦0","lbTitle":"Jujutsu Kaisen 0","year":2021,"uri":"https://boxd.it/uvFS","category":"ほかアニメ","order":28,"star":2.0,"oldScore":76,"added":false,"_seq":151,"englishTitle":"Jujutsu Kaisen 0"},{"id":"lb-152-89tc","title":"ペングインズ","lbTitle":"Penguins of Madagascar","year":2014,"uri":"https://boxd.it/89tc","category":"ほかアニメ","order":11,"star":1.5,"oldScore":68,"added":false,"_seq":152,"englishTitle":"Penguins of Madagascar"},{"id":"lb-153-1Mvi","title":"平成狸合戦ぽんぽこ","lbTitle":"Pom Poko","year":1994,"uri":"https://boxd.it/1Mvi","category":"スタジオジブリ系作品","order":8,"star":2.5,"oldScore":79,"added":false,"_seq":153,"englishTitle":"Pom Poko"},{"id":"lb-154-1Mn4","title":"カリオストロの城","lbTitle":"The Castle of Cagliostro","year":1979,"uri":"https://boxd.it/1Mn4","category":"スタジオジブリ系作品","order":17,"star":4.0,"oldScore":89,"added":false,"_seq":154,"englishTitle":"The Castle of Cagliostro"},{"id":"lb-155-h2Hu","title":"未来のミライ","lbTitle":"Mirai","year":2018,"uri":"https://boxd.it/h2Hu","category":"ほかアニメ","order":20,"star":2.0,"oldScore":72,"added":false,"_seq":155,"englishTitle":"Mirai"},{"id":"lb-156-ffTY","title":"メアリと魔女","lbTitle":"Mary and The Witch's Flower","year":2017,"uri":"https://boxd.it/ffTY","category":"スタジオジブリ系作品","order":19,"star":2.0,"oldScore":72,"added":false,"_seq":156,"englishTitle":"Mary and The Witch's Flower"},{"id":"lb-157-aaRe","title":"バケモノの子","lbTitle":"The Boy and the Beast","year":2015,"uri":"https://boxd.it/aaRe","category":"ほかアニメ","order":19,"star":1.5,"oldScore":68,"added":false,"_seq":157,"englishTitle":"The Boy and the Beast"},{"id":"lb-158-1oDC","title":"サマーウォーズ","lbTitle":"Summer Wars","year":2009,"uri":"https://boxd.it/1oDC","category":"ほかアニメ","order":16,"star":2.0,"oldScore":73,"added":false,"_seq":158,"englishTitle":"Summer Wars"},{"id":"lb-159-18U8","title":"トゥルーマン・ショー","lbTitle":"The Truman Show","year":1998,"uri":"https://boxd.it/18U8","category":"ドラマ","order":2,"star":3.5,"oldScore":84,"added":false,"_seq":159,"englishTitle":"The Truman Show"},{"id":"lb-160-2b8e","title":"バックトゥザ・フューチャー 1","lbTitle":"Back to the Future","year":1985,"uri":"https://boxd.it/2b8e","category":"SF","order":26,"star":4.0,"oldScore":88,"added":false,"_seq":160,"englishTitle":"Back to the Future"},{"id":"lb-161-2aUc","title":"アメリ","lbTitle":"Amélie","year":2001,"uri":"https://boxd.it/2aUc","category":"恋愛、ミュージカル","order":12,"star":3.0,"oldScore":83,"added":false,"_seq":161,"englishTitle":"Amélie"},{"id":"lb-162-2TTo","title":"世界にひとつのプレイブック","lbTitle":"Silver Linings Playbook","year":2012,"uri":"https://boxd.it/2TTo","category":"恋愛、ミュージカル","order":11,"star":4.0,"oldScore":91,"added":false,"_seq":162,"englishTitle":"Silver Linings Playbook"},{"id":"lb-163-2aYI","title":"バックトゥザ・フューチャー2","lbTitle":"Back to the Future Part II","year":1989,"uri":"https://boxd.it/2aYI","category":"SF","order":27,"star":3.5,"oldScore":84,"added":false,"_seq":163,"englishTitle":"Back to the Future Part II"},{"id":"lb-164-2b3e","title":"恋はデジャ・ブ","lbTitle":"Groundhog Day","year":1993,"uri":"https://boxd.it/2b3e","category":"恋愛、ミュージカル","order":9,"star":3.0,"oldScore":81,"added":false,"_seq":164,"englishTitle":"Groundhog Day"},{"id":"lb-165-29F6","title":"ホームアローン2","lbTitle":"Home Alone 2: Lost in New York","year":1992,"uri":"https://boxd.it/29F6","category":"コメディ","order":4,"star":2.5,"oldScore":80,"added":false,"_seq":165,"englishTitle":"Home Alone 2: Lost in New York"},{"id":"lb-166-3RKw","title":"パディントン","lbTitle":"Paddington","year":2014,"uri":"https://boxd.it/3RKw","category":"ファンタジー、アドベンチャー","order":16,"star":2.0,"oldScore":72,"added":false,"_seq":166,"englishTitle":"Paddington"},{"id":"lb-167-29dc","title":"マダガスカル","lbTitle":"Madagascar","year":2005,"uri":"https://boxd.it/29dc","category":"ほかアニメ","order":10,"star":1.5,"oldScore":68,"added":false,"_seq":167,"englishTitle":"Madagascar"},{"id":"lb-168-2b7U","title":"スナッチ","lbTitle":"Snatch","year":2000,"uri":"https://boxd.it/2b7U","category":"マフィア、クライム","order":20,"star":3.5,"oldScore":85,"added":false,"_seq":168,"englishTitle":"Snatch"},{"id":"lb-169-29rS","title":"マスク","lbTitle":"The Mask","year":1994,"uri":"https://boxd.it/29rS","category":"コメディ","order":1,"star":3.0,"oldScore":82,"added":false,"_seq":169,"englishTitle":"The Mask"},{"id":"lb-170-fz9w","title":"ミニオンズフィーバー","lbTitle":"Minions: The Rise of Gru","year":2022,"uri":"https://boxd.it/fz9w","category":"ほかアニメ","order":3,"star":2.0,"oldScore":75,"added":false,"_seq":170,"englishTitle":"Minions: The Rise of Gru"},{"id":"lb-171-2b0k","title":"バッドマン ダークナイト","lbTitle":"The Dark Knight","year":2008,"uri":"https://boxd.it/2b0k","category":"アクション","order":10,"star":4.5,"oldScore":95,"added":false,"_seq":171,"englishTitle":"The Dark Knight"},{"id":"lb-172-2aHW","title":"羊たちの沈黙","lbTitle":"The Silence of the Lambs","year":1991,"uri":"https://boxd.it/2aHW","category":"スリラー、ホラー","order":2,"star":4.0,"oldScore":87,"added":false,"_seq":172,"englishTitle":"The Silence of the Lambs"},{"id":"lb-173-oCkK","title":"グラス・オニオン","lbTitle":"Glass Onion","year":2022,"uri":"https://boxd.it/oCkK","category":"サスペンス、ミステリー","order":5,"star":2.0,"oldScore":76,"added":false,"_seq":173,"englishTitle":"Glass Onion"},{"id":"lb-174-29VI","title":"レクイエムフォーアドリーム","lbTitle":"Requiem for a Dream","year":2000,"uri":"https://boxd.it/29VI","category":"マフィア、クライム","order":19,"star":3.0,"oldScore":83,"added":false,"_seq":174,"englishTitle":"Requiem for a Dream"},{"id":"lb-175-2aOe","title":"スタンド・バイ・ミー","lbTitle":"Stand by Me","year":1986,"uri":"https://boxd.it/2aOe","category":"ドラマ","order":15,"star":4.0,"oldScore":87,"added":false,"_seq":175,"englishTitle":"Stand by Me"},{"id":"lb-176-2aZm","title":"オーシャンズ11","lbTitle":"Ocean's Eleven","year":2001,"uri":"https://boxd.it/2aZm","category":"マフィア、クライム","order":15,"star":3.5,"oldScore":84,"added":false,"_seq":176,"englishTitle":"Ocean's Eleven"},{"id":"lb-177-2aWW","title":"ソウ","lbTitle":"Saw","year":2004,"uri":"https://boxd.it/2aWW","category":"スリラー、ホラー","order":9,"star":3.0,"oldScore":83,"added":false,"_seq":177,"englishTitle":"Saw"},{"id":"lb-178-29XE","title":"ユージュアル・サスペクツ","lbTitle":"The Usual Suspects","year":1995,"uri":"https://boxd.it/29XE","category":"サスペンス、ミステリー","order":2,"star":4.0,"oldScore":92,"added":false,"_seq":178,"englishTitle":"The Usual Suspects"},{"id":"lb-179-2aAG","title":"ミスティック・リバー","lbTitle":"Mystic River","year":2003,"uri":"https://boxd.it/2aAG","category":"サスペンス、ミステリー","order":24,"star":3.0,"oldScore":83,"added":false,"_seq":179,"englishTitle":"Mystic River"},{"id":"lb-180-27oC","title":"L.A.コンフィデンシャル","lbTitle":"L.A. Confidential","year":1997,"uri":"https://boxd.it/27oC","category":"サスペンス、ミステリー","order":9,"star":3.5,"oldScore":84,"added":false,"_seq":180,"englishTitle":"L.A. Confidential"},{"id":"lb-181-2aB0","title":"インソムニア","lbTitle":"Insomnia","year":2002,"uri":"https://boxd.it/2aB0","category":"サスペンス、ミステリー","order":32,"star":3.5,"oldScore":84,"added":false,"_seq":181,"englishTitle":"Insomnia"},{"id":"lb-182-dR3i","title":"ウィンドリバー","lbTitle":"Wind River","year":2017,"uri":"https://boxd.it/dR3i","category":"サスペンス、ミステリー","order":34,"star":3.0,"oldScore":83,"added":false,"_seq":182,"englishTitle":"Wind River"},{"id":"lb-183-x1OG","title":"イカゲーム","lbTitle":"Squid Game","year":2021,"uri":"https://boxd.it/x1OG","category":"Letterboxd追加","order":999999,"star":3.0,"oldScore":81,"added":false,"_seq":183,"englishTitle":"Squid Game"},{"id":"lb-184-2aH8","title":"アマデウス","lbTitle":"Amadeus","year":1984,"uri":"https://boxd.it/2aH8","category":"サスペンス、ミステリー","order":43,"star":3.5,"oldScore":85,"added":false,"_seq":184,"englishTitle":"Amadeus"},{"id":"lb-185-HTIi","title":"テイラー・スウィフト：THE ERAS TOUR","lbTitle":"Taylor Swift: The Eras Tour","year":2023,"uri":"https://boxd.it/HTIi","category":"Letterboxd追加","order":999999,"star":4.0,"oldScore":89,"added":false,"_seq":185,"englishTitle":"Taylor Swift: The Eras Tour"},{"id":"lb-186-uRS","title":"告白","lbTitle":"Confessions","year":2010,"uri":"https://boxd.it/uRS","category":"邦画","order":4,"star":3.0,"oldScore":81,"added":false,"_seq":186,"englishTitle":"Confessions"},{"id":"lb-187-y2b8","title":"ワンピースフィルムレッド","lbTitle":"One Piece Film Red","year":2022,"uri":"https://boxd.it/y2b8","category":"ほかアニメ","order":30,"star":2.5,"oldScore":78,"added":false,"_seq":187,"englishTitle":"One Piece Film Red"},{"id":"lb-188-1BWM","title":"時計仕掛けの摩天楼","lbTitle":"Detective Conan: The Time Bombed Skyscraper","year":1997,"uri":"https://boxd.it/1BWM","category":"コナン映画","order":27,"star":2.5,"oldScore":77,"added":false,"_seq":188,"englishTitle":"Detective Conan: The Time Bombed Skyscraper"},{"id":"lb-189-1BSK","title":"14番目の標的","lbTitle":"Case Closed: The Fourteenth Target","year":1998,"uri":"https://boxd.it/1BSK","category":"コナン映画","order":28,"star":2.5,"oldScore":77,"added":false,"_seq":189,"englishTitle":"Case Closed: The Fourteenth Target"},{"id":"lb-190-1oLc","title":"世紀末の魔術師","lbTitle":"Detective Conan: The Last Wizard of the Century","year":1999,"uri":"https://boxd.it/1oLc","category":"コナン映画","order":26,"star":2.0,"oldScore":73,"added":false,"_seq":190,"englishTitle":"Detective Conan: The Last Wizard of the Century"},{"id":"lb-191-1D56","title":"瞳の中の暗殺者","lbTitle":"Detective Conan: Captured in Her Eyes","year":2000,"uri":"https://boxd.it/1D56","category":"コナン映画","order":25,"star":2.5,"oldScore":78,"added":false,"_seq":191,"englishTitle":"Detective Conan: Captured in Her Eyes"},{"id":"lb-192-1hUc","title":"コナン 天国へのカウントダウン","lbTitle":"Case Closed: Countdown to Heaven","year":2001,"uri":"https://boxd.it/1hUc","category":"コナン映画","order":2,"star":2.5,"oldScore":77,"added":false,"_seq":192,"englishTitle":"Case Closed: Countdown to Heaven"},{"id":"lb-193-1tqo","title":"コナン ベイカー街の亡霊","lbTitle":"Detective Conan: The Phantom of Baker Street","year":2002,"uri":"https://boxd.it/1tqo","category":"コナン映画","order":3,"star":3.0,"oldScore":81,"added":false,"_seq":193,"englishTitle":"Detective Conan: The Phantom of Baker Street"},{"id":"lb-194-14eC","title":"銀翼の奇術師","lbTitle":"Detective Conan: Magician of the Silver Sky","year":2004,"uri":"https://boxd.it/14eC","category":"コナン映画","order":23,"star":1.5,"oldScore":63,"added":false,"_seq":194,"englishTitle":"Detective Conan: Magician of the Silver Sky"},{"id":"lb-195-14ei","title":"探偵たちの鎮魂歌","lbTitle":"Detective Conan: The Private Eyes' Requiem","year":2006,"uri":"https://boxd.it/14ei","category":"コナン映画","order":21,"star":2.0,"oldScore":71,"added":false,"_seq":195,"englishTitle":"Detective Conan: The Private Eyes' Requiem"},{"id":"lb-196-14dY","title":"戦慄の楽譜","lbTitle":"Detective Conan: Full Score of Fear","year":2008,"uri":"https://boxd.it/14dY","category":"コナン映画","order":19,"star":1.5,"oldScore":64,"added":false,"_seq":196,"englishTitle":"Detective Conan: Full Score of Fear"},{"id":"lb-197-1oRu","title":"漆黒の追跡者","lbTitle":"Detective Conan: The Raven Chaser","year":2009,"uri":"https://boxd.it/1oRu","category":"コナン映画","order":18,"star":2.5,"oldScore":78,"added":false,"_seq":197,"englishTitle":"Detective Conan: The Raven Chaser"},{"id":"lb-198-42Mo","title":"11人目のストライカー","lbTitle":"Detective Conan: The Eleventh Striker","year":2012,"uri":"https://boxd.it/42Mo","category":"コナン映画","order":29,"star":1.5,"oldScore":67,"added":false,"_seq":198,"englishTitle":"Detective Conan: The Eleventh Striker"},{"id":"lb-199-6Kya","title":"コナン 絶海の探偵","lbTitle":"Detective Conan: Private Eye in the Distant Sea","year":2013,"uri":"https://boxd.it/6Kya","category":"コナン映画","order":15,"star":1.5,"oldScore":64,"added":false,"_seq":199,"englishTitle":"Detective Conan: Private Eye in the Distant Sea"},{"id":"lb-200-7BEA","title":"コナン 異次元の狙撃手","lbTitle":"Detective Conan: Dimensional Sniper","year":2014,"uri":"https://boxd.it/7BEA","category":"コナン映画","order":4,"star":2.5,"oldScore":78,"added":false,"_seq":200,"englishTitle":"Detective Conan: Dimensional Sniper"},{"id":"lb-201-aeu4","title":"業火の向日葵","lbTitle":"Case Closed: Sunflowers of Inferno","year":2015,"uri":"https://boxd.it/aeu4","category":"コナン映画","order":13,"star":1.0,"oldScore":58,"added":false,"_seq":201,"englishTitle":"Case Closed: Sunflowers of Inferno"},{"id":"lb-202-d1km","title":"コナン 純黒の悪夢","lbTitle":"Detective Conan: The Darkest Nightmare","year":2016,"uri":"https://boxd.it/d1km","category":"コナン映画","order":12,"star":2.5,"oldScore":77,"added":false,"_seq":202,"englishTitle":"Detective Conan: The Darkest Nightmare"},{"id":"lb-203-fyxW","title":"コナン から紅の恋歌","lbTitle":"Case Closed: The Crimson Love Letter","year":2017,"uri":"https://boxd.it/fyxW","category":"コナン映画","order":5,"star":1.5,"oldScore":65,"added":false,"_seq":203,"englishTitle":"Case Closed: The Crimson Love Letter"},{"id":"lb-204-hLIM","title":"コナン ゼロの執行人","lbTitle":"Case Closed: Zero the Enforcer","year":2018,"uri":"https://boxd.it/hLIM","category":"コナン映画","order":11,"star":1.5,"oldScore":66,"added":false,"_seq":204,"englishTitle":"Case Closed: Zero the Enforcer"},{"id":"lb-205-1UlA","title":"ニューシネマパラダイス","lbTitle":"Cinema Paradiso","year":1988,"uri":"https://boxd.it/1UlA","category":"ドラマ","order":13,"star":4.0,"oldScore":90,"added":false,"_seq":205,"englishTitle":"Cinema Paradiso"},{"id":"lb-206-9vSA","title":"キャプテン・マーベル","lbTitle":"Captain Marvel","year":2019,"uri":"https://boxd.it/9vSA","category":"MCU作品","order":18,"star":1.5,"oldScore":63,"added":false,"_seq":206,"englishTitle":"Captain Marvel"},{"id":"lb-207-29yE","title":"アラジン","lbTitle":"Aladdin","year":1992,"uri":"https://boxd.it/29yE","category":"ピクサー・ディズニー作品","order":26,"star":1.5,"oldScore":70,"added":false,"_seq":207,"englishTitle":"Aladdin"},{"id":"lb-208-1MLK","title":"サウンド・オブ・ミュージック","lbTitle":"The Sound of Music","year":1965,"uri":"https://boxd.it/1MLK","category":"恋愛、ミュージカル","order":2,"star":3.0,"oldScore":83,"added":false,"_seq":208,"englishTitle":"The Sound of Music"},{"id":"lb-209-1XhG","title":"美女と野獣","lbTitle":"Beauty and the Beast","year":1991,"uri":"https://boxd.it/1XhG","category":"ピクサー・ディズニー作品","order":20,"star":1.5,"oldScore":70,"added":false,"_seq":209,"englishTitle":"Beauty and the Beast"},{"id":"lb-210-8tfY","title":"モアナと伝説の海","lbTitle":"Moana","year":2016,"uri":"https://boxd.it/8tfY","category":"ピクサー・ディズニー作品","order":22,"star":2.0,"oldScore":71,"added":false,"_seq":210,"englishTitle":"Moana"},{"id":"lb-211-ar0c","title":"美女と野獣","lbTitle":"Beauty and the Beast","year":2017,"uri":"https://boxd.it/ar0c","category":"ピクサー・ディズニー作品","order":20,"star":2.5,"oldScore":77,"added":false,"_seq":211,"englishTitle":"Beauty and the Beast"},{"id":"lb-212-acjI","title":"グレイテストショーマン","lbTitle":"The Greatest Showman","year":2017,"uri":"https://boxd.it/acjI","category":"恋愛、ミュージカル","order":8,"star":3.5,"oldScore":84,"added":false,"_seq":212,"englishTitle":"The Greatest Showman"},{"id":"lb-213-2TTS","title":"シュガー・ラッシュ","lbTitle":"Wreck-It Ralph","year":2012,"uri":"https://boxd.it/2TTS","category":"ピクサー・ディズニー作品","order":7,"star":3.0,"oldScore":82,"added":false,"_seq":213,"englishTitle":"Wreck-It Ralph"},{"id":"lb-214-2aoA","title":"実写メリーポピンズ","lbTitle":"Mary Poppins","year":1964,"uri":"https://boxd.it/2aoA","category":"ピクサー・ディズニー作品","order":29,"star":2.5,"oldScore":79,"added":false,"_seq":214,"englishTitle":"Mary Poppins"},{"id":"lb-215-aJ5E","title":"ペット","lbTitle":"The Secret Life of Pets","year":2016,"uri":"https://boxd.it/aJ5E","category":"ほかアニメ","order":1,"star":2.0,"oldScore":75,"added":false,"_seq":215,"englishTitle":"The Secret Life of Pets"},{"id":"lb-216-1DD8","title":"怪盗グルーの月泥棒","lbTitle":"Despicable Me","year":2010,"uri":"https://boxd.it/1DD8","category":"ほかアニメ","order":5,"star":2.0,"oldScore":75,"added":false,"_seq":216,"englishTitle":"Despicable Me"},{"id":"lb-217-3gg0","title":"怪盗グルーのミニオン危機一髪","lbTitle":"Despicable Me 2","year":2013,"uri":"https://boxd.it/3gg0","category":"ほかアニメ","order":6,"star":2.0,"oldScore":73,"added":false,"_seq":217,"englishTitle":"Despicable Me 2"},{"id":"lb-218-6jCO","title":"ミニオンズ","lbTitle":"Minions","year":2015,"uri":"https://boxd.it/6jCO","category":"ほかアニメ","order":2,"star":2.0,"oldScore":73,"added":false,"_seq":218,"englishTitle":"Minions"},{"id":"lb-219-on14","title":"えんとつ町のプペル","lbTitle":"Poupelle of Chimney Town","year":2020,"uri":"https://boxd.it/on14","category":"ほかアニメ","order":15,"star":1.5,"oldScore":67,"added":false,"_seq":219,"englishTitle":"Poupelle of Chimney Town"},{"id":"lb-220-Cgri","title":"ハイキュー","lbTitle":"HAIKYU!! The Dumpster Battle","year":2024,"uri":"https://boxd.it/Cgri","category":"ほかアニメ","order":29,"star":1.0,"oldScore":57,"added":false,"_seq":220,"englishTitle":"HAIKYU!! The Dumpster Battle"},{"id":"lb-221-7VEK","title":"スタンド・バイ・ミー ドラえもん","lbTitle":"Stand by Me Doraemon","year":2014,"uri":"https://boxd.it/7VEK","category":"ほかアニメ","order":35,"star":2.5,"oldScore":77,"added":false,"_seq":221,"englishTitle":"Stand by Me Doraemon"},{"id":"lb-222-hSNY","title":"ドラえもん 宝島","lbTitle":"Doraemon: Nobita's Treasure Island","year":2018,"uri":"https://boxd.it/hSNY","category":"ほかアニメ","order":38,"star":1.5,"oldScore":70,"added":false,"_seq":222,"englishTitle":"Doraemon: Nobita's Treasure Island"},{"id":"lb-223-rkrO","title":"スタンド・バイ・ミードラえもん2","lbTitle":"Stand by Me Doraemon 2","year":2020,"uri":"https://boxd.it/rkrO","category":"ほかアニメ","order":36,"star":2.0,"oldScore":73,"added":false,"_seq":223,"englishTitle":"Stand by Me Doraemon 2"},{"id":"lb-224-68Wo","title":"真夏の方程式","lbTitle":"Midsummer's Equation","year":2013,"uri":"https://boxd.it/68Wo","category":"邦画","order":2,"star":2.5,"oldScore":78,"added":false,"_seq":224,"englishTitle":"Midsummer's Equation"},{"id":"lb-225-A7Am","title":"沈黙のパレード","lbTitle":"Silent Parade","year":2022,"uri":"https://boxd.it/A7Am","category":"邦画","order":3,"star":2.0,"oldScore":75,"added":false,"_seq":225,"englishTitle":"Silent Parade"},{"id":"lb-226-g0d6","title":"君の膵臓をたべたい","lbTitle":"Let Me Eat Your Pancreas","year":2017,"uri":"https://boxd.it/g0d6","category":"邦画","order":5,"star":2.5,"oldScore":80,"added":false,"_seq":226,"englishTitle":"Let Me Eat Your Pancreas"},{"id":"lb-227-evra","title":"グッドモーニングショー","lbTitle":"Good Morning Show","year":2016,"uri":"https://boxd.it/evra","category":"邦画","order":6,"star":2.5,"oldScore":79,"added":false,"_seq":227,"englishTitle":"Good Morning Show"},{"id":"lb-228-6eCu","title":"ストロベリーナイト","lbTitle":"Strawberry Night","year":2013,"uri":"https://boxd.it/6eCu","category":"邦画","order":9,"star":3.5,"oldScore":84,"added":false,"_seq":228,"englishTitle":"Strawberry Night"},{"id":"lb-229-26tw","title":"リング","lbTitle":"Ring","year":1998,"uri":"https://boxd.it/26tw","category":"邦画","order":10,"star":2.5,"oldScore":80,"added":false,"_seq":229,"englishTitle":"Ring"},{"id":"lb-230-43d0","title":"麒麟の翼","lbTitle":"The Wings of the Kirin","year":2011,"uri":"https://boxd.it/43d0","category":"邦画","order":11,"star":2.0,"oldScore":75,"added":false,"_seq":230,"englishTitle":"The Wings of the Kirin"},{"id":"lb-231-hd9e","title":"祈りの幕が下りる時","lbTitle":"The Crimes That Bind","year":2018,"uri":"https://boxd.it/hd9e","category":"邦画","order":14,"star":2.5,"oldScore":77,"added":false,"_seq":231,"englishTitle":"The Crimes That Bind"},{"id":"lb-232-81oI","title":"テルマエ・ロマエⅡ","lbTitle":"Thermae Romae II","year":2014,"uri":"https://boxd.it/81oI","category":"邦画","order":46,"star":2.0,"oldScore":73,"added":false,"_seq":232,"englishTitle":"Thermae Romae II"},{"id":"lb-233-2pii","title":"トリック劇場版","lbTitle":"Trick: The Movie","year":2002,"uri":"https://boxd.it/2pii","category":"邦画","order":38,"star":2.0,"oldScore":73,"added":false,"_seq":233,"englishTitle":"Trick: The Movie"},{"id":"lb-234-2qRS","title":"トリック霊能力者バトルロワイヤル","lbTitle":"Trick the Movie: Psychic Battle Royale","year":2010,"uri":"https://boxd.it/2qRS","category":"邦画","order":40,"star":2.0,"oldScore":74,"added":false,"_seq":234,"englishTitle":"Trick the Movie: Psychic Battle Royale"},{"id":"lb-235-8JWk","title":"トリックラストステージ","lbTitle":"Trick the Movie: Last Stage","year":2014,"uri":"https://boxd.it/8JWk","category":"邦画","order":41,"star":2.5,"oldScore":80,"added":false,"_seq":235,"englishTitle":"Trick the Movie: Last Stage"},{"id":"lb-236-iLeu","title":"検察側の罪人","lbTitle":"Killing for the Prosecution","year":2018,"uri":"https://boxd.it/iLeu","category":"邦画","order":13,"star":2.0,"oldScore":74,"added":false,"_seq":236,"englishTitle":"Killing for the Prosecution"},{"id":"lb-237-6eCE","title":"プラチナデータ","lbTitle":"Platinum Data","year":2013,"uri":"https://boxd.it/6eCE","category":"邦画","order":31,"star":2.0,"oldScore":74,"added":false,"_seq":237,"englishTitle":"Platinum Data"},{"id":"lb-238-290C","title":"硫黄島からの手紙","lbTitle":"Letters from Iwo Jima","year":2006,"uri":"https://boxd.it/290C","category":"戦争、歴史","order":11,"star":3.0,"oldScore":83,"added":false,"_seq":238,"englishTitle":"Letters from Iwo Jima"},{"id":"lb-239-kidw","title":"マスカレードホテル","lbTitle":"Masquerade Hotel","year":2019,"uri":"https://boxd.it/kidw","category":"邦画","order":23,"star":2.5,"oldScore":78,"added":false,"_seq":239,"englishTitle":"Masquerade Hotel"},{"id":"lb-240-ki8w","title":"キングダム1","lbTitle":"Kingdom","year":2019,"uri":"https://boxd.it/ki8w","category":"邦画","order":49,"star":2.5,"oldScore":78,"added":false,"_seq":240,"englishTitle":"Kingdom"},{"id":"lb-241-fmjS","title":"銀魂","lbTitle":"Gintama","year":2017,"uri":"https://boxd.it/fmjS","category":"邦画","order":50,"star":1.0,"oldScore":53,"added":false,"_seq":241,"englishTitle":"Gintama"},{"id":"lb-242-kif8","title":"コンフィデンスマンJPロマンス編","lbTitle":"The Confidence Man JP - The Movie -","year":2019,"uri":"https://boxd.it/kif8","category":"邦画","order":42,"star":2.5,"oldScore":80,"added":false,"_seq":242,"englishTitle":"The Confidence Man JP - The Movie -"},{"id":"lb-243-orTE","title":"コンフィデンスマンJPプリンセス編","lbTitle":"The Confidence Man JP – Episode of the Princess –","year":2020,"uri":"https://boxd.it/orTE","category":"邦画","order":43,"star":3.0,"oldScore":83,"added":false,"_seq":243,"englishTitle":"The Confidence Man JP – Episode of the Princess –"},{"id":"lb-244-MGuM","title":"スオミの話をしよう","lbTitle":"All About Suomi","year":2024,"uri":"https://boxd.it/MGuM","category":"邦画","order":51,"star":1.5,"oldScore":67,"added":false,"_seq":244,"englishTitle":"All About Suomi"},{"id":"lb-245-z4p4","title":"コンフィデンスマンJP 英雄編","lbTitle":"The Confidence Man JP - Episode of the Hero -","year":2022,"uri":"https://boxd.it/z4p4","category":"邦画","order":44,"star":3.0,"oldScore":82,"added":false,"_seq":245,"englishTitle":"The Confidence Man JP - Episode of the Hero -"},{"id":"lb-246-mqyw","title":"コンフィデンスマンJP 運勢編","lbTitle":"The Confidence Man JP: Fortune","year":2019,"uri":"https://boxd.it/mqyw","category":"Letterboxd追加","order":999999,"star":3.0,"oldScore":81,"added":false,"_seq":246,"englishTitle":"The Confidence Man JP: Fortune"},{"id":"lb-247-1L2a","title":"デスノート1","lbTitle":"Death Note","year":2006,"uri":"https://boxd.it/1L2a","category":"邦画","order":27,"star":2.5,"oldScore":77,"added":false,"_seq":247,"englishTitle":"Death Note"},{"id":"lb-248-1KJs","title":"デスノート2","lbTitle":"Death Note: The Last Name","year":2006,"uri":"https://boxd.it/1KJs","category":"邦画","order":28,"star":2.5,"oldScore":78,"added":false,"_seq":248,"englishTitle":"Death Note: The Last Name"},{"id":"lb-249-4r68","title":"SPEC 天","lbTitle":"SPEC: Heaven","year":2012,"uri":"https://boxd.it/4r68","category":"邦画","order":34,"star":2.0,"oldScore":74,"added":false,"_seq":249,"englishTitle":"SPEC: Heaven"},{"id":"lb-250-bAcS","title":"SPEC 翔","lbTitle":"SPEC: Life","year":2012,"uri":"https://boxd.it/bAcS","category":"邦画","order":33,"star":2.5,"oldScore":80,"added":false,"_seq":250,"englishTitle":"SPEC: Life"},{"id":"lb-251-8TIi","title":"SPEC 結 爻ノ篇","lbTitle":"SPEC: Close Reincarnation","year":2013,"uri":"https://boxd.it/8TIi","category":"邦画","order":36,"star":2.0,"oldScore":71,"added":false,"_seq":251,"englishTitle":"SPEC: Close Reincarnation"},{"id":"lb-252-8THk","title":"SPEC 結 漸ノ篇","lbTitle":"SPEC: Close~Incarnation","year":2013,"uri":"https://boxd.it/8THk","category":"邦画","order":35,"star":2.0,"oldScore":72,"added":false,"_seq":252,"englishTitle":"SPEC: Close~Incarnation"},{"id":"lb-253-SVAW","title":"SPEC","lbTitle":"SPEC ~ First Blood","year":2010,"uri":"https://boxd.it/SVAW","category":"Letterboxd追加","order":999999,"star":3.0,"oldScore":82,"added":false,"_seq":253,"englishTitle":"SPEC ~ First Blood"},{"id":"lb-254-6ZCG","title":"SPEC〜零〜","lbTitle":"SPEC: Zero","year":2013,"uri":"https://boxd.it/6ZCG","category":"Letterboxd追加","order":999999,"star":2.5,"oldScore":78,"added":false,"_seq":254,"englishTitle":"SPEC: Zero"},{"id":"lb-255-xDsy","title":"死刑にいたる病","lbTitle":"Lesson in Murder","year":2022,"uri":"https://boxd.it/xDsy","category":"邦画","order":17,"star":1.5,"oldScore":68,"added":false,"_seq":255,"englishTitle":"Lesson in Murder"},{"id":"lb-256-1HU8","title":"南極物語","lbTitle":"Antarctica","year":1983,"uri":"https://boxd.it/1HU8","category":"邦画","order":18,"star":2.5,"oldScore":77,"added":false,"_seq":256,"englishTitle":"Antarctica"},{"id":"lb-257-2Ev2","title":"犬神家の一族","lbTitle":"Murder of the Inugami Clan","year":2006,"uri":"https://boxd.it/2Ev2","category":"邦画","order":19,"star":2.5,"oldScore":78,"added":false,"_seq":257,"englishTitle":"Murder of the Inugami Clan"},{"id":"lb-258-16ic","title":"フラガール","lbTitle":"Hula Girls","year":2006,"uri":"https://boxd.it/16ic","category":"邦画","order":20,"star":2.0,"oldScore":75,"added":false,"_seq":258,"englishTitle":"Hula Girls"},{"id":"lb-259-N7ZC","title":"侍タイムスリッパー","lbTitle":"A Samurai in Time","year":2023,"uri":"https://boxd.it/N7ZC","category":"邦画","order":22,"star":2.0,"oldScore":71,"added":false,"_seq":259,"englishTitle":"A Samurai in Time"},{"id":"lb-260-b5z2","title":"ソロモンの偽証 前編","lbTitle":"Solomon's Perjury 1: Suspicion","year":2015,"uri":"https://boxd.it/b5z2","category":"邦画","order":47,"star":2.0,"oldScore":73,"added":false,"_seq":260,"englishTitle":"Solomon's Perjury 1: Suspicion"},{"id":"lb-261-1IGQ","title":"月に囚われた男","lbTitle":"Moon","year":2009,"uri":"https://boxd.it/1IGQ","category":"SF","order":12,"star":3.0,"oldScore":83,"added":false,"_seq":261,"englishTitle":"Moon"},{"id":"lb-262-29Du","title":"ガタカ","lbTitle":"Gattaca","year":1997,"uri":"https://boxd.it/29Du","category":"SF","order":17,"star":4.0,"oldScore":92,"added":false,"_seq":262,"englishTitle":"Gattaca"},{"id":"lb-263-6bJM","title":"プレデスティネーション","lbTitle":"Predestination","year":2014,"uri":"https://boxd.it/6bJM","category":"SF","order":18,"star":3.0,"oldScore":83,"added":false,"_seq":263,"englishTitle":"Predestination"},{"id":"lb-264-FPS","title":"TIME/タイム","lbTitle":"In Time","year":2011,"uri":"https://boxd.it/FPS","category":"SF","order":19,"star":2.5,"oldScore":79,"added":false,"_seq":264,"englishTitle":"In Time"},{"id":"lb-265-fdo","title":"ミッション8ミニッツ","lbTitle":"Source Code","year":2011,"uri":"https://boxd.it/fdo","category":"SF","order":30,"star":2.5,"oldScore":79,"added":false,"_seq":265,"englishTitle":"Source Code"},{"id":"lb-266-1Iik","title":"第9地区","lbTitle":"District 9","year":2009,"uri":"https://boxd.it/1Iik","category":"SF","order":38,"star":3.0,"oldScore":83,"added":false,"_seq":266,"englishTitle":"District 9"},{"id":"lb-267-29u8","title":"未知との遭遇","lbTitle":"Close Encounters of the Third Kind","year":1977,"uri":"https://boxd.it/29u8","category":"SF","order":42,"star":3.0,"oldScore":82,"added":false,"_seq":267,"englishTitle":"Close Encounters of the Third Kind"},{"id":"lb-268-29Xu","title":"オズの魔法使い","lbTitle":"The Wizard of Oz","year":1939,"uri":"https://boxd.it/29Xu","category":"ファンタジー、アドベンチャー","order":2,"star":3.0,"oldScore":82,"added":false,"_seq":268,"englishTitle":"The Wizard of Oz"},{"id":"lb-269-1dE0","title":"ネバーエンディング・ストーリー","lbTitle":"The NeverEnding Story","year":1984,"uri":"https://boxd.it/1dE0","category":"ファンタジー、アドベンチャー","order":3,"star":2.5,"oldScore":79,"added":false,"_seq":269,"englishTitle":"The NeverEnding Story"},{"id":"lb-270-iF7M","title":"イエスタデイ","lbTitle":"Yesterday","year":2019,"uri":"https://boxd.it/iF7M","category":"ファンタジー、アドベンチャー","order":5,"star":2.0,"oldScore":74,"added":false,"_seq":270,"englishTitle":"Yesterday"},{"id":"lb-271-29zW","title":"ローマの休日","lbTitle":"Roman Holiday","year":1953,"uri":"https://boxd.it/29zW","category":"恋愛、ミュージカル","order":3,"star":3.0,"oldScore":83,"added":false,"_seq":271,"englishTitle":"Roman Holiday"},{"id":"lb-272-1Soi","title":"ハート・ロッカー","lbTitle":"The Hurt Locker","year":2008,"uri":"https://boxd.it/1Soi","category":"戦争、歴史","order":4,"star":2.5,"oldScore":80,"added":false,"_seq":272,"englishTitle":"The Hurt Locker"},{"id":"lb-273-29Ji","title":"ラストエンペラー","lbTitle":"The Last Emperor","year":1987,"uri":"https://boxd.it/29Ji","category":"戦争、歴史","order":12,"star":3.0,"oldScore":82,"added":false,"_seq":273,"englishTitle":"The Last Emperor"},{"id":"lb-274-1XZ4","title":"ホームアローン3","lbTitle":"Home Alone 3","year":1997,"uri":"https://boxd.it/1XZ4","category":"コメディ","order":5,"star":1.0,"oldScore":56,"added":false,"_seq":274,"englishTitle":"Home Alone 3"},{"id":"lb-275-28sg","title":"ライアーライアー","lbTitle":"Liar Liar","year":1997,"uri":"https://boxd.it/28sg","category":"コメディ","order":6,"star":2.5,"oldScore":78,"added":false,"_seq":275,"englishTitle":"Liar Liar"},{"id":"lb-276-7UmK","title":"人生スイッチ","lbTitle":"Wild Tales","year":2014,"uri":"https://boxd.it/7UmK","category":"コメディ","order":8,"star":3.5,"oldScore":85,"added":false,"_seq":276,"englishTitle":"Wild Tales"},{"id":"lb-277-eOCm","title":"ゲットアウト","lbTitle":"Get Out","year":2017,"uri":"https://boxd.it/eOCm","category":"スリラー、ホラー","order":6,"star":3.0,"oldScore":82,"added":false,"_seq":277,"englishTitle":"Get Out"},{"id":"lb-278-2aoU","title":"キューブ","lbTitle":"Cube","year":1997,"uri":"https://boxd.it/2aoU","category":"スリラー、ホラー","order":7,"star":3.0,"oldScore":83,"added":false,"_seq":278,"englishTitle":"Cube"},{"id":"lb-279-215a","title":"マッチスティックメン","lbTitle":"Matchstick Men","year":2003,"uri":"https://boxd.it/215a","category":"サスペンス、ミステリー","order":11,"star":3.5,"oldScore":86,"added":false,"_seq":279,"englishTitle":"Matchstick Men"},{"id":"lb-280-230G","title":"逃亡者","lbTitle":"The Fugitive","year":1993,"uri":"https://boxd.it/230G","category":"サスペンス、ミステリー","order":12,"star":3.0,"oldScore":82,"added":false,"_seq":280,"englishTitle":"The Fugitive"},{"id":"lb-281-2a3i","title":"ダビンチコード","lbTitle":"The Da Vinci Code","year":2006,"uri":"https://boxd.it/2a3i","category":"サスペンス、ミステリー","order":16,"star":3.0,"oldScore":82,"added":false,"_seq":281,"englishTitle":"The Da Vinci Code"},{"id":"lb-282-1Q9K","title":"天使と悪魔","lbTitle":"Angels & Demons","year":2009,"uri":"https://boxd.it/1Q9K","category":"サスペンス、ミステリー","order":17,"star":3.0,"oldScore":82,"added":false,"_seq":282,"englishTitle":"Angels & Demons"},{"id":"lb-283-hDPg","title":"サーチ","lbTitle":"Searching","year":2018,"uri":"https://boxd.it/hDPg","category":"サスペンス、ミステリー","order":29,"star":3.0,"oldScore":82,"added":false,"_seq":283,"englishTitle":"Searching"},{"id":"lb-284-1Vpy","title":"閉ざされた森","lbTitle":"Basic","year":2003,"uri":"https://boxd.it/1Vpy","category":"サスペンス、ミステリー","order":37,"star":2.0,"oldScore":74,"added":false,"_seq":284,"englishTitle":"Basic"},{"id":"lb-285-2aVu","title":"ラッキーナンバー7","lbTitle":"Lucky Number Slevin","year":2006,"uri":"https://boxd.it/2aVu","category":"サスペンス、ミステリー","order":38,"star":2.5,"oldScore":80,"added":false,"_seq":285,"englishTitle":"Lucky Number Slevin"},{"id":"lb-286-2bdI","title":"ミリオンダラー・ベイビー","lbTitle":"Million Dollar Baby","year":2004,"uri":"https://boxd.it/2bdI","category":"ドラマ","order":6,"star":4.0,"oldScore":90,"added":false,"_seq":286,"englishTitle":"Million Dollar Baby"},{"id":"lb-287-2amk","title":"ビューティフル・マインド","lbTitle":"A Beautiful Mind","year":2001,"uri":"https://boxd.it/2amk","category":"ドラマ","order":11,"star":3.5,"oldScore":86,"added":false,"_seq":287,"englishTitle":"A Beautiful Mind"},{"id":"lb-288-2a6G","title":"アポロ13号","lbTitle":"Apollo 13","year":1995,"uri":"https://boxd.it/2a6G","category":"ドラマ","order":12,"star":3.0,"oldScore":82,"added":false,"_seq":288,"englishTitle":"Apollo 13"},{"id":"lb-289-2avw","title":"レインマン","lbTitle":"Rain Man","year":1988,"uri":"https://boxd.it/2avw","category":"ドラマ","order":14,"star":3.5,"oldScore":85,"added":false,"_seq":289,"englishTitle":"Rain Man"},{"id":"lb-290-26VK","title":"フィールド・オブ・ドリームス","lbTitle":"Field of Dreams","year":1989,"uri":"https://boxd.it/26VK","category":"ドラマ","order":17,"star":3.0,"oldScore":83,"added":false,"_seq":290,"englishTitle":"Field of Dreams"},{"id":"lb-291-dX0","title":"英国王のスピーチ","lbTitle":"The King's Speech","year":2010,"uri":"https://boxd.it/dX0","category":"ドラマ","order":18,"star":2.5,"oldScore":80,"added":false,"_seq":291,"englishTitle":"The King's Speech"},{"id":"lb-292-1S3E","title":"スラムドッグミリオネア","lbTitle":"Slumdog Millionaire","year":2008,"uri":"https://boxd.it/1S3E","category":"ドラマ","order":20,"star":3.0,"oldScore":81,"added":false,"_seq":292,"englishTitle":"Slumdog Millionaire"},{"id":"lb-293-99fw","title":"グランドイリュージョン2","lbTitle":"Now You See Me 2","year":2016,"uri":"https://boxd.it/99fw","category":"マフィア、クライム","order":11,"star":2.0,"oldScore":73,"added":false,"_seq":293,"englishTitle":"Now You See Me 2"},{"id":"lb-294-2Bsu","title":"グランドイリュージョン","lbTitle":"Now You See Me","year":2013,"uri":"https://boxd.it/2Bsu","category":"マフィア、クライム","order":10,"star":2.5,"oldScore":79,"added":false,"_seq":294,"englishTitle":"Now You See Me"},{"id":"lb-295-1Z5s","title":"スティング","lbTitle":"The Sting","year":1973,"uri":"https://boxd.it/1Z5s","category":"マフィア、クライム","order":13,"star":3.5,"oldScore":85,"added":false,"_seq":295,"englishTitle":"The Sting"},{"id":"lb-296-l7zS","title":"ミッション:インポッシブル/デッドレコニング PART ONE","lbTitle":"Mission: Impossible – Dead Reckoning","year":2023,"uri":"https://boxd.it/l7zS","category":"アクション","order":8,"star":4.0,"oldScore":88,"added":false,"_seq":296,"englishTitle":"Mission: Impossible – Dead Reckoning"},{"id":"lb-297-28zG","title":"ダイ・ハード3","lbTitle":"Die Hard With a Vengeance","year":1995,"uri":"https://boxd.it/28zG","category":"アクション","order":25,"star":3.0,"oldScore":82,"added":false,"_seq":297,"englishTitle":"Die Hard With a Vengeance"},{"id":"lb-298-28Uk","title":"ロッキー","lbTitle":"Rocky","year":1976,"uri":"https://boxd.it/28Uk","category":"アクション","order":30,"star":4.0,"oldScore":87,"added":false,"_seq":298,"englishTitle":"Rocky"},{"id":"lb-299-28U0","title":"ランボー","lbTitle":"First Blood","year":1982,"uri":"https://boxd.it/28U0","category":"アクション","order":36,"star":3.5,"oldScore":84,"added":false,"_seq":299,"englishTitle":"First Blood"},{"id":"lb-300-28Vs","title":"アメリカン・サイコ","lbTitle":"American Psycho","year":2000,"uri":"https://boxd.it/28Vs","category":"マフィア、クライム","order":25,"star":2.5,"oldScore":79,"added":false,"_seq":300,"englishTitle":"American Psycho"},{"id":"lb-301-2a2a","title":"シティ・オブ・ゴッド","lbTitle":"City of God","year":2002,"uri":"https://boxd.it/2a2a","category":"マフィア、クライム","order":26,"star":4.0,"oldScore":90,"added":false,"_seq":301,"englishTitle":"City of God"},{"id":"lb-302-2E2E","title":"アバターウェイ・オブ・ウォーター","lbTitle":"Avatar: The Way of Water","year":2022,"uri":"https://boxd.it/2E2E","category":"アクション","order":21,"star":3.5,"oldScore":86,"added":false,"_seq":302,"englishTitle":"Avatar: The Way of Water"},{"id":"lb-303-2aQY","title":"ターミネーター","lbTitle":"The Terminator","year":1984,"uri":"https://boxd.it/2aQY","category":"アクション","order":31,"star":3.5,"oldScore":85,"added":false,"_seq":303,"englishTitle":"The Terminator"},{"id":"lb-304-27M0","title":"バタフライエフェクト","lbTitle":"The Butterfly Effect","year":2004,"uri":"https://boxd.it/27M0","category":"SF","order":44,"star":3.5,"oldScore":86,"added":false,"_seq":304,"englishTitle":"The Butterfly Effect"},{"id":"lb-305-RKla","title":"コナン 隻眼の残像","lbTitle":"Detective Conan: One-Eyed Flashback","year":2025,"uri":"https://boxd.it/RKla","category":"コナン映画","order":7,"star":1.5,"oldScore":70,"added":false,"_seq":305,"englishTitle":"Detective Conan: One-Eyed Flashback"},{"id":"lb-306-fA7G","title":"DUNE/デューン 砂の惑星","lbTitle":"Dune","year":2021,"uri":"https://boxd.it/fA7G","category":"アクション","order":14,"star":2.5,"oldScore":80,"added":false,"_seq":306,"englishTitle":"Dune"},{"id":"lb-307-eSjI","title":"ライオンキング","lbTitle":"The Lion King","year":2019,"uri":"https://boxd.it/eSjI","category":"ピクサー・ディズニー作品","order":18,"star":2.0,"oldScore":75,"added":false,"_seq":307,"englishTitle":"The Lion King"},{"id":"lb-308-kPxE","title":"天気の子","lbTitle":"Weathering with You","year":2019,"uri":"https://boxd.it/kPxE","category":"ほかアニメ","order":26,"star":4.5,"oldScore":93,"added":false,"_seq":308,"englishTitle":"Weathering with You"},{"id":"lb-309-2aZ2","title":"オーシャンズ12","lbTitle":"Ocean's Twelve","year":2004,"uri":"https://boxd.it/2aZ2","category":"マフィア、クライム","order":16,"star":2.5,"oldScore":79,"added":false,"_seq":309,"englishTitle":"Ocean's Twelve"},{"id":"lb-310-azpY","title":"スパイダーマン:スパイダーバース","lbTitle":"Spider-Man: Into the Spider-Verse","year":2018,"uri":"https://boxd.it/azpY","category":"スパイダーマン作品","order":6,"star":4.0,"oldScore":89,"added":false,"_seq":310,"englishTitle":"Spider-Man: Into the Spider-Verse"},{"id":"lb-311-z1jW","title":"シビル・ウォー アメリカ最後の日","lbTitle":"Civil War","year":2024,"uri":"https://boxd.it/z1jW","category":"戦争、歴史","order":15,"star":2.5,"oldScore":77,"added":false,"_seq":311,"englishTitle":"Civil War"},{"id":"lb-312-1SRY","title":"用心棒","lbTitle":"Yojimbo","year":1961,"uri":"https://boxd.it/1SRY","category":"邦画","order":53,"star":4.0,"oldScore":89,"added":false,"_seq":312,"englishTitle":"Yojimbo"},{"id":"lb-313-29eY","title":"博士の異常な愛情","lbTitle":"Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb","year":1964,"uri":"https://boxd.it/29eY","category":"コメディ","order":11,"star":3.5,"oldScore":85,"added":false,"_seq":313,"englishTitle":"Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb"},{"id":"lb-314-1blA","title":"CURE キュア","lbTitle":"Cure","year":1997,"uri":"https://boxd.it/1blA","category":"邦画","order":57,"star":3.5,"oldScore":85,"added":false,"_seq":314,"englishTitle":"Cure"},{"id":"lb-315-g32A","title":"20年目の告白私が犯人です","lbTitle":"Memoirs of a Murderer","year":2017,"uri":"https://boxd.it/g32A","category":"邦画","order":7,"star":3.0,"oldScore":82,"added":false,"_seq":315,"englishTitle":"Memoirs of a Murderer"},{"id":"lb-316-ekeY","title":"ワンダー 君は太陽","lbTitle":"Wonder","year":2017,"uri":"https://boxd.it/ekeY","category":"ドラマ","order":23,"star":1.5,"oldScore":63,"added":false,"_seq":316,"englishTitle":"Wonder"},{"id":"lb-317-7FPC","title":"ファンタスティックビースト 1","lbTitle":"Fantastic Beasts and Where to Find Them","year":2016,"uri":"https://boxd.it/7FPC","category":"ハリーポッター シリーズ","order":9,"star":2.0,"oldScore":74,"added":false,"_seq":317,"englishTitle":"Fantastic Beasts and Where to Find Them"},{"id":"lb-318-84xS","title":"ズートピア","lbTitle":"Zootopia","year":2016,"uri":"https://boxd.it/84xS","category":"ピクサー・ディズニー作品","order":12,"star":3.5,"oldScore":84,"added":false,"_seq":318,"englishTitle":"Zootopia"},{"id":"lb-319-2ab2","title":"サイコ","lbTitle":"Psycho","year":1960,"uri":"https://boxd.it/2ab2","category":"スリラー、ホラー","order":13,"star":3.5,"oldScore":84,"added":false,"_seq":319,"englishTitle":"Psycho"},{"id":"lb-320-28r8","title":"ミシシッピバーニング","lbTitle":"Mississippi Burning","year":1988,"uri":"https://boxd.it/28r8","category":"サスペンス、ミステリー","order":41,"star":3.0,"oldScore":81,"added":false,"_seq":320,"englishTitle":"Mississippi Burning"},{"id":"lb-321-2aNK","title":"ゴッドファーザー","lbTitle":"The Godfather","year":1972,"uri":"https://boxd.it/2aNK","category":"マフィア、クライム","order":1,"star":4.0,"oldScore":90,"added":false,"_seq":321,"englishTitle":"The Godfather"},{"id":"lb-322-2aeA","title":"カッコーの巣の上で","lbTitle":"One Flew Over the Cuckoo's Nest","year":1975,"uri":"https://boxd.it/2aeA","category":"ドラマ","order":4,"star":4.5,"oldScore":95,"added":false,"_seq":322,"englishTitle":"One Flew Over the Cuckoo's Nest"},{"id":"lb-323-1VEo","title":"ウォーリー","lbTitle":"WALL·E","year":2008,"uri":"https://boxd.it/1VEo","category":"ピクサー・ディズニー作品","order":1,"star":4.5,"oldScore":93,"added":false,"_seq":323,"englishTitle":"WALL·E"},{"id":"lb-324-3qi6","title":"アベンジャーズ/エイジ・オブ・ウルトロン","lbTitle":"Avengers: Age of Ultron","year":2015,"uri":"https://boxd.it/3qi6","category":"MCU作品","order":8,"star":2.0,"oldScore":72,"added":false,"_seq":324,"englishTitle":"Avengers: Age of Ultron"},{"id":"lb-325-b5zc","title":"ソロモンの偽証 後編","lbTitle":"Solomon's Perjury 2: Judgment","year":2015,"uri":"https://boxd.it/b5zc","category":"邦画","order":48,"star":2.0,"oldScore":74,"added":false,"_seq":325,"englishTitle":"Solomon's Perjury 2: Judgment"},{"id":"lb-326-4hka","title":"ハンガーゲーム FINAL:レジスタンス","lbTitle":"The Hunger Games: Mockingjay – Part 1","year":2014,"uri":"https://boxd.it/4hka","category":"ファンタジー、アドベンチャー","order":22,"star":3.0,"oldScore":81,"added":false,"_seq":326,"englishTitle":"The Hunger Games: Mockingjay – Part 1"},{"id":"lb-327-4kUU","title":"ライアーゲーム -再生-","lbTitle":"Liar Game: Reborn","year":2012,"uri":"https://boxd.it/4kUU","category":"Letterboxd追加","order":999999,"star":2.0,"oldScore":72,"added":false,"_seq":327,"englishTitle":"Liar Game: Reborn"},{"id":"lb-328-DAQ","title":"ライアーゲーム ファイナルステージ","lbTitle":"Liar Game: The Final Stage","year":2010,"uri":"https://boxd.it/DAQ","category":"邦画","order":37,"star":2.5,"oldScore":78,"added":false,"_seq":328,"englishTitle":"Liar Game: The Final Stage"},{"id":"lb-329-4TUK","title":"イコライザー","lbTitle":"The Equalizer","year":2014,"uri":"https://boxd.it/4TUK","category":"アクション","order":26,"star":1.5,"oldScore":63,"added":false,"_seq":329,"englishTitle":"The Equalizer"},{"id":"lb-330-4JQS","title":"風立ちぬ","lbTitle":"The Wind Rises","year":2013,"uri":"https://boxd.it/4JQS","category":"スタジオジブリ系作品","order":14,"star":4.0,"oldScore":87,"added":false,"_seq":330,"englishTitle":"The Wind Rises"},{"id":"lb-331-26e2","title":"アイデンティティ","lbTitle":"Identity","year":2003,"uri":"https://boxd.it/26e2","category":"サスペンス、ミステリー","order":21,"star":3.5,"oldScore":86,"added":false,"_seq":331,"englishTitle":"Identity"},{"id":"lb-332-28MA","title":"ディパーテッド","lbTitle":"The Departed","year":2006,"uri":"https://boxd.it/28MA","category":"マフィア、クライム","order":12,"star":4.5,"oldScore":93,"added":false,"_seq":332,"englishTitle":"The Departed"},{"id":"lb-333-2b4m","title":"千と千尋の神隠し","lbTitle":"Spirited Away","year":2001,"uri":"https://boxd.it/2b4m","category":"スタジオジブリ系作品","order":2,"star":4.5,"oldScore":93,"added":false,"_seq":333,"englishTitle":"Spirited Away"},{"id":"lb-334-1Tp2","title":"紅の豚","lbTitle":"Porco Rosso","year":1992,"uri":"https://boxd.it/1Tp2","category":"スタジオジブリ系作品","order":16,"star":4.5,"oldScore":95,"added":false,"_seq":334,"englishTitle":"Porco Rosso"},{"id":"lb-335-2a0y","title":"メン・イン・ブラック2","lbTitle":"Men in Black II","year":2002,"uri":"https://boxd.it/2a0y","category":"SF","order":8,"star":3.0,"oldScore":82,"added":false,"_seq":335,"englishTitle":"Men in Black II"},{"id":"lb-336-qH0","title":"アニマトリックス","lbTitle":"The Animatrix","year":2003,"uri":"https://boxd.it/qH0","category":"Letterboxd追加","order":999999,"star":3.5,"oldScore":86,"added":false,"_seq":336,"englishTitle":"The Animatrix"},{"id":"lb-337-1nRe","title":"砂の器","lbTitle":"The Castle of Sand","year":1974,"uri":"https://boxd.it/1nRe","category":"邦画","order":52,"star":3.0,"oldScore":82,"added":false,"_seq":337,"englishTitle":"The Castle of Sand"},{"id":"lb-338-a9lm","title":"シンゴジラ","lbTitle":"Shin Godzilla","year":2016,"uri":"https://boxd.it/a9lm","category":"邦画","order":29,"star":2.5,"oldScore":79,"added":false,"_seq":338,"englishTitle":"Shin Godzilla"},{"id":"lb-339-lPy0","title":"妄想代理人","lbTitle":"Paranoia Agent","year":2004,"uri":"https://boxd.it/lPy0","category":"Letterboxd追加","order":999999,"star":2.5,"oldScore":77,"added":false,"_seq":339,"englishTitle":"Paranoia Agent"},{"id":"lb-340-3r58","title":"キャプテン・アメリカ/ウィンター・ソルジャー","lbTitle":"Captain America: The Winter Soldier","year":2014,"uri":"https://boxd.it/3r58","category":"MCU作品","order":5,"star":2.5,"oldScore":77,"added":false,"_seq":340,"englishTitle":"Captain America: The Winter Soldier"},{"id":"lb-341-1Qzy","title":"グラン・トリノ","lbTitle":"Gran Torino","year":2008,"uri":"https://boxd.it/1Qzy","category":"ドラマ","order":26,"star":3.0,"oldScore":83,"added":false,"_seq":341,"englishTitle":"Gran Torino"},{"id":"lb-342-X8s","title":"容疑者Xの献身","lbTitle":"Suspect X","year":2008,"uri":"https://boxd.it/X8s","category":"邦画","order":1,"star":3.5,"oldScore":85,"added":false,"_seq":342,"englishTitle":"Suspect X"},{"id":"lb-343-3zuA","title":"テルマエ・ロマエ","lbTitle":"Thermae Romae","year":2012,"uri":"https://boxd.it/3zuA","category":"邦画","order":45,"star":2.5,"oldScore":77,"added":false,"_seq":343,"englishTitle":"Thermae Romae"},{"id":"lb-344-5YPM","title":"メイズランナー","lbTitle":"The Maze Runner","year":2014,"uri":"https://boxd.it/5YPM","category":"ファンタジー、アドベンチャー","order":24,"star":2.5,"oldScore":78,"added":false,"_seq":344,"englishTitle":"The Maze Runner"},{"id":"lb-345-1USu","title":"レナードの朝","lbTitle":"Awakenings","year":1990,"uri":"https://boxd.it/1USu","category":"ドラマ","order":31,"star":3.5,"oldScore":86,"added":false,"_seq":345,"englishTitle":"Awakenings"},{"id":"lb-346-1Aiw","title":"ディナーラッシュ","lbTitle":"Dinner Rush","year":2000,"uri":"https://boxd.it/1Aiw","category":"マフィア、クライム","order":28,"star":2.5,"oldScore":78,"added":false,"_seq":346,"englishTitle":"Dinner Rush"},{"id":"lb-347-4bW8","title":"鍵泥棒のメソッド","lbTitle":"Key of Life","year":2012,"uri":"https://boxd.it/4bW8","category":"邦画","order":59,"star":2.5,"oldScore":80,"added":false,"_seq":347,"englishTitle":"Key of Life"},{"id":"lb-348-71k","title":"フィフス・エレメント","lbTitle":"The Fifth Element","year":1997,"uri":"https://boxd.it/71k","category":"SF","order":45,"star":3.0,"oldScore":81,"added":false,"_seq":348,"englishTitle":"The Fifth Element"},{"id":"lb-349-2aGY","title":"ターミネーター2","lbTitle":"Terminator 2: Judgment Day","year":1991,"uri":"https://boxd.it/2aGY","category":"アクション","order":32,"star":4.5,"oldScore":93,"added":false,"_seq":349,"englishTitle":"Terminator 2: Judgment Day"},{"id":"lb-350-2bcK","title":"メメント","lbTitle":"Memento","year":2000,"uri":"https://boxd.it/2bcK","category":"サスペンス、ミステリー","order":3,"star":4.5,"oldScore":97,"added":false,"_seq":350,"englishTitle":"Memento"},{"id":"lb-351-2DqA","title":"マイティ・ソー/ダーク・ワールド","lbTitle":"Thor: The Dark World","year":2013,"uri":"https://boxd.it/2DqA","category":"MCU作品","order":21,"star":2.0,"oldScore":72,"added":false,"_seq":351,"englishTitle":"Thor: The Dark World"},{"id":"lb-352-14eM","title":"迷宮の十字路","lbTitle":"Detective Conan: Crossroad in the Ancient Capital","year":2003,"uri":"https://boxd.it/14eM","category":"コナン映画","order":24,"star":2.0,"oldScore":76,"added":false,"_seq":352,"englishTitle":"Detective Conan: Crossroad in the Ancient Capital"},{"id":"lb-353-Sw0","title":"ブラックスワン","lbTitle":"Black Swan","year":2010,"uri":"https://boxd.it/Sw0","category":"ドラマ","order":21,"star":5.0,"oldScore":99,"added":false,"_seq":353,"englishTitle":"Black Swan"},{"id":"lb-354-aNGk","title":"メッセージ","lbTitle":"Arrival","year":2016,"uri":"https://boxd.it/aNGk","category":"SF","order":22,"star":2.5,"oldScore":80,"added":false,"_seq":354,"englishTitle":"Arrival"},{"id":"lb-355-8lFu","title":"パッセンジャー","lbTitle":"Passengers","year":2016,"uri":"https://boxd.it/8lFu","category":"SF","order":46,"star":2.0,"oldScore":76,"added":false,"_seq":355,"englishTitle":"Passengers"},{"id":"lb-356-28dK","title":"ウェストサイドストーリー","lbTitle":"West Side Story","year":1961,"uri":"https://boxd.it/28dK","category":"恋愛、ミュージカル","order":15,"star":2.0,"oldScore":71,"added":false,"_seq":356,"englishTitle":"West Side Story"},{"id":"lb-357-1XHu","title":"オペラ座の怪人","lbTitle":"The Phantom of the Opera","year":2004,"uri":"https://boxd.it/1XHu","category":"恋愛、ミュージカル","order":14,"star":1.5,"oldScore":67,"added":false,"_seq":357,"englishTitle":"The Phantom of the Opera"},{"id":"lb-358-6uNS","title":"ドラえもんひみつ道具博物館","lbTitle":"Doraemon: Nobita's Secret Gadget Museum","year":2013,"uri":"https://boxd.it/6uNS","category":"ほかアニメ","order":34,"star":3.5,"oldScore":84,"added":false,"_seq":358,"englishTitle":"Doraemon: Nobita's Secret Gadget Museum"},{"id":"lb-359-gxWo","title":"ドラえもん 南極カチコチ大冒険","lbTitle":"Doraemon: Nobita's Great Adventure in the Antarctic Kachi Kochi","year":2017,"uri":"https://boxd.it/gxWo","category":"ほかアニメ","order":37,"star":2.0,"oldScore":75,"added":false,"_seq":359,"englishTitle":"Doraemon: Nobita's Great Adventure in the Antarctic Kachi Kochi"},{"id":"lb-360-v2Wi","title":"マスカレードナイト","lbTitle":"Masquerade Night","year":2021,"uri":"https://boxd.it/v2Wi","category":"邦画","order":24,"star":2.0,"oldScore":75,"added":false,"_seq":360,"englishTitle":"Masquerade Night"},{"id":"lb-361-26vC","title":"ザ・ゲーム","lbTitle":"The Game","year":1997,"uri":"https://boxd.it/26vC","category":"サスペンス、ミステリー","order":18,"star":3.5,"oldScore":85,"added":false,"_seq":361,"englishTitle":"The Game"},{"id":"lb-362-4Oh4","title":"鑑定士と顔のない依頼人","lbTitle":"The Best Offer","year":2013,"uri":"https://boxd.it/4Oh4","category":"サスペンス、ミステリー","order":26,"star":3.0,"oldScore":82,"added":false,"_seq":362,"englishTitle":"The Best Offer"},{"id":"lb-363-b8wA","title":"ヴェノム","lbTitle":"Venom","year":2018,"uri":"https://boxd.it/b8wA","category":"スパイダーマン作品","order":9,"star":2.0,"oldScore":74,"added":false,"_seq":363,"englishTitle":"Venom"},{"id":"lb-364-fpxe","title":"チアダン","lbTitle":"Let's Go, Jets!","year":2017,"uri":"https://boxd.it/fpxe","category":"邦画","order":32,"star":2.0,"oldScore":73,"added":false,"_seq":364,"englishTitle":"Let's Go, Jets!"},{"id":"lb-365-GZY","title":"ゼログラビティ","lbTitle":"Gravity","year":2013,"uri":"https://boxd.it/GZY","category":"SF","order":14,"star":2.0,"oldScore":76,"added":false,"_seq":365,"englishTitle":"Gravity"},{"id":"lb-366-jWEA","title":"ナイブズ・アウト","lbTitle":"Knives Out","year":2019,"uri":"https://boxd.it/jWEA","category":"サスペンス、ミステリー","order":4,"star":3.5,"oldScore":86,"added":false,"_seq":366,"englishTitle":"Knives Out"},{"id":"lb-367-29EW","title":"リトル・ミス・サンシャイン","lbTitle":"Little Miss Sunshine","year":2006,"uri":"https://boxd.it/29EW","category":"ドラマ","order":32,"star":3.0,"oldScore":83,"added":false,"_seq":367,"englishTitle":"Little Miss Sunshine"},{"id":"lb-368-2as8","title":"憎しみ","lbTitle":"La Haine","year":1995,"uri":"https://boxd.it/2as8","category":"マフィア、クライム","order":29,"star":3.5,"oldScore":86,"added":false,"_seq":368,"englishTitle":"La Haine","originalTitle":"La Haine"},{"id":"lb-369-2aVk","title":"シン・シティ","lbTitle":"Sin City","year":2005,"uri":"https://boxd.it/2aVk","category":"アクション","order":41,"star":3.0,"oldScore":82,"added":false,"_seq":369,"englishTitle":"Sin City"},{"id":"lb-370-ham","title":"ルーパー","lbTitle":"Looper","year":2012,"uri":"https://boxd.it/ham","category":"SF","order":20,"star":2.5,"oldScore":79,"added":false,"_seq":370,"englishTitle":"Looper"},{"id":"lb-371-Y44U","title":"教場 Reunion","lbTitle":"Kyojo: Reunion","year":2026,"uri":"https://boxd.it/Y44U","category":"Letterboxd追加","order":999999,"star":2.0,"oldScore":72,"added":false,"_seq":371,"englishTitle":"Kyojo: Reunion"},{"id":"lb-372-2b7g","title":"スカーフェイス","lbTitle":"Scarface","year":1983,"uri":"https://boxd.it/2b7g","category":"マフィア、クライム","order":33,"star":3.0,"oldScore":81,"added":false,"_seq":372,"englishTitle":"Scarface"},{"id":"lb-373-1TlE","title":"ミッドナイトクロス","lbTitle":"Blow Out","year":1981,"uri":"https://boxd.it/1TlE","category":"サスペンス、ミステリー","order":44,"star":2.5,"oldScore":78,"added":false,"_seq":373,"englishTitle":"Blow Out"},{"id":"lb-374-DUHM","title":"ワン・バトル・アフター・アナザー","lbTitle":"One Battle After Another","year":2025,"uri":"https://boxd.it/DUHM","category":"アクション","order":40,"star":3.0,"oldScore":81,"added":false,"_seq":374,"englishTitle":"One Battle After Another"},{"id":"lb-375-27Po","title":"アザーズ","lbTitle":"The Others","year":2001,"uri":"https://boxd.it/27Po","category":"スリラー、ホラー","order":17,"star":3.0,"oldScore":82,"added":false,"_seq":375,"englishTitle":"The Others"},{"id":"lb-376-jhxe","title":"ミッドサマー","lbTitle":"Midsommar","year":2019,"uri":"https://boxd.it/jhxe","category":"スリラー、ホラー","order":14,"star":2.5,"oldScore":77,"added":false,"_seq":376,"englishTitle":"Midsommar"},{"id":"lb-377-azew","title":"ハクソー・リッジ","lbTitle":"Hacksaw Ridge","year":2016,"uri":"https://boxd.it/azew","category":"戦争、歴史","order":14,"star":3.0,"oldScore":81,"added":false,"_seq":377,"englishTitle":"Hacksaw Ridge"},{"id":"lb-378-26E0","title":"誰も知らない","lbTitle":"Nobody Knows","year":2004,"uri":"https://boxd.it/26E0","category":"邦画","order":62,"star":4.0,"oldScore":92,"added":false,"_seq":378,"englishTitle":"Nobody Knows"},{"id":"lb-379-R6yo","title":"国宝","lbTitle":"Kokuho","year":2025,"uri":"https://boxd.it/R6yo","category":"邦画","order":64,"star":3.5,"oldScore":84,"added":false,"_seq":379,"englishTitle":"Kokuho"},{"id":"lb-380-KQMM","title":"罪人たち","lbTitle":"Sinners","year":2025,"uri":"https://boxd.it/KQMM","category":"スリラー、ホラー","order":15,"star":3.0,"oldScore":81,"added":false,"_seq":380,"englishTitle":"Sinners"},{"id":"lb-381-1alk","title":"007 カジノ・ロワイヤル","lbTitle":"Casino Royale","year":2006,"uri":"https://boxd.it/1alk","category":"アクション","order":39,"star":3.5,"oldScore":84,"added":false,"_seq":381,"englishTitle":"Casino Royale"},{"id":"lb-382-20TI","title":"ソナチネ","lbTitle":"Sonatine","year":1993,"uri":"https://boxd.it/20TI","category":"邦画","order":65,"star":3.5,"oldScore":86,"added":false,"_seq":382,"englishTitle":"Sonatine"},{"id":"lb-383-22mQ","title":"HANA-BI","lbTitle":"Fireworks","year":1997,"uri":"https://boxd.it/22mQ","category":"邦画","order":66,"star":3.5,"oldScore":85,"added":false,"_seq":383,"englishTitle":"Fireworks"},{"id":"lb-384-1UhS","title":"shall we ダンス?","lbTitle":"Shall We Dance?","year":1996,"uri":"https://boxd.it/1UhS","category":"邦画","order":68,"star":3.0,"oldScore":81,"added":false,"_seq":384,"englishTitle":"Shall We Dance?"},{"id":"lb-385-2axi","title":"七人の侍","lbTitle":"Seven Samurai","year":1954,"uri":"https://boxd.it/2axi","category":"邦画","order":55,"star":3.5,"oldScore":85,"added":false,"_seq":385,"englishTitle":"Seven Samurai"},{"id":"lb-386-wbAi","title":"チア☆ダン（2018）","lbTitle":"We Are Rockets!","year":2018,"uri":"https://boxd.it/wbAi","category":"Letterboxd追加","order":999999,"star":1.0,"oldScore":61,"added":false,"_seq":386,"englishTitle":"We Are Rockets!"},{"id":"lb-387-em8S","title":"ちはやふる -上の句-","lbTitle":"Chihayafuru: Part I","year":2016,"uri":"https://boxd.it/em8S","category":"Letterboxd追加","order":999999,"star":2.0,"oldScore":74,"added":false,"_seq":387,"englishTitle":"Chihayafuru: Part I"},{"id":"lb-388-enHO","title":"ちはやふる -下の句-","lbTitle":"Chihayafuru: Part II","year":2016,"uri":"https://boxd.it/enHO","category":"Letterboxd追加","order":999999,"star":2.0,"oldScore":73,"added":false,"_seq":388,"englishTitle":"Chihayafuru: Part II"},{"id":"lb-389-hs78","title":"ちはやふる -結び-","lbTitle":"Chihayafuru: Part III","year":2018,"uri":"https://boxd.it/hs78","category":"Letterboxd追加","order":999999,"star":2.0,"oldScore":73,"added":false,"_seq":389,"englishTitle":"Chihayafuru: Part III"},{"id":"lb-390-pUfA","title":"DUNE/デューン 砂の惑星 PART2","lbTitle":"Dune: Part Two","year":2024,"uri":"https://boxd.it/pUfA","category":"アクション","order":15,"star":3.5,"oldScore":86,"added":false,"_seq":390,"englishTitle":"Dune: Part Two"},{"id":"lb-391-24EC","title":"スクリーム","lbTitle":"Scream","year":1996,"uri":"https://boxd.it/24EC","category":"スリラー、ホラー","order":16,"star":3.0,"oldScore":81,"added":false,"_seq":391,"englishTitle":"Scream"},{"id":"lb-392-2aze","title":"マグノリア","lbTitle":"Magnolia","year":1999,"uri":"https://boxd.it/2aze","category":"ドラマ","order":34,"star":3.0,"oldScore":81,"added":false,"_seq":392,"englishTitle":"Magnolia"},{"id":"lb-393-24xc","title":"菊次郎の夏","lbTitle":"Kikujiro","year":1999,"uri":"https://boxd.it/24xc","category":"邦画","order":67,"star":3.5,"oldScore":85,"added":false,"_seq":393,"englishTitle":"Kikujiro"},{"id":"lb-394-2b5O","title":"ロード・オブ・ザ・リング旅の仲間","lbTitle":"The Lord of the Rings: The Fellowship of the Ring","year":2001,"uri":"https://boxd.it/2b5O","category":"ファンタジー、アドベンチャー","order":17,"star":3.5,"oldScore":84,"added":false,"_seq":394,"englishTitle":"The Lord of the Rings: The Fellowship of the Ring"},{"id":"lb-395-2bdo","title":"アメリカン・ヒストリーX","lbTitle":"American History X","year":1998,"uri":"https://boxd.it/2bdo","category":"ドラマ","order":10,"star":4.5,"oldScore":96,"added":false,"_seq":395,"englishTitle":"American History X"},{"id":"lb-396-251c","title":"生きる","lbTitle":"Ikiru","year":1952,"uri":"https://boxd.it/251c","category":"邦画","order":54,"star":4.5,"oldScore":94,"added":false,"_seq":396,"englishTitle":"Ikiru"},{"id":"lb-397-2a6Q","title":"裏窓","lbTitle":"Rear Window","year":1954,"uri":"https://boxd.it/2a6Q","category":"サスペンス、ミステリー","order":45,"star":3.5,"oldScore":85,"added":false,"_seq":397,"englishTitle":"Rear Window"},{"id":"lb-398-2b1i","title":"AKIRA","lbTitle":"Akira","year":1988,"uri":"https://boxd.it/2b1i","category":"ほかアニメ","order":12,"star":3.5,"oldScore":86,"added":false,"_seq":398,"englishTitle":"Akira"},{"id":"lb-399-29PA","title":"エイリアン2","lbTitle":"Aliens","year":1986,"uri":"https://boxd.it/29PA","category":"SF","order":16,"star":3.5,"oldScore":85,"added":false,"_seq":399,"englishTitle":"Aliens"},{"id":"lb-400-23wW","title":"パプリカ","lbTitle":"Paprika","year":2006,"uri":"https://boxd.it/23wW","category":"ほかアニメ","order":22,"star":3.5,"oldScore":85,"added":false,"_seq":400,"englishTitle":"Paprika"},{"id":"lb-401-9vE4","title":"アベンジャーズ/エンドゲーム","lbTitle":"Avengers: Endgame","year":2019,"uri":"https://boxd.it/9vE4","category":"MCU作品","order":10,"star":3.0,"oldScore":81,"added":false,"_seq":401,"englishTitle":"Avengers: Endgame"},{"id":"lb-402-2agc","title":"レザボア・ドッグス","lbTitle":"Reservoir Dogs","year":1992,"uri":"https://boxd.it/2agc","category":"マフィア、クライム","order":6,"star":3.5,"oldScore":85,"added":false,"_seq":402,"englishTitle":"Reservoir Dogs"},{"id":"lb-403-uAKS","title":"ウェイクアップデッドマン","lbTitle":"Wake Up Dead Man","year":2025,"uri":"https://boxd.it/uAKS","category":"サスペンス、ミステリー","order":6,"star":2.5,"oldScore":80,"added":false,"_seq":403,"englishTitle":"Wake Up Dead Man"},{"id":"lb-404-27q4","title":"ブレックファスト・クラブ","lbTitle":"The Breakfast Club","year":1985,"uri":"https://boxd.it/27q4","category":"ドラマ","order":33,"star":2.5,"oldScore":79,"added":false,"_seq":404,"englishTitle":"The Breakfast Club"},{"id":"lb-405-yuDE","title":"落下の解剖学","lbTitle":"Anatomy of a Fall","year":2023,"uri":"https://boxd.it/yuDE","category":"サスペンス、ミステリー","order":42,"star":2.5,"oldScore":79,"added":false,"_seq":405,"englishTitle":"Anatomy of a Fall"},{"id":"lb-406-29qA","title":"トイストーリー","lbTitle":"Toy Story","year":1995,"uri":"https://boxd.it/29qA","category":"ピクサー・ディズニー作品","order":25,"star":2.5,"oldScore":80,"added":false,"_seq":406,"englishTitle":"Toy Story"},{"id":"lb-407-fegG","title":"スパイダーマン/ファー・フロム・ホーム","lbTitle":"Spider-Man: Far From Home","year":2019,"uri":"https://boxd.it/fegG","category":"MCU作品","order":17,"star":2.5,"oldScore":78,"added":false,"_seq":407,"englishTitle":"Spider-Man: Far From Home"},{"id":"lb-408-8MHi","title":"マイティ・ソー バトルロイヤル","lbTitle":"Thor: Ragnarok","year":2017,"uri":"https://boxd.it/8MHi","category":"MCU作品","order":22,"star":2.5,"oldScore":78,"added":false,"_seq":408,"englishTitle":"Thor: Ragnarok"},{"id":"lb-409-2aIg","title":"バッドマン ビギンズ","lbTitle":"Batman Begins","year":2005,"uri":"https://boxd.it/2aIg","category":"アクション","order":9,"star":2.5,"oldScore":79,"added":false,"_seq":409,"englishTitle":"Batman Begins"},{"id":"lb-410-29Qe","title":"不死鳥の騎士団","lbTitle":"Harry Potter and the Order of the Phoenix","year":2007,"uri":"https://boxd.it/29Qe","category":"ハリーポッター シリーズ","order":5,"star":2.5,"oldScore":79,"added":false,"_seq":410,"englishTitle":"Harry Potter and the Order of the Phoenix"},{"id":"lb-411-89Ja","title":"キャプテン・アメリカ/シビル・ウォー","lbTitle":"Captain America: Civil War","year":2016,"uri":"https://boxd.it/89Ja","category":"MCU作品","order":6,"star":2.5,"oldScore":79,"added":false,"_seq":411,"englishTitle":"Captain America: Civil War"},{"id":"lb-412-2b68","title":"チャーリーとチョコレート工場","lbTitle":"Charlie and the Chocolate Factory","year":2005,"uri":"https://boxd.it/2b68","category":"ファンタジー、アドベンチャー","order":1,"star":2.5,"oldScore":78,"added":false,"_seq":412,"englishTitle":"Charlie and the Chocolate Factory"},{"id":"lb-413-2agG","title":"グリーンマイル","lbTitle":"The Green Mile","year":1999,"uri":"https://boxd.it/2agG","category":"ドラマ","order":9,"star":2.5,"oldScore":79,"added":false,"_seq":413,"englishTitle":"The Green Mile"},{"id":"lb-414-8gw8","title":"ヘイトフル・エイト","lbTitle":"The Hateful Eight","year":2015,"uri":"https://boxd.it/8gw8","category":"スリラー、ホラー","order":10,"star":2.5,"oldScore":77,"added":false,"_seq":414,"englishTitle":"The Hateful Eight"},{"id":"lb-415-1Spq","title":"不思議の国のアリス","lbTitle":"Alice in Wonderland","year":2010,"uri":"https://boxd.it/1Spq","category":"ピクサー・ディズニー作品","order":4,"star":2.5,"oldScore":79,"added":false,"_seq":415,"englishTitle":"Alice in Wonderland"},{"id":"lb-416-2D2e","title":"それでも夜は明ける","lbTitle":"12 Years a Slave","year":2013,"uri":"https://boxd.it/2D2e","category":"戦争、歴史","order":13,"star":3.0,"oldScore":81,"added":false,"_seq":416,"englishTitle":"12 Years a Slave"},{"id":"lb-417-29cI","title":"ミッション:インポッシブル3","lbTitle":"Mission: Impossible III","year":2006,"uri":"https://boxd.it/29cI","category":"アクション","order":4,"star":2.5,"oldScore":79,"added":false,"_seq":417,"englishTitle":"Mission: Impossible III"},{"id":"lb-418-2a1w","title":"インディペンデンスデイ","lbTitle":"Independence Day","year":1996,"uri":"https://boxd.it/2a1w","category":"SF","order":41,"star":2.5,"oldScore":80,"added":false,"_seq":418,"englishTitle":"Independence Day"},{"id":"lb-419-14FI","title":"ウィンターズ ボーン","lbTitle":"Winter's Bone","year":2010,"uri":"https://boxd.it/14FI","category":"サスペンス、ミステリー","order":39,"star":2.5,"oldScore":80,"added":false,"_seq":419,"englishTitle":"Winter's Bone"},{"id":"lb-420-CFrC","title":"インサイドヘッド2","lbTitle":"Inside Out 2","year":2024,"uri":"https://boxd.it/CFrC","category":"ピクサー・ディズニー作品","order":10,"star":3.0,"oldScore":82,"added":false,"_seq":420,"englishTitle":"Inside Out 2"},{"id":"lb-421-21ew","title":"ノーカントリー","lbTitle":"No Country for Old Men","year":2007,"uri":"https://boxd.it/21ew","category":"サスペンス、ミステリー","order":22,"star":3.0,"oldScore":83,"added":false,"_seq":421,"englishTitle":"No Country for Old Men"},{"id":"lb-422-2bcU","title":"恋人までの距離（ディスタンス）","lbTitle":"Before Sunrise","year":1995,"uri":"https://boxd.it/2bcU","category":"恋愛、ミュージカル","order":13,"star":3.0,"oldScore":82,"added":false,"_seq":422,"englishTitle":"Before Sunrise"},{"id":"lb-423-6ZS","title":"地獄の黙示録","lbTitle":"Apocalypse Now","year":1979,"uri":"https://boxd.it/6ZS","category":"戦争、歴史","order":9,"star":3.0,"oldScore":82,"added":false,"_seq":423,"englishTitle":"Apocalypse Now"},{"id":"lb-424-2cBQ","title":"アイアンマン3","lbTitle":"Iron Man 3","year":2013,"uri":"https://boxd.it/2cBQ","category":"MCU作品","order":3,"star":3.0,"oldScore":81,"added":false,"_seq":424,"englishTitle":"Iron Man 3"},{"id":"lb-425-zu4c","title":"ゴジラマイナスワン","lbTitle":"Godzilla Minus One","year":2023,"uri":"https://boxd.it/zu4c","category":"邦画","order":30,"star":3.0,"oldScore":82,"added":false,"_seq":425,"englishTitle":"Godzilla Minus One"},{"id":"lb-426-pEeQ","title":"プロジェクトヘイルメアリー","lbTitle":"Project Hail Mary","year":2026,"uri":"https://boxd.it/pEeQ","category":"SF","order":47,"star":3.5,"oldScore":84,"added":false,"_seq":426,"englishTitle":"Project Hail Mary"},{"id":"lb-427-bSVc","title":"ミッション:インポッシブル フォールアウト","lbTitle":"Mission: Impossible – Fallout","year":2018,"uri":"https://boxd.it/bSVc","category":"アクション","order":7,"star":3.5,"oldScore":84,"added":false,"_seq":427,"englishTitle":"Mission: Impossible – Fallout"},{"id":"lb-428-2aTS","title":"バックトゥザ・フューチャー3","lbTitle":"Back to the Future Part III","year":1990,"uri":"https://boxd.it/2aTS","category":"SF","order":28,"star":3.0,"oldScore":82,"added":false,"_seq":428,"englishTitle":"Back to the Future Part III"},{"id":"lb-429-2czU","title":"アルゴ","lbTitle":"Argo","year":2012,"uri":"https://boxd.it/2czU","category":"サスペンス、ミステリー","order":23,"star":3.0,"oldScore":81,"added":false,"_seq":429,"englishTitle":"Argo"},{"id":"lb-430-26uk","title":"ダークシティ","lbTitle":"Dark City","year":1998,"uri":"https://boxd.it/26uk","category":"SF","order":43,"star":3.0,"oldScore":83,"added":false,"_seq":430,"englishTitle":"Dark City"},{"id":"lb-431-o0Hc","title":"ドント・ルック・アップ","lbTitle":"Don't Look Up","year":2021,"uri":"https://boxd.it/o0Hc","category":"コメディ","order":13,"star":2.0,"oldScore":74,"added":false,"_seq":431,"englishTitle":"Don't Look Up"},{"id":"lb-432-2a8i","title":"スパイダーマン","lbTitle":"Spider-Man","year":2002,"uri":"https://boxd.it/2a8i","category":"スパイダーマン作品","order":1,"star":2.0,"oldScore":76,"added":false,"_seq":432,"englishTitle":"Spider-Man"},{"id":"lb-433-5xlK","title":"スター・ウォーズ／スカイウォーカーの夜明け","lbTitle":"Star Wars: The Rise of Skywalker","year":2019,"uri":"https://boxd.it/5xlK","category":"Letterboxd追加","order":999999,"star":2.0,"oldScore":75,"added":false,"_seq":433,"englishTitle":"Star Wars: The Rise of Skywalker"},{"id":"lb-434-8i7u","title":"ボーダーライン","lbTitle":"Sicario","year":2015,"uri":"https://boxd.it/8i7u","category":"マフィア、クライム","order":31,"star":2.5,"oldScore":80,"added":false,"_seq":434,"englishTitle":"Sicario"},{"id":"lb-435-1XV2","title":"アンブレイカブル","lbTitle":"Unbreakable","year":2000,"uri":"https://boxd.it/1XV2","category":"スリラー、ホラー","order":11,"star":2.0,"oldScore":73,"added":false,"_seq":435,"englishTitle":"Unbreakable"},{"id":"lb-436-n87k","title":"マトリックス レザレクションズ","lbTitle":"The Matrix Resurrections","year":2021,"uri":"https://boxd.it/n87k","category":"SF","order":4,"star":2.0,"oldScore":76,"added":false,"_seq":436,"englishTitle":"The Matrix Resurrections"},{"id":"lb-437-O1GQ","title":"鬼滅の刃 無限列車編 猗窩座再来","lbTitle":"Demon Slayer: Kimetsu no Yaiba Infinity Castle","year":2025,"uri":"https://boxd.it/O1GQ","category":"ほかアニメ","order":33,"star":2.0,"oldScore":74,"added":false,"_seq":437,"englishTitle":"Demon Slayer: Kimetsu no Yaiba Infinity Castle"},{"id":"lb-438-2ahu","title":"マルコヴィッチの穴","lbTitle":"Being John Malkovich","year":1999,"uri":"https://boxd.it/2ahu","category":"コメディ","order":12,"star":2.0,"oldScore":75,"added":false,"_seq":438,"englishTitle":"Being John Malkovich"},{"id":"lb-439-1OPa","title":"時をかける少女","lbTitle":"The Girl Who Leapt Through Time","year":2006,"uri":"https://boxd.it/1OPa","category":"ほかアニメ","order":21,"star":2.0,"oldScore":76,"added":false,"_seq":439,"englishTitle":"The Girl Who Leapt Through Time"},{"id":"lb-440-iAFu","title":"カメラを止めるな","lbTitle":"One Cut of the Dead","year":2017,"uri":"https://boxd.it/iAFu","category":"邦画","order":21,"star":2.0,"oldScore":75,"added":false,"_seq":440,"englishTitle":"One Cut of the Dead"},{"id":"lb-441-27EA","title":"天使にラブソングを","lbTitle":"Sister Act","year":1992,"uri":"https://boxd.it/27EA","category":"恋愛、ミュージカル","order":7,"star":2.0,"oldScore":74,"added":false,"_seq":441,"englishTitle":"Sister Act"},{"id":"lb-442-1SrG","title":"イノセンス","lbTitle":"Ghost in the Shell 2: Innocence","year":2004,"uri":"https://boxd.it/1SrG","category":"ほかアニメ","order":14,"star":2.0,"oldScore":76,"added":false,"_seq":442,"englishTitle":"Ghost in the Shell 2: Innocence"},{"id":"lb-443-8ND2","title":"ピエロがお前を嘲笑う","lbTitle":"Who Am I","year":2014,"uri":"https://boxd.it/8ND2","category":"サスペンス、ミステリー","order":30,"star":2.0,"oldScore":71,"added":false,"_seq":443,"englishTitle":"Who Am I"},{"id":"lb-444-DCs0","title":"コナン 黒鉄のサブマリン","lbTitle":"Detective Conan: Black Iron Submarine","year":2023,"uri":"https://boxd.it/DCs0","category":"コナン映画","order":6,"star":2.0,"oldScore":76,"added":false,"_seq":444,"englishTitle":"Detective Conan: Black Iron Submarine"},{"id":"lb-445-8MH8","title":"ドクター・ストレンジ","lbTitle":"Doctor Strange","year":2016,"uri":"https://boxd.it/8MH8","category":"MCU作品","order":15,"star":1.5,"oldScore":68,"added":false,"_seq":445,"englishTitle":"Doctor Strange"},{"id":"lb-446-bIPo","title":"殺せんせー 前編","lbTitle":"Assassination Classroom","year":2015,"uri":"https://boxd.it/bIPo","category":"邦画","order":25,"star":1.5,"oldScore":67,"added":false,"_seq":446,"englishTitle":"Assassination Classroom"},{"id":"lb-447-cdWU","title":"殺せんせー 後編","lbTitle":"Assassination Classroom: Graduation","year":2016,"uri":"https://boxd.it/cdWU","category":"邦画","order":26,"star":1.5,"oldScore":65,"added":false,"_seq":447,"englishTitle":"Assassination Classroom: Graduation"},{"id":"lb-448-bERq","title":"予告犯","lbTitle":"Prophecy","year":2015,"uri":"https://boxd.it/bERq","category":"邦画","order":15,"star":1.5,"oldScore":63,"added":false,"_seq":448,"englishTitle":"Prophecy"},{"id":"lb-449-MG9E","title":"夏目アラタの結婚","lbTitle":"A Conviction of Marriage","year":2024,"uri":"https://boxd.it/MG9E","category":"邦画","order":60,"star":1.5,"oldScore":68,"added":false,"_seq":449,"englishTitle":"A Conviction of Marriage"},{"id":"lb-450-6dLq","title":"トリック劇場版2","lbTitle":"Trick: The Movie 2","year":2006,"uri":"https://boxd.it/6dLq","category":"邦画","order":39,"star":1.5,"oldScore":69,"added":false,"_seq":450,"englishTitle":"Trick: The Movie 2"},{"id":"lb-451-h10u","title":"IT／イット THE END “それ”が見えたら、終わり。","lbTitle":"It Chapter Two","year":2019,"uri":"https://boxd.it/h10u","category":"スリラー、ホラー","order":5,"star":1.0,"oldScore":52,"added":false,"_seq":451,"englishTitle":"It Chapter Two"},{"id":"lb-452-cqUW","title":"アントマン＆ワスプ","lbTitle":"Ant-Man and the Wasp","year":2018,"uri":"https://boxd.it/cqUW","category":"MCU作品","order":14,"star":1.0,"oldScore":59,"added":false,"_seq":452,"englishTitle":"Ant-Man and the Wasp"},{"id":"lb-453-2DF6","title":"モンスターホテル","lbTitle":"Hotel Transylvania","year":2012,"uri":"https://boxd.it/2DF6","category":"ほかアニメ","order":8,"star":1.0,"oldScore":50,"added":false,"_seq":453,"englishTitle":"Hotel Transylvania"},{"id":"lb-454-edAy","title":"シュガーラッシュオンライン","lbTitle":"Ralph Breaks the Internet","year":2018,"uri":"https://boxd.it/edAy","category":"ピクサー・ディズニー作品","order":8,"star":1.0,"oldScore":62,"added":false,"_seq":454,"englishTitle":"Ralph Breaks the Internet"},{"id":"lb-455-Ro","title":"トータル・リコール(新)","lbTitle":"Total Recall","year":2012,"uri":"https://boxd.it/Ro","category":"SF","order":35,"star":2.5,"oldScore":79,"added":false,"_seq":455,"englishTitle":"Total Recall"},{"id":"lb-456-27Ni","title":"イグジステンズ","lbTitle":"eXistenZ","year":1999,"uri":"https://boxd.it/27Ni","category":"SF","order":48,"star":2.5,"oldScore":79,"added":false,"_seq":456,"englishTitle":"eXistenZ"},{"id":"lb-457-IG","title":"ドライブ","lbTitle":"Drive","year":2011,"uri":"https://boxd.it/IG","category":"マフィア、クライム","order":30,"star":3.0,"oldScore":82,"added":false,"_seq":457,"englishTitle":"Drive"},{"id":"lb-458-2bg8","title":"ヒート","lbTitle":"Heat","year":1995,"uri":"https://boxd.it/2bg8","category":"マフィア、クライム","order":21,"star":3.5,"oldScore":84,"added":false,"_seq":458,"englishTitle":"Heat"},{"id":"lb-459-1Vgm","title":"On Your Mark","lbTitle":"On Your Mark","year":1995,"uri":"https://boxd.it/1Vgm","category":"スタジオジブリ系作品","order":18,"star":4.5,"oldScore":93,"added":false,"_seq":459,"englishTitle":"On Your Mark"},{"id":"lb-460-20eA","title":"となりのトトロ","lbTitle":"My Neighbor Totoro","year":1988,"uri":"https://boxd.it/20eA","category":"スタジオジブリ系作品","order":12,"star":4.0,"oldScore":88,"added":false,"_seq":460,"englishTitle":"My Neighbor Totoro"},{"id":"lb-461-1JAY","title":"魔女の宅急便","lbTitle":"Kiki's Delivery Service","year":1989,"uri":"https://boxd.it/1JAY","category":"スタジオジブリ系作品","order":10,"star":4.0,"oldScore":91,"added":false,"_seq":461,"englishTitle":"Kiki's Delivery Service"},{"id":"lb-462-d1ws","title":"ユキの太陽","lbTitle":"Yuki's Sun","year":1972,"uri":"https://boxd.it/d1ws","category":"Letterboxd追加","order":999999,"star":3.0,"oldScore":81,"added":false,"_seq":462,"englishTitle":"Yuki's Sun"},{"id":"lb-463-4Xuw","title":"めいとこねこバス","lbTitle":"Mei and the Kittenbus","year":2002,"uri":"https://boxd.it/4Xuw","category":"Letterboxd追加","order":999999,"star":4.5,"oldScore":93,"added":false,"_seq":463,"englishTitle":"Mei and the Kittenbus"},{"id":"lb-464-mkbG","title":"チェルノブイリ","lbTitle":"Chernobyl","year":2019,"uri":"https://boxd.it/mkbG","category":"Letterboxd追加","order":999999,"star":4.0,"oldScore":87,"added":false,"_seq":464,"englishTitle":"Chernobyl"},{"id":"lb-465-F0vO","title":"ズートピア2","lbTitle":"Zootopia 2","year":2025,"uri":"https://boxd.it/F0vO","category":"ピクサー・ディズニー作品","order":13,"star":3.0,"oldScore":82,"added":false,"_seq":465,"englishTitle":"Zootopia 2"},{"id":"lb-466-1Ub6","title":"ミステリートレイン","lbTitle":"Mystery Train","year":1989,"uri":"https://boxd.it/1Ub6","category":"ドラマ","order":35,"star":3.0,"oldScore":82,"added":false,"_seq":466,"englishTitle":"Mystery Train"},{"id":"lb-467-ptEI","title":"新世紀エヴァンゲリオン","lbTitle":"Neon Genesis Evangelion","year":1995,"uri":"https://boxd.it/ptEI","category":"Letterboxd追加","order":999999,"star":4.0,"oldScore":92,"added":false,"_seq":467,"englishTitle":"Neon Genesis Evangelion"},{"id":"lb-468-1GRM","title":"新世紀エヴァンゲリオン Air/まごころを君に","lbTitle":"Neon Genesis Evangelion: The End of Evangelion","year":1997,"uri":"https://boxd.it/1GRM","category":"ほかアニメ","order":39,"star":4.5,"oldScore":97,"added":false,"_seq":468,"englishTitle":"Neon Genesis Evangelion: The End of Evangelion"},{"id":"lb-469-1MKi","title":"ヱヴァンゲリヲン新劇場版:序","lbTitle":"Evangelion: 1.0 You Are (Not) Alone","year":2007,"uri":"https://boxd.it/1MKi","category":"ほかアニメ","order":40,"star":3.0,"oldScore":82,"added":false,"_seq":469,"englishTitle":"Evangelion: 1.0 You Are (Not) Alone"},{"id":"lb-470-2BwG","title":"ヱヴァンゲリヲン新劇場版:Q","lbTitle":"Evangelion: 3.0 You Can (Not) Redo","year":2012,"uri":"https://boxd.it/2BwG","category":"ほかアニメ","order":42,"star":3.0,"oldScore":82,"added":false,"_seq":470,"englishTitle":"Evangelion: 3.0 You Can (Not) Redo"},{"id":"lb-471-8LnQ","title":"シン・エヴァンゲリオン劇場版:||","lbTitle":"Evangelion: 3.0+1.0 Thrice Upon a Time","year":2021,"uri":"https://boxd.it/8LnQ","category":"ほかアニメ","order":43,"star":4.0,"oldScore":90,"added":false,"_seq":471,"englishTitle":"Evangelion: 3.0+1.0 Thrice Upon a Time"},{"id":"lb-472-1zYm","title":"ヱヴァンゲリヲン新劇場版:破","lbTitle":"Evangelion: 2.0 You Can (Not) Advance","year":2009,"uri":"https://boxd.it/1zYm","category":"ほかアニメ","order":41,"star":3.5,"oldScore":85,"added":false,"_seq":472,"englishTitle":"Evangelion: 2.0 You Can (Not) Advance"},{"id":"lb-473-1U2o","title":"ダンボ","lbTitle":"Dumbo","year":1941,"uri":"https://boxd.it/1U2o","category":"ピクサー・ディズニー作品","order":28,"star":2.0,"oldScore":75,"added":false,"_seq":473,"englishTitle":"Dumbo"},{"id":"lb-474-29gg","title":"グレムリン","lbTitle":"Gremlins","year":1984,"uri":"https://boxd.it/29gg","category":"ファンタジー、アドベンチャー","order":4,"star":2.5,"oldScore":77,"added":false,"_seq":474,"englishTitle":"Gremlins"},{"id":"lb-475-F1U6","title":"そして誰もいなくなった","lbTitle":"And Then There Were None","year":2017,"uri":"https://boxd.it/F1U6","category":"邦画","order":16,"star":3.0,"oldScore":81,"added":false,"_seq":475,"englishTitle":"And Then There Were None"},{"id":"lb-476-738K","title":"ルパン三世ＶＳ名探偵コナン","lbTitle":"Lupin the Third vs. Detective Conan: The Movie","year":2013,"uri":"https://boxd.it/738K","category":"コナン映画","order":14,"star":2.0,"oldScore":71,"added":false,"_seq":476,"englishTitle":"Lupin the Third vs. Detective Conan: The Movie"},{"id":"lb-477-29gA","title":"ドゥ・ザ・ライト・シング","lbTitle":"Do the Right Thing","year":1989,"uri":"https://boxd.it/29gA","category":"ドラマ","order":36,"star":3.5,"oldScore":85,"added":false,"_seq":477,"englishTitle":"Do the Right Thing"},{"id":"lb-478-i4gW","title":"アップグレード","lbTitle":"Upgrade","year":2018,"uri":"https://boxd.it/i4gW","category":"SF","order":49,"star":3.0,"oldScore":82,"added":false,"_seq":478,"englishTitle":"Upgrade"},{"id":"lb-479-2a1Q","title":"フルメタル・ジャケット","lbTitle":"Full Metal Jacket","year":1987,"uri":"https://boxd.it/2a1Q","category":"Letterboxd追加","order":999999,"star":3.5,"oldScore":85,"added":false,"_seq":479,"englishTitle":"Full Metal Jacket"},{"id":"lb-480-gVQk","title":"ミックス。","lbTitle":"Mixed Doubles","year":2017,"uri":"https://boxd.it/gVQk","category":"邦画","order":71,"star":2.0,"oldScore":74,"added":false,"_seq":480,"englishTitle":"Mixed Doubles"},{"id":"lb-481-1rbm","title":"キサラギ","lbTitle":"Kisaragi","year":2007,"uri":"https://boxd.it/1rbm","category":"邦画","order":58,"star":2.5,"oldScore":80,"added":false,"_seq":481,"englishTitle":"Kisaragi"},{"id":"lb-482-euce","title":"インビジブル・ゲスト 悪魔の証明","lbTitle":"The Invisible Guest","year":2016,"uri":"https://boxd.it/euce","category":"Letterboxd追加","order":999999,"star":2.5,"oldScore":78,"added":false,"_seq":482,"englishTitle":"The Invisible Guest"},{"id":"lb-483-1RSc","title":"天国と地獄","lbTitle":"High and Low","year":1963,"uri":"https://boxd.it/1RSc","category":"邦画","order":56,"star":3.0,"oldScore":82,"added":false,"_seq":483,"englishTitle":"High and Low"},{"id":"lb-484-h8gk","title":"9人の翻訳家 囚われたベストセラー","lbTitle":"The Translators","year":2019,"uri":"https://boxd.it/h8gk","category":"サスペンス、ミステリー","order":47,"star":2.0,"oldScore":71,"added":false,"_seq":484,"englishTitle":"The Translators"},{"id":"lb-485-2aSg","title":"いまを生きる","lbTitle":"Dead Poets Society","year":1989,"uri":"https://boxd.it/2aSg","category":"Letterboxd追加","order":999999,"star":3.5,"oldScore":85,"added":false,"_seq":485,"englishTitle":"Dead Poets Society"},{"id":"lb-486-b8wK","title":"ブレードランナー2049","lbTitle":"Blade Runner 2049","year":2017,"uri":"https://boxd.it/b8wK","category":"SF","order":32,"star":4.0,"oldScore":92,"added":false,"_seq":486,"englishTitle":"Blade Runner 2049"},{"id":"lb-487-28JG","title":"ヴァージン・スーサイズ","lbTitle":"The Virgin Suicides","year":1999,"uri":"https://boxd.it/28JG","category":"サスペンス、ミステリー","order":46,"star":4.0,"oldScore":92,"added":false,"_seq":487,"englishTitle":"The Virgin Suicides"},{"id":"lb-488-294O","title":"遊星からの物体X","lbTitle":"The Thing","year":1982,"uri":"https://boxd.it/294O","category":"SF","order":25,"star":4.5,"oldScore":94,"added":false,"_seq":488,"englishTitle":"The Thing"},{"id":"lb-489-7T2k","title":"エクス・マキナ","lbTitle":"Ex Machina","year":2015,"uri":"https://boxd.it/7T2k","category":"SF","order":11,"star":4.0,"oldScore":89,"added":false,"_seq":489,"englishTitle":"Ex Machina"},{"id":"lb-490-2beQ","title":"12モンキーズ","lbTitle":"Twelve Monkeys","year":1995,"uri":"https://boxd.it/2beQ","category":"SF","order":36,"star":3.0,"oldScore":83,"added":false,"_seq":490,"englishTitle":"Twelve Monkeys"},{"id":"lb-491-29R2","title":"オールドボーイ","lbTitle":"Oldboy","year":2003,"uri":"https://boxd.it/29R2","category":"サスペンス、ミステリー","order":15,"star":4.5,"oldScore":96,"added":false,"_seq":491,"englishTitle":"Oldboy","originalTitle":"올드보이"},{"id":"lb-492-2bcA","title":"ブレードランナー","lbTitle":"Blade Runner","year":1982,"uri":"https://boxd.it/2bcA","category":"SF","order":31,"star":4.5,"oldScore":97,"added":false,"_seq":492,"englishTitle":"Blade Runner"},{"id":"lb-493-28No","title":"パンズ・ラビリンス","lbTitle":"Pan's Labyrinth","year":2006,"uri":"https://boxd.it/28No","category":"戦争、歴史","order":16,"star":4.0,"oldScore":92,"added":false,"_seq":493,"englishTitle":"Pan's Labyrinth","originalTitle":"El laberinto del fauno"},{"id":"lb-494-2b0E","title":"ロスト・イン・トランスレーション","lbTitle":"Lost in Translation","year":2003,"uri":"https://boxd.it/2b0E","category":"恋愛、ミュージカル","order":16,"star":3.5,"oldScore":85,"added":false,"_seq":494,"englishTitle":"Lost in Translation"},{"id":"lb-495-Msm","title":"灼熱の魂","lbTitle":"Incendies","year":2010,"uri":"https://boxd.it/Msm","category":"サスペンス、ミステリー","order":48,"star":3.0,"oldScore":83,"added":false,"_seq":495,"englishTitle":"Incendies","originalTitle":"Incendies"},{"id":"lb-496-2aXU","title":"28日後","lbTitle":"28 Days Later","year":2002,"uri":"https://boxd.it/2aXU","category":"SF","order":40,"star":1.5,"oldScore":66,"added":false,"_seq":496,"englishTitle":"28 Days Later"},{"id":"lb-497-bC8e","title":"IT／イット “それ”が見えたら、終わり。","lbTitle":"It","year":2017,"uri":"https://boxd.it/bC8e","category":"スリラー、ホラー","order":4,"star":1.5,"oldScore":67,"added":false,"_seq":497,"englishTitle":"It"},{"id":"lb-498-25ds","title":"17歳のカルテ","lbTitle":"Girl, Interrupted","year":1999,"uri":"https://boxd.it/25ds","category":"ドラマ","order":37,"star":3.0,"oldScore":82,"added":false,"_seq":498,"englishTitle":"Girl, Interrupted","originalTitle":"Girl, Interrupted"},{"id":"lb-499-948A","title":"お嬢さん","lbTitle":"The Handmaiden","year":2016,"uri":"https://boxd.it/948A","category":"Letterboxd追加","order":999999,"star":3.5,"oldScore":84,"added":false,"_seq":499,"englishTitle":"The Handmaiden","originalTitle":"아가씨"},{"id":"lb-500-16T8","title":"アジャストメント","lbTitle":"The Adjustment Bureau","year":2011,"uri":"https://boxd.it/16T8","category":"Letterboxd追加","order":999999,"star":2.5,"oldScore":77,"added":false,"_seq":500,"englishTitle":"The Adjustment Bureau"},{"id":"lb-501-tbEe","title":"龍とそばかすの姫","lbTitle":"Belle","year":2021,"uri":"https://boxd.it/tbEe","category":"ほかアニメ","order":18,"star":1.5,"oldScore":68,"added":false,"_seq":501,"englishTitle":"Belle"},{"id":"lb-502-oEGS","title":"コナン 緋色の弾丸","lbTitle":"Detective Conan: The Scarlet Bullet","year":2021,"uri":"https://boxd.it/oEGS","category":"コナン映画","order":1,"star":1.5,"oldScore":70,"added":false,"_seq":502,"englishTitle":"Detective Conan: The Scarlet Bullet"},{"id":"lb-503-14es","title":"水平線上の陰謀","lbTitle":"Detective Conan: Strategy Above the Depths","year":2005,"uri":"https://boxd.it/14es","category":"コナン映画","order":22,"star":1.5,"oldScore":66,"added":false,"_seq":503,"englishTitle":"Detective Conan: Strategy Above the Depths"},{"id":"lb-504-3mD0","title":"天空の難破船","lbTitle":"Detective Conan: The Lost Ship in the Sky","year":2010,"uri":"https://boxd.it/3mD0","category":"コナン映画","order":17,"star":1.5,"oldScore":64,"added":false,"_seq":504,"englishTitle":"Detective Conan: The Lost Ship in the Sky"},{"id":"lb-505-2GDC","title":"沈黙のクオーター","lbTitle":"Detective Conan: Quarter of Silence","year":2011,"uri":"https://boxd.it/2GDC","category":"コナン映画","order":16,"star":1.5,"oldScore":64,"added":false,"_seq":505,"englishTitle":"Detective Conan: Quarter of Silence"},{"id":"lb-506-f1TK","title":"ボヘミアン・ラプソディ","lbTitle":"Bohemian Rhapsody","year":2018,"uri":"https://boxd.it/f1TK","category":"ドラマ","order":3,"star":2.0,"oldScore":76,"added":false,"_seq":506,"englishTitle":"Bohemian Rhapsody"},{"id":"lb-507-1AyE","title":"それでもボクはやってない","lbTitle":"I Just Didn't Do It","year":2007,"uri":"https://boxd.it/1AyE","category":"邦画","order":70,"star":1.5,"oldScore":63,"added":false,"_seq":507,"englishTitle":"I Just Didn't Do It"},{"id":"lb-508-5xme","title":"スターウォーズ8","lbTitle":"Star Wars: The Last Jedi","year":2017,"uri":"https://boxd.it/5xme","category":"スターウォーズシリーズ","order":8,"star":2.0,"oldScore":74,"added":false,"_seq":508,"englishTitle":"Star Wars: The Last Jedi"},{"id":"lb-509-5LDy","title":"アメリカンスナイパー","lbTitle":"American Sniper","year":2014,"uri":"https://boxd.it/5LDy","category":"戦争、歴史","order":6,"star":2.0,"oldScore":75,"added":false,"_seq":509,"englishTitle":"American Sniper"},{"id":"lb-510-5dz8","title":"アメリカンハッスル","lbTitle":"American Hustle","year":2013,"uri":"https://boxd.it/5dz8","category":"マフィア、クライム","order":24,"star":2.0,"oldScore":76,"added":false,"_seq":510,"englishTitle":"American Hustle"},{"id":"lb-511-yv7Y","title":"すずめの戸締まり","lbTitle":"Suzume","year":2022,"uri":"https://boxd.it/yv7Y","category":"ほかアニメ","order":27,"star":2.0,"oldScore":74,"added":false,"_seq":511,"englishTitle":"Suzume"},{"id":"lb-512-fqF4","title":"3度目の殺人","lbTitle":"The Third Murder","year":2017,"uri":"https://boxd.it/fqF4","category":"邦画","order":12,"star":2.0,"oldScore":76,"added":false,"_seq":512,"englishTitle":"The Third Murder"},{"id":"lb-513-y6Eo","title":"コナン ハロウィンの花嫁","lbTitle":"Detective Conan: The Bride of Halloween","year":2022,"uri":"https://boxd.it/y6Eo","category":"コナン映画","order":9,"star":2.5,"oldScore":78,"added":false,"_seq":513,"englishTitle":"Detective Conan: The Bride of Halloween"},{"id":"lb-514-2NXO","title":"ルパン三世 血の刻印","lbTitle":"Lupin the Third: Blood Seal of the Eternal Mermaid","year":2011,"uri":"https://boxd.it/2NXO","category":"ほかアニメ","order":31,"star":2.0,"oldScore":73,"added":false,"_seq":514,"englishTitle":"Lupin the Third: Blood Seal of the Eternal Mermaid"},{"id":"lb-515-2axs","title":"アイズ ワイド シャット","lbTitle":"Eyes Wide Shut","year":1999,"uri":"https://boxd.it/2axs","category":"スリラー、ホラー","order":18,"star":2.5,"oldScore":79,"added":false,"_seq":515,"englishTitle":"Eyes Wide Shut"},{"id":"lb-516-23Fk","title":"ベンジャミンバトン","lbTitle":"The Curious Case of Benjamin Button","year":2008,"uri":"https://boxd.it/23Fk","category":"ドラマ","order":29,"star":2.5,"oldScore":80,"added":false,"_seq":516,"englishTitle":"The Curious Case of Benjamin Button"},{"id":"lb-517-k8dm","title":"フリー・ガイ","lbTitle":"Free Guy","year":2021,"uri":"https://boxd.it/k8dm","category":"コメディ","order":2,"star":2.5,"oldScore":80,"added":false,"_seq":517,"englishTitle":"Free Guy"},{"id":"lb-518-2aEy","title":"オーシャンズ13","lbTitle":"Ocean's Thirteen","year":2007,"uri":"https://boxd.it/2aEy","category":"マフィア、クライム","order":17,"star":2.5,"oldScore":80,"added":false,"_seq":518,"englishTitle":"Ocean's Thirteen"},{"id":"lb-519-nwRw","title":"ノー・ウェイ・ホーム","lbTitle":"Spider-Man: No Way Home","year":2021,"uri":"https://boxd.it/nwRw","category":"スパイダーマン作品","order":8,"star":3.0,"oldScore":82,"added":false,"_seq":519,"englishTitle":"Spider-Man: No Way Home"},{"id":"lb-520-1Efm","title":"アバター","lbTitle":"Avatar","year":2009,"uri":"https://boxd.it/1Efm","category":"アクション","order":20,"star":3.0,"oldScore":83,"added":false,"_seq":520,"englishTitle":"Avatar"},{"id":"lb-521-29Qo","title":"炎のゴブレット","lbTitle":"Harry Potter and the Goblet of Fire","year":2005,"uri":"https://boxd.it/29Qo","category":"ハリーポッター シリーズ","order":4,"star":3.0,"oldScore":81,"added":false,"_seq":521,"englishTitle":"Harry Potter and the Goblet of Fire"},{"id":"lb-522-1RYu","title":"死の秘宝Part1","lbTitle":"Harry Potter and the Deathly Hallows: Part 1","year":2010,"uri":"https://boxd.it/1RYu","category":"ハリーポッター シリーズ","order":7,"star":3.0,"oldScore":82,"added":false,"_seq":522,"englishTitle":"Harry Potter and the Deathly Hallows: Part 1"},{"id":"lb-523-6xza","title":"コヒーレンス","lbTitle":"Coherence","year":2013,"uri":"https://boxd.it/6xza","category":"SF","order":50,"star":3.0,"oldScore":81,"added":false,"_seq":523,"englishTitle":"Coherence"},{"id":"lb-524-7bQA","title":"セッション","lbTitle":"Whiplash","year":2014,"uri":"https://boxd.it/7bQA","category":"恋愛、ミュージカル","order":10,"star":3.5,"oldScore":84,"added":false,"_seq":524,"englishTitle":"Whiplash"},{"id":"lb-525-2aVE","title":"時計じかけのオレンジ","lbTitle":"A Clockwork Orange","year":1971,"uri":"https://boxd.it/2aVE","category":"マフィア、クライム","order":22,"star":3.5,"oldScore":85,"added":false,"_seq":525,"englishTitle":"A Clockwork Orange"},{"id":"lb-526-4JQI","title":"かぐや姫の物語","lbTitle":"The Tale of The Princess Kaguya","year":2013,"uri":"https://boxd.it/4JQI","category":"スタジオジブリ系作品","order":20,"star":4.0,"oldScore":89,"added":false,"_seq":526,"englishTitle":"The Tale of The Princess Kaguya"},{"id":"lb-527-7dEc","title":"ジョンウィック","lbTitle":"John Wick","year":2014,"uri":"https://boxd.it/7dEc","category":"アクション","order":38,"star":1.5,"oldScore":66,"added":false,"_seq":527,"englishTitle":"John Wick"},{"id":"lb-528-3vmW","title":"アントマン","lbTitle":"Ant-Man","year":2015,"uri":"https://boxd.it/3vmW","category":"MCU作品","order":13,"star":1.5,"oldScore":68,"added":false,"_seq":528,"englishTitle":"Ant-Man"},{"id":"lb-529-1WQU","title":"マイティ・ソー","lbTitle":"Thor","year":2011,"uri":"https://boxd.it/1WQU","category":"MCU作品","order":20,"star":1.5,"oldScore":67,"added":false,"_seq":529,"englishTitle":"Thor"},{"id":"lb-530-28b0","title":"キャプテン・アメリカ/ザ・ファースト・アベンジャー","lbTitle":"Captain America: The First Avenger","year":2011,"uri":"https://boxd.it/28b0","category":"MCU作品","order":4,"star":2.0,"oldScore":74,"added":false,"_seq":530,"englishTitle":"Captain America: The First Avenger"},{"id":"lb-531-29JC","title":"トップガン","lbTitle":"Top Gun","year":1986,"uri":"https://boxd.it/29JC","category":"アクション","order":33,"star":1.5,"oldScore":70,"added":false,"_seq":531,"englishTitle":"Top Gun"},{"id":"lb-532-xBoE","title":"ジョーカー フォリアドュ","lbTitle":"Joker: Folie à Deux","year":2024,"uri":"https://boxd.it/xBoE","category":"マフィア、クライム","order":9,"star":1.5,"oldScore":70,"added":false,"_seq":532,"englishTitle":"Joker: Folie à Deux"},{"id":"lb-533-2bdy","title":"リトルダンサー","lbTitle":"Billy Elliot","year":2000,"uri":"https://boxd.it/2bdy","category":"ドラマ","order":5,"star":1.5,"oldScore":70,"added":false,"_seq":533,"englishTitle":"Billy Elliot"},{"id":"lb-534-9mfO","title":"ボスベイビー","lbTitle":"The Boss Baby","year":2017,"uri":"https://boxd.it/9mfO","category":"ほかアニメ","order":4,"star":1.5,"oldScore":68,"added":false,"_seq":534,"englishTitle":"The Boss Baby"},{"id":"lb-535-3Ipk","title":"おおかみこどもの雨と雪","lbTitle":"Wolf Children","year":2012,"uri":"https://boxd.it/3Ipk","category":"ほかアニメ","order":17,"star":1.5,"oldScore":65,"added":false,"_seq":535,"englishTitle":"Wolf Children"},{"id":"lb-536-JSFG","title":"コナン 100万ドルの五稜星","lbTitle":"Case Closed: The Million-Dollar Pentagram","year":2024,"uri":"https://boxd.it/JSFG","category":"コナン映画","order":8,"star":1.5,"oldScore":67,"added":false,"_seq":536,"englishTitle":"Case Closed: The Million-Dollar Pentagram"},{"id":"lb-537-14e8","title":"コナン ジョリーロジャー","lbTitle":"Detective Conan: Jolly Roger in the Deep Azure","year":2007,"uri":"https://boxd.it/14e8","category":"コナン映画","order":20,"star":1.5,"oldScore":64,"added":false,"_seq":537,"englishTitle":"Detective Conan: Jolly Roger in the Deep Azure"},{"id":"lb-538-jydK","title":"キャッツ","lbTitle":"Cats","year":2019,"uri":"https://boxd.it/jydK","category":"恋愛、ミュージカル","order":4,"star":1.0,"oldScore":60,"added":false,"_seq":538,"englishTitle":"Cats"},{"id":"lb-539-kMaC","title":"コナン 紺青の拳","lbTitle":"Case Closed: The Fist of Blue Sapphire","year":2019,"uri":"https://boxd.it/kMaC","category":"コナン映画","order":10,"star":1.0,"oldScore":54,"added":false,"_seq":539,"englishTitle":"Case Closed: The Fist of Blue Sapphire"},{"id":"lb-540-1W7A","title":"パーフェクトブルー","lbTitle":"Perfect Blue","year":1997,"uri":"https://boxd.it/1W7A","category":"ほかアニメ","order":23,"star":5.0,"oldScore":99,"added":false,"_seq":540,"englishTitle":"Perfect Blue"},{"id":"lb-541-27MO","title":"ゾディアック","lbTitle":"Zodiac","year":2007,"uri":"https://boxd.it/27MO","category":"サスペンス、ミステリー","order":8,"star":3.5,"oldScore":84,"added":false,"_seq":541,"englishTitle":"Zodiac"},{"id":"lb-542-2b6C","title":"ビッグリボウスキ","lbTitle":"The Big Lebowski","year":1998,"uri":"https://boxd.it/2b6C","category":"マフィア、クライム","order":27,"star":3.5,"oldScore":86,"added":false,"_seq":542,"englishTitle":"The Big Lebowski"},{"id":"lb-543-2Pa","title":"ドラゴンタトューの女","lbTitle":"The Girl with the Dragon Tattoo","year":2011,"uri":"https://boxd.it/2Pa","category":"サスペンス、ミステリー","order":36,"star":3.5,"oldScore":86,"added":false,"_seq":543,"englishTitle":"The Girl with the Dragon Tattoo"},{"id":"lb-544-26EE","title":"ボーン・スプレマシー","lbTitle":"The Bourne Supremacy","year":2004,"uri":"https://boxd.it/26EE","category":"アクション","order":12,"star":3.5,"oldScore":86,"added":false,"_seq":544,"englishTitle":"The Bourne Supremacy"},{"id":"lb-545-1vWw","title":"瞳の奥の秘密","lbTitle":"The Secret in Their Eyes","year":2009,"uri":"https://boxd.it/1vWw","category":"Letterboxd追加","order":999999,"star":3.5,"oldScore":84,"added":false,"_seq":545,"englishTitle":"The Secret in Their Eyes","originalTitle":"El secreto de sus ojos"},{"id":"lb-546-3ZqO","title":"グランドブタペストホテル","lbTitle":"The Grand Budapest Hotel","year":2014,"uri":"https://boxd.it/3ZqO","category":"ドラマ","order":22,"star":3.5,"oldScore":86,"added":false,"_seq":546,"englishTitle":"The Grand Budapest Hotel"},{"id":"lb-547-1TSo","title":"殺人の追憶","lbTitle":"Memories of Murder","year":2003,"uri":"https://boxd.it/1TSo","category":"サスペンス、ミステリー","order":40,"star":3.5,"oldScore":84,"added":false,"_seq":547,"englishTitle":"Memories of Murder"},{"id":"lb-548-294Y","title":"13F","lbTitle":"The Thirteenth Floor","year":1999,"uri":"https://boxd.it/294Y","category":"SF","order":51,"star":2.5,"oldScore":78,"added":false,"_seq":548,"englishTitle":"The Thirteenth Floor"},{"id":"lb-549-iEBG","title":"ジョジョ・ラビット","lbTitle":"Jojo Rabbit","year":2019,"uri":"https://boxd.it/iEBG","category":"戦争、歴史","order":17,"star":4.0,"oldScore":92,"added":false,"_seq":549,"englishTitle":"Jojo Rabbit"},{"id":"lb-550-28xK","title":"スクールオブロック","lbTitle":"School of Rock","year":2003,"uri":"https://boxd.it/28xK","category":"ドラマ","order":38,"star":2.0,"oldScore":74,"added":false,"_seq":550,"englishTitle":"School of Rock"},{"id":"lb-551-28F0","title":"コラテラル","lbTitle":"Collateral","year":2004,"uri":"https://boxd.it/28F0","category":"アクション","order":42,"star":2.5,"oldScore":78,"added":false,"_seq":551,"englishTitle":"Collateral"},{"id":"lb-552-m8Ie","title":"ファーザー","lbTitle":"The Father","year":2020,"uri":"https://boxd.it/m8Ie","category":"Letterboxd追加","order":999999,"star":3.5,"oldScore":84,"added":false,"_seq":552,"englishTitle":"The Father"},{"id":"lb-553-2416","title":"ホット・ファズ 俺たちスーパーポリスメン！","lbTitle":"Hot Fuzz","year":2007,"uri":"https://boxd.it/2416","category":"コメディ","order":10,"star":3.0,"oldScore":83,"added":false,"_seq":553,"englishTitle":"Hot Fuzz"},{"id":"lb-554-igK","title":"太陽を盗んだ男","lbTitle":"The Man Who Stole the Sun","year":1979,"uri":"https://boxd.it/igK","category":"邦画","order":72,"star":3.5,"oldScore":84,"added":false,"_seq":554,"englishTitle":"The Man Who Stole the Sun"},{"id":"lb-555-2b8o","title":"ラン・ローラ・ラン","lbTitle":"Run Lola Run","year":1998,"uri":"https://boxd.it/2b8o","category":"マフィア、クライム","order":34,"star":3.0,"oldScore":82,"added":false,"_seq":555,"englishTitle":"Run Lola Run","originalTitle":"Lola rennt"},{"id":"lb-556-2b9m","title":"グラディエーター","lbTitle":"Gladiator","year":2000,"uri":"https://boxd.it/2b9m","category":"アクション","order":19,"star":4.5,"oldScore":93,"added":false,"_seq":556,"englishTitle":"Gladiator"},{"id":"lb-557-1WyQ","title":"ファンタスティック Mr.FOX","lbTitle":"Fantastic Mr. Fox","year":2009,"uri":"https://boxd.it/1WyQ","category":"Letterboxd追加","order":999999,"star":3.0,"oldScore":82,"added":false,"_seq":557,"englishTitle":"Fantastic Mr. Fox"},{"id":"lb-558-1pDe","title":"愛のむきだし","lbTitle":"Love Exposure","year":2008,"uri":"https://boxd.it/1pDe","category":"邦画","order":73,"star":4.0,"oldScore":91,"added":false,"_seq":558,"englishTitle":"Love Exposure"},{"id":"lb-559-abBm","title":"海街diary","lbTitle":"Our Little Sister","year":2015,"uri":"https://boxd.it/abBm","category":"邦画","order":63,"star":4.0,"oldScore":91,"added":false,"_seq":559,"englishTitle":"Our Little Sister"},{"id":"lb-560-qeWY","title":"ブゴニア","lbTitle":"Bugonia","year":2025,"uri":"https://boxd.it/qeWY","category":"マフィア、クライム","order":32,"star":2.5,"oldScore":79,"added":false,"_seq":560,"englishTitle":"Bugonia"},{"id":"lb-561-8MHs","title":"ブラックパンサー","lbTitle":"Black Panther","year":2018,"uri":"https://boxd.it/8MHs","category":"MCU作品","order":19,"star":2.5,"oldScore":78,"added":false,"_seq":561,"englishTitle":"Black Panther"},{"id":"lb-562-3utM","title":"アメイジング・スパイダーマン2","lbTitle":"The Amazing Spider-Man 2","year":2014,"uri":"https://boxd.it/3utM","category":"スパイダーマン作品","order":5,"star":2.5,"oldScore":79,"added":false,"_seq":562,"englishTitle":"The Amazing Spider-Man 2"},{"id":"lb-563-ACJE","title":"ブランドニューディ","lbTitle":"Spider-Man: Brand New Day","year":2026,"uri":"https://boxd.it/ACJE","category":"スパイダーマン作品","order":10,"star":2.5,"oldScore":77,"added":false,"_seq":563,"englishTitle":"Spider-Man: Brand New Day"},{"id":"lb-564-29Wm","title":"ライフ・イズ・ビューティフル","lbTitle":"Life Is Beautiful","year":1997,"uri":"https://boxd.it/29Wm","category":"戦争、歴史","order":8,"star":4.0,"oldScore":92,"added":false,"_seq":564,"englishTitle":"Life Is Beautiful","originalTitle":"La vita è bella"},{"id":"lb-565-6YA","title":"プライマー","lbTitle":"Primer","year":2004,"uri":"https://boxd.it/6YA","category":"Letterboxd追加","order":999999,"star":2.5,"oldScore":79,"added":false,"_seq":565,"englishTitle":"Primer"},{"id":"lb-566-2b5u","title":"ロード・オブ・ザ・リング王の帰還","lbTitle":"The Lord of the Rings: The Return of the King","year":2003,"uri":"https://boxd.it/2b5u","category":"ファンタジー、アドベンチャー","order":19,"star":4.0,"oldScore":90,"added":false,"_seq":566,"englishTitle":"The Lord of the Rings: The Return of the King"},{"id":"lb-567-Uhxi","title":"爆弾","lbTitle":"Suzuki=Bakudan","year":2025,"uri":"https://boxd.it/Uhxi","category":"邦画","order":69,"star":2.5,"oldScore":79,"added":false,"_seq":567,"englishTitle":"Suzuki=Bakudan"},{"id":"lb-568-S9Kk","title":"8番出口","lbTitle":"Exit 8","year":2025,"uri":"https://boxd.it/S9Kk","category":"Letterboxd追加","order":999999,"star":2.0,"oldScore":72,"added":false,"_seq":568,"englishTitle":"Exit 8"},{"id":"lb-569-248c","title":"マシニスト","lbTitle":"The Machinist","year":2004,"uri":"https://boxd.it/248c","category":"スリラー、ホラー","order":19,"star":2.5,"oldScore":78,"added":false,"_seq":569,"englishTitle":"The Machinist"},{"id":"lb-570-3C1m","title":"ウルフ・オブ・ウォールストリート","lbTitle":"The Wolf of Wall Street","year":2013,"uri":"https://boxd.it/3C1m","category":"ドラマ","order":39,"star":3.0,"oldScore":81,"added":false,"_seq":570,"englishTitle":"The Wolf of Wall Street"},{"id":"lb-571-28qk","title":"スピード","lbTitle":"Speed","year":1994,"uri":"https://boxd.it/28qk","category":"アクション","order":28,"star":4.5,"oldScore":94,"added":false,"_seq":571,"englishTitle":"Speed"},{"id":"lb-572-2a5e","title":"ジョーズ","lbTitle":"Jaws","year":1975,"uri":"https://boxd.it/2a5e","category":"スリラー、ホラー","order":20,"star":3.0,"oldScore":82,"added":false,"_seq":572,"englishTitle":"Jaws"},{"id":"lb-573-28ws","title":"真実の行方","lbTitle":"Primal Fear","year":1996,"uri":"https://boxd.it/28ws","category":"サスペンス、ミステリー","order":20,"star":3.5,"oldScore":86,"added":false,"_seq":573,"englishTitle":"Primal Fear"},{"id":"lb-574-29CQ","title":"あの頃ペニー・レインと","lbTitle":"Almost Famous","year":2000,"uri":"https://boxd.it/29CQ","category":"ドラマ","order":40,"star":3.5,"oldScore":86,"added":false,"_seq":574,"englishTitle":"Almost Famous"},{"id":"lb-575-1fK0","title":"千年女優","lbTitle":"Millennium Actress","year":2001,"uri":"https://boxd.it/1fK0","category":"ほかアニメ","order":24,"star":2.5,"oldScore":79,"added":false,"_seq":575,"englishTitle":"Millennium Actress"},{"id":"lb-576-18H4","title":"情婦","lbTitle":"Witness for the Prosecution","year":1957,"uri":"https://boxd.it/18H4","category":"Letterboxd追加","order":999999,"star":3.5,"oldScore":86,"added":false,"_seq":576,"englishTitle":"Witness for the Prosecution"},{"id":"added-anchor-577","title":"善き人のためのソナタ","lbTitle":"The Lives of Others","year":2006,"uri":"","category":"ドラマ","order":999999,"star":4.0,"oldScore":92,"added":false,"_seq":577,"englishTitle":"The Lives of Others","originalTitle":"Das Leben der Anderen"},{"id":"added-anchor-578","title":"偽りなき者","lbTitle":"The Hunt","year":2012,"uri":"","category":"ドラマ","order":999999,"star":4.0,"oldScore":92,"added":false,"_seq":578,"englishTitle":"The Hunt","originalTitle":"Jagten"},{"id":"added-anchor-579","title":"消失","lbTitle":"The Vanishing","year":1988,"uri":"","category":"スリラー、ホラー","order":999999,"star":3.5,"oldScore":85,"added":false,"_seq":579,"englishTitle":"The Vanishing","originalTitle":"Spoorloos"},{"id":"added-anchor-580","title":"トライアングル","lbTitle":"Triangle","year":2009,"uri":"","category":"スリラー、ホラー","order":999999,"star":3.5,"oldScore":84,"added":false,"_seq":580,"englishTitle":"Triangle"},{"id":"added-anchor-581","title":"MEMORIES","lbTitle":"Memories","year":1995,"uri":"","category":"ほかアニメ","order":999999,"star":3.0,"oldScore":82,"added":false,"_seq":581,"englishTitle":"Memories"},{"id":"added-anchor-582","title":"ヘレディタリー／継承","lbTitle":"Hereditary","year":2018,"uri":"","category":"スリラー、ホラー","order":999999,"star":2.0,"oldScore":72,"added":false,"_seq":582,"englishTitle":"Hereditary"},{"id":"added-anchor-583","title":"新感染 ファイナル・エクスプレス","lbTitle":"Train to Busan","year":2016,"uri":"","category":"スリラー、ホラー","order":999999,"star":2.0,"oldScore":75,"added":false,"_seq":583,"englishTitle":"Train to Busan","originalTitle":"부산행"},{"id":"base-perks-2012","title":"ウォールフラワー","lbTitle":"The Perks of Being a Wallflower","year":2012,"uri":"","category":"ドラマ","order":999,"star":3.5,"oldScore":85,"added":false,"_seq":584,"englishTitle":"The Perks of Being a Wallflower","originalTitle":"The Perks of Being a Wallflower"},{"id":"base-chinatown-1974","title":"チャイナタウン","lbTitle":"Chinatown","year":1974,"uri":"","category":"サスペンス、ミステリー","order":999,"star":3.5,"oldScore":84,"added":false,"_seq":585,"englishTitle":"Chinatown","originalTitle":"Chinatown"},{"id":"base-simple-plan-1998","title":"シンプル・プラン","lbTitle":"A Simple Plan","year":1998,"uri":"","category":"サスペンス、ミステリー","order":999,"star":3.0,"oldScore":82,"added":false,"_seq":586,"englishTitle":"A Simple Plan","originalTitle":"A Simple Plan"},{"id":"base-clue-1985","title":"殺人ゲームへの招待","lbTitle":"Clue","year":1985,"uri":"","category":"サスペンス、ミステリー","order":999,"star":2.5,"oldScore":80,"added":false,"_seq":587,"englishTitle":"Clue","originalTitle":"Clue"},{"id":"base-timecrimes-2007","title":"タイムクライム","lbTitle":"Timecrimes","year":2007,"uri":"","category":"SF","order":999,"star":2.0,"oldScore":76,"added":false,"_seq":588,"englishTitle":"Timecrimes","originalTitle":"Los cronocrímenes"}];
const DEFAULT_MAP=window.__movie30BalancedScorePreview===true?Object.fromEntries(Object.entries(window.Movie30ScorePolicy.ranges(window.Movie30ScorePolicy.CURRENT)).map(([star,[low,high]])=>[star,{low,mid:Math.round((low+high)/2),high}])):{"0.5":{"low":40,"mid":45,"high":49},"1":{"low":50,"mid":56,"high":62},"1.5":{"low":63,"mid":67,"high":70},"2":{"low":71,"mid":74,"high":76},"2.5":{"low":77,"mid":79,"high":80},"3":{"low":81,"mid":82,"high":83},"3.5":{"low":84,"mid":85,"high":86},"4":{"low":87,"mid":90,"high":92},"4.5":{"low":93,"mid":95,"high":97},"5":{"low":98,"mid":99,"high":100}};
const STAR_ORDER=[5,4.5,4,3.5,3,2.5,2,1.5,1,.5];
const STAR_RANGES=window.__movie30BalancedScorePreview===true?window.Movie30ScorePolicy.ranges(window.Movie30ScorePolicy.CURRENT):{"5":[98,100],"4.5":[93,97],"4":[87,92],"3.5":[84,86],"3":[81,83],"2.5":[77,80],"2":[71,76],"1.5":[63,70],"1":[50,62],"0.5":[0,49]};
const LABEL={high:"上",mid:"中",low:"下"},SORT_RANK={high:0,mid:1,none:2,low:3};
const STORAGE_KEY="movie30_data_v1",VIEW_KEY="movie30_view_v1",BACKUP_KEYS=["movie30_data_backup_1","movie30_data_backup_2","movie30_data_backup_3"],LEGACY_KEYS=["movie30_complete_v10","movie30_complete_v9","movie30_complete_v8","movie30_complete_v7","movie30_complete_v6"];
const TMDB_TOKEN_KEY="movie30_tmdb_credential";
const LB_SETTINGS_KEY="movie30_letterboxd_settings_v1";
const EMBEDDED_STATE=/*SNAPSHOT_STATE*/ null;
function filmLookupForRender(){const films=new Map();for(const f of allFilms())if(!films.has(f.id))films.set(f.id,f);return films;}
let state={version:23,updatedAt:0,assignments:{},starOverrides:{},exactScores:{},customFilms:[],scoreMap:JSON.parse(JSON.stringify(DEFAULT_MAP)),rankOrder:{},titleOverrides:{},categoryOverrides:{},mediaTypeOverrides:{},genreOverrides:{},originSeeded:false,originOverrides:{},formatOverrides:{},runtimeOverrides:{},structuredSeeded:false,letterboxdMeta:{}};
let view={page:"rank",sortMode:"tier",showOld:true,showEmpty:false};let selectedId=null,storageWorks=false,dragCtx=null,selectedTmdbId=null;
function sk(s){return String(Number(s))}function stars(s){return "★".repeat(Math.floor(s))+(s%1?"½":"")}function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]||c))}function deepCopy(x){return JSON.parse(JSON.stringify(x))}
function normalizeState(s){return {...(s||{}),version:23,updatedAt:Number(s?.updatedAt||0),assignments:s?.assignments||{},starOverrides:s?.starOverrides||{},exactScores:s?.exactScores||{},customFilms:s?.customFilms||[],scoreMap:{...deepCopy(DEFAULT_MAP),...(s?.scoreMap||{})},rankOrder:s?.rankOrder||{},titleOverrides:s?.titleOverrides||{},categoryOverrides:s?.categoryOverrides||{},mediaTypeOverrides:s?.mediaTypeOverrides||{},genreOverrides:s?.genreOverrides||{},originSeeded:!!s?.originSeeded,originOverrides:s?.originOverrides||{},formatOverrides:s?.formatOverrides||{},runtimeOverrides:s?.runtimeOverrides||{},structuredSeeded:!!s?.structuredSeeded,letterboxdMeta:s?.letterboxdMeta||{}}}
function testStorage(){try{localStorage.setItem("__movie30_test","1");localStorage.removeItem("__movie30_test");storageWorks=true}catch(e){storageWorks=false}}
const MOVIE30_DB_NAME="movie30_state_db",MOVIE30_DB_VERSION=1;
let movie30DbPromise=null,movie30WriteQueue=Promise.resolve(),movie30SaveSequence=0;
let movie30DbConnection=null;
function movie30InvalidateDb(db){if(!db||movie30DbConnection===db){movie30DbPromise=null;movie30DbConnection=null}try{db?.close()}catch(_){}}
function openMovie30Db(){if(movie30DbPromise)return movie30DbPromise;if(!window.indexedDB)return Promise.resolve(null);movie30DbPromise=new Promise(resolve=>{let settled=false,req;const done=db=>{if(settled){if(db)db.close();return}settled=true;if(db){movie30DbConnection=db;db.onclose=()=>movie30InvalidateDb(db);db.onversionchange=()=>movie30InvalidateDb(db)}resolve(db)};try{req=indexedDB.open(MOVIE30_DB_NAME,MOVIE30_DB_VERSION);req.onupgradeneeded=()=>{const db=req.result;if(!db.objectStoreNames.contains("snapshots"))db.createObjectStore("snapshots",{keyPath:"id"})};req.onsuccess=()=>done(req.result);req.onerror=()=>done(null);req.onblocked=()=>done(null)}catch(_){done(null)}}).then(db=>{if(!db)movie30DbPromise=null;return db});return movie30DbPromise}
function movie30RetryableDbRead(error){
 return ['InvalidStateError','TransactionInactiveError','AbortError'].includes(error?.name)||
  /without an in-progress transaction/i.test(error?.message||'');
}
async function movie30ReadDbRecord(id){
 const [record]=await movie30ReadDbRecords([id]);
 return record;
}
async function movie30ReadDbRecords(ids){
 for(let attempt=0;attempt<3;attempt++){
  const db=await openMovie30Db();
  if(!db)throw Error('IndexedDBを開けません');
  try{
   return await new Promise((resolve,reject)=>{
    const tx=db.transaction('snapshots','readonly');
    const store=tx.objectStore('snapshots');
    const requests=ids.map(id=>store.get(id));
    tx.onabort=()=>reject(tx.error||new DOMException('IndexedDBの読み取りが中断されました','AbortError'));
    tx.oncomplete=()=>resolve(requests.map(request=>request.result||null));
   });
  }catch(error){
   if(!movie30RetryableDbRead(error)||attempt===2)throw error;
   movie30InvalidateDb(db);
  }
 }
}
function movie30MarkDbReadFailure(error){
 window.Movie30Health?.mark('db-read-failed',error);
 window.__movie30DbReadUncertain=true;
 window.__movie30DbReadRetryable=movie30RetryableDbRead(error);
 window.__movie30LastDbError=error.message;
}
async function movie30ReadSnapshot(){
 try{return await movie30ReadDbRecord('current')}
 catch(error){movie30MarkDbReadFailure(error);return null}
}
function movie30WriteSnapshot(json,updatedAt,receipt){if(window.__movie30DbReadUncertain){window.__movie30LastDbError='保存済みデータを読み取れないため保護しています。最新JSONを保存してから再読み込みしてください';return Promise.resolve(false)}window.__movie30LastDbError='';movie30WriteQueue=movie30WriteQueue.then(async()=>{for(let attempt=0;attempt<2;attempt++){const db=await openMovie30Db();if(!db){window.__movie30LastDbError='IndexedDBを開けません';return false}const result=await new Promise(resolve=>{try{const tx=db.transaction("snapshots","readwrite"),store=tx.objectStore("snapshots"),read=store.get("current");read.onsuccess=()=>{if(read.result&&read.result.json!==json)store.put({...read.result,id:"previous"});store.put({id:"current",json,updatedAt:Number(updatedAt)||0});if(receipt)store.put({...receipt,id:"multitab-commit"})};tx.oncomplete=()=>resolve({ok:true});tx.onerror=()=>{};tx.onabort=()=>{window.__movie30LastDbError=tx.error?.name||'TransactionAbort';resolve({ok:false,retry:['InvalidStateError','UnknownError','AbortError'].includes(tx.error?.name)})}}catch(error){window.__movie30LastDbError=error.name;resolve({ok:false,retry:['InvalidStateError','UnknownError'].includes(error.name)})}});if(result.ok)return true;if(!result.retry)return false;movie30InvalidateDb(db)}return false}).catch(()=>false);return movie30WriteQueue}
let movie30Candidates=[],movie30LastSavedJson='',movie30StartupArchive=[];
// Same-origin tab coordination. Neither timestamps nor checksums establish ancestry.
let movie30DiskBase=null,movie30PendingWrites=0,movie30PeerReceipt=null;
let movie30ArchivedDraft='';
let movie30ActiveResolution=null;
let movie30SaveGeneration=0;
let movie30EquivalentDiskStamp=0;
let movie30Channel=null;
try{movie30Channel=new BroadcastChannel('movie30-committed-state');movie30Channel.onmessage=e=>{movie30PeerReceipt=e.data;movie30ReceivePeer()}}catch(_){}
function movie30Payload(value){
 try{const x=typeof value==='string'?JSON.parse(value):value;if(!x)return '';
  const {updatedAt,storageIntegrity,...body}=x;
  const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
  return JSON.stringify(canonical(body));
 }catch(_){return ''}
}
const movie30PosterLookupFields=new Set([
 'checkedAt','checkedIdentity84','matchedTitle84','mediaKind84',
 'posterPinTrust84','provider','validated84'
]);
function movie30PosterContent(poster){
 return Object.fromEntries(Object.entries(poster).filter(([key])=>!movie30PosterLookupFields.has(key)));
}
function movie30PayloadWithoutPosterChecks(value){
 const body=JSON.parse(movie30Payload(value));
 for(const meta of Object.values(body.letterboxdMeta||{})){
  const poster=meta?.poster84;
  if(poster&&typeof poster==='object'&&!Array.isArray(poster))meta.poster84=movie30PosterContent(poster);
 }
 return JSON.stringify(body);
}
function movie30WithLock(work){
 if(!navigator.locks?.request){
  window.__movie30TabConflict=true;window.__movie30SaveFailed=true;
  setSaveStatus('保存停止 · このブラウザでは安全なタブ間保存を利用できません');
  movie30StorageWarning(true,false);return Promise.resolve(false);
 }
 return navigator.locks.request('movie30-state-write',work).catch(error=>{
  window.Movie30Health?.mark('lock-failed',error);
  if(window.__movie30DbReadUncertain&&window.__movie30DbReadRetryable&&movie30DiskBase&&!window.__movie30TabConflict){
   // A failed read did not establish a competing edit. The normal save retries
   // the read and validates the disk against the original base under the lock.
   window.__movie30SaveFailed=true;
   setSaveStatus(movie30ReconnectAttempted?'再接続できません。JSONを保存してから再試行してください。':'保存先への接続が切れました。再接続して保存を確認します。');
   movie30StorageWarning(true,false);
   if(!movie30ReconnectTimer&&!movie30ReconnectAttempted)movie30ReconnectTimer=setTimeout(()=>{
    movie30ReconnectTimer=0;
    // A focus/visibility read can reconnect successfully without committing
    // the pending edit. Only a successful save can cancel this retry.
    if(window.__movie30SaveFailed&&!window.__movie30TabConflict&&!window.__movie30RecoveryBlocked){
     movie30ReconnectAttempted=true;
     save(false);
    }
   },750);
   return false;
  }
  window.__movie30TabConflict=true;window.__movie30SaveFailed=true;
  setSaveStatus('保存停止 · タブ間保存の確認に失敗しました');movie30StorageWarning(true,false);
  console.error('Tab coordination failed',error);return false;
 });
}
let movie30ReconnectTimer=0,movie30ReconnectAttempted=false;
async function movie30ReadDisk(includeSnapshot=false){
 // Reopen a closed handle before comparing disk; never treat an unreadable DB as empty.
 if(window.__movie30DbReadUncertain&&!window.__movie30DbReadRetryable&&!includeSnapshot)throw Error('保存済みデータの読み取りを確認できません。JSON保存後に再読み込みしてください');
 const recovering=window.__movie30DbReadUncertain;
 try{
  if(recovering)movie30InvalidateDb(movie30DbConnection);
  const local=localStorage.getItem(STORAGE_KEY);
  const db=await movie30ReadDbRecord('current');
  if(recovering){
   movie30ReconnectAttempted=false;
   window.__movie30DbReadUncertain=false;window.__movie30DbReadRetryable=false;window.__movie30LastDbError='';
  }
  return {local,db:db?.json||null,...(includeSnapshot?{snapshot:db}:{})};
 }catch(error){movie30MarkDbReadFailure(error);throw error}
}
function movie30SameDisk(a,b){return !!a&&!!b&&a.local===b.local&&a.db===b.db}
// Compare each changed store with its own base, excluding only save envelope
// fields and automatically generated poster lookup details.
function movie30RebaseEquivalentDisk(disk){
 if(!movie30DiskBase)return false;
 let high=movie30EquivalentDiskStamp;
 for(const key of ['local','db']){
  const next=disk[key],previous=movie30DiskBase[key];
  if(next===previous)continue;
  if(!next||!previous)return false;
  const a=movie30Candidate(next,key),b=movie30Candidate(previous,key);
  if(!a||!b||!Number.isSafeInteger(a.stamp)||a.stamp<0||a.stamp>=8640000000000000)return false;
  if(movie30PayloadWithoutPosterChecks(a.state)!==movie30PayloadWithoutPosterChecks(b.state))return false;
  high=Math.max(high,a.stamp);
 }
 movie30DiskBase=disk;
 movie30EquivalentDiskStamp=high;
 return true;
}
async function movie30Record(id){
 try{return id==='multitab-conflicts'?await movie30ReadConflictArchive():await movie30ReadDbRecord(id)}
 catch(_){return null}
}
function movie30UnsavedJson(){const copy=deepCopy(state);delete copy.storageIntegrity;return JSON.stringify(copy)}
function movie30DownloadConflictBackup(extra=[]){
 const candidates=[...movie30ConflictEntries,...extra,{source:'current-tab',json:movie30UnsavedJson()}];
 const unique=[...new Map(candidates.map(e=>[e.json,e])).values()];
 const url=URL.createObjectURL(new Blob([JSON.stringify({type:'movie30-conflict-backup',candidates:unique},null,2)],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download='films-tab-conflict-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
}
function movie30ConflictNotice(entries,durable,reason='退避記録の表示'){
 movie30ConflictEntries=[...movie30ConflictEntries,...entries].filter((e,i,all)=>all.findIndex(x=>x.json===e.json)===i);
 let el=document.getElementById('movie30-tab-conflict');
 if(!el){el=document.createElement('div');el.id='movie30-tab-conflict';el.setAttribute('role','alert');el.style.cssText='position:sticky;top:0;z-index:501;padding:12px;background:#502b17;color:white;max-height:75vh;max-height:75dvh;overflow:auto;overscroll-behavior:contain';document.body.prepend(el)}
 el.textContent=durable?'別タブとの競合データを退避しました。自動統合せず保護しています。JSONを保存し、内容を確認してください。':'別タブとの競合を検出しました。退避保存できません。アプリを閉じず、今すぐ両候補のJSONを保存してください。';
 if(!durable&&movie30ConflictArchiveError)el.append(' 理由：'+movie30ConflictArchiveError+'。');
 const button=document.createElement('button');button.textContent='競合した両候補をJSON保存';
 button.onclick=()=>movie30DownloadConflictBackup();el.append(button);
 const recover=document.createElement('button');recover.textContent='退避候補を比較して復帰';recover.onclick=()=>movie30RecoveryUi().catch(e=>alert(e.message));el.append(recover);
 el.append(movie30KeepDisplayedControl(),movie30ConflictDiagnosticControl(reason,durable));
}
async function movie30ShowArchivedConflicts(){
 let record;
 try{
  try{record=await movie30ReadConflictArchive({summaryIfClosed:true})}
  catch(error){
   window.Movie30Health?.mark('archive-read-failed',error);
   if(!movie30RetryableDbRead(error))throw error;
   movie30InvalidateDb(movie30DbConnection);
   await new Promise(resolve=>setTimeout(resolve,250));
   record=await movie30ReadConflictArchive({summaryIfClosed:true});
  }
 }
 catch(error){
  window.Movie30Health?.mark('archive-read-failed',error);
  movie30BlockStartup('archive-read','退避候補を読み取れません · 元のデータを保護して保存を停止');
  console.error('Conflict archive could not be read',error);
  return;
 }
 if(record?.entries?.length&&record.active!==false){
  // This runs under the startup write lock. Only release the stop if the
  // restored state, both readable stores and every archived candidate agree.
  if(navigator.locks?.request&&!window.__movie30RecoveryBlocked){
   const stored=[movie30DiskBase?.local,movie30DiskBase?.db].filter(Boolean);
   const current=movie30PayloadWithoutPosterChecks(state);
   const candidates=[...stored,...movie30ActiveConflictEntries(record).map(e=>e.json)]
    .map(json=>movie30Candidate(json,'startup conflict'));
   if(stored.length&&candidates.every(Boolean)){
    const contents=new Set(candidates.map(c=>movie30PayloadWithoutPosterChecks(c.state)));
    const allAgree=contents.size===1&&contents.has(current);
    const oldCopy=allAgree?null:await movie30ProvenPreviousLocalCopy(current);
    const known=allAgree||oldCopy&&contents.size===2&&contents.has(oldCopy)&&contents.has(current);
    if((known||await movie30PreviouslyResolvedCopies(contents,current,candidates,oldCopy))&&
       await movie30CloseConflictArchive())return;
   }
  }
  window.__movie30TabConflict=true;window.__movie30SaveFailed=true;
  const draft=movie30UnsavedJson();
  if(movie30BackupCoversConflict({type:'movie30-conflict-backup',candidates:record.entries},
     [{json:draft}]))movie30ArchivedDraft=movie30PayloadWithoutPosterChecks(draft);
  setSaveStatus('保存停止 · 未解決の退避記録があります');
  movie30ConflictNotice(record.entries,true,'起動時に有効な退避候補あり');
 }
}
async function movie30ProvenPreviousLocalCopy(current){
 const {local,db}=movie30DiskBase||{};
 if(!local||!db||local===db)return null;
 const receipt=await movie30Record('multitab-commit');
 // The IndexedDB commit and its receipt are written in one transaction.
 // A matching parent proves this local copy precedes the loaded commit.
 if(!movie30ReceiptHasPreviousLocal(receipt,{local,db}))return null;
 const committed=movie30Candidate(db,'startup receipt');
 if(!committed?.state.storageIntegrity||movie30PayloadWithoutPosterChecks(committed.state)!==current)return null;
 return movie30PayloadWithoutPosterChecks(local);
}
function movie30ReceiptHasPreviousLocal(receipt,{local,db}){
 return !!(local&&db&&local!==db&&receipt?.json===db&&receipt.local===local&&
  (receipt.localIsAncestor===true||receipt.parent===movie30Payload(local)));
}
async function movie30Conflict(disk,reason){
 window.Movie30Health?.mark('conflict');
 window.__movie30TabConflict=true;window.__movie30SaveFailed=true;
 const entries=[{source:'local-tab',json:movie30UnsavedJson()},{source:'localStorage',json:disk?.local},{source:'indexedDB',json:disk?.db}].filter(x=>x.json);
 const durable=await movie30ArchiveConflictEntries(entries);
 if(durable)movie30ArchivedDraft=movie30PayloadWithoutPosterChecks(entries[0].json);
 setSaveStatus('保存停止 · '+reason+' · 両候補を確認してください');movie30ConflictNotice(entries,durable,reason);return false;
}
async function movie30AcceptResolvedSave(disk){
 const draft=movie30PayloadWithoutPosterChecks(state);
 const clean=movie30LastSavedJson&&draft===movie30PayloadWithoutPosterChecks(movie30LastSavedJson);
 const archived=window.__movie30TabConflict&&draft===movie30ArchivedDraft;
 if(!clean&&!archived)return false;
 const marker=await movie30Record('multitab-resolution');
 if(!marker)return false;
 const resolved=await movie30ResolvedCandidate(disk,marker);
 if(!resolved)return false;
 const archive=await movie30ReadConflictArchive({summaryIfClosed:true});
 if(archive?.active!==false){
  const candidates=[disk.db,disk.local,...movie30ActiveConflictEntries(archive||{}).map(e=>e.json)]
   .filter(Boolean).map(json=>movie30Candidate(json,'recovery receipt'));
  if(!archive?.entries?.length||candidates.some(c=>!c))return false;
  const current=movie30PayloadWithoutPosterChecks(resolved.state);
  const contents=new Set(candidates.map(c=>movie30PayloadWithoutPosterChecks(c.state)));
  if(!await movie30PreviouslyResolvedCopies(contents,current,candidates,null,disk)||
     !await movie30CloseConflictArchive())return false;
 }
 if(movie30PayloadWithoutPosterChecks(state)!==draft)return false;
 state=normalizeState(resolved.state);movie30LastSavedJson=resolved.json;movie30DiskBase=disk;
 movie30SaveGeneration++;
 movie30ActiveResolution=movie30ResolutionId(marker);
 movie30ArchivedDraft='';window.__movie30TabConflict=false;window.__movie30SaveFailed=false;
 document.getElementById('movie30-tab-conflict')?.remove();
 movie30StorageWarning(false,false);
 window.__movie30HistoryEpoch=(window.__movie30HistoryEpoch||0)+1;
 window.__movie30PeerHistoryBaseline?.();
 render();setSaveStatus('保存再開 · 復帰済みのデータを反映しました');
 return true;
}
async function movie30ResumeClosedConflict(disk){
 const draft=movie30PayloadWithoutPosterChecks(state);
 if(!movie30LastSavedJson||draft===movie30ArchivedDraft)return false;
 const marker=await movie30Record('multitab-resolution');
 if(!marker)return false;
 const resolved=await movie30ResolvedCandidate(disk,marker);
 if(!resolved||movie30Payload(normalizeState(resolved.state))!==movie30Payload(movie30LastSavedJson))return false;
 const archive=await movie30ReadConflictArchive({summaryIfClosed:true});
 if(archive?.active!==false)return false;
 if(marker.alternatives?.length&&draft!==movie30PayloadWithoutPosterChecks(resolved.state)&&
    (!crypto.subtle||marker.alternatives.includes(await movie30ConflictContentHash(draft))))return false;
 // Only the tab's local stop remains. Its committed base still matches disk,
 // so leave all newer edits in memory and send them through the ordinary save.
 movie30ActiveResolution=movie30ResolutionId(marker);
 movie30DiskBase=disk;
 movie30ArchivedDraft='';window.__movie30TabConflict=false;
 document.getElementById('movie30-tab-conflict')?.remove();
 return true;
}
async function movie30ResolvedCandidate(disk,marker){
 const candidates=[disk.db,disk.local].filter(Boolean).map(json=>movie30Candidate(json,'resolved peer'));
 if(candidates.some(c=>!c))return null;
 const direct=candidates.find(c=>c.stamp===marker.stamp&&c.state.storageIntegrity?.checksum===marker.checksum);
 const receipt=await movie30Record('multitab-commit');
 const descendant=receipt?.resolution===movie30ResolutionId(marker)&&receipt.json===disk.db&&receipt.local===disk.local
  ?candidates[0]:null;
 const resolved=descendant||direct;
 if(!resolved?.state.storageIntegrity||candidates.some(c=>c.stamp>resolved.stamp))return null;
 if(!descendant&&candidates.some(c=>c.stamp===resolved.stamp&&
    movie30PayloadWithoutPosterChecks(c.state)!==movie30PayloadWithoutPosterChecks(resolved.state)))return null;
 return resolved;
}
function movie30ResolutionId(marker){return marker.stamp+':'+marker.checksum}
async function movie30PreviouslyResolvedCopies(contents,current,candidates,oldCopy,disk=movie30DiskBase){
 const marker=await movie30Record('multitab-resolution');
 if(!marker||!crypto.subtle)return false;
 const resolved=await movie30ResolvedCandidate(disk,marker);
 if(!resolved||movie30PayloadWithoutPosterChecks(resolved.state)!==current)return false;
 const known=new Set(marker.alternatives||[]);
 if(marker.accepted)known.add(marker.accepted);
 const proven=new Set([current,oldCopy]);
 // Releases before the accepted fingerprint can still recognize the exact
 // snapshot selected in recovery when an older tab archives it again.
 for(const candidate of candidates){
  if(marker.accepted||candidate.stamp!==marker.stamp)continue;
  const {storageIntegrity,...payload}=candidate.state;
  if((storageIntegrity?.checksum||movie30Checksum(JSON.stringify(payload)))===marker.checksum){
   proven.add(movie30PayloadWithoutPosterChecks(candidate.state));
  }
 }
 for(const content of contents){
  if(!proven.has(content)&&!known.has(await movie30ConflictContentHash(content)))return false;
 }
 return true;
}
function movie30ReceivePeer(){
 if(!movie30DiskBase||window.__movie30BulkBoot)return;
 return movie30WithLock(async()=>{
  const disk=await movie30ReadDisk();
  if(window.__movie30TabConflict)return movie30AcceptResolvedSave(disk);
  if(movie30SameDisk(disk,movie30DiskBase)||movie30RebaseEquivalentDisk(disk))return true;
  const stored=await movie30Record('multitab-commit');
  const receipt=[movie30PeerReceipt,stored&&{...stored,disk:{local:stored.local,db:stored.json}}].find(r=>r&&movie30SameDisk(r.disk,disk));
  const candidate=receipt&&movie30Candidate(receipt.json,'committed peer');
  if(!candidate||!candidate.state.storageIntegrity||receipt.parent!==movie30Payload(movie30LastSavedJson)||movie30PendingWrites||movie30Payload(state)!==movie30Payload(movie30LastSavedJson)){
   if(receipt?.resolution&&await movie30AcceptResolvedSave(disk))return true;
   return movie30Conflict(disk,'競合または由来を確認できない別タブ更新');
  }
  state=normalizeState(candidate.state);movie30LastSavedJson=JSON.stringify(state);movie30DiskBase=disk;
 movie30ActiveResolution=receipt.resolution||null;
  window.__movie30HistoryEpoch=(window.__movie30HistoryEpoch||0)+1;
  window.__movie30PeerHistoryBaseline?.();
  render();setSaveStatus('別タブの保存済み変更を反映');return true;
 });
}
function movie30ValidState(x){
 return !!x&&typeof x==='object'&&!Array.isArray(x)&&Array.isArray(x.customFilms)&&
 ['exactScores','rankOrder'].every(k=>x[k]&&typeof x[k]==='object'&&!Array.isArray(x[k]))&&
 Object.values(x.rankOrder).every(a=>Array.isArray(a)&&a.every(id=>typeof id==='string'))&&
 x.customFilms.every(f=>f&&typeof f.id==='string');
}
function movie30ChooseCandidate(candidates){
 let chosen=candidates[0];
 for(const other of candidates.slice(1)){
  const a=chosen.state,b=other.state,have=new Set(Object.values(a.rankOrder).flat());
  const missing=Object.values(b.rankOrder).flat().some(id=>!have.has(id)&&a.exactScores[id]!=null&&Number(a.exactScores[id])===Number(b.exactScores[id]));
  const films=new Set(a.customFilms.map(f=>f.id));
  const lostFilms=b.customFilms.some(f=>!films.has(f.id));
  // An integrity-checked committed edit may intentionally delete a film or clear a score.
  const lostMeta=Object.entries(b.letterboxdMeta||{}).some(([id,m])=>{const n=a.letterboxdMeta?.[id];return (!n&&Object.keys(m).length)||((m.note||m.review)&&!n?.note&&!n?.review)||(m.watchHistory||[]).some(w=>!(n?.watchHistory||[]).some(x=>x.id===w.id))});
  if((missing||lostFilms||lostMeta)&&!a.storageIntegrity){
   const merged=deepCopy(b);
   for(const [k,v] of Object.entries(a)){
    if(['rankOrder','exactScores','updatedAt','rankRecovery','storageIntegrity','customFilms'].includes(k))continue;
    if(v&&typeof v==='object'&&!Array.isArray(v))merged[k]=k==='letterboxdMeta'?Object.fromEntries([...new Set([...Object.keys(merged[k]||{}),...Object.keys(v)])].map(id=>[id,{...(merged[k]?.[id]||{}),...(v[id]||{})}])):{...(merged[k]||{}),...v};
   }
   const prior=new Set(merged.customFilms.map(f=>f.id));merged.customFilms.push(...a.customFilms.filter(f=>!prior.has(f.id)));
   chosen={...other,state:merged,source:other.source+' + protected partial metadata'};
  }
 }
 return chosen;
}
function movie30Checksum(json){let h=2166136261;for(let i=0;i<json.length;i++){h^=json.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(16)}
function movie30SealState(target=state){delete target.storageIntegrity;const json=JSON.stringify(target);target.storageIntegrity={version:1,checksum:movie30Checksum(json),films:target.customFilms.length,ranks:Object.values(target.rankOrder).flat().length}}
function movie30Candidate(json,source,stamp){
 try{const x=JSON.parse(json);if(window.__movie30BalancedScorePreview===true||window.Movie30ScoreEntryGate?.assess(x,{route:'startup',runtime:'legacy-v23'}).status!=='accept'||!movie30ValidState(x))return null;
 if(x.storageIntegrity){const {storageIntegrity,...payload}=x;if(storageIntegrity.checksum!==movie30Checksum(JSON.stringify(payload)))return null}return {state:x,json,source,stamp:Number(x.updatedAt||stamp||0)}}catch(_){return null}
}
function load(){
 testStorage();
 // A failed write probe says nothing about whether existing data can be read.
 for(const key of [STORAGE_KEY,...BACKUP_KEYS,...LEGACY_KEYS]){
  try{const json=localStorage.getItem(key);if(!json)continue;
   movie30StartupArchive.push({id:'pre-ac:'+key,json,updatedAt:0});
   const c=movie30Candidate(json,key);if(c)movie30Candidates.push(c);
  }catch(_){}
 }
 try{const json=localStorage.getItem('movie30_change_history_v66');if(json)movie30StartupArchive.push({id:'undo-before-ad',json,updatedAt:0,auxiliary:true})}catch(_){}
 try{const v=JSON.parse(localStorage.getItem(VIEW_KEY)||'null');if(v)view={...view,...v}}catch(_){}
 view.page='rank';
  if(EMBEDDED_STATE&&window.__movie30BalancedScorePreview!==true&&window.Movie30ScoreEntryGate?.assess(EMBEDDED_STATE,{route:'startup',runtime:'legacy-v23'}).status==='accept'&&movie30ValidState(EMBEDDED_STATE))movie30Candidates.push({state:EMBEDDED_STATE,stamp:Number(EMBEDDED_STATE.updatedAt)||0,source:'embedded'});
 movie30Candidates.sort((a,b)=>b.stamp-a.stamp);
 if(movie30Candidates.length)state=normalizeState(deepCopy(movie30Candidates[0].state));
 setSaveStatus('保存データを読み込み中…');
}
async function movie30ArchiveStartup(){
 const db=await openMovie30Db();if(!db)return false;
 return new Promise(resolve=>{try{
  const tx=db.transaction('snapshots','readwrite'),store=tx.objectStore('snapshots');
  for(const entry of movie30StartupArchive){
   const id='migration-ad:'+entry.id,r=store.getKey(id);
   r.onsuccess=()=>{if(!r.result)store.put({...entry,id});};
  }
  tx.oncomplete=()=>resolve(true);tx.onerror=tx.onabort=()=>resolve(false);
 }catch(_){resolve(false)}});
}
function movie30BlockStartup(reason,status){
 window.__movie30RecoveryBlocked=true;
 window.__movie30StartupBlockReason=reason;
 window.Movie30Health?.capture?.('stop',{
  selected:!!movie30Startup.snapshot,
  complete:movie30Startup.complete,
  diskRead:!!movie30DiskBase
 });
 window.Movie30Health?.mark('startup-stop',new Error());
 setSaveStatus(status);
 return false;
}
const movie30Startup={phase:'primary-read',snapshot:null,complete:false};
function movie30FinishStartupSelection(){
 const snapshot=movie30Startup.snapshot;
 window.Movie30Health?.capture?.('continue',{selected:!!snapshot,blocked:!!window.__movie30RecoveryBlocked});
 if(!snapshot||window.__movie30RecoveryBlocked)return false;
 window.Movie30Health?.mark('check-ranks');
 const skipRepair=window.__movie30RestoredFrom==='live-state'||state.rankRecovery?.version===2||
  (movie30VerifiedStartupJson&&movie30Payload(state)===movie30Payload(movie30VerifiedStartupJson));
 const checkArchive=()=>{
  if(window.__movie30RecoveryBlocked)return false;
  snapshot.json=JSON.stringify(state);
  movie30Startup.phase='archive-read';
  window.Movie30Health?.mark('archive');
  return movie30ShowArchivedConflicts().then(()=>{
   if(window.__movie30RecoveryBlocked)return false;
   movie30Startup.complete=true;
   if(skipRepair)window.Movie30Health?.mark('rank-repair-skipped');
   window.Movie30Health?.mark('restore-complete');
   return true;
  });
 };
 // rankOrder records explicit tie order. Modern, validated states already have
 // a defined display order and do not need to load the legacy repair reference.
 if(skipRepair)return checkArchive();
 return movie30RestoreMissingRanks().then(checkArchive);
}
function movie30RestoreStorage(){
 window.Movie30Health?.mark('restore-core-v6');
 const restore=()=>{
  window.Movie30Health?.mark('reading');
  movie30Candidates=[];movie30StartupArchive=[];load();
  return movie30ReadDisk(true).then(({snapshot,...disk})=>{
   movie30DiskBase=disk;
   window.Movie30Health?.capture?.('read',{
    localSizeKiB:Math.ceil((disk.local?.length||0)/1024),
    indexedSizeKiB:Math.ceil((disk.db?.length||0)/1024)
   });
   movie30Startup.phase='state-selection';
   window.Movie30Health?.mark('validating');
   return movie30RestoreStorageLocked(snapshot);
  });
 };
 const fail=()=>movie30BlockStartup(movie30Startup.phase,movie30Startup.phase==='primary-read'?
  '端末の保存記録を読み取れません。':'保存記録を読み取れましたが、復元確認を完了できません。');
 const finishSelected=()=>{
  window.Movie30Health?.capture?.('resume-request',{selected:!!movie30Startup.snapshot});
  return Promise.resolve().then(()=>navigator.locks.request('movie30-state-write',()=>{
   window.Movie30Health?.capture?.('resume-entered',{});
   return movie30ReadDisk().then(disk=>{
    const snapshot=movie30Startup.snapshot;
    const localSame=disk.local===snapshot.disk.local;
    const indexedSame=disk.db===snapshot.disk.db;
    const stateSame=JSON.stringify(state)===snapshot.json;
    // Poster checks can finish while the page is still starting. Their
    // transient fields do not turn an otherwise unchanged save into a conflict.
    const equivalent=stateSame||
     movie30PayloadWithoutPosterChecks(state)===movie30PayloadWithoutPosterChecks(snapshot.json);
    window.Movie30Health?.capture?.('resume-compare',{localSame,indexedSame,stateSame,equivalent});
    if(!localSame||!indexedSame)return movie30BlockStartup('startup-disk-changed',
     '起動中に別の保存が見つかりました。内容を保護するため編集を停止しました。');
    if(!equivalent)return movie30BlockStartup('startup-memory-changed',
     '起動中にデータが変わりました。内容を保護するため編集を停止しました。');
    window.Movie30Health?.mark('restore-resumed');
    return movie30FinishStartupSelection();
   });
  })).then(result=>{
   window.Movie30Health?.capture?.('resume-result',{completed:movie30Startup.complete,value:movie30StartupResultType(result)});
   if(movie30Startup.complete)return true;
   return window.__movie30RecoveryBlocked?false:fail();
  },error=>{
   if(movie30Startup.complete)return true;
   window.Movie30Health?.mark('restore-failed',error);
   return fail();
  });
 };
 // The callback alone knows whether it completed the snapshot and conflict checks.
 // Keep that outcome even when the browser's outer lock promise fails afterward.
 const locked=attempt=>Promise.resolve().then(()=>{
  window.Movie30Health?.mark('lock');
  return navigator.locks.request('movie30-state-write',restore);
 }).then(
  result=>{
   window.Movie30Health?.capture?.('lock-result',{selected:!!movie30Startup.snapshot,completed:movie30Startup.complete,value:movie30StartupResultType(result)});
   if(movie30Startup.complete)return true;
   if(window.__movie30RecoveryBlocked)return false;
   return movie30Startup.snapshot?finishSelected():fail();
  },
  error=>{
   window.Movie30Health?.capture?.('lock-result',{selected:!!movie30Startup.snapshot,completed:movie30Startup.complete,value:'rejected'});
   if(movie30Startup.complete){window.Movie30Health?.mark('lock-completion-failed',error);return true}
   window.Movie30Health?.mark('restore-failed',error);
   if(window.__movie30RecoveryBlocked)return false;
   if(movie30Startup.snapshot)return finishSelected();
   if(movie30Startup.phase!=='primary-read'||attempt===2||error?.name==='SecurityError')return fail();
   movie30InvalidateDb(movie30DbConnection);
   return new Promise(resolve=>setTimeout(resolve,250*(attempt+1))).then(()=>locked(attempt+1));
  }
 );
 if(navigator.locks?.request)return locked(0);
 return Promise.resolve().then(restore).then(result=>movie30WithLock(()=>{}).then(()=>result));
}
function movie30StartupResultType(result){
 if(result===true)return 'true';
 if(result===false)return 'false';
 if(result===undefined)return 'undefined';
 return 'other';
}
function movie30InspectBlockedStartup(){
 const db=movie30DbConnection;
 if(!db){
  window.Movie30Health?.capture?.('storage-probe',{connected:false});
  return;
 }
 try{
  const transaction=db.transaction('snapshots','readonly');
  const store=transaction.objectStore('snapshots');
  const current=store.getKey('current');
  const previous=store.getKey('previous');
  const receipt=store.getKey('multitab-commit');
  transaction.oncomplete=()=>window.Movie30Health?.capture?.('storage-probe',{
   connected:true,completed:true,current:current.result!==undefined,
   previous:previous.result!==undefined,receipt:receipt.result!==undefined
  });
  transaction.onabort=()=>window.Movie30Health?.capture?.('storage-probe',{connected:true,completed:false});
 }catch(error){
  window.Movie30Health?.capture?.('storage-probe',{connected:true,completed:false});
  window.Movie30Health?.mark('storage-probe-failed',error);
 }
}
let movie30VerifiedStartupJson=null;
function movie30PersistStartup(){
 const verified=movie30VerifiedStartupJson;movie30VerifiedStartupJson=null;
 if(verified&&(JSON.stringify(state)===verified||movie30Payload(state)===movie30Payload(verified))){
  window.Movie30Health?.mark('verified');
  setSaveStatus('自動保存済み · IndexedDB');
  movie30StorageWarning(false,false);
  return movie30ReceivePeer();
 }
 return save(false);
}
async function movie30RestoreStorageLocked(snap){
 window.Movie30Health?.mark('read-previous');
 const current=snap?.json?movie30Candidate(snap.json,'indexedDB',snap.updatedAt):null;
 if(snap?.json){movie30StartupArchive.push({id:'pre-ac:indexedDB-current',json:snap.json,updatedAt:snap.updatedAt});if(current)movie30Candidates.push(current)}
 const db=await openMovie30Db();
 if(db){await new Promise(resolve=>{try{const tx=db.transaction('snapshots','readonly'),r=tx.objectStore('snapshots').get('previous');r.onsuccess=()=>{const c=r.result&&movie30Candidate(r.result.json,'indexedDB previous',r.result.updatedAt);if(c)movie30Candidates.push(c);resolve()};r.onerror=()=>resolve();tx.onabort=()=>resolve()}catch(_){resolve()}})}
 // Archive raw local records before any migration. Never clear them on a failure.
 window.Movie30Health?.mark('archive-startup');
 window.__movie30StartupArchived=await movie30ArchiveStartup();
 window.Movie30Health?.mark('select-state');
 if(!window.__movie30StartupArchived&&movie30StartupArchive.some(e=>!e.auxiliary&&!movie30Candidate(e.json,e.id)))return movie30BlockStartup('startup-backup','不完全な保存記録の退避に失敗しました · 上書きせず停止しました');
  // A compatible backup must not make an incompatible current record writable.
  // Keep both raw stores untouched until the user resolves the format conflict.
  if((movie30DiskBase?.local&&!movie30Candidates.some(c=>c.source===STORAGE_KEY&&c.json===movie30DiskBase.local))||
     (snap?.json&&!current)){
   movie30BlockStartup('primary-format','現行の保存形式を確認できません · 上書きせず保存停止 · JSONを保存してください');
   movie30StorageWarning(true,false);return false;
  }
 movie30Candidates.sort((a,b)=>b.stamp-a.stamp);
 if(movie30Candidates.length){
  const committed=await movie30Record('multitab-commit');
  const marker=committed?.resolution&&await movie30Record('multitab-resolution');
  const activeCommit=snap?.json&&committed?.json===snap.json&&committed.local===movie30DiskBase?.local;
  const confirmed=activeCommit?{...current,source:'IndexedDB（復帰後の保存）'}:null;
  const confirmedRecovery=confirmed?.state.storageIntegrity&&marker&&movie30ResolutionId(marker)===committed.resolution;
  // A verified ordinary save makes the IndexedDB previous slot a backup.
  // Keep the existing checks for other legacy copies and conflicting recovery data.
  const hasVerifiedCurrent=confirmed?.state.storageIntegrity&&
   (movie30DiskBase.local===snap.json||movie30ReceiptHasPreviousLocal(committed,movie30DiskBase));
  const candidates=hasVerifiedCurrent?movie30Candidates.filter(c=>c.source!=='indexedDB previous'):movie30Candidates;
  const selected=confirmedRecovery?confirmed:movie30ChooseCandidate(candidates);
  if(confirmedRecovery)movie30ActiveResolution=committed.resolution;
  if((confirmedRecovery||hasVerifiedCurrent)&&selected.json===confirmed.json)movie30VerifiedStartupJson=confirmed.json;
  state=normalizeState(deepCopy(selected.state));
  window.__movie30RestoredFrom=selected.source;
  // A newer partial record can still contain a valid addition or review.
  // Fill missing whole fields from the complete candidate; never drop its fields.
  const validated=new Set(movie30Candidates.map(c=>c.json));
  for(const entry of movie30StartupArchive.filter(e=>!e.auxiliary&&!validated.has(e.json)).sort((a,b)=>{
   try{return Number(JSON.parse(a.json).updatedAt||0)-Number(JSON.parse(b.json).updatedAt||0)}catch(_){return 0}
  })){
   try{const partial=JSON.parse(entry.json);
     if(!partial||typeof partial!=='object'||Array.isArray(partial)||Number(partial.updatedAt||0)<=Number(state.updatedAt||0)||movie30ValidState(partial))continue;
     // Incomplete legacy records cannot pass the full-state gate. Check their
     // policy and bare-state identity before borrowing any metadata from them.
     if(window.__movie30BalancedScorePreview===true||Object.prototype.hasOwnProperty.call(partial,'app')||Object.prototype.hasOwnProperty.call(partial,'type')||Object.prototype.hasOwnProperty.call(partial,'state')||
        (Object.prototype.hasOwnProperty.call(partial,'scorePolicy')&&partial.scorePolicy!=='legacy-v23'))continue;
    const merged={...state};
    // Partial records may contribute new films and metadata, never replace ranking.
    for(const [k,v] of Object.entries(partial)){
     if(['rankOrder','exactScores','updatedAt','rankRecovery'].includes(k))continue;
     if(k==='customFilms'&&Array.isArray(v)){const have=new Set(merged.customFilms.map(f=>f.id));merged.customFilms=merged.customFilms.concat(v.filter(f=>f&&typeof f.id==='string'&&!have.has(f.id)))}
     else if(v&&typeof v==='object'&&!Array.isArray(v))merged[k]={...(merged[k]||{}),...v};
    }
    if(movie30ValidState(merged)){state=normalizeState(merged);window.__movie30RestoredFrom+=' + partial fields'}
    else{return movie30BlockStartup('partial-state','不完全な保存記録があります · 上書きせず復元を停止しました')}
   }catch(_){}
  }
 }else{
  if(movie30StartupArchive.some(e=>!e.auxiliary))return movie30BlockStartup('no-valid-state','保存記録を復元できません · 上書きせず停止しました');
  // A fresh/previously unreadable installation uses the confirmed public state,
  // only after BOTH localStorage and IndexedDB have been examined.
  try{const r=await fetch('./live-state.json',{cache:'no-store',signal:AbortSignal.timeout(15000)});
   if(!r.ok)throw Error('HTTP '+r.status);const live=await r.json();
   if(window.__movie30BalancedScorePreview===true||window.Movie30ScoreEntryGate?.assess(live,{route:'sync',runtime:'legacy-v23'}).status!=='accept'||!movie30ValidState(live.state))throw Error('Invalid live state');
   state=normalizeState({...live.state,updatedAt:Number(live.sourceUpdatedAt)||0});
   window.__movie30RestoredFrom='live-state';
  }catch(error){
   console.error('Saved state recovery failed',error);
   return movie30BlockStartup('public-fallback','復元未完了 · 保存停止 · 再読み込みしてください');
  }
 }
 movie30LastSavedJson=JSON.stringify(state);
 // Publish the selected snapshot before invoking any follow-up promise.
 movie30Startup.snapshot={disk:movie30DiskBase,json:movie30LastSavedJson};
 window.Movie30Health?.mark('state-selected');
 return movie30FinishStartupSelection();
}
async function movie30RestoreMissingRanks(){
 const before=JSON.stringify(state);
 try{
  const readReference=async()=>{
   const response=await fetch('./recovery-ranks-20261010.json',{cache:'no-cache',signal:AbortSignal.timeout(5000)});
   if(!response.ok)throw Object.assign(new Error('Recovery reference unavailable'),{httpStatus:response.status});
   return response.json();
  };
  let ref;
  try{ref=await readReference()}
  catch(error){
   window.Movie30Health?.mark('rank-reference-failed',error);
   if(!['AbortError','TimeoutError','TypeError','NetworkError'].includes(error.name)&&![408,429,500,502,503,504].includes(error.httpStatus))throw error;
   await new Promise(resolve=>setTimeout(resolve,250));
   ref=await readReference();
  }
  const plain=x=>!!x&&typeof x==='object'&&!Array.isArray(x),points=x=>typeof x==='number'&&Number.isInteger(x)&&x>=0&&x<=100;
  const ids=a=>Array.isArray(a)&&a.every(x=>typeof x==='string'&&x.length>0)&&new Set(a).size===a.length;
  if(!plain(ref)||Object.hasOwn(ref,'app')||Object.hasOwn(ref,'type')||Object.hasOwn(ref,'state')||
     (Object.hasOwn(ref,'scorePolicy')&&ref.scorePolicy!=='legacy-v23')||window.__movie30BalancedScorePreview===true||
     Object.hasOwn(state,'scorePolicy')&&state.scorePolicy!=='legacy-v23'||typeof ref.sourceCommit!=='string'||!ref.sourceCommit||
     !plain(ref.rankOrder)||!plain(ref.knownDamagedOrders||{})||!Array.isArray(ref.correctScores||[])||!Array.isArray(ref.clearScores||[]))throw Error('Invalid recovery format');
  for(const [key,order] of Object.entries(ref.rankOrder))if(!points(Number(key))||!ids(order))throw Error('Invalid recovery order');
  for(const [key,orders] of Object.entries(ref.knownDamagedOrders||{}))if(!points(Number(key))||!Array.isArray(orders)||!orders.every(ids))throw Error('Invalid damaged order');
  for(const x of ref.correctScores||[])if(!plain(x)||typeof x.id!=='string'||!points(x.from)||!points(x.to))throw Error('Invalid score correction');
  for(const x of ref.clearScores||[])if(!plain(x)||typeof x.id!=='string'||!points(x.score))throw Error('Invalid score removal');
  const next=deepCopy(state),films=new Map(BASE_FILMS.concat(next.customFilms||[]).map(f=>[f.id,f]));
  const byId=id=>films.get(id),score=f=>{if(Object.hasOwn(next.exactScores,f.id))return Number(next.exactScores[f.id]);const tier=next.assignments[f.id],star=Object.hasOwn(next.starOverrides,f.id)?Number(next.starOverrides[f.id]):Number(f.star);const mapped=tier?next.scoreMap[sk(star)]?.[tier]:null;return mapped!=null?Number(mapped):f.oldScore!=null?Number(f.oldScore):null};
  let restored=0;const conflicts=[];
  for(const x of ref.correctScores||[]){const f=byId(x.id);if(f&&score(f)===x.from)next.exactScores[x.id]=x.to}
  for(const [key,ids] of Object.entries(ref.rankOrder||{})){
   const eligible=ids.filter(id=>{const f=byId(id);return f&&Number(score(f))===Number(key)&&score(f)!=null});
   const previous=next.rankOrder[key]||[],known=new Set(ids),projection=previous.filter(id=>known.has(id));
   const equal=a=>JSON.stringify(a)===JSON.stringify(projection);
   const knownBad=(ref.knownDamagedOrders[key]||[]).some(equal);
   if(projection.length&& !equal(eligible)&&!knownBad){conflicts.push(key);continue}
   // Keep all newer films. Only historically verified membership can be repaired.
   next.rankOrder[key]=eligible.concat(previous.filter(id=>!known.has(id)&&byId(id)&&String(score(byId(id)))===key));
   restored+=eligible.length;
  }
  for(const x of ref.clearScores||[]){const f=byId(x.id);if(!f||score(f)==null||Number(score(f))!==x.score)continue;
   next.exactScores[x.id]=null;delete next.assignments[x.id];
   if(f.added)f.oldScore=null;
   for(const k of Object.keys(next.rankOrder))next.rankOrder[k]=next.rankOrder[k].filter(id=>id!==x.id);
  }
  next.rankRecovery={baseline:ref.sourceCommit,version:2,restored,conflicts,at:new Date().toISOString()};
  if(!movie30ValidState(next)||JSON.stringify(state)!==before)throw Error('Recovery candidate or current state changed');
  state=next;
  window.__movie30RankConflicts=conflicts;
 }catch(error){
  window.Movie30Health?.mark('rank-reference-failed',error);
  movie30BlockStartup('legacy-rank-reference','順位の復旧参照を確認できません · 元の記録を維持して保存停止');
  console.error('Rank recovery stopped',error);
 }
}

function save(touch=true,historyAction=null){
 if(window.__movie30BulkBoot||window.__movie30RecoveryBlocked)return;
 if(window.__movie30TabConflict)return window.__movie30PendingSave=movie30WithLock(async()=>{
  const disk=await movie30ReadDisk();
  if(!window.__movie30TabConflict||await movie30ResumeClosedConflict(disk))return 'resume-save';
  if(await movie30AcceptResolvedSave(disk))return true;
  if(!touch&&movie30ArchivedDraft===movie30PayloadWithoutPosterChecks(state))return false;
  return movie30Conflict(disk,'停止後の編集があります');
 }).then(result=>result==='resume-save'?save(touch,historyAction):result);
 // Refuse destructive partial rank saves, regardless of the caller/UI path.
 try{
  const prior=JSON.parse(movie30LastSavedJson||'null');
  if(prior){for(const [key,ids] of Object.entries(prior.rankOrder||{})){
   const have=new Set(state.rankOrder[key]||[]);
   for(const id of ids){const f=filmById(id);if(f&&effectiveScore(f)!=null&&String(effectiveScore(f))===key&&!have.has(id))throw Error('順位の一部が失われています')}
  }}
  if(Object.values(state.rankOrder).some(ids=>new Set(ids).size!==ids.length))throw Error('順位が重複しています');
 }catch(error){window.Movie30Health?.mark('rank-failed',error);window.__movie30SaveFailed=true;setSaveStatus('保存停止 · '+error.message+' · JSONを保存してください');movie30StorageWarning(true,false);return window.__movie30PendingSave=Promise.resolve(false)}

 if(touch)state.updatedAt=Math.max(Date.now(),Number(state.updatedAt||0)+1);
 const seq=++movie30SaveSequence;let json;movie30SealState();
 try{json=JSON.stringify(state)}catch(_){setSaveStatus('保存失敗 · JSONバックアップが必要です');return}
 const generation=movie30SaveGeneration;
 // Capture the edit now; never read a later mutable state inside a queued save.
 movie30PendingWrites++;
 setSaveStatus('保存中 · アプリを閉じずにお待ちください');
 window.__movie30PendingSave=movie30WithLock(async()=>{
  if(window.__movie30TabConflict)return false;
  if(generation!==movie30SaveGeneration)return movie30Payload(json)===movie30Payload(movie30LastSavedJson);
  const disk=await movie30ReadDisk();
  if(!movie30SameDisk(disk,movie30DiskBase)&&!movie30RebaseEquivalentDisk(disk)){
   if(await movie30AcceptResolvedSave(disk))return true;
   return movie30Conflict(disk,'別タブで保存データが変更されました');
  }
  const snapshot=JSON.parse(json);
  if(movie30EquivalentDiskStamp&&Number(snapshot.updatedAt||0)<=movie30EquivalentDiskStamp){
   snapshot.updatedAt=movie30EquivalentDiskStamp+1;
   state.updatedAt=Math.max(Number(state.updatedAt||0),snapshot.updatedAt);
   movie30SealState(snapshot);json=JSON.stringify(snapshot);
  }
  const parentJson=movie30LastSavedJson,parent=movie30Payload(parentJson),previous={...disk};
  let localSaved=false;
  try{localStorage.setItem(STORAGE_KEY,json);localSaved=localStorage.getItem(STORAGE_KEY)===json;storageWorks=localSaved}
  catch(error){storageWorks=false;window.Movie30Health?.mark('local-unavailable',error)}
  const localIsAncestor=!localSaved&&!!previous.local&&(parent===movie30Payload(previous.local)||
   movie30ReceiptHasPreviousLocal(await movie30Record('multitab-commit'),previous));
  const receipt={parent,json,local:localSaved?json:previous.local,localIsAncestor,resolution:movie30ActiveResolution};
  const ok=await movie30WriteSnapshot(json,snapshot.updatedAt,receipt);
  const committed={local:receipt.local,db:ok?json:previous.db};
  const saved=ok||localSaved;
  let historyFailed=false;
  if(saved){
   if(movie30EquivalentDiskStamp)movie30EquivalentDiskStamp=Math.max(movie30EquivalentDiskStamp,Number(snapshot.updatedAt||0));
   movie30DiskBase=committed;movie30LastSavedJson=json;
   historyFailed=!!window.__movie30CommitHistory&&!await window.__movie30CommitHistory(parentJson,json,historyAction);
   try{localStorage.setItem(VIEW_KEY,JSON.stringify(view))}catch(_){}
   try{movie30Channel?.postMessage({...receipt,disk:committed})}catch(_){}
  }
  if(seq===movie30SaveSequence){
   window.Movie30Health?.mark(!saved?'write-failed':ok?'idb-saved':'local-saved',ok?null:{name:window.__movie30LastDbError});
   window.__movie30SaveFailed=!saved;
   if(saved){clearTimeout(movie30ReconnectTimer);movie30ReconnectTimer=0;movie30ReconnectAttempted=false}
   window.__movie30HistorySaveFailed=historyFailed;
   if(historyFailed)window.Movie30Health?.mark('history-failed');
   const destination=localSaved?'この端末':'IndexedDB';
   setSaveStatus(!saved?'保存失敗 · アプリを閉じずJSONバックアップを保存してください':
    historyFailed?'映画は'+destination+'に保存済みですが変更履歴を保存できません':'自動保存済み · '+destination);
   movie30StorageWarning(!saved,false,historyFailed);
  }
  return ok||localSaved;
 }).finally(()=>{movie30PendingWrites--});
 return window.__movie30PendingSave;
}
function movie30StorageWarning(failed,fallback,historyOnly=false){
 let el=document.getElementById('movie30-storage-warning');
 if(!el){el=document.createElement('div');el.id='movie30-storage-warning';el.setAttribute('role','alert');el.style.cssText='position:sticky;top:0;z-index:500;padding:12px;background:#502b17;color:#fff;line-height:1.6';document.body.prepend(el)}
 const conflicts=state.rankRecovery?.conflicts?.length||0;el.hidden=!failed&&!fallback&&!conflicts&&!historyOnly;
 el.innerHTML=failed?'保存できません。アプリを閉じる前にJSONを保存してください。 ':
  historyOnly?'作品の変更は保存済みです。元に戻すための編集履歴だけ保存できませんでした。 ':
  conflicts&&!fallback?'復旧基準と異なる順位が '+conflicts+' 点数帯にあります。後日の編集を保護して維持しています。必要ならJSONを保存して復旧データと比較してください。 ':
  '保存領域が不足しています。IndexedDBに保存済みです。定期的にJSONを保存してください。 ';
 const b=document.createElement('button');b.textContent='現在のデータをJSON保存';b.onclick=()=>{const snapshot=deepCopy(state);delete snapshot.storageIntegrity;const u=URL.createObjectURL(new Blob([JSON.stringify({type:'movie30-backup',state:snapshot,exportedAt:new Date().toISOString()},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='films-backup-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),2000)};el.append(b);
}
function movie30ExportUndoArchive(row){try{return {id:row.id,...JSON.parse(row.json)}}catch(_){return {id:row.id,rawJson:row.json,parseError:true}}}
// Replace only visible slots. Hidden films keep their slots and relative order.
function movie30StoreVisibleOrder(score,visible){
 const key=String(score),members=allFilms().filter(f=>String(effectiveScore(f))===key);
 const valid=new Set(members.map(f=>f.id)),seen=new Set();
 const order=(state.rankOrder[key]||[]).filter(id=>valid.has(id)&&!seen.has(id)&&seen.add(id));
 rankSorted(members,score);for(const f of members)if(!seen.has(f.id)){seen.add(f.id);order.push(f.id)}
 const ids=[...new Set(visible)].filter(id=>valid.has(id)),shown=new Set(ids);let index=0;
 state.rankOrder[key]=order.map(id=>shown.has(id)?ids[index++]:id);
}

function setSaveStatus(t){const el=document.getElementById("saveState");if(el)el.textContent=t}function allFilms(){return BASE_FILMS.concat(state.customFilms||[])}function filmById(id){return window.Movie30FilmQueries.filmById(allFilms(),id)}function titleInfo(f){return window.Movie30FilmQueries.titleInfo(f,state.titleOverrides)}function displayTitle(f){return window.Movie30FilmQueries.displayTitle(f,state.titleOverrides)}function secondaryTitle(f){return window.Movie30FilmQueries.secondaryTitle(f,state.titleOverrides)}function filmCategory(f){return window.Movie30FilmQueries.filmCategory(f,state.categoryOverrides)}function categoryOptions(){const extra=["SF","アクション","サスペンス、ミステリー","スリラー、ホラー","マフィア、クライム","ドラマ","コメディ","恋愛、ミュージカル","戦争、歴史","ファンタジー、アドベンチャー","ほかアニメ","邦画","スタジオジブリ系作品","ピクサー・ディズニー作品","MCU作品","スパイダーマン作品","スターウォーズシリーズ","ハリーポッター シリーズ","コナン映画","Letterboxd追加","追加映画"];const vals=allFilms().map(f=>filmCategory(f)).filter(Boolean).concat(extra);return Array.from(new Set(vals)).sort((a,b)=>a.localeCompare(b,"ja"))}function fillCategorySelect(id,{filter=false,value=null}={}){const el=document.getElementById(id);if(!el)return;const old=value??el.value;el.innerHTML=(filter?`<option value="">すべてのカテゴリ</option>`:`<option value="">カテゴリ未設定</option>`)+categoryOptions().map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join("");if([...el.options].some(o=>o.value===old))el.value=old}function refreshCategoryControls(){fillCategorySelect("newCategory");fillCategorySelect("qCategory");fillCategorySelect("categoryFilterRank",{filter:true});fillCategorySelect("categoryFilterClassify",{filter:true})}function filmStar(f){return Object.prototype.hasOwnProperty.call(state.starOverrides,f.id)?Number(state.starOverrides[f.id]):Number(f.star)}function tier(f){return state.assignments[f.id]||null}function mappedScore(f){const t=tier(f),s=filmStar(f);if(!t||s==null)return null;return state.scoreMap[sk(s)]?.[t]??null}function effectiveScore(f){if(Object.prototype.hasOwnProperty.call(state.exactScores,f.id))return Number(state.exactScores[f.id]);const m=mappedScore(f);return m!=null?Number(m):(f.oldScore!=null?Number(f.oldScore):null)}
function scoreToStar(score){if(window.__movie30BalancedScorePreview===true)return window.Movie30ScorePolicy.starForScore(score,window.Movie30ScorePolicy.CURRENT);score=Number(score);if(score>=98)return 5;if(score>=93)return 4.5;if(score>=87)return 4;if(score>=84)return 3.5;if(score>=81)return 3;if(score>=77)return 2.5;if(score>=71)return 2;if(score>=63)return 1.5;if(score>=50)return 1;return .5}function nearestTier(star,score){const m=state.scoreMap[sk(star)]||DEFAULT_MAP[sk(star)];return ["low","mid","high"].sort((a,b)=>Math.abs(m[a]-score)-Math.abs(m[b]-score))[0]}
function originalSort(a,b){return window.Movie30RankQueries.originalSort(a,b,filmCategory)}function classSort(a,b){const d=SORT_RANK[tier(a)||"none"]-SORT_RANK[tier(b)||"none"];return d||((effectiveScore(b)??-1)-(effectiveScore(a)??-1))||originalSort(a,b)}function match(f,q){if(!q)return true;q=String(q).normalize("NFKC").toLowerCase().trim();const x=titleInfo(f),m=state.letterboxdMeta?.[f.id]||{},c=m.crew84||{};const directors=[...(c.directors||[]),...(c.creators||[]),...(m.directors84Manual||[])];return ([x.title,x.originalTitle,x.englishTitle,f.lbTitle||"",filmCategory(f),f.year||"",...directors].join(" ")).normalize("NFKC").toLowerCase().includes(q)}function totalRated(){return allFilms().filter(f=>effectiveScore(f)!=null||filmStar(f)!=null).length}function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toast._t);toast._t=setTimeout(()=>t.classList.remove("show"),1400)}
function renderHeader(){const t=allFilms().length,sc=allFilms().filter(f=>effectiveScore(f)!=null).length;document.getElementById("summary").textContent=`${t}本 · 点数あり ${sc}本`;document.getElementById("progressBar").style.width=(t?Math.round(sc/t*100):0)+"%";document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.page===view.page));document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+view.page))}
function rankSorted(arr,score){return window.Movie30RankQueries.rankSorted(arr,score,state.rankOrder,originalSort)}
function scoreListForStar(star){const [lo,hi]=STAR_RANGES[sk(star)];let scores=[];for(let x=hi;x>=lo;x--)scores.push(x);if(star===.5&&!view.showEmpty){const used=new Set(allFilms().map(effectiveScore).filter(v=>v!=null&&v<50));scores=scores.filter(x=>used.has(x));if(!scores.length)scores=[40]}return scores}
function renderRank(){
 if(window.__movie30BulkBoot||dragCtx)return;
 if(!dragCtx){document.querySelectorAll(".drag-ghost").forEach(x=>x.remove());document.body.classList.remove("drag-active")}
 return window.Movie30RankView.render({allFilms,match,filmCategory,effectiveScore,filmStar,rankSorted,scoreListForStar,displayTitle,secondaryTitle,stars,esc,STAR_ORDER,view,openSheet:function(...a){return openSheet.apply(this,a)},startDrag:function(...a){return startDrag.apply(this,a)}});
}
function clearDragListeners(){window.removeEventListener("pointermove",moveDrag);window.removeEventListener("pointerup",endDrag);window.removeEventListener("pointercancel",cancelDrag);window.removeEventListener("blur",cancelDrag)}
function startDrag(e){
 if(e.button!=null&&e.button!==0)return;
 e.preventDefault();
 if(dragCtx)cancelDrag();
 const card=e.currentTarget.closest(".rank-card"),list=card?.closest(".score-list");
 if(!card||!list)return;
 const rect=card.getBoundingClientRect(),ghost=card.cloneNode(true);
 ghost.querySelector('.v66-pos')?.remove();
 dragCtx={id:decodeURIComponent(card.dataset.id),card,handle:e.currentTarget,fromScore:Number(list.dataset.score),ghost,pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,moved:false,originRect:{left:rect.left,top:rect.top,width:rect.width,height:rect.height}};
 ghost.classList.add("drag-ghost","movie30-floating-drag");
 Object.assign(ghost.style,{
  position:'fixed',left:rect.left+'px',top:rect.top+'px',
  width:rect.width+'px',height:rect.height+'px',
  maxWidth:'none',boxSizing:'border-box',margin:'0',
  zIndex:'2147483000',pointerEvents:'none',
  transform:'translate3d(0,0,0) rotate(0deg) scale(1)',
  transformOrigin:'center center',opacity:'1',
  boxShadow:'0 9px 24px rgba(0,0,0,.40)',
  transition:'transform 130ms cubic-bezier(.22,.75,.25,1),box-shadow 130ms ease',
  willChange:'transform,box-shadow'
 });
 document.body.appendChild(ghost);
 card.classList.add("dragging");
 document.body.classList.add("drag-active");
 try{if(Number.isFinite(e.pointerId)&&e.pointerId>=0)e.currentTarget.setPointerCapture(e.pointerId)}catch(_){}
 moveGhost(e);
 setTimeout(()=>{if(ghost.isConnected)ghost.style.transition='none';},140);
 window.addEventListener("pointermove",moveDrag,{passive:false});
 window.addEventListener("pointerup",endDrag,{passive:false});
 window.addEventListener("pointercancel",cancelDrag,{passive:false});
 window.addEventListener("blur",cancelDrag);
}
function moveGhost(e){
 if(!dragCtx||!dragCtx.ghost?.isConnected)return;
 const dx=e.clientX-dragCtx.startX,dy=e.clientY-dragCtx.startY;
 // Keep the card at the same relative place under the user's finger.
 // The previous pointer+12 offset suddenly teleported it on pointerdown.
 dragCtx.ghost.style.transform='translate3d('+dx+'px,'+(dy-10)+'px,0) rotate(1deg) scale(1.045)';
 dragCtx.ghost.style.boxShadow='0 24px 55px rgba(0,0,0,.7)';
}
function moveDrag(e){
 if(!dragCtx)return;
 e.preventDefault();
 if(Math.hypot(e.clientX-(dragCtx.startX??e.clientX),e.clientY-(dragCtx.startY??e.clientY))>4)dragCtx.moved=true;
 moveGhost(e);
 const topEdge=(document.querySelector(".top")?.getBoundingClientRect().bottom||90)+24;
 if(e.clientY<topEdge)window.scrollBy(0,-12);else if(e.clientY>window.innerHeight-70)window.scrollBy(0,12);
 if(dragCtx.ghost)dragCtx.ghost.style.display="none";
 const el=document.elementFromPoint(e.clientX,e.clientY);
 if(dragCtx?.ghost)dragCtx.ghost.style.display="";
 document.querySelectorAll(".drop-hot").forEach(x=>x.classList.remove("drop-hot"));
 const list=el?.closest?.(".score-list");if(!list)return;
 list.classList.add("drop-hot");
 const target=el.closest?.(".rank-card");
 if(target&&target!==dragCtx.card){const r=target.getBoundingClientRect();list.insertBefore(dragCtx.card,e.clientY<r.top+r.height/2?target:target.nextSibling)}
 else if(!target)list.appendChild(dragCtx.card);
}
function finishDragUi(ctx){clearDragListeners();try{ctx?.handle?.releasePointerCapture?.(ctx.pointerId)}catch(_){}ctx?.ghost?.remove();ctx?.card?.classList.remove("dragging");document.body.classList.remove("drag-active");document.querySelectorAll(".drop-hot").forEach(x=>x.classList.remove("drop-hot"));document.querySelectorAll(".drag-ghost").forEach(x=>x.remove())}
function cancelDrag(e){
 if(!dragCtx){document.querySelectorAll(".drag-ghost").forEach(x=>x.remove());document.body.classList.remove("drag-active");clearDragListeners();return}
 const ctx=dragCtx,visibleTop=ctx.fromSearchHandoff&&Number.isFinite(ctx.anchorTop)
  ?ctx.anchorTop+(Number(ctx.lastClientY??ctx.startY)-Number(ctx.startY))
  :ctx.card?.getBoundingClientRect().top;
 window.__movie30DragFinalizer={type:'cancel',event:e?.type||'',id:ctx.id,moved:ctx.moved,top:visibleTop};
 dragCtx=null;finishDragUi(ctx);renderRank();
 // A pointercancel after search->rank DOM replacement must not leave the
 // selected movie thousands of pixels offscreen. Preserve its release position.
 const restore=()=>{
  if(view.page!=='rank'||window.__movie30IsRankFiltered?.()===true)return;
  let card=document.querySelector('.rank-card[data-id="'+encodeURIComponent(ctx.id)+'"]');
  if(!card)return;
  if(!card.querySelector('.v66-pos'))window.__movie30FocusRankCard?.(ctx.id);
  card=document.querySelector('.rank-card[data-id="'+encodeURIComponent(ctx.id)+'"]');
  if(card&&Number.isFinite(visibleTop)){
   const delta=card.getBoundingClientRect().top-visibleTop;
   if(Math.abs(delta)>1)window.__movie30ScrollRankInstant?.(window.scrollY+delta);
  }
 };
 restore();requestAnimationFrame(restore);setTimeout(restore,100);
 setTimeout(restore,320);setTimeout(restore,640);
}
function endDrag(e){
 if(!dragCtx)return;
 try{e?.preventDefault?.()}catch(_){}
 const ctx=dragCtx;dragCtx=null;
 window.__movie30DragFinalizer={type:'end',event:e?.type||'',id:ctx.id,moved:ctx.moved};
 if(!ctx.moved){
  const wantedTop=ctx.fromSearchHandoff&&Number.isFinite(ctx.anchorTop)?ctx.anchorTop:ctx.card?.getBoundingClientRect().top;
  finishDragUi(ctx);
  window.__movie30PendingJump99=null;
  renderRank();
  const restoreAfterTap=()=>{
   if(view.page!=='rank'||window.__movie30IsRankFiltered?.()===true)return;
   let selected=document.querySelector('.rank-card[data-id="'+encodeURIComponent(ctx.id)+'"]');
   if(!selected)return;
   if(!selected.querySelector('.v66-pos'))window.__movie30FocusRankCard?.(ctx.id);
   selected=document.querySelector('.rank-card[data-id="'+encodeURIComponent(ctx.id)+'"]');
   if(selected&&Number.isFinite(wantedTop)){
    const difference=selected.getBoundingClientRect().top-wantedTop;
    if(Math.abs(difference)>1)window.__movie30ScrollRankInstant?.(window.scrollY+difference);
   }
  };
  restoreAfterTap();requestAnimationFrame(restoreAfterTap);
  setTimeout(restoreAfterTap,100);setTimeout(restoreAfterTap,320);setTimeout(restoreAfterTap,640);
  return;
 }
 const list=ctx.card?.closest(".score-list"),newScore=Number(list?.dataset.score??ctx.fromScore),f=filmById(ctx.id);
 if(f){state.exactScores[f.id]=newScore;const newStar=scoreToStar(newScore);state.starOverrides[f.id]=newStar;state.assignments[f.id]=nearestTier(newStar,newScore)}
 document.querySelectorAll(".score-list").forEach(l=>movie30StoreVisibleOrder(l.dataset.score,[...l.querySelectorAll(".rank-card")].map(c=>decodeURIComponent(c.dataset.id))));
 const droppedTop=ctx.fromSearchHandoff&&Number.isFinite(ctx.anchorTop)
  ?ctx.anchorTop+(Number(ctx.lastClientY??ctx.startY)-Number(ctx.startY))
  :ctx.card?.getBoundingClientRect().top;
 finishDragUi(ctx);window.__movie30PendingJump99=null;save();render();
 const restoreAfterDrag=()=>{
  if(view.page!=='rank'||window.__movie30IsRankFiltered?.()===true)return;
  const selected=document.querySelector('.rank-card[data-id="'+encodeURIComponent(ctx.id)+'"]');
  if(!selected)return;
  if(!selected.querySelector('.v66-pos'))window.__movie30FocusRankCard?.(ctx.id);
  const latest=document.querySelector('.rank-card[data-id="'+encodeURIComponent(ctx.id)+'"]');
  if(latest&&Number.isFinite(droppedTop)){
   const difference=latest.getBoundingClientRect().top-droppedTop;
   if(Math.abs(difference)>1)window.__movie30ScrollRankInstant?.(window.scrollY+difference);
  }
 };
 restoreAfterDrag();requestAnimationFrame(restoreAfterDrag);
 setTimeout(restoreAfterDrag,180);setTimeout(restoreAfterDrag,420);
 toast(newScore===ctx.fromScore?"同点内の順位を保存":""+newScore+"点へ移動")
}
document.addEventListener("visibilitychange",()=>{if(document.hidden&&dragCtx)cancelDrag()});
function cardHtml(f){const tt=tier(f)||"none",sc=effectiveScore(f);return `<button class="card ${tt}" data-id="${encodeURIComponent(f.id)}"><div class="card-title">${esc(displayTitle(f))}</div><div class="badge">${tt==="none"?"未分類":LABEL[tt]}${view.showOld&&sc!=null?" · "+sc+"点":""}</div></button>`}
function renderClassify(){
 if(window.__movie30BulkBoot)return;
 const root=document.getElementById("classifyRoot"),q=(document.getElementById("searchClassify").value||"").trim(),cat=document.getElementById("categoryFilterClassify")?.value||"";root.innerHTML="";const advanced=window.__movie30AdvancedFilter93,byStar=new Map(STAR_ORDER.map(s=>[s,[]]));
 for(const f of allFilms())if(match(f,q)&&(!cat||filmCategory(f)===cat)&&(!advanced||advanced.matches(f))){const star=filmStar(f);if(byStar.has(star))byStar.get(star).push(f)}
 STAR_ORDER.forEach(s=>{const arr=byStar.get(s);if(!arr.length)return;arr.sort(view.sortMode==="tier"?classSort:originalSort);const c={high:0,mid:0,low:0,none:0};arr.forEach(f=>c[tier(f)||"none"]++);const sec=document.createElement("section");sec.className="section";sec.innerHTML=`<div class="section-head"><strong>${stars(s)}</strong><small>上${c.high} · 中${c.mid} · 下${c.low} · 未${c.none}</small></div><div class="grid">${arr.map(cardHtml).join("")}</div>`;root.appendChild(sec)});root.querySelectorAll(".card").forEach(b=>b.onclick=()=>openSheet(decodeURIComponent(b.dataset.id)));document.getElementById("sortBtn").textContent=view.sortMode==="tier"?"分類順":"元の順";document.getElementById("sortBtn").classList.toggle("active",view.sortMode==="tier");document.getElementById("oldBtn").textContent="点数: "+(view.showOld?"表示":"非表示")
}
function renderDistribution(){if(window.__movie30BulkBoot)return;const root=document.getElementById("distributionRoot");if(!root)return;const films=allFilms(),scores=films.map(f=>effectiveScore(f)).filter(v=>v!=null&&Number.isFinite(Number(v))).map(Number),total=films.length,scored=scores.length,avg=scored?scores.reduce((a,b)=>a+b,0)/scored:0,sorted=[...scores].sort((a,b)=>a-b),median=!scored?0:(scored%2?sorted[(scored-1)/2]:(sorted[scored/2-1]+sorted[scored/2])/2),n90=scores.filter(x=>x>=90).length,n95=scores.filter(x=>x>=95).length;const pct=(n,d)=>d?((n/d)*100).toFixed(1)+"%":"0.0%";const scoreCounts={};scores.forEach(s=>scoreCounts[s]=(scoreCounts[s]||0)+1);const scoreRows=Object.keys(scoreCounts).map(Number).sort((a,b)=>b-a),scoreMax=Math.max(1,...Object.values(scoreCounts));const starCounts={};STAR_ORDER.forEach(s=>starCounts[sk(s)]=0);films.forEach(f=>{const s=sk(filmStar(f));starCounts[s]=(starCounts[s]||0)+1});const starMax=Math.max(1,...Object.values(starCounts));const rows=(items,max,denom)=>items.map(({label,count})=>`<div class="dist-row"><div class="dist-label">${label}</div><div class="dist-count">${count}本</div><div class="dist-pct">${pct(count,denom)}</div><div class="dist-bar"><div class="dist-fill" style="width:${count?Math.max(2,count/max*100):0}%"></div></div></div>`).join("");const starItems=STAR_ORDER.map(s=>({label:stars(s),count:starCounts[sk(s)]||0}));const scoreItems=scoreRows.map(s=>({label:s+"点",count:scoreCounts[s]}));root.innerHTML=`<div class="dist-summary"><div class="dist-stat"><strong>${total}</strong><span>総本数</span></div><div class="dist-stat"><strong>${scored?avg.toFixed(1):"—"}</strong><span>平均点</span></div><div class="dist-stat"><strong>${scored?(Number.isInteger(median)?median:median.toFixed(1)):"—"}</strong><span>中央値</span></div><div class="dist-stat"><strong>${n90}</strong><span>90点以上 · ${pct(n90,scored)}</span></div><div class="dist-stat"><strong>${n95}</strong><span>95点以上 · ${pct(n95,scored)}</span></div></div><div class="dist-grid"><section class="dist-panel"><h2>星別分布</h2><div class="dist-sub">全${total}本に対する割合</div>${rows(starItems,starMax,total)}</section><section class="dist-panel"><h2>1点刻みの分布</h2><div class="dist-sub">点数がある${scored}本に対する割合 · 0本の点数は省略</div>${scoreItems.length?rows(scoreItems,scoreMax,scored):'<div class="dist-empty">点数データがありません</div>'}<div class="dist-note">横棒は、その表の中で最も本数が多い評価を100%として相対表示しています。</div></section></div>`}
function renderMap(){if(window.__movie30BulkBoot)return;const root=document.getElementById("mapRoot");root.innerHTML="";[...STAR_ORDER].reverse().forEach(s=>{const k=sk(s),m=state.scoreMap[k]||DEFAULT_MAP[k],box=document.createElement("div");box.className="mapcard";box.innerHTML=`<div class="mapstar">${stars(s)}</div>${["low","mid","high"].map(t=>`<label class="maprow"><span>${LABEL[t]}</span><input type="number" min="0" max="100" value="${m[t]}" data-star="${k}" data-tier="${t}"></label>`).join("")}`;root.appendChild(box)});root.querySelectorAll("input").forEach(i=>i.onchange=()=>{state.scoreMap[i.dataset.star][i.dataset.tier]=Math.max(0,Math.min(100,parseInt(i.value||0,10)));save();render()})}
function render(){if(window.__movie30BulkBoot)return;if(!document.getElementById("newCategory")?.options.length)refreshCategoryControls();renderHeader();if(view.page==="rank")renderRank();else if(view.page==="classify")renderClassify();else if(view.page==="distribution")renderDistribution();else if(view.page==="data")renderMap()}
function openSheet(id){const f=filmById(id);if(!f)return;selectedId=id;const x=titleInfo(f);document.getElementById("sheetTitle").textContent=displayTitle(f);document.getElementById("sheetMeta").textContent=`${f.year||""}${filmCategory(f)?" · "+filmCategory(f):""}`;document.getElementById("editTitle").value=x.title;document.getElementById("editOriginalTitle").value=x.originalTitle;document.getElementById("editEnglishTitle").value=x.englishTitle;fillCategorySelect("editCategory",{value:filmCategory(f)});document.getElementById("editStar").value=filmStar(f);document.getElementById("editScore").value=effectiveScore(f)??"";document.querySelectorAll(".choice").forEach(b=>b.classList.toggle("sel",(b.dataset.tier==="none"?null:b.dataset.tier)===tier(f)));document.getElementById("deleteCustom").classList.toggle("hidden",!f.added);document.getElementById("sheetBg").classList.add("open")}function closeSheet(){document.getElementById("sheetBg").classList.remove("open");selectedId=null}
function setTier(t){const f=filmById(selectedId);if(!f)return;if(t==="none")delete state.assignments[f.id];else state.assignments[f.id]=t;if(t!=="none"&&!Object.prototype.hasOwnProperty.call(state.exactScores,f.id))state.exactScores[f.id]=mappedScore(f);save();closeSheet();render();toast(t==="none"?"未分類に戻しました":LABEL[t]+"に分類")}
function addFilm(title,year,category,star,score,meta={}){title=String(title||"").trim();const originalTitle=String(meta.originalTitle||"").trim(),englishTitle=String(meta.englishTitle||"").trim();if(!title)title=englishTitle||originalTitle;if(!title){alert("タイトルを入力してください");return null};score=score===""||score==null?null:Math.max(0,Math.min(100,parseInt(score,10)));star=score!=null?scoreToStar(score):Number(star||3);const id="custom-"+Date.now()+"-"+Math.random().toString(36).slice(2,6);const f={id,title,originalTitle,englishTitle,lbTitle:englishTitle||originalTitle||title,tmdbId:meta.tmdbId||null,year:year?parseInt(year,10)||year:"",uri:"",category:String(category||"").trim()||"追加映画",order:999999,star,oldScore:null,added:true,_seq:Date.now()};state.customFilms.push(f);if(score==null&&!meta.keepUnscored)score=state.scoreMap[sk(star)]?.mid??null;if(score!=null){state.exactScores[id]=score;state.assignments[id]=nearestTier(star,score);state.rankOrder[String(score)]=state.rankOrder[String(score)]||[];state.rankOrder[String(score)].push(id)}else delete state.assignments[id];if(meta.uri)f.uri=meta.uri;if(meta.source)f.source=meta.source;save();render();return f}
function getTmdbCredential(){try{return localStorage.getItem(TMDB_TOKEN_KEY)||""}catch(e){return ""}}function updateTmdbStatus(msg,kind=""){const el=document.getElementById("tmdbStatus");if(!el)return;el.className="api-status"+(kind?" "+kind:"");el.textContent=msg|| (getTmdbCredential()?"設定済み。『＋ 映画』からネット検索できます。":"未設定。手入力はそのまま利用できます。")}function saveTmdbCredential(v){try{if(v)localStorage.setItem(TMDB_TOKEN_KEY,v);else localStorage.removeItem(TMDB_TOKEN_KEY);updateTmdbStatus(v?"保存しました。『＋ 映画』から検索できます。":"TMDB設定を削除しました。",v?"ok":"")}catch(e){updateTmdbStatus("このブラウザでは保存できません。","bad")}}async function tmdbFetch(path,params={}){const cred=getTmdbCredential().trim();if(!cred)throw new Error("TMDBのAPI Key / Read Access Tokenを『データ』タブで設定してください");const u=new URL("https://api.themoviedb.org/3"+path);Object.entries(params).forEach(([k,v])=>v!=null&&v!==""&&u.searchParams.set(k,v));let opt={headers:{accept:"application/json"}};if(cred.length<=64&&!cred.includes("."))u.searchParams.set("api_key",cred);else opt.headers.Authorization="Bearer "+cred;const r=await fetch(u,opt);if(!r.ok)throw new Error(r.status===401?"TMDBの認証に失敗しました。キー／トークンを確認してください":"TMDB検索に失敗しました (HTTP "+r.status+")");return await r.json()}function filmAliases(f){const x=titleInfo(f);return [x.title,x.originalTitle,x.englishTitle,f.lbTitle||""].filter(Boolean).map(v=>v.toLowerCase().replace(/[\s・:：\/\\-_.]+/g,""))}function looksDuplicate(meta){if(meta.tmdbId&&allFilms().some(f=>String(titleInfo(f).tmdbId||"")===String(meta.tmdbId)))return true;const keys=[meta.title,meta.originalTitle,meta.englishTitle].filter(Boolean).map(v=>String(v).toLowerCase().replace(/[\s・:：\/\\-_.]+/g,""));return allFilms().some(f=>(!meta.year||!f.year||String(meta.year)===String(f.year))&&filmAliases(f).some(a=>keys.includes(a)))}async function searchTmdb(){const q=document.getElementById("qLookup").value.trim(),box=document.getElementById("qResults");if(!q){box.innerHTML='<div class="lookup-empty">検索語を入力してください。</div>';return}box.innerHTML='<div class="lookup-empty">検索中…</div>';try{const data=await tmdbFetch("/search/movie",{query:q,language:"ja-JP",region:"JP",include_adult:"false",page:"1"}),items=(data.results||[]).slice(0,10);if(!items.length){box.innerHTML='<div class="lookup-empty">見つかりませんでした。英題・原題でも試せます。</div>';return}box.innerHTML=items.map(x=>{const y=(x.release_date||"").slice(0,4),dup=looksDuplicate({tmdbId:x.id,title:x.title,originalTitle:x.original_title,year:y});const cover=typeof x.poster_path==="string"&&/^\/[a-zA-Z0-9_./-]+\.(?:jpg|jpeg|png|webp)$/i.test(x.poster_path)?"https://image.tmdb.org/t/p/w92"+x.poster_path:"";return `<button class="lookup-item" data-tmdb="${x.id}" type="button">${cover?'<img class="tmdb-lookup-poster91" loading="lazy" alt="" src="'+cover+'">':'<span class="tmdb-lookup-no-poster91">画像なし</span>'}<span><strong>${esc(x.title||x.original_title||"（無題）")}${dup?' <span class="source-badge">登録済み?</span>':''}</strong><small>${esc(x.original_title||"")}${y?" · "+y:""}</small></span><span class="pick">選択</span></button>`}).join("");box.querySelectorAll("[data-tmdb]").forEach(b=>b.onclick=()=>selectTmdb(Number(b.dataset.tmdb)))}catch(e){box.innerHTML=`<div class="lookup-empty" style="color:#ffb5b5">${esc(e.message)}</div>`}}function tmdbSuggestedCategory(movie){const names=(movie.genres||[]).map(g=>g.name);const has=n=>names.includes(n);if(has("Science Fiction"))return "SF";if(has("Horror"))return "スリラー、ホラー";if(has("Mystery")||has("Thriller"))return "サスペンス、ミステリー";if(has("Crime"))return "マフィア、クライム";if(has("War")||has("History"))return "戦争、歴史";if(has("Romance")||has("Music"))return "恋愛、ミュージカル";if(has("Comedy"))return "コメディ";if(has("Action"))return "アクション";if(has("Fantasy")||has("Adventure"))return "ファンタジー、アドベンチャー";if(has("Animation"))return "ほかアニメ";if(has("Drama"))return "ドラマ";return ""}async function selectTmdb(id){const box=document.getElementById("qResults");box.innerHTML='<div class="lookup-empty">タイトル情報を取得中…</div>';try{const [ja,en]=await Promise.all([tmdbFetch("/movie/"+id,{language:"ja-JP"}),tmdbFetch("/movie/"+id,{language:"en-US"})]);selectedTmdbId=id;const main=(ja.title||en.title||ja.original_title||"").trim(),orig=(ja.original_title||en.original_title||"").trim(),eng=(en.title||"").trim();document.getElementById("qTitle").value=main;document.getElementById("qOriginalTitle").value=orig;document.getElementById("qEnglishTitle").value=eng;document.getElementById("qYear").value=(ja.release_date||en.release_date||"").slice(0,4);const suggested=tmdbSuggestedCategory(en);if(suggested){fillCategorySelect("qCategory",{value:suggested})}box.innerHTML=`<div class="lookup-empty" style="color:#a9e8bd">選択済み：${esc(main)}${orig&&orig!==main?" / "+esc(orig):""}</div>`}catch(e){box.innerHTML=`<div class="lookup-empty" style="color:#ffb5b5">${esc(e.message)}</div>`}}
function getLbSettings(){try{return {...{username:"gjbkic",auto:true},...(JSON.parse(localStorage.getItem(LB_SETTINGS_KEY)||"null")||{})}}catch(e){return {username:"gjbkic",auto:true}}}function saveLbSettings(v){try{localStorage.setItem(LB_SETTINGS_KEY,JSON.stringify(v))}catch(e){}}function setLbStatus(msg,kind=""){const el=document.getElementById("lbStatus");if(!el)return;el.className="sync-status"+(kind?" "+kind:"");el.textContent=msg||""}function childTextByLocal(el,name){for(const c of el.children||[])if(c.localName===name)return (c.textContent||"").trim();return ""}function parseLbRss(xml){const doc=new DOMParser().parseFromString(xml,"application/xml");if(doc.querySelector("parsererror"))throw new Error("Letterboxd RSSを解析できませんでした");return [...doc.querySelectorAll("item")].map(it=>({title:childTextByLocal(it,"filmTitle"),year:childTextByLocal(it,"filmYear"),rating:childTextByLocal(it,"memberRating"),tmdbId:childTextByLocal(it,"movieId"),watchedDate:childTextByLocal(it,"watchedDate"),link:childTextByLocal(it,"link")})).filter(x=>x.title&&x.year)}async function fetchLbRss(username){const url=`https://letterboxd.com/${encodeURIComponent(username)}/rss/`,cacheKey="movie30_lb_rss_cache_"+username,targets=[url,"https://api.allorigins.win/raw?url="+encodeURIComponent(url),"https://corsproxy.io/?url="+encodeURIComponent(url),"https://api.codetabs.com/v1/proxy?quest="+encodeURIComponent(url)];let errs=[];for(const target of targets){try{const r=await fetch(target,{cache:"no-store",headers:{Accept:"application/rss+xml,application/xml,text/xml,text/plain,*/*"}});if(!r.ok)throw new Error("HTTP "+r.status);const text=await r.text();if(!/<(?:rss|item)[\s>]/i.test(text))throw new Error("RSS形式ではありません");try{localStorage.setItem(cacheKey,JSON.stringify({at:Date.now(),text}))}catch(_){}return text}catch(e){errs.push(e?.message||String(e))}}try{const c=JSON.parse(localStorage.getItem(cacheKey)||"null");if(c?.text)return c.text}catch(_){}throw new Error("RSSを取得できませんでした"+(errs.length?" ("+errs.join(" / ")+")":""))}function normKey(v){return String(v||"").toLowerCase().normalize("NFKC").replace(/[\s・:：\/\\\-_.!?！？'"“”‘’（）()\[\]]+/g,"")}function findExistingFilm(meta){if(meta.tmdbId){const by=allFilms().find(f=>String(titleInfo(f).tmdbId||f.tmdbId||"")===String(meta.tmdbId));if(by)return by}if(meta.uri){const by=allFilms().find(f=>f.uri&&String(f.uri).replace(/\/$/,"")===String(meta.uri).replace(/\/$/,""));if(by)return by}const key=normKey(meta.title);return allFilms().find(f=>(!meta.year||!f.year||String(meta.year)===String(f.year))&&filmAliases(f).some(a=>normKey(a)===key))||null}async function enrichFromTmdb(meta){if(!meta.tmdbId||!getTmdbCredential())return meta;try{const [ja,en]=await Promise.all([tmdbFetch("/movie/"+meta.tmdbId,{language:"ja-JP"}),tmdbFetch("/movie/"+meta.tmdbId,{language:"en-US"})]);return {...meta,title:(ja.title||meta.title||en.title||"").trim(),originalTitle:(ja.original_title||en.original_title||"").trim(),englishTitle:(en.title||meta.title||"").trim(),year:(ja.release_date||en.release_date||String(meta.year||"")).slice(0,4)}}catch(e){return meta}}function addLbFilm(meta){const rating=Number(meta.rating);if(!Number.isFinite(rating)||rating<.5)return null;const f=addFilm(meta.title,meta.year,"Letterboxd",rating,null,{originalTitle:meta.originalTitle||"",englishTitle:meta.englishTitle||meta.title,tmdbId:meta.tmdbId||null,uri:meta.link||meta.uri||"",source:"letterboxd",keepUnscored:true});return f}async function syncLetterboxd(silent=false){const st=getLbSettings(),username=(document.getElementById("lbUsername")?.value||st.username||"gjbkic").trim();if(!username)return;saveLbSettings({username,auto:document.getElementById("lbAutoSync")?.checked??st.auto});if(!silent)setLbStatus("Letterboxdを確認中…");try{const xml=await fetchLbRss(username),items=parseLbRss(xml);let added=0,updated=0,skipped=0;const seen=new Set();for(const raw of items){const sig=(raw.tmdbId||normKey(raw.title)+raw.year);if(seen.has(sig))continue;seen.add(sig);const rating=Number(raw.rating);if(!Number.isFinite(rating)||rating<.5){skipped++;continue}let existing=findExistingFilm(raw);if(existing){if(filmStar(existing)!==rating){state.starOverrides[existing.id]=rating;updated++}if(raw.tmdbId&&!titleInfo(existing).tmdbId)state.titleOverrides[existing.id]={...(state.titleOverrides[existing.id]||{}),tmdbId:Number(raw.tmdbId)};continue}const meta=await enrichFromTmdb({...raw,tmdbId:raw.tmdbId?Number(raw.tmdbId):null,englishTitle:raw.title});addLbFilm(meta);added++}save();render();setLbStatus(`同期完了：新規 ${added}本${updated?`／★更新 ${updated}本`:""}${skipped?`／未評価 ${skipped}件は保留`:""}`,"ok")}catch(e){setLbStatus("自動同期できませんでした："+e.message+"。ratings.csvの読み込みは利用できます。","bad")}}function parseCsvText(text){const rows=[];let row=[],cell="",q=false;for(let i=0;i<text.length;i++){const c=text[i];if(q){if(c==='"'&&text[i+1]==='"'){cell+='"';i++}else if(c==='"')q=false;else cell+=c}else if(c==='"')q=true;else if(c===','){row.push(cell);cell=""}else if(c==='\n'){row.push(cell.replace(/\r$/,"") );rows.push(row);row=[];cell=""}else cell+=c}if(cell||row.length){row.push(cell.replace(/\r$/,"") );rows.push(row)}return rows}async function importLetterboxdCsv(text){const rows=parseCsvText(text);if(rows.length<2)throw new Error("CSVが空です");const heads=rows[0].map(x=>x.trim().toLowerCase()),idx=(...names)=>{for(const n of names){const i=heads.indexOf(n.toLowerCase());if(i>=0)return i}return -1},ni=idx("name","title"),yi=idx("year"),ri=idx("rating"),ui=idx("letterboxd uri","letterboxduri","url");if(ni<0||ri<0)throw new Error("ratings.csvではないようです（Name/Rating列が必要）");let added=0,found=0;for(const r of rows.slice(1)){const title=(r[ni]||"").trim(),year=yi>=0?(r[yi]||"").trim():"",rating=Number(r[ri]),uri=ui>=0?(r[ui]||"").trim():"";if(!title||!Number.isFinite(rating)||rating<.5)continue;const meta={title,englishTitle:title,year,rating,uri};const ex=findExistingFilm(meta);if(ex){found++;if(filmStar(ex)!==rating)state.starOverrides[ex.id]=rating;continue}addLbFilm(meta);added++}save();render();return {added,found}}function exportPackage(){const snapshot=deepCopy(state);delete snapshot.storageIntegrity;delete snapshot.assignments;return {app:"movie30",version:13,exportedAt:new Date().toISOString(),state:snapshot}}function csvCell(v){return '"'+String(v??"").replace(/"/g,'""')+'"'}function exportRows(){return allFilms().map(f=>{const x=titleInfo(f);return {title:displayTitle(f),original_title:x.originalTitle,english_title:x.englishTitle,year:f.year||"",star:filmStar(f),tier:tier(f)?LABEL[tier(f)]:"",score:effectiveScore(f),category:filmCategory(f),added:!!f.added,tmdb_id:x.tmdbId||""}})}function download(name,content,type){const blob=new Blob([content],{type:type||"text/plain;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}function backupString(){return JSON.stringify(exportPackage())}async function copyText(text){try{await navigator.clipboard.writeText(text);toast("バックアップをコピーしました");return}catch(e){}const ta=document.getElementById("backupText");ta.value=text;ta.focus();ta.select();toast("表示しました。全選択→コピーしてください")}async function restorePackage(obj){
 const decision=window.Movie30ScoreEntryGate?.assess(obj,{route:'restore',runtime:window.__movie30BalancedScorePreview===true?'balanced-v1':'legacy-v23'});
 if(decision?.status!=='accept'){alert('このJSONは復元できません。点数帯とバックアップ形式を確認してください。現在の記録は変更していません。');return false}
 const incoming=obj?.state||obj;
 const policyOf=x=>Object.prototype.hasOwnProperty.call(x||{},'scorePolicy')?x.scorePolicy:'legacy-v23';
 const expectedPolicy=window.__movie30BalancedScorePreview===true?'balanced-v1':'legacy-v23';
 if(policyOf(incoming)!==expectedPolicy||policyOf(state)!==expectedPolicy){alert('点数帯の形式が異なるため復元を停止しました。対応する更新版でJSONを取り込んでください。現在の記録は変更していません。');return false}
 if(!movie30ValidState(incoming)){alert('復元できません。作品・点数・順位を含む完全なJSONを選んでください。');return false}
 if(incoming.storageIntegrity&&!movie30Candidate(JSON.stringify(incoming),'import')){alert('バックアップの整合性を確認できません。元の保存データを維持しました。');return false}
 if(incoming.rerankV2!=null&&!Array.isArray(incoming.rerankV2.events)){
  alert('JSONの新ランキング履歴を確認できないため、復元を停止しました。');return false;
 }
 const rankingBeforeRestore=JSON.stringify(state.rerankV2);
 if(incoming.rerankV2!=null&&state.rerankV2!=null&&JSON.stringify(incoming.rerankV2)!==rankingBeforeRestore){
  alert('JSONとこの端末の新ランキング履歴が異なるため、復元を停止しました。現在の記録もJSONに保存し、両方の履歴を確認してください。');return false;
 }
 const count=x=>new Set(Object.values(x.rankOrder||{}).flat()).size;
 if(!confirm('JSONの順位 '+count(incoming)+'件・追加作品 '+incoming.customFilms.length+'件を復元します。現在の追加作品・レビュー・視聴履歴は保持し、同じ作品の点数と順位はJSONを優先します。現在の記録を退避して続行しますか？'))return false;
 const db=await openMovie30Db();
 const archived=db&&await new Promise(resolve=>{try{const tx=db.transaction('snapshots','readwrite');tx.objectStore('snapshots').put({id:'before-import',json:JSON.stringify(state),updatedAt:state.updatedAt});tx.oncomplete=()=>resolve(true);tx.onerror=tx.onabort=()=>resolve(false)}catch(_){resolve(false)}});
 if(!archived){movie30StorageWarning(true,false);alert('復元前のバックアップを保存できないため、復元を停止しました。現在のJSONを保存してください。');return false}
 if(JSON.stringify(state.rerankV2)!==rankingBeforeRestore){
  alert('復元の準備中に新ランキングが変わったため、復元を停止しました。');return false;
 }
 const prior=deepCopy(state),next=normalizeState(deepCopy(incoming));delete next.storageIntegrity;
 const ids=new Set(next.customFilms.map(f=>f.id));next.customFilms.push(...prior.customFilms.filter(f=>!ids.has(f.id)));
 // Preserve fields absent from the import, including film metadata and reviews.
 for(const [k,v]of Object.entries(prior)){
  if(['rankOrder','exactScores','customFilms','updatedAt','storageIntegrity','rankRecovery','rerankV2'].includes(k))continue;
  if(v&&typeof v==='object'&&!Array.isArray(v))next[k]={...v,...(next[k]||{})};
 }
 if(incoming.rerankV2==null&&prior.rerankV2!=null)next.rerankV2=prior.rerankV2;
 next.letterboxdMeta={...prior.letterboxdMeta,...next.letterboxdMeta};
 for(const [id,m]of Object.entries(prior.letterboxdMeta||{})){
  const n=next.letterboxdMeta[id]||{};next.letterboxdMeta[id]={...n,...m};
  next.letterboxdMeta[id].watchHistory=[...(m.watchHistory||[]),...(n.watchHistory||[]).filter(h=>!(m.watchHistory||[]).some(x=>x.id===h.id))];
 }
 for(const [id,v]of Object.entries(prior.exactScores))if(!(id in next.exactScores))next.exactScores[id]=v;
 const ranked=new Set(Object.values(next.rankOrder).flat());
 for(const [k,order]of Object.entries(prior.rankOrder))for(const id of order)if(!ranked.has(id)&&Number(next.exactScores[id])===Number(k)&&next.exactScores[id]!=null){(next.rankOrder[k]??=[]).push(id);ranked.add(id)}
 state=next;const ok=await save();render();toast(ok?'復元して保存しました':'復元内容は未保存です。JSONを保存してください');return !!ok;
}async function snapshotHtml(){
  if(window.__movie30BalancedScorePreview===true||(Object.prototype.hasOwnProperty.call(state,'scorePolicy')&&state.scorePolicy!=='legacy-v23'))throw Error('新点数帯のHTML保存は準備中です。現在のデータをJSONで保存してください。');
  // Reuse the pristine template/program when exporting from a standalone copy.
  const cachedTemplate=document.getElementById('movie30-snapshot-template');
  const cachedProgram=document.getElementById('movie30-snapshot-program');
  let template,program;
  if(cachedTemplate&&cachedProgram){
    template=JSON.parse(cachedTemplate.textContent);program=cachedProgram.textContent;
  }else{
    const getText=async url=>{
      const response=await fetch(url,{cache:'no-cache'});
      if(!response.ok)throw new Error('保存版HTMLのソースを取得できません。JSONバックアップを保存してください。');
      return response.text();
    };
    template=await getText(new URL('index.html',document.baseURI));
    const parsed=new DOMParser().parseFromString(template,'text/html');
    const nodes=[...parsed.querySelectorAll('script')];
    const paths=nodes.map(node=>node.getAttribute('src'));
    const isAppScript=src=>/^(?:app-[\w-]+|patch-v120|offline-register)\.js(?:\?|$)/.test(src||'');
    const current=[...document.scripts].map(node=>node.getAttribute('src')).filter(isAppScript);
    if(!paths.length||JSON.stringify(paths)!==JSON.stringify(current)||
       paths.some(src=>!isAppScript(src))){
      throw new Error('アプリの読込版が変わっています。JSONを保存し、再読み込みしてからHTMLを作成してください。');
    }
    // A saved HTML file carries its own source and does not register the site worker.
    const sources=await Promise.all(paths.filter(src=>!/^offline-register\.js(?:\?|$)/.test(src)).map(src=>getText(new URL(src,document.baseURI))));
    const marker='const EMBEDDED_STATE=/*SNAPSHOT_STATE*/ null;';
    if(sources.filter(source=>source.includes(marker)).length!==1)throw new Error('保存版HTMLのデータ埋込位置を確認できません。JSONを保存してください。');
    program=sources.map(source=>source.replace(marker,"const EMBEDDED_STATE=/*SNAPSHOT_STATE*/ JSON.parse(document.getElementById('movie30-snapshot-data').textContent);")).join('\n;\n');
    nodes.forEach(node=>node.remove());
    template='<!doctype html>\n'+parsed.documentElement.outerHTML;
  }
  const json=value=>JSON.stringify(value).replace(/</g,'\\u003c');
  const safeProgram=program.replace(/<\/script/gi,'<\\/script');
  const scripts='<script type="application/json" id="movie30-snapshot-template">'+json(template)+'</script>'+
    '<script type="application/json" id="movie30-snapshot-data">'+json(exportPackage().state)+'</script>'+
    '<script id="movie30-snapshot-program">'+safeProgram+'</script>';
  return template.replace('</body>',()=>scripts+'\n</body>');
}

document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{view.page=b.dataset.page;save();renderHeader()});document.getElementById("searchRank").oninput=renderRank;document.getElementById("searchClassify").oninput=renderClassify;document.getElementById("categoryFilterRank").onchange=renderRank;document.getElementById("categoryFilterClassify").onchange=renderClassify;document.getElementById("toggleEmpty").onclick=()=>{view.showEmpty=!view.showEmpty;save();renderRank()};document.getElementById("sortBtn").onclick=()=>{view.sortMode=view.sortMode==="tier"?"original":"tier";save();renderClassify()};document.getElementById("oldBtn").onclick=()=>{view.showOld=!view.showOld;save();renderClassify()};document.querySelectorAll(".choice").forEach(b=>b.onclick=()=>setTier(b.dataset.tier));function saveEditedTitles(){const f=filmById(selectedId);if(!f)return;state.titleOverrides[f.id]={...(state.titleOverrides[f.id]||{}),title:document.getElementById("editTitle").value.trim(),originalTitle:document.getElementById("editOriginalTitle").value.trim(),englishTitle:document.getElementById("editEnglishTitle").value.trim()};save();document.getElementById("sheetTitle").textContent=displayTitle(f);render()}["editTitle","editOriginalTitle","editEnglishTitle"].forEach(id=>document.getElementById(id).onchange=saveEditedTitles);document.getElementById("editCategory").onchange=e=>{const f=filmById(selectedId);if(!f)return;state.categoryOverrides[f.id]=e.target.value;save();document.getElementById("sheetMeta").textContent=`${f.year||""}${filmCategory(f)?" · "+filmCategory(f):""}`;refreshCategoryControls();render()};document.getElementById("resetTitles").onclick=()=>{const f=filmById(selectedId);if(!f)return;delete state.titleOverrides[f.id];save();openSheet(f.id);render();toast("元のタイトル表記に戻しました")};document.getElementById("editStar").onchange=e=>{const f=filmById(selectedId);if(!f)return;state.starOverrides[f.id]=parseFloat(e.target.value);const sc=effectiveScore(f);if(sc!=null&&scoreToStar(sc)!==Number(e.target.value))delete state.exactScores[f.id];save();render()};document.getElementById("editScore").onchange=e=>{const f=filmById(selectedId);if(!f)return;if(e.target.value==="")delete state.exactScores[f.id];else{const sc=Math.max(0,Math.min(100,parseInt(e.target.value,10)));state.exactScores[f.id]=sc;state.starOverrides[f.id]=scoreToStar(sc);state.assignments[f.id]=nearestTier(scoreToStar(sc),sc)}save();render()};document.getElementById("clearExact").onclick=()=>{const f=filmById(selectedId);if(!f)return;delete state.exactScores[f.id];save();document.getElementById("editScore").value=effectiveScore(f)??"";render()};document.getElementById("deleteCustom").onclick=()=>{const f=filmById(selectedId);if(!f||!f.added)return;if(confirm("この追加映画を削除しますか？")){state.customFilms=state.customFilms.filter(x=>x.id!==f.id);delete state.assignments[f.id];delete state.starOverrides[f.id];delete state.exactScores[f.id];delete state.titleOverrides[f.id];delete state.categoryOverrides[f.id];for(const k in state.rankOrder)state.rankOrder[k]=state.rankOrder[k].filter(id=>id!==f.id);save();closeSheet();render()}};document.getElementById("closeSheet").onclick=closeSheet;document.getElementById("sheetBg").onclick=e=>{if(e.target===e.currentTarget)closeSheet()};
document.getElementById("addMovie").onclick=()=>{const f=addFilm(document.getElementById("newTitle").value,document.getElementById("newYear").value,document.getElementById("newCategory").value,document.getElementById("newStar").value,document.getElementById("newScore").value,{originalTitle:document.getElementById("newOriginalTitle").value,englishTitle:document.getElementById("newEnglishTitle").value});if(f){["newTitle","newOriginalTitle","newEnglishTitle","newYear","newScore"].forEach(id=>document.getElementById(id).value="");toast("映画を追加しました")}};
document.getElementById("quickAdd").onclick=()=>{selectedTmdbId=null;document.getElementById("qResults").innerHTML='<div class="lookup-empty">検索結果から選ぶとタイトルと公開年を自動入力します。</div>';document.getElementById("addSheetBg").classList.add("open");setTimeout(()=>document.getElementById("qLookup").focus(),80)};document.getElementById("qCancel").onclick=()=>document.getElementById("addSheetBg").classList.remove("open");document.getElementById("addSheetBg").onclick=e=>{if(e.target===e.currentTarget)e.currentTarget.classList.remove("open")};document.getElementById("qSearch").onclick=searchTmdb;document.getElementById("qLookup").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();searchTmdb()}};document.getElementById("qAdd").onclick=()=>{const f=addFilm(document.getElementById("qTitle").value,document.getElementById("qYear").value,document.getElementById("qCategory").value,document.getElementById("qStar").value,document.getElementById("qScore").value,{originalTitle:document.getElementById("qOriginalTitle").value,englishTitle:document.getElementById("qEnglishTitle").value,tmdbId:selectedTmdbId});if(f){["qLookup","qTitle","qOriginalTitle","qEnglishTitle","qYear","qCategory","qScore"].forEach(id=>document.getElementById(id).value="");selectedTmdbId=null;document.getElementById("addSheetBg").classList.remove("open");view.page="rank";save();render();document.getElementById("searchRank").value=displayTitle(f);renderRank();toast("追加しました。検索で表示中")}};
const lbs=getLbSettings();document.getElementById("lbUsername").value=lbs.username||"gjbkic";document.getElementById("lbAutoSync").checked=lbs.auto!==false;document.getElementById("lbUsername").onchange=()=>saveLbSettings({username:document.getElementById("lbUsername").value.trim()||"gjbkic",auto:document.getElementById("lbAutoSync").checked});document.getElementById("lbAutoSync").onchange=()=>saveLbSettings({username:document.getElementById("lbUsername").value.trim()||"gjbkic",auto:document.getElementById("lbAutoSync").checked});document.getElementById("syncLetterboxd").onclick=()=>syncLetterboxd(false);document.getElementById("lbCsvImport").onchange=e=>{const file=e.target.files[0];if(!file)return;const r=new FileReader();r.onload=async()=>{try{setLbStatus("CSVを読み込み中…");const z=await importLetterboxdCsv(r.result);setLbStatus(`CSV取込完了：新規 ${z.added}本／既存 ${z.found}本`,"ok")}catch(err){setLbStatus("CSV取込失敗："+err.message,"bad")}};r.readAsText(file)};document.getElementById("tmdbCredential").value=getTmdbCredential();updateTmdbStatus();document.getElementById("saveTmdb").onclick=()=>{const v=document.getElementById("tmdbCredential").value.trim();saveTmdbCredential(v)};document.getElementById("clearTmdb").onclick=()=>{document.getElementById("tmdbCredential").value="";saveTmdbCredential("")};
document.getElementById("downloadJson").onclick=()=>download("movie30_backup_v13.json",JSON.stringify(exportPackage(),null,2),"application/json");document.getElementById("downloadCsv").onclick=()=>{const rows=exportRows(),head=["邦題／表示名","原題","英題","年","星","星内","点数","カテゴリ","追加映画","TMDB ID"];const csv=[head,...rows.map(x=>[x.title,x.original_title,x.english_title,x.year,x.star,x.tier,x.score,x.category,x.added,x.tmdb_id])].map(r=>r.map(csvCell).join(",")).join("\r\n");download("movie30_scores_v13.csv","\ufeff"+csv,"text/csv;charset=utf-8")};document.getElementById("showBackup").onclick=()=>document.getElementById("backupText").value=backupString();document.getElementById("copyBackup").onclick=()=>copyText(backupString());document.getElementById("restoreText").onclick=()=>{try{restorePackage(JSON.parse(document.getElementById("backupText").value.trim()))}catch(e){alert("復元できません: "+e.message)}};document.getElementById("downloadHtml").onclick=async()=>{try{download("movie30_snapshot_v13.html",await snapshotHtml(),"text/html;charset=utf-8");toast("保存版HTMLを作成しました")}catch(e){alert(e.message)}};document.getElementById("importFile").onchange=e=>{const file=e.target.files[0];if(!file)return;const r=new FileReader();r.onload=()=>{try{restorePackage(JSON.parse(r.result))}catch(err){alert("読み込み失敗: "+err.message)}};r.readAsText(file)};document.getElementById("resetAll").onclick=()=>{if(confirm("分類・点数・順位・追加映画をすべて初期状態へ戻しますか？")){state=normalizeState({});save();render();document.getElementById("backupText").value="";toast("初期化しました")}};
window.addEventListener("beforeunload",e=>{if(movie30PendingWrites||window.__movie30TabConflict||movie30Payload(state)!==movie30Payload(movie30LastSavedJson)){e.preventDefault();e.returnValue='';}});
window.addEventListener("storage",e=>{if(e.key===STORAGE_KEY||e.key===null)movie30ReceivePeer();});
window.addEventListener('focus',()=>movie30ReceivePeer());
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')movie30ReceivePeer()});
load();
// Keep the readiness promise available to all the deferred feature scripts,
// but select saved data only after they have finished their initial setup.
window.__movie30StorageReady=new Promise(resolve=>{
 if(document.readyState==='complete')resolve();
 else document.addEventListener('DOMContentLoaded',resolve,{once:true});
}).then(()=>{
 window.Movie30Health?.mark('scripts-ready');
 return movie30RestoreStorage();
});
render();

window.__movie30AutoSyncPending=()=>{const x=getLbSettings();if(x.auto!==false)syncLetterboxd(true)};

// Initialize optional modules in one application bootstrap, not as later script blocks.
// Feature module 1
(() => {
  const MEDIA_LABELS = { movie: "映画", documentary: "ドキュメンタリー", other: "その他" };
  const MEDIA_OPTIONS = Object.entries(MEDIA_LABELS).map(([v,l]) => `<option value="${v}">${l}</option>`).join("");
  const LB_LAST_SYNC_KEY = "movie30_lb_last_success_v2";

  if (!state.mediaTypeOverrides || typeof state.mediaTypeOverrides !== "object") state.mediaTypeOverrides = {};

  function filmMediaType(f){ return String((state.mediaTypeOverrides || {})[f.id] || f.mediaType || "movie"); }
  function mediaLabel(f){ return MEDIA_LABELS[filmMediaType(f)] || MEDIA_LABELS.movie; }
  function setMediaType(id, type){
    if (!id) return;
    if (!type || type === "movie") delete state.mediaTypeOverrides[id];
    else state.mediaTypeOverrides[id] = type;
    save();
  }

  for (const f of allFilms()) {
    const t = displayTitle(f);
    if (!state.mediaTypeOverrides[f.id] && t === "Miss Americana") state.mediaTypeOverrides[f.id] = "documentary";
    if (!state.mediaTypeOverrides[f.id] && t === "パーフェクトブルー講座") state.mediaTypeOverrides[f.id] = "other";
  }
  save(false);

  const style = document.createElement("style");
  style.textContent = `.media-pill{display:inline-block;margin-right:5px;padding:1px 5px;border:1px solid rgba(255,255,255,.16);border-radius:999px;font-size:8px;color:#aeb8c6;vertical-align:1px}.media-field-label{font-size:10px;color:var(--muted)}@media(min-width:801px){#page-data .formgrid{grid-template-columns:1fr 1fr 1fr 1fr 1fr auto}}`;
  document.head.appendChild(style);

  function makeSelect(id, value="movie"){
    const s = document.createElement("select"); s.className = "field"; s.id = id; s.innerHTML = MEDIA_OPTIONS; s.value = value || "movie"; return s;
  }

  const newCategory = document.getElementById("newCategory");
  if (newCategory && !document.getElementById("newMediaType")) {
    const s = makeSelect("newMediaType"); newCategory.parentNode.insertBefore(s, newCategory);
  }

  const qCategory = document.getElementById("qCategory");
  if (qCategory && !document.getElementById("qMediaType")) {
    const label = document.createElement("label"); label.className = "media-field-label"; label.textContent = "種別";
    const s = makeSelect("qMediaType"); s.style.width = "100%"; label.appendChild(s);
    qCategory.closest("label").parentNode.insertBefore(label, qCategory.closest("label"));
  }

  const editCategory = document.getElementById("editCategory");
  if (editCategory && !document.getElementById("editMediaType")) {
    const label = document.createElement("label"); label.className = "media-field-label"; label.textContent = "種別";
    const s = makeSelect("editMediaType"); s.style.width = "100%"; label.appendChild(s);
    editCategory.closest("label").parentNode.insertBefore(label, editCategory.closest("label"));
  }

  const quickAdd = document.getElementById("quickAdd"); if (quickAdd) quickAdd.textContent = "＋ 作品";
  document.querySelectorAll("#page-data .panel h2").forEach(h => { if (h.textContent.trim() === "映画を追加") h.textContent = "作品を追加"; });
  const addSheetTitle = document.querySelector("#addSheetBg .sheet-title"); if (addSheetTitle) addSheetTitle.textContent = "作品を追加";

  const baseAddFilm = addFilm;
  addFilm = function(title, year, category, star, score, meta={}){
    const f = baseAddFilm(title, year, category, star, score, meta);
    if (f && meta && meta.mediaType && meta.mediaType !== "movie") { state.mediaTypeOverrides[f.id] = meta.mediaType; save(); render(); }
    return f;
  };

  const addBtn = document.getElementById("addMovie");
  if (addBtn) addBtn.onclick = () => {
    const f = addFilm(document.getElementById("newTitle").value,document.getElementById("newYear").value,document.getElementById("newCategory").value,document.getElementById("newStar").value,document.getElementById("newScore").value,{originalTitle:document.getElementById("newOriginalTitle").value,englishTitle:document.getElementById("newEnglishTitle").value,mediaType:document.getElementById("newMediaType")?.value || "movie"});
    if (f) { ["newTitle","newOriginalTitle","newEnglishTitle","newYear","newScore"].forEach(id => document.getElementById(id).value = ""); document.getElementById("newMediaType").value = "movie"; toast("作品を追加しました"); }
  };

  const qAddBtn = document.getElementById("qAdd");
  if (qAddBtn) qAddBtn.onclick = () => {
    const f = addFilm(document.getElementById("qTitle").value,document.getElementById("qYear").value,document.getElementById("qCategory").value,document.getElementById("qStar").value,document.getElementById("qScore").value,{originalTitle:document.getElementById("qOriginalTitle").value,englishTitle:document.getElementById("qEnglishTitle").value,tmdbId:selectedTmdbId,mediaType:document.getElementById("qMediaType")?.value || "movie"});
    if (f) { ["qLookup","qTitle","qOriginalTitle","qEnglishTitle","qYear","qCategory","qScore"].forEach(id => document.getElementById(id).value = ""); if (document.getElementById("qMediaType")) document.getElementById("qMediaType").value = "movie"; selectedTmdbId = null; document.getElementById("addSheetBg").classList.remove("open"); view.page = "rank"; save(); render(); document.getElementById("searchRank").value = displayTitle(f); renderRank(); toast("追加しました。検索で表示中"); }
  };

  function refreshSheetMeta(){
    const f = filmById(selectedId); if (!f) return; const type = filmMediaType(f);
    document.getElementById("sheetMeta").textContent = `${f.year||""}${type!=="movie"?" · "+mediaLabel(f):""}${filmCategory(f)?" · "+filmCategory(f):""}`;
  }

  const baseOpenSheet = openSheet;
  openSheet = function(id){ baseOpenSheet(id); const f = filmById(id); if (!f) return; const s = document.getElementById("editMediaType"); if (s) s.value = filmMediaType(f); refreshSheetMeta(); };
  const editMediaType = document.getElementById("editMediaType"); if (editMediaType) editMediaType.onchange = e => { setMediaType(selectedId, e.target.value); refreshSheetMeta(); render(); };
  if (editCategory) editCategory.addEventListener("change", () => setTimeout(refreshSheetMeta, 0));

  function annotateTypes(){
    const films=filmLookupForRender();
    document.querySelectorAll(".rank-card").forEach(card => { const id = decodeURIComponent(card.dataset.id || ""); const f = films.get(id); if (!f) return; const meta = card.querySelector(".rank-meta"); if (!meta) return; meta.querySelectorAll(".media-pill").forEach(x => x.remove()); if (filmMediaType(f) !== "movie") meta.insertAdjacentHTML("afterbegin", `<span class="media-pill">${esc(mediaLabel(f))}</span>`); });
  }
  const baseRenderRank = renderRank; renderRank = function(){ baseRenderRank(); annotateTypes(); };

  const baseExportRows = exportRows;
  exportRows = function(){ return baseExportRows().map((row, i) => ({...row, media_type: mediaLabel(allFilms()[i])})); };
  const csvBtn = document.getElementById("downloadCsv");
  if (csvBtn) csvBtn.onclick = () => { const rows = exportRows(), head = ["邦題／表示名","原題","英題","年","種別","星","星内","点数","カテゴリ","追加映画","TMDB ID"]; const csv = [head, ...rows.map(x => [x.title,x.original_title,x.english_title,x.year,x.media_type,x.star,x.tier,x.score,x.category,x.added,x.tmdb_id])].map(r => r.map(csvCell).join(",")).join("\r\n"); download("movie30_scores_v14.csv", "\ufeff"+csv, "text/csv;charset=utf-8"); };

  const baseSyncLetterboxd = syncLetterboxd;
  syncLetterboxd = async function(silent=false){
    if (silent) { try { const last = Number(localStorage.getItem(LB_LAST_SYNC_KEY) || 0); if (last && Date.now() - last < 6*60*60*1000) return; } catch(_) {} }
    await baseSyncLetterboxd(silent);
    const st = document.getElementById("lbStatus");
    if (!st || !st.classList.contains("bad")) { try { localStorage.setItem(LB_LAST_SYNC_KEY, String(Date.now())); } catch(_) {} }
  };

  render();
})();
;
// Feature module 2
(() => {
  const SERIES_VALUE = "series";
  const SERIES_LABEL = "ドラマ・シリーズ";

  function mediaTypeOf(f){ return String((state.mediaTypeOverrides || {})[f.id] || f.mediaType || "movie"); }
  function mediaLabelV15(f){
    const t = mediaTypeOf(f);
    return t === "series" ? SERIES_LABEL : t === "documentary" ? "ドキュメンタリー" : t === "other" ? "その他" : "映画";
  }

  for (const id of ["newMediaType","qMediaType","editMediaType"]) {
    const s = document.getElementById(id);
    if (s && ![...s.options].some(o => o.value === SERIES_VALUE)) {
      const o = document.createElement("option");
      o.value = SERIES_VALUE;
      o.textContent = SERIES_LABEL;
      s.insertBefore(o, [...s.options].find(x => x.value === "documentary") || null);
    }
  }

  const obviousSeries = new Set([
    "イカゲーム",
    "チェルノブイリ",
    "新世紀エヴァンゲリオン",
    "SPEC",
    "The Decagon House Murders"
  ]);
  for (const f of allFilms()) {
    if (!state.mediaTypeOverrides[f.id] && obviousSeries.has(displayTitle(f))) {
      state.mediaTypeOverrides[f.id] = SERIES_VALUE;
    }
  }
  save(false);

  function fixSeriesPills(){
    const films=filmLookupForRender();
    document.querySelectorAll(".rank-card").forEach(card => {
      const id = decodeURIComponent(card.dataset.id || "");
      const f = films.get(id);
      if (!f || mediaTypeOf(f) !== SERIES_VALUE) return;
      const meta = card.querySelector(".rank-meta");
      if (!meta) return;
      meta.querySelectorAll(".media-pill").forEach(x => x.remove());
      meta.insertAdjacentHTML("afterbegin", `<span class="media-pill">${SERIES_LABEL}</span>`);
    });
  }

  function fixSheetMedia(){
    const f = filmById(selectedId);
    if (!f) return;
    const s = document.getElementById("editMediaType");
    if (s) s.value = mediaTypeOf(f);
    const meta = document.getElementById("sheetMeta");
    if (meta) meta.textContent = `${f.year||""}${mediaTypeOf(f)!=="movie"?" · "+mediaLabelV15(f):""}${filmCategory(f)?" · "+filmCategory(f):""}`;
  }

  const renderRankV14 = renderRank;
  renderRank = function(){ renderRankV14(); fixSeriesPills(); };
  const openSheetV14 = openSheet;
  openSheet = function(id){ openSheetV14(id); fixSheetMedia(); };
  const editMedia = document.getElementById("editMediaType");
  if (editMedia) editMedia.addEventListener("change", () => setTimeout(fixSheetMedia, 0));

  function closestScoreList(x, y){
    const hiddenGhost = dragCtx?.ghost;
    if (hiddenGhost) hiddenGhost.style.display = "none";
    const el = document.elementFromPoint(x, y);
    if (hiddenGhost) hiddenGhost.style.display = "";
    const direct = el?.closest?.(".score-list");
    if (direct) return direct;
    let best = null, bestD = Infinity;
    for (const list of document.querySelectorAll(".score-list")) {
      const r = list.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) continue;
      const dx = x < r.left ? r.left - x : x > r.right ? x - r.right : 0;
      const dy = y < r.top ? r.top - y : y > r.bottom ? y - r.bottom : 0;
      const d = dy * 3 + dx;
      if (d < bestD) { bestD = d; best = list; }
    }
    return best;
  }

  function placeAtNearest(e){
    if (!dragCtx) return null;
    const list = closestScoreList(e.clientX, e.clientY);
    if (!list) return null;
    document.querySelectorAll(".drop-hot").forEach(x => x.classList.remove("drop-hot"));
    list.classList.add("drop-hot");
    const card = dragCtx.card;
    const others = [...list.querySelectorAll(".rank-card")].filter(c => c !== card);
    if (!others.length) { list.appendChild(card); return list; }
    let nearest = others[0], best = Infinity;
    for (const c of others) {
      const r = c.getBoundingClientRect(), cy = r.top + r.height / 2;
      const d = Math.abs(e.clientY - cy);
      if (d < best) { best = d; nearest = c; }
    }
    const r = nearest.getBoundingClientRect();
    if (e.clientY < r.top + r.height / 2) list.insertBefore(card, nearest);
    else list.insertBefore(card, nearest.nextSibling);
    return list;
  }

  moveDrag = function(e){
    if (!dragCtx) return;
    e.preventDefault();
    moveGhost(e);
    const topEdge = (document.querySelector(".top")?.getBoundingClientRect().bottom || 90) + 24;
    if (e.clientY < topEdge) window.scrollBy(0,-12);
    else if (e.clientY > window.innerHeight-70) window.scrollBy(0,12);
    placeAtNearest(e);
  };

  // Preserve the native endDrag() path (including no-movement taps,
  // anchor restoration, and safe score/order saving). Previous v15 logic
  // replaced it and blindly redrew the entire ranking on pointerup, which
  // made search-to-drag jump unpredictably after release.
  const endDragBeforeNearestPlacement=endDrag;
  endDrag=function(e){
    if(!dragCtx)return;
    if(dragCtx.moved&&Number.isFinite(e?.clientX)&&Number.isFinite(e?.clientY)){
      placeAtNearest(e);
    }
    return endDragBeforeNearestPlacement(e);
  };

  render();
})();
;
// Feature module 3
(() => {
  const GENRES = ["SF","アクション","サスペンス","ミステリー","スリラー","ホラー","クライム","ドラマ","コメディ","恋愛","ミュージカル","戦争","歴史","ファンタジー","アドベンチャー","アニメ"];

  if (!state.genreOverrides || typeof state.genreOverrides !== "object") state.genreOverrides = {};

  const titleFixes = new Map([
    ["The Decagon House Murders", "十角館の殺人"],
    ["99.9 Criminal Lawyer: The Movie", "99.9-刑事専門弁護士-THE MOVIE"],
    ["Kaiji: Final Game", "カイジ ファイナルゲーム"],
    ["Kaiji 2: The Ultimate Gambler", "カイジ2 人生奪回ゲーム"],
    ["Kaiji: The Ultimate Gambler", "カイジ 人生逆転ゲーム"],
    ["Bayside Shakedown 3: Set the Guys Loose", "踊る大捜査線 THE MOVIE3 ヤツらを解放せよ!"],
    ["Bayside Shakedown 2", "踊る大捜査線 THE MOVIE 2 レインボーブリッジを封鎖せよ!"],
    ["Bayside Shakedown", "踊る大捜査線 THE MOVIE"],
    ["Doraemon: Nobita's Great Adventure in the World of Magic", "ドラえもん のび太の魔界大冒険"]
  ]);
  for (const f of allFilms()) {
    const cur = displayTitle(f);
    const fixed = titleFixes.get(cur);
    if (fixed && cur !== fixed) state.titleOverrides[f.id] = { ...(state.titleOverrides[f.id] || {}), title: fixed };
    if ((cur === "Hero" || cur === "HERO") && (String(f.year) === "2007" || String(f.year) === "2015")) state.titleOverrides[f.id] = { ...(state.titleOverrides[f.id] || {}), title: "HERO" };
  }

  function legacyGenres(f){
    const c = String(filmCategory(f) || "").trim();
    const map = {
      "SF":["SF"], "アクション":["アクション"], "ドラマ":["ドラマ"], "コメディ":["コメディ"],
      "サスペンス、ミステリー":["サスペンス","ミステリー"],
      "スリラー、ホラー":["スリラー","ホラー"],
      "マフィア、クライム":["クライム"],
      "恋愛、ミュージカル":["恋愛","ミュージカル"],
      "戦争、歴史":["戦争","歴史"],
      "ファンタジー、アドベンチャー":["ファンタジー","アドベンチャー"],
      "ほかアニメ":["アニメ"], "スタジオジブリ系作品":["アニメ"], "ピクサー・ディズニー作品":["アニメ"], "コナン映画":["アニメ","ミステリー"],
      "MCU作品":["アクション","SF"], "スパイダーマン作品":["アクション","SF"],
      "スターウォーズシリーズ":["SF","ファンタジー","アドベンチャー"], "ハリーポッター シリーズ":["ファンタジー","アドベンチャー"]
    };
    return map[c] ? [...map[c]] : (GENRES.includes(c) ? [c] : []);
  }
  function filmGenres(f){
    const g = state.genreOverrides[f.id];
    if (Array.isArray(g)) return g.filter(x => GENRES.includes(x));
    return legacyGenres(f);
  }
  function setGenres(id, arr){
    const clean = [...new Set((arr || []).filter(x => GENRES.includes(x)))];
    state.genreOverrides[id] = clean;
    save();
  }
  function genreText(f){ return filmGenres(f).join("・"); }

  // Seed only movies that have no explicit genre override; rankOrder and scores are untouched.
  for (const f of allFilms()) if (!Object.prototype.hasOwnProperty.call(state.genreOverrides, f.id)) state.genreOverrides[f.id] = legacyGenres(f);
  save(false);

  const style = document.createElement("style");
  style.textContent = `
    .genre-picker{display:flex;flex-wrap:wrap;gap:6px;margin-top:7px}
    .genre-chip{border:1px solid var(--line);background:var(--panel);color:var(--muted);border-radius:999px;padding:6px 9px;font-size:11px}
    .genre-chip.on{border-color:var(--accent);color:#fff;box-shadow:0 0 0 1px var(--accent) inset}
    .genre-filter{min-width:145px}
    .genre-line{font-size:9px;color:#aeb8c6;margin-top:3px;line-height:1.35}
  `;
  document.head.appendChild(style);

  function pickerHtml(selected=[]){
    const s = new Set(selected);
    return `<div class="genre-picker">${GENRES.map(g=>`<button type="button" class="genre-chip${s.has(g)?" on":""}" data-genre="${esc(g)}">${esc(g)}</button>`).join("")}</div>`;
  }
  function attachPicker(container, initial=[], onChange=()=>{}){
    container.innerHTML = pickerHtml(initial);
    const selected = new Set(initial);
    container.querySelectorAll("[data-genre]").forEach(b => b.onclick = () => {
      const g = b.dataset.genre;
      if (selected.has(g)) selected.delete(g); else selected.add(g);
      b.classList.toggle("on", selected.has(g));
      onChange([...selected]);
    });
    return selected;
  }

  function insertPickerAfter(el, id, initial=[], onChange=()=>{}){
    if (!el || document.getElementById(id)) return null;
    const wrap = document.createElement("div"); wrap.id = id;
    el.insertAdjacentElement("afterend", wrap);
    attachPicker(wrap, initial, onChange);
    return wrap;
  }

  // Add/edit forms: keep legacy category for series/franchise metadata, but add true multi-genre selection.
  let newGenres = [];
  const newCat = document.getElementById("newCategory");
  if (newCat) {
    const lbl = document.createElement("div"); lbl.className="tip"; lbl.textContent="ジャンル（複数選択可）";
    newCat.closest(".formgrid")?.insertAdjacentElement("afterend", lbl);
    const wrap = document.createElement("div"); wrap.id="newGenrePicker"; lbl.insertAdjacentElement("afterend", wrap);
    attachPicker(wrap, [], a => newGenres = a);
  }
  let qGenres = [];
  const qGrid = document.querySelector("#addSheetBg .sheetgrid");
  if (qGrid) {
    const lbl = document.createElement("div"); lbl.className="tip"; lbl.textContent="ジャンル（複数選択可）"; qGrid.insertAdjacentElement("afterend", lbl);
    const wrap = document.createElement("div"); wrap.id="qGenrePicker"; lbl.insertAdjacentElement("afterend", wrap);
    attachPicker(wrap, [], a => qGenres = a);
  }
  const editGrid = document.querySelector("#sheetBg .sheetgrid");
  if (editGrid) {
    const lbl = document.createElement("div"); lbl.className="tip"; lbl.textContent="ジャンル（複数選択可）"; editGrid.insertAdjacentElement("afterend", lbl);
    const wrap = document.createElement("div"); wrap.id="editGenrePicker"; lbl.insertAdjacentElement("afterend", wrap);
  }

  const prevOpenSheet = openSheet;
  openSheet = function(id){
    prevOpenSheet(id);
    const f = filmById(id); if (!f) return;
    const wrap = document.getElementById("editGenrePicker");
    if (wrap) attachPicker(wrap, filmGenres(f), a => { setGenres(f.id,a); render(); });
  };

  const prevAdd = addFilm;
  addFilm = function(title, year, category, star, score, meta={}){
    const f = prevAdd(title, year, category, star, score, meta);
    if (f) {
      const gs = Array.isArray(meta.genres) ? meta.genres : [];
      if (gs.length) state.genreOverrides[f.id] = [...new Set(gs.filter(x=>GENRES.includes(x)))];
      save();
    }
    return f;
  };

  const addBtn = document.getElementById("addMovie");
  if (addBtn) addBtn.onclick = () => {
    const f = addFilm(document.getElementById("newTitle").value,document.getElementById("newYear").value,document.getElementById("newCategory").value,document.getElementById("newStar").value,document.getElementById("newScore").value,{originalTitle:document.getElementById("newOriginalTitle").value,englishTitle:document.getElementById("newEnglishTitle").value,mediaType:document.getElementById("newMediaType")?.value||"movie",genres:newGenres});
    if(f){["newTitle","newOriginalTitle","newEnglishTitle","newYear","newScore"].forEach(id=>document.getElementById(id).value="");newGenres=[];const w=document.getElementById("newGenrePicker");if(w)attachPicker(w,[],a=>newGenres=a);toast("作品を追加しました")}
  };
  const qAdd = document.getElementById("qAdd");
  if (qAdd) qAdd.onclick = () => {
    const f=addFilm(document.getElementById("qTitle").value,document.getElementById("qYear").value,document.getElementById("qCategory").value,document.getElementById("qStar").value,document.getElementById("qScore").value,{originalTitle:document.getElementById("qOriginalTitle").value,englishTitle:document.getElementById("qEnglishTitle").value,tmdbId:selectedTmdbId,mediaType:document.getElementById("qMediaType")?.value||"movie",genres:qGenres});
    if(f){["qLookup","qTitle","qOriginalTitle","qEnglishTitle","qYear","qCategory","qScore"].forEach(id=>document.getElementById(id).value="");qGenres=[];const w=document.getElementById("qGenrePicker");if(w)attachPicker(w,[],a=>qGenres=a);selectedTmdbId=null;document.getElementById("addSheetBg").classList.remove("open");view.page="rank";save();render();document.getElementById("searchRank").value=displayTitle(f);renderRank();toast("追加しました。検索で表示中")}
  };

  function replaceFilter(oldId,newId){
    const old=document.getElementById(oldId); if(!old) return null;
    const s=document.createElement("select"); s.id=newId; s.className="field genre-filter";
    s.innerHTML='<option value="">すべてのジャンル</option>'+GENRES.map(g=>`<option value="${esc(g)}">${esc(g)}</option>`).join("");
    old.replaceWith(s); return s;
  }
  const rankGenre = replaceFilter("categoryFilterRank","genreFilterRank");
  const classGenre = replaceFilter("categoryFilterClassify","genreFilterClassify");

  const oldMatch = match;
  match = function(f,q){ if(oldMatch(f,q)) return true; if(!q) return true; return filmGenres(f).join(" ").toLowerCase().includes(String(q).toLowerCase()); };

  function filterByGenre(f, id){ const v=document.getElementById(id)?.value||""; return !v || filmGenres(f).includes(v); }

  // Re-render ranking with genre-aware filtering, preserving the original ranking/order logic.
  const baseRenderRank = renderRank;
  renderRank = function(){
    const old = document.getElementById("genreFilterRank")?.value || "";
    baseRenderRank();
    const films=filmLookupForRender();
    if (old) {
      document.querySelectorAll(".rank-card").forEach(card=>{const f=films.get(decodeURIComponent(card.dataset.id||""));if(f&&!filmGenres(f).includes(old))card.remove()});
      document.querySelectorAll(".score-bin").forEach(bin=>{const list=bin.querySelector(".score-list");if(list&&!list.querySelector(".rank-card"))bin.style.display="none"});
      document.querySelectorAll(".rank-star").forEach(sec=>{if(!sec.querySelector('.rank-card'))sec.style.display='none'});
    }
    document.querySelectorAll(".rank-card").forEach(card=>{
      const f=films.get(decodeURIComponent(card.dataset.id||"")); if(!f) return;
      const meta=card.querySelector(".rank-meta"); if(!meta) return;
      const typePill=meta.querySelector(".media-pill")?.outerHTML||"";
      meta.innerHTML=typePill+esc(f.year||"")+(filmGenres(f).length?`<div class="genre-line">${esc(genreText(f))}</div>`:"");
    });
  };

  const baseRenderClassify = renderClassify;
  renderClassify = function(){
    baseRenderClassify();
    const g=document.getElementById("genreFilterClassify")?.value||"";
    if(g){document.querySelectorAll("#classifyRoot .card").forEach(card=>{const f=filmById(decodeURIComponent(card.dataset.id||""));if(f&&!filmGenres(f).includes(g))card.remove()});document.querySelectorAll("#classifyRoot .section").forEach(sec=>{if(!sec.querySelector('.card'))sec.style.display='none'})}
  };
  if(rankGenre) rankGenre.onchange=renderRank;
  if(classGenre) classGenre.onchange=renderClassify;

  // CSV now exports true multi-genres without changing ranking data.
  const prevExportRows = exportRows;
  exportRows = function(){ return prevExportRows().map((r,i)=>({...r,genres:filmGenres(allFilms()[i]).join("|")})); };
  const csvBtn=document.getElementById("downloadCsv");
  if(csvBtn) csvBtn.onclick=()=>{const rows=exportRows(),head=["邦題／表示名","原題","英題","年","種別","ジャンル","星","星内","点数","カテゴリ","追加映画","TMDB ID"];const csv=[head,...rows.map(x=>[x.title,x.original_title,x.english_title,x.year,x.media_type,x.genres,x.star,x.tier,x.score,x.category,x.added,x.tmdb_id])].map(r=>r.map(csvCell).join(",")).join("\r\n");download("movie30_scores_v16.csv","\ufeff"+csv,"text/csv;charset=utf-8")};

  render();
})();
;
// Feature module 4
(() => {
  const EXTRA_GENRES = ["シリーズ劇場版","ヒーロー"];
  const RENAMED_GENRES = {"テレビ映画":"シリーズ劇場版","ヒーロー映画":"ヒーロー"};

  function rawGenres(f){
    const g = state.genreOverrides?.[f.id];
    return Array.isArray(g) ? [...new Set(g)] : [];
  }
  function setRawGenres(id, genres){
    state.genreOverrides[id] = [...new Set((genres || []).filter(Boolean))];
    save();
  }

  // Migrate any already-saved selections from the old labels.
  if (state.genreOverrides && typeof state.genreOverrides === "object") {
    for (const id of Object.keys(state.genreOverrides)) {
      const g = state.genreOverrides[id];
      if (!Array.isArray(g)) continue;
      state.genreOverrides[id] = [...new Set(g.map(x => RENAMED_GENRES[x] || x))];
    }
    save(false);
  }

  function selectedFromPicker(id){
    const el = document.getElementById(id);
    if (!el) return [];
    return [...el.querySelectorAll('.genre-chip.on')].map(b => b.dataset.genre || b.textContent.trim()).filter(Boolean);
  }
  function appendExtraChips(id, selected=[]){
    const wrap = document.getElementById(id);
    if (!wrap) return;
    let picker = wrap.querySelector('.genre-picker') || wrap;
    const chosen = new Set(selected);
    for (const g of EXTRA_GENRES) {
      if (picker.querySelector(`[data-genre="${g}"]`)) continue;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'genre-chip' + (chosen.has(g) ? ' on' : ''); b.dataset.genre = g; b.textContent = g;
      b.onclick = () => b.classList.toggle('on');
      picker.appendChild(b);
    }
  }

  appendExtraChips('newGenrePicker');
  appendExtraChips('qGenrePicker');

  // Edit picker: use one unified handler so changing a normal genre never drops the two added genres.
  function refreshEditGenres(){
    const f = filmById(selectedId); if (!f) return;
    const wrap = document.getElementById('editGenrePicker'); if (!wrap) return;
    appendExtraChips('editGenrePicker', rawGenres(f));
    const selected = new Set(rawGenres(f));
    wrap.querySelectorAll('.genre-chip').forEach(b => {
      const g = b.dataset.genre || b.textContent.trim();
      b.classList.toggle('on', selected.has(g));
      b.onclick = () => {
        if (selected.has(g)) selected.delete(g); else selected.add(g);
        b.classList.toggle('on', selected.has(g));
        setRawGenres(f.id, [...selected]);
        render();
      };
    });
  }
  const openSheetV16 = openSheet;
  openSheet = function(id){ openSheetV16(id); refreshEditGenres(); };

  // Add forms: derive genres from the visible chips, including the two added genres.
  const addBtn = document.getElementById('addMovie');
  if (addBtn) addBtn.onclick = () => {
    const picked = selectedFromPicker('newGenrePicker');
    const f = addFilm(document.getElementById('newTitle').value,document.getElementById('newYear').value,document.getElementById('newCategory').value,document.getElementById('newStar').value,document.getElementById('newScore').value,{originalTitle:document.getElementById('newOriginalTitle').value,englishTitle:document.getElementById('newEnglishTitle').value,mediaType:document.getElementById('newMediaType')?.value||'movie',genres:picked});
    if(f){setRawGenres(f.id,picked);['newTitle','newOriginalTitle','newEnglishTitle','newYear','newScore'].forEach(id=>document.getElementById(id).value='');document.querySelectorAll('#newGenrePicker .genre-chip').forEach(b=>b.classList.remove('on'));toast('作品を追加しました');render();}
  };
  const qAdd = document.getElementById('qAdd');
  if (qAdd) qAdd.onclick = () => {
    const picked = selectedFromPicker('qGenrePicker');
    const f=addFilm(document.getElementById('qTitle').value,document.getElementById('qYear').value,document.getElementById('qCategory').value,document.getElementById('qStar').value,document.getElementById('qScore').value,{originalTitle:document.getElementById('qOriginalTitle').value,englishTitle:document.getElementById('qEnglishTitle').value,tmdbId:selectedTmdbId,mediaType:document.getElementById('qMediaType')?.value||'movie',genres:picked});
    if(f){setRawGenres(f.id,picked);['qLookup','qTitle','qOriginalTitle','qEnglishTitle','qYear','qCategory','qScore'].forEach(id=>document.getElementById(id).value='');document.querySelectorAll('#qGenrePicker .genre-chip').forEach(b=>b.classList.remove('on'));selectedTmdbId=null;document.getElementById('addSheetBg').classList.remove('open');view.page='rank';save();render();document.getElementById('searchRank').value=displayTitle(f);renderRank();toast('追加しました。検索で表示中');}
  };

  for (const id of ['genreFilterRank','genreFilterClassify']) {
    const s = document.getElementById(id);
    if (s) for (const g of EXTRA_GENRES) if (![...s.options].some(o=>o.value===g)) s.add(new Option(g,g));
  }

  const matchV16 = match;
  match = function(f,q){
    if (matchV16(f,q)) return true;
    if (!q) return true;
    return rawGenres(f).join(' ').toLowerCase().includes(String(q).toLowerCase());
  };

  function annotateRawGenres(){
    const films=filmLookupForRender();
    document.querySelectorAll('.rank-card').forEach(card=>{
      const f=films.get(decodeURIComponent(card.dataset.id||'')); if(!f) return;
      const meta=card.querySelector('.rank-meta'); if(!meta) return;
      const gs=rawGenres(f);
      let line=meta.querySelector('.genre-line');
      if(gs.length){if(!line){line=document.createElement('div');line.className='genre-line';meta.appendChild(line);}const label=gs.join('・');if(line.textContent!==label||line.childNodes.length!==1||line.firstChild?.nodeType!==3)line.textContent=label;}
      else if(line) line.remove();
    });
  }
  function applyExtraFilter(rootSelector, cardSelector, sectionSelector, value){
    if (!EXTRA_GENRES.includes(value)) return;
    document.querySelectorAll(`${rootSelector} ${cardSelector}`).forEach(card=>{
      const f=filmById(decodeURIComponent(card.dataset.id||''));
      if(f && !rawGenres(f).includes(value)) card.remove();
    });
    document.querySelectorAll(`${rootSelector} ${sectionSelector}`).forEach(sec=>{if(!sec.querySelector(cardSelector))sec.style.display='none'});
  }

  const renderRankV16 = renderRank;
  renderRank = function(){
    const s=document.getElementById('genreFilterRank'),v=s?.value||'';
    if(s && EXTRA_GENRES.includes(v)) s.value='';
    renderRankV16();
    if(s) s.value=v;
    applyExtraFilter('#rankRoot','.rank-card','.rank-star',v);
    if(EXTRA_GENRES.includes(v)) document.querySelectorAll('#rankRoot .score-bin').forEach(bin=>{if(!bin.querySelector('.rank-card'))bin.style.display='none'});
    annotateRawGenres();
  };
  const renderClassifyV16 = renderClassify;
  renderClassify = function(){
    const s=document.getElementById('genreFilterClassify'),v=s?.value||'';
    if(s && EXTRA_GENRES.includes(v)) s.value='';
    renderClassifyV16();
    if(s) s.value=v;
    applyExtraFilter('#classifyRoot','.card','.section',v);
  };
  const rankFilter=document.getElementById('genreFilterRank'); if(rankFilter) rankFilter.onchange=renderRank;
  const classFilter=document.getElementById('genreFilterClassify'); if(classFilter) classFilter.onchange=renderClassify;

  const exportRowsV16 = exportRows;
  exportRows = function(){return exportRowsV16().map((r,i)=>({...r,genres:rawGenres(allFilms()[i]).join('|')}));};

  render();
})();
;
// Feature module 5
(() => {
  const ORIGIN_GENRES = ["邦画","ハリウッド","その他外国語映画"];
  const ALL_EXTRA = ["シリーズ劇場版","ヒーロー",...ORIGIN_GENRES];

  function rawGenres(f){
    const g = state.genreOverrides?.[f.id];
    return Array.isArray(g) ? [...new Set(g)] : [];
  }
  function setRawGenres(id, genres){
    state.genreOverrides[id] = [...new Set((genres || []).filter(Boolean))];
    save();
  }
  function mediaTypeOf(f){ return String((state.mediaTypeOverrides || {})[f.id] || f.mediaType || "movie"); }
  function mediaLabelOf(f){
    const t=mediaTypeOf(f);
    return t==="series"?"ドラマ・シリーズ":t==="documentary"?"ドキュメンタリー":t==="other"?"その他":"映画";
  }

  // Categories are now legacy-only data. Remove them from every visible editing UI.
  function hideCategoryUi(){
    const n=document.getElementById("newCategory"); if(n) n.style.display="none";
    for(const id of ["qCategory","editCategory"]){
      const el=document.getElementById(id); if(!el) continue;
      const label=el.closest("label"); if(label) label.style.display="none"; else el.style.display="none";
    }
  }
  hideCategoryUi();

  const knownJapanese = /(?:十角館|カイジ|踊る大捜査線|新世紀エヴァンゲリオン|エヴァンゲリオン|パーフェクトブルー|東京ゴッドファーザーズ|君の名は|天気の子|すずめの戸締まり|もののけ姫|千と千尋|風の谷のナウシカ|火垂るの墓|紅の豚|となりのトトロ|魔女の宅急便|ハウルの動く城|天空の城ラピュタ|崖の上のポニョ|耳をすませば|AKIRA|バトル・ロワイアル|七人の侍|羅生門|用心棒|生きる|万引き家族|ドライブ・マイ・カー|ゴジラ|リング|呪怨|告白|悪人|怪物|HERO|SPEC|ドラえもん|名探偵コナン)/i;
  const knownForeign = /(?:パラサイト|オールドボーイ|殺人の追憶|お嬢さん|母なる証明|スノーピアサー|別れる決心|The Guilty|Funny Games|Anatomy of a Fall|Incendies|La Haine|Am[eé]lie|The Lives of Others|Das Leben der Anderen|City of God|Cidade de Deus|Pan's Labyrinth|El laberinto del fauno|The Invisible Guest|Contratiempo)/i;
  function normalized(s){return String(s||"").trim().toLowerCase().replace(/\s+/g," ");}
  function classifyOrigin(f){
    const x=titleInfo(f), title=displayTitle(f), orig=String(x.originalTitle||"").trim(), eng=String(x.englishTitle||f.lbTitle||"").trim(), cat=String(filmCategory(f)||"");
    if(["邦画","スタジオジブリ系作品","コナン映画"].includes(cat) || knownJapanese.test(title+" "+orig+" "+eng)) return "邦画";
    if(/[\u3040-\u30ff]/.test(orig)) return "邦画";
    if(knownForeign.test(title+" "+orig+" "+eng)) return "その他外国語映画";
    if(/[\uac00-\ud7af\u0400-\u04ff\u0600-\u06ff\u0e00-\u0e7f]/.test(orig)) return "その他外国語映画";
    if(/[\u4e00-\u9fff]/.test(orig) && !/[\u3040-\u30ff]/.test(orig)) return "その他外国語映画";
    if(orig && eng && normalized(orig)!==normalized(eng)){
      if(/[^\x00-\x7f]/.test(orig) || /\b(?:le|les|la|une|un|des|du|el|los|las|una|uno|der|die|das|ein|eine|il|lo|gli|una|de|da|do|dos|das)\b/i.test(orig)) return "その他外国語映画";
    }
    return "ハリウッド";
  }

  if(!state.originSeeded){
    for(const f of allFilms()){
      const gs=rawGenres(f).filter(g=>!ORIGIN_GENRES.includes(g));
      gs.push(classifyOrigin(f));
      state.genreOverrides[f.id]=[...new Set(gs)];
    }
    state.originSeeded=true;
    save(false);
  }

  function selectedFromPicker(id){
    const el=document.getElementById(id); if(!el) return [];
    return [...el.querySelectorAll('.genre-chip.on')].map(b=>b.dataset.genre||b.textContent.trim()).filter(Boolean);
  }
  function enforceOriginExclusive(wrap, clicked){
    if(!ORIGIN_GENRES.includes(clicked)) return;
    wrap.querySelectorAll('.genre-chip').forEach(b=>{
      const g=b.dataset.genre||b.textContent.trim();
      if(ORIGIN_GENRES.includes(g) && g!==clicked) b.classList.remove('on');
    });
  }
  function appendOriginChips(id, selected=[]){
    const wrap=document.getElementById(id); if(!wrap) return;
    const picker=wrap.querySelector('.genre-picker')||wrap, chosen=new Set(selected);
    for(const g of ORIGIN_GENRES){
      if(picker.querySelector(`[data-genre="${g}"]`)) continue;
      const b=document.createElement('button');
      b.type='button'; b.className='genre-chip'+(chosen.has(g)?' on':''); b.dataset.genre=g; b.textContent=g;
      b.onclick=()=>{const turningOn=!b.classList.contains('on'); if(turningOn) enforceOriginExclusive(wrap,g); b.classList.toggle('on',turningOn);};
      picker.appendChild(b);
    }
  }
  appendOriginChips('newGenrePicker');
  appendOriginChips('qGenrePicker');

  function refreshEditGenres(){
    const f=filmById(selectedId); if(!f) return;
    const wrap=document.getElementById('editGenrePicker'); if(!wrap) return;
    appendOriginChips('editGenrePicker',rawGenres(f));
    const selected=new Set(rawGenres(f));
    wrap.querySelectorAll('.genre-chip').forEach(b=>{
      const g=b.dataset.genre||b.textContent.trim();
      b.classList.toggle('on',selected.has(g));
      b.onclick=()=>{
        if(ORIGIN_GENRES.includes(g) && !selected.has(g)){
          for(const x of ORIGIN_GENRES) if(x!==g) selected.delete(x);
        }
        if(selected.has(g)) selected.delete(g); else selected.add(g);
        wrap.querySelectorAll('.genre-chip').forEach(x=>{const k=x.dataset.genre||x.textContent.trim();x.classList.toggle('on',selected.has(k));});
        setRawGenres(f.id,[...selected]);
        render();
      };
    });
    const meta=document.getElementById('sheetMeta');
    if(meta) meta.textContent=`${f.year||""}${mediaTypeOf(f)!=="movie"?" · "+mediaLabelOf(f):""}`;
  }
  const openSheetV17=openSheet;
  openSheet=function(id){openSheetV17(id);hideCategoryUi();refreshEditGenres();};

  // Rebind add buttons so the hidden legacy category is no longer part of the workflow.
  const addBtn=document.getElementById('addMovie');
  if(addBtn) addBtn.onclick=()=>{
    let picked=selectedFromPicker('newGenrePicker');
    if(!picked.some(g=>ORIGIN_GENRES.includes(g))) picked.push('ハリウッド');
    const f=addFilm(document.getElementById('newTitle').value,document.getElementById('newYear').value,'',document.getElementById('newStar').value,document.getElementById('newScore').value,{originalTitle:document.getElementById('newOriginalTitle').value,englishTitle:document.getElementById('newEnglishTitle').value,mediaType:document.getElementById('newMediaType')?.value||'movie',genres:picked});
    if(f){setRawGenres(f.id,picked);['newTitle','newOriginalTitle','newEnglishTitle','newYear','newScore'].forEach(id=>document.getElementById(id).value='');document.querySelectorAll('#newGenrePicker .genre-chip').forEach(b=>b.classList.remove('on'));toast('作品を追加しました');render();}
  };
  const qAdd=document.getElementById('qAdd');
  if(qAdd) qAdd.onclick=()=>{
    let picked=selectedFromPicker('qGenrePicker');
    if(!picked.some(g=>ORIGIN_GENRES.includes(g))) picked.push('ハリウッド');
    const f=addFilm(document.getElementById('qTitle').value,document.getElementById('qYear').value,'',document.getElementById('qStar').value,document.getElementById('qScore').value,{originalTitle:document.getElementById('qOriginalTitle').value,englishTitle:document.getElementById('qEnglishTitle').value,tmdbId:selectedTmdbId,mediaType:document.getElementById('qMediaType')?.value||'movie',genres:picked});
    if(f){setRawGenres(f.id,picked);['qLookup','qTitle','qOriginalTitle','qEnglishTitle','qYear','qScore'].forEach(id=>document.getElementById(id).value='');document.querySelectorAll('#qGenrePicker .genre-chip').forEach(b=>b.classList.remove('on'));selectedTmdbId=null;document.getElementById('addSheetBg').classList.remove('open');view.page='rank';save();render();document.getElementById('searchRank').value=displayTitle(f);renderRank();toast('追加しました。検索で表示中');}
  };

  for(const id of ['genreFilterRank','genreFilterClassify']){
    const s=document.getElementById(id); if(!s) continue;
    for(const g of ORIGIN_GENRES) if(![...s.options].some(o=>o.value===g)) s.add(new Option(g,g));
  }

  // Category is no longer part of search; titles, year and genres are.
  match=function(f,q){
    if(!q) return true;
    q=String(q).toLowerCase();
    const x=titleInfo(f);
    return [x.title,x.originalTitle,x.englishTitle,f.lbTitle||'',f.year||'',rawGenres(f).join(' ')].join(' ').toLowerCase().includes(q);
  };

  function applyOriginFilter(rootSelector,cardSelector,sectionSelector,value){
    if(!ORIGIN_GENRES.includes(value)) return;
    document.querySelectorAll(`${rootSelector} ${cardSelector}`).forEach(card=>{
      const f=filmById(decodeURIComponent(card.dataset.id||''));
      if(f&&!rawGenres(f).includes(value)) card.remove();
    });
    document.querySelectorAll(`${rootSelector} ${sectionSelector}`).forEach(sec=>{if(!sec.querySelector(cardSelector))sec.style.display='none';});
  }

  const renderRankV17=renderRank;
  renderRank=function(){
    hideCategoryUi();
    const s=document.getElementById('genreFilterRank'),v=s?.value||'';
    if(s&&ORIGIN_GENRES.includes(v)) s.value='';
    renderRankV17();
    if(s) s.value=v;
    applyOriginFilter('#rankRoot','.rank-card','.rank-star',v);
    if(ORIGIN_GENRES.includes(v)) document.querySelectorAll('#rankRoot .score-bin').forEach(bin=>{if(!bin.querySelector('.rank-card'))bin.style.display='none';});
  };
  const renderClassifyV17=renderClassify;
  renderClassify=function(){
    hideCategoryUi();
    const s=document.getElementById('genreFilterClassify'),v=s?.value||'';
    if(s&&ORIGIN_GENRES.includes(v)) s.value='';
    renderClassifyV17();
    if(s) s.value=v;
    applyOriginFilter('#classifyRoot','.card','.section',v);
  };
  const rf=document.getElementById('genreFilterRank'); if(rf) rf.onchange=renderRank;
  const cf=document.getElementById('genreFilterClassify'); if(cf) cf.onchange=renderClassify;

  // CSV also drops the retired category column.
  const csvBtn=document.getElementById('downloadCsv');
  if(csvBtn) csvBtn.onclick=()=>{
    const rows=exportRows();
    const head=['邦題／表示名','原題','英題','年','種別','ジャンル','星','星内','点数','追加映画','TMDB ID'];
    const csv=[head,...rows.map((x,i)=>[x.title,x.original_title,x.english_title,x.year,x.media_type||mediaLabelOf(allFilms()[i]),rawGenres(allFilms()[i]).join('|'),x.star,x.tier,x.score,x.added,x.tmdb_id])].map(r=>r.map(csvCell).join(',')).join('\r\n');
    download('movie30_scores_v18.csv','\ufeff'+csv,'text/csv;charset=utf-8');
  };

  render();
})();
;
// Feature module 6
(() => {
  const MEDIA = [["movie","映画"],["documentary","ドキュメンタリー"],["other","その他"]];
  const ORIGINS = ["日本","ハリウッド","その他外国語映画"];
  const FORMATS = [["live","実写"],["animation","アニメ"]];
  const GENRES19 = ["SF","アクション","サスペンス","ミステリー","スリラー","ホラー","クライム","ドラマ","コメディ","恋愛","ミュージカル","戦争","歴史","ファンタジー","アドベンチャー","シリーズ劇場版","ヒーロー"];
  const ORIGIN_SET = new Set(ORIGINS);

  state.originOverrides = state.originOverrides && typeof state.originOverrides === "object" ? state.originOverrides : {};
  for(const id of Object.keys(state.originOverrides)) if(state.originOverrides[id]==="邦画") state.originOverrides[id]="日本";
  state.formatOverrides = state.formatOverrides && typeof state.formatOverrides === "object" ? state.formatOverrides : {};
  state.runtimeOverrides = state.runtimeOverrides && typeof state.runtimeOverrides === "object" ? state.runtimeOverrides : {};

  const rawGenres = f => Array.isArray(state.genreOverrides?.[f.id]) ? [...new Set(state.genreOverrides[f.id])] : [];
  const setGenres19 = (id, arr) => { state.genreOverrides[id] = [...new Set((arr||[]).filter(g=>GENRES19.includes(g)))]; };
  const mediaType19 = f => {
    const v=String((state.mediaTypeOverrides||{})[f.id] || f.mediaType || "movie");
    return v === "series" ? "other" : (MEDIA.some(x=>x[0]===v) ? v : "movie");
  };
  const mediaLabel19 = f => (MEDIA.find(x=>x[0]===mediaType19(f))||MEDIA[0])[1];
  const origin19 = f => state.originOverrides[f.id] || "ハリウッド";
  const format19 = f => state.formatOverrides[f.id] || "live";
  const formatLabel19 = f => format19(f)==="animation" ? "アニメ" : "実写";
  const runtime19 = f => {
    const v=state.runtimeOverrides[f.id] ?? f.runtime ?? null;
    const n=Number(v); return Number.isFinite(n)&&n>0 ? n : null;
  };

  function classifyOrigin19(f){
    const x=titleInfo(f), title=displayTitle(f), orig=String(x.originalTitle||"").trim(), eng=String(x.englishTitle||f.lbTitle||"").trim(), cat=String(filmCategory(f)||"");
    if(["邦画","日本","スタジオジブリ系作品","コナン映画"].includes(cat)) return "日本";
    if(/[\u3040-\u30ff]/.test(orig)) return "日本";
    if(/[\uac00-\ud7af\u0400-\u04ff\u0600-\u06ff\u0e00-\u0e7f]/.test(orig)) return "その他外国語映画";
    if(/[\u4e00-\u9fff]/.test(orig) && !/[\u3040-\u30ff]/.test(orig)) return "その他外国語映画";
    const blob=(title+" "+orig+" "+eng).toLowerCase();
    if(/(?:十角館|カイジ|踊る大捜査線|エヴァンゲリオン|パーフェクトブルー|東京ゴッドファーザーズ|君の名は|天気の子|すずめの戸締まり|もののけ姫|千と千尋|ナウシカ|火垂るの墓|紅の豚|トトロ|魔女の宅急便|ハウル|ラピュタ|ポニョ|akira|バトル・ロワイアル|七人の侍|羅生門|用心棒|万引き家族|ドライブ・マイ・カー|ゴジラ|リング|呪怨|告白|怪物|hero|spec|ドラえもん|名探偵コナン)/i.test(blob)) return "日本";
    if(/(?:parasite|oldboy|memories of murder|handmaiden|mother|snowpiercer|decision to leave|guilty|funny games|anatomy of a fall|incendies|la haine|am[eé]lie|lives of others|cidade de deus|city of god|pan's labyrinth|contratiempo)/i.test(blob)) return "その他外国語映画";
    return "ハリウッド";
  }

  if(!state.structuredSeeded){
    for(const f of allFilms()){
      let gs=rawGenres(f);
      const savedOrigin=gs.find(g=>ORIGIN_SET.has(g));
      state.originOverrides[f.id]=state.originOverrides[f.id]||savedOrigin||classifyOrigin19(f);
      state.formatOverrides[f.id]=state.formatOverrides[f.id]||(gs.includes("アニメ")?"animation":"live");
      setGenres19(f.id,gs.filter(g=>!ORIGIN_SET.has(g)&&g!=="アニメ"));
      if((state.mediaTypeOverrides||{})[f.id]==="series") state.mediaTypeOverrides[f.id]="other";
    }
    state.structuredSeeded=true;
    save(false);
  }

  // Only three top-level media types are shown from now on.
  for(const id of ["newMediaType","qMediaType","editMediaType"]){
    const s=document.getElementById(id); if(!s) continue;
    s.innerHTML=MEDIA.map(([v,l])=>`<option value="${v}">${l}</option>`).join("");
    s.style.display="none";
  }

  // Retired category fields stay hidden as legacy data only.
  for(const id of ["newCategory","qCategory","editCategory"]){
    const el=document.getElementById(id); if(!el) continue;
    const label=el.closest("label"); if(label) label.style.display="none"; else el.style.display="none";
  }

  const style=document.createElement("style");
  style.textContent=`
    .struct-picker{margin:10px 0 4px}.struct-row{margin:9px 0}.struct-label{font-size:10px;color:var(--muted);margin-bottom:6px;font-weight:700}.struct-options{display:flex;gap:6px;flex-wrap:wrap}.struct-chip{border:1px solid var(--line);background:var(--panel);color:var(--muted);border-radius:999px;padding:7px 10px;font-size:11px}.struct-chip.on{border-color:var(--accent);color:#fff;box-shadow:0 0 0 1px var(--accent) inset}.filter-select{min-width:116px}.filter-wrap{display:flex;gap:6px;flex-wrap:wrap;width:100%}.runtime-line{font-size:9px;color:var(--muted);margin-top:2px}.runtime-input{width:100%}
    @media(max-width:560px){.struct-chip{padding:7px 9px}.filter-select{min-width:calc(50% - 3px);flex:1}.filter-wrap .search{min-width:100%}}
  `;
  document.head.appendChild(style);

  function chipRow(label,values,selected,multi=false){
    const arr=values.map(x=>Array.isArray(x)?x:[x,x]);
    const set=new Set(Array.isArray(selected)?selected:[selected]);
    return `<div class="struct-row"><div class="struct-label">${esc(label)}</div><div class="struct-options">${arr.map(([v,l])=>`<button type="button" class="struct-chip${set.has(v)?" on":""}" data-struct-value="${esc(v)}" data-multi="${multi?1:0}">${esc(l)}</button>`).join("")}</div></div>`;
  }
  function structuredHtml({media="movie",origin="ハリウッド",format="live",genres=[]}={}){
    return `<div class="struct-picker">${chipRow("種別",MEDIA,media,false)}${chipRow("制作区分",ORIGINS,origin,false)}${chipRow("形式",FORMATS,format,false)}${chipRow("ジャンル（複数選択可）",GENRES19,genres,true)}</div>`;
  }
  function bindStructured(wrap,initial,onChange){
    let cur={media:initial.media||"movie",origin:initial.origin||"ハリウッド",format:initial.format||"live",genres:[...(initial.genres||[])]};
    wrap.innerHTML=structuredHtml(cur);
    const rows=[...wrap.querySelectorAll('.struct-row')];
    rows.forEach((row,idx)=>row.querySelectorAll('.struct-chip').forEach(b=>b.onclick=()=>{
      const v=b.dataset.structValue, multi=b.dataset.multi==="1";
      if(multi){
        const s=new Set(cur.genres); s.has(v)?s.delete(v):s.add(v); cur.genres=[...s]; b.classList.toggle('on',s.has(v));
      }else{
        row.querySelectorAll('.struct-chip').forEach(x=>x.classList.remove('on')); b.classList.add('on');
        if(idx===0)cur.media=v; else if(idx===1)cur.origin=v; else if(idx===2)cur.format=v;
      }
      onChange?.({...cur,genres:[...cur.genres]});
    }));
    return cur;
  }

  let newStruct={media:"movie",origin:"ハリウッド",format:"live",genres:[]};
  let qStruct={media:"movie",origin:"ハリウッド",format:"live",genres:[]};
  const newWrap=document.getElementById("newGenrePicker"); if(newWrap) newStruct=bindStructured(newWrap,newStruct,v=>newStruct=v);
  const qWrap=document.getElementById("qGenrePicker"); if(qWrap) qStruct=bindStructured(qWrap,qStruct,v=>qStruct=v);

  // Runtime fields for add/edit.
  function addRuntimeField(anchor,id,label="上映時間（分）"){
    if(document.getElementById(id)||!anchor)return;
    const l=document.createElement("label"); l.className="media-field-label"; l.textContent=label;
    const input=document.createElement("input"); input.id=id; input.className="field runtime-input"; input.type="number"; input.min="1"; input.max="999"; input.step="1"; input.placeholder="例：136";
    l.appendChild(input); anchor.appendChild(l);
  }
  addRuntimeField(document.querySelector("#sheetBg .sheetgrid"),"editRuntime");
  addRuntimeField(document.querySelector("#addSheetBg .sheetgrid"),"qRuntime");
  if(!document.getElementById("newRuntime")){
    const fg=document.getElementById("newYear")?.closest(".formgrid");
    if(fg){const i=document.createElement("input");i.id="newRuntime";i.className="field";i.type="number";i.min="1";i.max="999";i.placeholder="上映時間（分）";fg.insertBefore(i,document.getElementById("newStar")||null);}
  }

  function editStructuredFor(f){return {media:mediaType19(f),origin:origin19(f),format:format19(f),genres:rawGenres(f).filter(g=>GENRES19.includes(g))};}
  const openSheet19=openSheet;
  openSheet=function(id){
    openSheet19(id); const f=filmById(id); if(!f)return;
    const wrap=document.getElementById("editGenrePicker");
    if(wrap) bindStructured(wrap,editStructuredFor(f),v=>{
      state.mediaTypeOverrides[f.id]=v.media;
      state.originOverrides[f.id]=v.origin;
      state.formatOverrides[f.id]=v.format;
      setGenres19(f.id,v.genres);
      save(); render();
    });
    const rt=document.getElementById("editRuntime"); if(rt)rt.value=runtime19(f)||"";
    const meta=document.getElementById("sheetMeta"); if(meta)meta.textContent=`${f.year||""} · ${mediaLabel19(f)} · ${origin19(f)} · ${formatLabel19(f)}${runtime19(f)?" · "+runtime19(f)+"分":""}`;
  };
  const editRt=document.getElementById("editRuntime"); if(editRt)editRt.onchange=()=>{const f=filmById(selectedId);if(!f)return;const n=parseInt(editRt.value,10);if(Number.isFinite(n)&&n>0)state.runtimeOverrides[f.id]=n;else delete state.runtimeOverrides[f.id];save();render();};

  function applyStructToFilm(f,s,rt){
    if(!f)return;
    state.mediaTypeOverrides[f.id]=s.media;
    state.originOverrides[f.id]=s.origin;
    state.formatOverrides[f.id]=s.format;
    setGenres19(f.id,s.genres);
    const n=parseInt(rt,10); if(Number.isFinite(n)&&n>0)state.runtimeOverrides[f.id]=n; else delete state.runtimeOverrides[f.id];
    save();
  }

  const addBtn=document.getElementById("addMovie"); if(addBtn)addBtn.onclick=()=>{
    const f=addFilm(document.getElementById("newTitle").value,document.getElementById("newYear").value,"",document.getElementById("newStar").value,document.getElementById("newScore").value,{originalTitle:document.getElementById("newOriginalTitle").value,englishTitle:document.getElementById("newEnglishTitle").value,mediaType:newStruct.media,genres:newStruct.genres});
    if(f){applyStructToFilm(f,newStruct,document.getElementById("newRuntime")?.value);["newTitle","newOriginalTitle","newEnglishTitle","newYear","newRuntime","newScore"].forEach(id=>{const e=document.getElementById(id);if(e)e.value=""});newStruct={media:"movie",origin:"ハリウッド",format:"live",genres:[]};if(newWrap)newStruct=bindStructured(newWrap,newStruct,v=>newStruct=v);toast("作品を追加しました");render();}
  };
  const qAdd=document.getElementById("qAdd"); if(qAdd)qAdd.onclick=()=>{
    const f=addFilm(document.getElementById("qTitle").value,document.getElementById("qYear").value,"",document.getElementById("qStar").value,document.getElementById("qScore").value,{originalTitle:document.getElementById("qOriginalTitle").value,englishTitle:document.getElementById("qEnglishTitle").value,tmdbId:selectedTmdbId,mediaType:qStruct.media,genres:qStruct.genres});
    if(f){applyStructToFilm(f,qStruct,document.getElementById("qRuntime")?.value);["qLookup","qTitle","qOriginalTitle","qEnglishTitle","qYear","qRuntime","qScore"].forEach(id=>{const e=document.getElementById(id);if(e)e.value=""});qStruct={media:"movie",origin:"ハリウッド",format:"live",genres:[]};if(qWrap)qStruct=bindStructured(qWrap,qStruct,v=>qStruct=v);selectedTmdbId=null;document.getElementById("addSheetBg").classList.remove("open");view.page="rank";save();render();document.getElementById("searchRank").value=displayTitle(f);renderRank();toast("追加しました。検索で表示中");}
  };

  // TMDB selection also fills runtime, production grouping and animation/live-action.
  const selectTmdb19=selectTmdb;
  selectTmdb=async function(id){
    await selectTmdb19(id);
    try{
      const d=await tmdbFetch("/movie/"+id,{language:"en-US"});
      const rt=document.getElementById("qRuntime"); if(rt&&d.runtime)rt.value=d.runtime;
      const countries=(d.production_countries||[]).map(x=>x.iso_3166_1), lang=String(d.original_language||"");
      let origin=countries.includes("JP")?"日本":((countries.includes("US")||lang==="en")?"ハリウッド":"その他外国語映画");
      const animation=(d.genres||[]).some(g=>g.name==="Animation");
      const tmdbMap={"Science Fiction":"SF","Action":"アクション","Mystery":"ミステリー","Thriller":"スリラー","Horror":"ホラー","Crime":"クライム","Drama":"ドラマ","Comedy":"コメディ","Romance":"恋愛","Music":"ミュージカル","War":"戦争","History":"歴史","Fantasy":"ファンタジー","Adventure":"アドベンチャー"};
      const gs=(d.genres||[]).map(g=>tmdbMap[g.name]).filter(Boolean);
      qStruct={...qStruct,origin,format:animation?"animation":"live",genres:[...new Set(gs)]}; if(qWrap)qStruct=bindStructured(qWrap,qStruct,v=>qStruct=v);
    }catch(_){ }
  };

  // Search includes structured filters + decade + runtime.
  function decadeOptions(){
    const ys=allFilms().map(f=>parseInt(f.year,10)).filter(Number.isFinite); if(!ys.length)return [];
    const lo=Math.floor(Math.min(...ys)/10)*10, hi=Math.floor(Math.max(...ys)/10)*10, out=[];
    for(let y=hi;y>=lo;y-=10)out.push(y); return out;
  }
  function selectHtml(id,label,options){return `<select class="field filter-select" id="${id}" aria-label="${esc(label)}"><option value="">${esc(label)}: すべて</option>${options.map(x=>Array.isArray(x)?`<option value="${esc(x[0])}">${esc(x[1])}</option>`:`<option value="${esc(x)}">${esc(x)}</option>`).join("")}</select>`;}
  function setupFilters(searchId,genreId,suffix){
    const search=document.getElementById(searchId), genre=document.getElementById(genreId); if(!search||!genre)return;
    genre.innerHTML='<option value="">ジャンル: すべて</option>'+GENRES19.map(g=>`<option value="${esc(g)}">${esc(g)}</option>`).join("");
    const tools=search.closest('.tools'); if(!tools)return; tools.classList.add('filter-wrap');
    tools.querySelectorAll('[data-v19-filter]').forEach(x=>x.remove());
    const box=document.createElement('span');box.setAttribute('data-v19-filter','1');box.style.display='contents';
    box.innerHTML=selectHtml('mediaFilter'+suffix,'種別',MEDIA)+selectHtml('originFilter'+suffix,'制作区分',ORIGINS)+selectHtml('formatFilter'+suffix,'形式',FORMATS)+selectHtml('decadeFilter'+suffix,'年代',decadeOptions().map(y=>[String(y),`${y}年代`]))+selectHtml('runtimeFilter'+suffix,'上映時間',[["lt90","90分未満"],["90-119","90〜119分"],["120-149","120〜149分"],["150plus","150分以上"],["unknown","不明"]]);
    genre.insertAdjacentElement('afterend',box);
  }
  setupFilters('searchRank','genreFilterRank','Rank');
  setupFilters('searchClassify','genreFilterClassify','Classify');

  function passesFilters(f,suffix){
    const val=id=>document.getElementById(id+suffix)?.value||"";
    const media=val('mediaFilter'),origin=val('originFilter'),format=val('formatFilter'),genre=document.getElementById('genreFilter'+suffix)?.value||"",dec=val('decadeFilter'),rtf=val('runtimeFilter');
    if(media&&mediaType19(f)!==media)return false;
    if(origin&&origin19(f)!==origin)return false;
    if(format&&format19(f)!==format)return false;
    if(genre&&!rawGenres(f).includes(genre))return false;
    if(dec){const y=parseInt(f.year,10);if(!Number.isFinite(y)||Math.floor(y/10)*10!==Number(dec))return false;}
    if(rtf){const r=runtime19(f);if(rtf==='unknown'){if(r!=null)return false;}else{if(r==null)return false;if(rtf==='lt90'&&!(r<90))return false;if(rtf==='90-119'&&!(r>=90&&r<=119))return false;if(rtf==='120-149'&&!(r>=120&&r<=149))return false;if(rtf==='150plus'&&!(r>=150))return false;}}
    return true;
  }
  function prune(rootSel,cardSel,sectionSel,suffix){
    const active=['mediaFilter','originFilter','formatFilter','decadeFilter','runtimeFilter'].some(id=>document.getElementById(id+suffix)?.value)||document.getElementById('genreFilter'+suffix)?.value;
    if(active){const films=filmLookupForRender();document.querySelectorAll(`${rootSel} ${cardSel}`).forEach(card=>{const f=films.get(decodeURIComponent(card.dataset.id||''));if(f&&!passesFilters(f,suffix))card.remove();});}
    document.querySelectorAll(`${rootSel} ${sectionSel}`).forEach(sec=>{if(!sec.querySelector(cardSel))sec.style.display='none';});
    if(rootSel==='#rankRoot')document.querySelectorAll('#rankRoot .score-bin').forEach(bin=>{if(!bin.querySelector('.rank-card'))bin.style.display='none';});
  }
  function annotateStructured(){
    const films=filmLookupForRender();
    document.querySelectorAll('.rank-card').forEach(card=>{
      const f=films.get(decodeURIComponent(card.dataset.id||''));if(!f)return;
      const meta=card.querySelector('.rank-meta');if(!meta)return;
      const pillNode=meta.querySelector('.media-pill'),pill=pillNode?.outerHTML||'',runtime=runtime19(f),genres=rawGenres(f);
      const text=String(f.year||'')+(runtime?` · ${runtime}分`:''),genreHtml=genres.length?`<div class="genre-line">${esc(genres.join('・'))}</div>`:'';
      const html=pill+esc(f.year||'')+(runtime?` · ${runtime}分`:"")+genreHtml;
      const textNode=pillNode?.nextSibling||meta.firstChild,line=meta.querySelector('.genre-line');
      if((!pillNode||pillNode===meta.firstChild)&&textNode?.nodeType===Node.TEXT_NODE&&
         (genres.length?line===textNode.nextSibling&&line?.nextSibling===null&&line.outerHTML===genreHtml:textNode.nextSibling===null)){
        if(textNode.nodeValue!==text)textNode.nodeValue=text;
        if(meta.innerHTML===html)return;
      }
      meta.innerHTML=html;
    });
  }

  const renderRank19=renderRank; renderRank=function(){renderRank19();prune('#rankRoot','.rank-card','.rank-star','Rank');annotateStructured();};
  const renderClassify19=renderClassify; renderClassify=function(){renderClassify19();prune('#classifyRoot','.card','.section','Classify');};
  for(const suffix of ['Rank','Classify'])for(const p of ['mediaFilter','originFilter','formatFilter','decadeFilter','runtimeFilter']){const e=document.getElementById(p+suffix);if(e)e.onchange=suffix==='Rank'?renderRank:renderClassify;}
  const gr=document.getElementById('genreFilterRank');if(gr)gr.onchange=renderRank;const gc=document.getElementById('genreFilterClassify');if(gc)gc.onchange=renderClassify;

  match=function(f,q){return window.Movie30SearchQueries.structuredMatch(f,q,{titleInfo,mediaLabel19,origin19,formatLabel19,rawGenres,runtime19})};

  // Prefer same-origin cached RSS generated by GitHub Actions; browser proxies are only fallback now.
  const oldFetchLbRss19=fetchLbRss;
  fetchLbRss=async function(username){
    if(String(username).toLowerCase()==='gjbkic'){
      try{const r=await fetch('./letterboxd-gjbkic.xml?v='+Date.now(),{cache:'no-store'});if(r.ok){const t=await r.text();if(/<(?:rss|item)[\s>]/i.test(t))return t;}}catch(_){ }
    }
    return oldFetchLbRss19(username);
  };
  try{if(!localStorage.getItem('movie30_v19_lb_reset')){localStorage.removeItem('movie30_lb_last_success_v2');localStorage.setItem('movie30_v19_lb_reset','1');}}catch(_){ }

  // CSV uses the structured fields and no retired category.
  const csvBtn=document.getElementById('downloadCsv');if(csvBtn)csvBtn.onclick=()=>{const rows=exportRows(),head=['邦題／表示名','原題','英題','年','種別','制作区分','形式','ジャンル','上映時間(分)','星','星内','点数','追加映画','TMDB ID'];const csv=[head,...rows.map((x,i)=>{const f=allFilms()[i];return [x.title,x.original_title,x.english_title,x.year,mediaLabel19(f),origin19(f),formatLabel19(f),rawGenres(f).join('|'),runtime19(f)||'',x.star,x.tier,x.score,x.added,x.tmdb_id]})].map(r=>r.map(csvCell).join(',')).join('\r\n');download('movie30_scores_v19.csv','\ufeff'+csv,'text/csv;charset=utf-8');};

  render();
})();
;
// Feature module 7
(() => {
  const AUTO_LINE = document.getElementById('lbAutoSync')?.closest('.checkline');
  const autoBox = document.getElementById('lbAutoSync');
  if (autoBox) {
    autoBox.checked = false;
    autoBox.disabled = true;
  }
  if (AUTO_LINE) AUTO_LINE.style.display = 'none';
  try {
    const st = getLbSettings();
    saveLbSettings({ username: (document.getElementById('lbUsername')?.value || st.username || 'gjbkic').trim(), auto: false });
  } catch (_) {}

  let backgroundRss=null;
  window.__movie30CancelBackgroundRss=()=>backgroundRss?.abort();

  function sliceRss(text) {
    const s = String(text || '');
    const start = s.search(/<rss\b/i);
    const end = s.toLowerCase().lastIndexOf('</rss>');
    return start >= 0 && end >= 0 && end > start ? s.slice(start, end + 6) : '';
  }

  function decodeHtmlEntities(text) {
    try {
      const ta = document.createElement('textarea');
      ta.innerHTML = text;
      return ta.value;
    } catch (_) { return text; }
  }

  function extractRss(text) {
    let rss = sliceRss(text);
    if (rss) return rss;
    const decoded = decodeHtmlEntities(String(text || ''));
    rss = sliceRss(decoded);
    if (rss) return rss;
    try {
      const doc = new DOMParser().parseFromString(String(text || ''), 'text/html');
      rss = sliceRss(doc.body?.textContent || '');
      if (rss) return rss;
    } catch (_) {}
    return '';
  }

  function escXml(v) {
    return String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
  }

  function starsToRating(stars) {
    const s = String(stars || '');
    const whole = (s.match(/★/g) || []).length;
    const half = s.includes('½') ? 0.5 : 0;
    const n = whole + half;
    return n > 0 ? n : null;
  }

  function rss2JsonToXml(data) {
    if (!data || data.status !== 'ok' || !Array.isArray(data.items)) throw new Error('RSS変換結果が不正です');
    const items = [];
    for (const x of data.items) {
      const title = String(x.title || '').trim();
      const m = title.match(/^(.*),\s*(\d{4})\s*-\s*(★{0,5}(?:½)?|½)\s*$/u);
      if (!m) continue;
      const rating = starsToRating(m[3]);
      if (!rating) continue;
      items.push(`<item><filmTitle>${escXml(m[1].trim())}</filmTitle><filmYear>${escXml(m[2])}</filmYear><memberRating>${rating}</memberRating><link>${escXml(x.link || '')}</link></item>`);
    }
    if (!items.length) throw new Error('最新ログを解析できませんでした');
    return `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel>${items.join('')}</channel></rss>`;
  }

  async function fetchViaJina(url) {
    const endpoint = 'https://r.jina.ai/' + url;
    const {response:r,text} = await window.Movie30LbTransport.read(endpoint, {
      signal:backgroundRss?.signal,
      cache: 'no-store',
      headers: {
        'Accept': 'text/plain,text/html,*/*',
        'X-No-Cache': 'true',
        'X-Cache-Tolerance': '0',
        'X-Respond-With': 'html'
      }
    }, 4500);
    if (!r.ok) throw new Error(`Jina HTTP ${r.status}`);
    const xml = extractRss(text);
    if (!xml) throw new Error('JinaからRSS本文を取り出せませんでした');
    return xml;
  }

  async function fetchViaRss2Json(url) {
    const endpoint = 'https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(url) + '&_=' + Date.now();
    const {response:r,text}=await window.Movie30LbTransport.read(endpoint,{signal:backgroundRss?.signal,cache:'no-store',headers:{Accept:'application/json'}},3500);
    if (!r.ok) throw new Error(`rss2json HTTP ${r.status}`);
    return rss2JsonToXml(JSON.parse(text));
  }

  async function fetchCachedSnapshot(username) {
    if (String(username).toLowerCase() !== 'gjbkic') throw new Error('保存済みRSSなし');
    const {response:r,text}=await window.Movie30LbTransport.read('./letterboxd-gjbkic.xml?v='+Date.now(),{signal:backgroundRss?.signal,cache:'no-store'},3500);
    if (!r.ok) throw new Error(`保存済みRSS HTTP ${r.status}`);
    if (!/<(?:rss|item)[\s>]/i.test(text)) throw new Error('保存済みRSS形式エラー');
    return text;
  }

  fetchLbRss = async function(username) {
    const clean = String(username || 'gjbkic').trim() || 'gjbkic';
    const url = `https://letterboxd.com/${encodeURIComponent(clean)}/rss/`;
    const errors = [];
    window.__movie30LbFetchSource = '';

    const controller=backgroundRss=new AbortController();
    try{
      for(const [source,read,arg] of [['fresh-jina',fetchViaJina,url],['fresh-rss2json',fetchViaRss2Json,url],['cached',fetchCachedSnapshot,clean]]){
        try{
          const xml=await read(arg);
          if(controller.signal.aborted)throw new DOMException('手動同期を優先します','AbortError');
          window.__movie30LbFetchSource=source;
          return xml;
        }catch(e){
          if(controller.signal.aborted)throw e;
          errors.push(source+' '+(e?.message||String(e)));
        }
      }
    }finally{if(backgroundRss===controller)backgroundRss=null}

    throw new Error('最新RSSを取得できませんでした：' + errors.join(' / '));
  };

  const previousSync = syncLetterboxd;
  syncLetterboxd = async function(silent = false) {
    if (silent) return;
    const btn = document.getElementById('syncLetterboxd');
    const oldText = btn?.textContent || '今すぐ同期';
    if (btn) { btn.disabled = true; btn.textContent = '最新を取得中…'; }
    setLbStatus('Letterboxdの最新ログをその場で取得しています…');
    try {
      await previousSync(false);
      const status = document.getElementById('lbStatus');
      if (status && !status.classList.contains('bad')) {
        const src = window.__movie30LbFetchSource;
        if (src === 'cached') {
          status.textContent += '（最新取得に失敗したため、最後に保存したRSSを使用）';
          status.classList.remove('ok');
        } else if (src) {
          status.textContent += ' · 最新ログ取得済み';
        }
      }
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = oldText; }
    }
  };

  const syncBtn = document.getElementById('syncLetterboxd');
  if (syncBtn) syncBtn.onclick = () => syncLetterboxd(false);

  const panel = syncBtn?.closest('.panel');
  if (panel) {
    const tip = panel.querySelector('.tip');
    if (tip) tip.textContent = '「今すぐ同期」を押した時だけ、Letterboxdの最新ログを取得します。定期取得はしません。Letterboxdで記録した直後に押せば、その場で取り込めます。';
  }
})();
;
// Feature module 8
(() => {
  const VALID_MEDIA = new Set(['movie','documentary','other']);
  const VALID_ORIGIN = new Set(['邦画','ハリウッド','その他外国語映画']);
  const VALID_FORMAT = new Set(['live','animation','hybrid']);
  const TMDB_GENRE_MAP = {
    'Science Fiction':'SF','Action':'アクション','Mystery':'ミステリー','Thriller':'スリラー',
    'Horror':'ホラー','Crime':'クライム','Drama':'ドラマ','Comedy':'コメディ','Romance':'恋愛',
    'Music':'ミュージカル','War':'戦争','History':'歴史','Fantasy':'ファンタジー','Adventure':'アドベンチャー'
  };

  state.mediaTypeOverrides = state.mediaTypeOverrides || {};
  state.originOverrides = state.originOverrides || {};
  state.formatOverrides = state.formatOverrides || {};
  state.genreOverrides = state.genreOverrides || {};
  state.runtimeOverrides = state.runtimeOverrides || {};

  function titleBlob(f){
    const x=titleInfo(f);
    return [displayTitle(f),x.title,x.originalTitle,x.englishTitle,f.lbTitle||''].filter(Boolean).join(' ');
  }
  function isHybridTitle(fOrTitle){
    const s=typeof fOrTitle==='string'?fOrTitle:titleBlob(fOrTitle);
    return /(?:kill\s*bill\s*(?::|-)?\s*(?:vol\.?\s*)?1\b|キル[・\s]?ビル\s*(?:vol\.?\s*)?1\b)/i.test(s);
  }
  function isIwoJima(f){ return /(?:硫黄島からの手紙|letters\s+from\s+iwo\s+jima)/i.test(titleBlob(f)); }
  function formatValue(f){
    const v=state.formatOverrides[f.id];
    if(VALID_FORMAT.has(v)) return v;
    return 'live';
  }
  function formatMatches(f,wanted){
    const v=formatValue(f);
    return !wanted || v===wanted || v==='hybrid';
  }
  function formatLabel(f){const v=formatValue(f);return v==='animation'?'アニメ':v==='hybrid'?'実写・アニメ':'実写';}
  function mediaLabel(f){const v=state.mediaTypeOverrides[f.id]||'movie';return v==='documentary'?'ドキュメンタリー':v==='other'?'その他':'映画';}
  function originValue(f){const v=state.originOverrides[f.id];return VALID_ORIGIN.has(v)?v:'ハリウッド';}
  function runtimeValue(f){const n=Number(state.runtimeOverrides[f.id]??f.runtime);return Number.isFinite(n)&&n>0?n:null;}

  function inferExisting(){
    for(const f of allFilms()){
      let mt=state.mediaTypeOverrides[f.id];
      if(mt==='series') mt='other';
      if(!VALID_MEDIA.has(mt)){
        const b=titleBlob(f);
        if(/(?:lecture\s*series|講座|making\s+of|メイキング)/i.test(b)) mt='other';
        else if(/(?:miss\s+americana)/i.test(b)) mt='documentary';
        else mt='movie';
      }
      if(mt==='movie') delete state.mediaTypeOverrides[f.id]; else state.mediaTypeOverrides[f.id]=mt;

      if(isIwoJima(f)) state.originOverrides[f.id]='ハリウッド';
      else if(!VALID_ORIGIN.has(state.originOverrides[f.id])){
        const x=titleInfo(f),orig=String(x.originalTitle||''),cat=String(filmCategory(f)||'');
        if(cat==='邦画'||cat.includes('ジブリ')||cat.includes('コナン')||/[\u3040-\u30ff]/.test(orig)) state.originOverrides[f.id]='邦画';
        else if(/[\uac00-\ud7af\u0400-\u04ff\u0600-\u06ff\u0e00-\u0e7f]/.test(orig)) state.originOverrides[f.id]='その他外国語映画';
        else state.originOverrides[f.id]='ハリウッド';
      }

      if(isHybridTitle(f)) state.formatOverrides[f.id]='hybrid';
      else if(!VALID_FORMAT.has(state.formatOverrides[f.id])){
        const cat=String(filmCategory(f)||''),gs=state.genreOverrides[f.id]||[];
        state.formatOverrides[f.id]=(cat.includes('アニメ')||cat.includes('ジブリ')||cat.includes('コナン')||gs.includes('アニメ'))?'animation':'live';
      }
    }
    save(false);
  }
  inferExisting();

  function classifyTmdbDetail(d, fallbackTitle=''){
    const countries=(d.production_countries||[]).map(x=>x.iso_3166_1);
    const lang=String(d.original_language||'');
    // Production takes priority over language: US production = Hollywood, including Japanese-language US films.
    const origin=countries.includes('US')?'ハリウッド':(countries.includes('JP')?'邦画':(lang==='en'?'ハリウッド':'その他外国語映画'));
    const names=(d.genres||[]).map(g=>g.name);
    const documentary=names.includes('Documentary');
    const animation=names.includes('Animation');
    const hybrid=isHybridTitle(String(d.title||d.name||fallbackTitle));
    const genres=[...new Set(names.map(n=>TMDB_GENRE_MAP[n]).filter(Boolean))];
    const runtime=Number(d.runtime||(Array.isArray(d.episode_run_time)?d.episode_run_time[0]:null))||null;
    return {origin,media:documentary?'documentary':'movie',format:hybrid?'hybrid':(animation?'animation':'live'),genres,runtime};
  }

  // TMDB quick-add: automatically select type/origin/format. Existing v19 handlers are triggered by clicking their chips.
  function clickStruct(wrap,rowIndex,value){
    if(!wrap)return;
    const row=wrap.querySelectorAll('.struct-row')[rowIndex]; if(!row)return;
    const b=[...row.querySelectorAll('.struct-chip')].find(x=>x.dataset.structValue===value);
    if(b&&!b.classList.contains('on')) b.click();
  }
  const selectTmdb21=selectTmdb;
  selectTmdb=async function(id){
    await selectTmdb21(id);
    try{
      const d=await tmdbFetch('/movie/'+id,{language:'en-US'});
      const c=classifyTmdbDetail(d,document.getElementById('qTitle')?.value||'');
      const wrap=document.getElementById('qGenrePicker');
      clickStruct(wrap,0,c.media);
      clickStruct(wrap,1,c.origin);
      clickStruct(wrap,2,c.format==='animation'?'animation':'live');
      if(wrap)wrap.dataset.autoHybrid=c.format==='hybrid'?'1':'';
    }catch(_){ }
  };

  // Preserve the hybrid exception after the v19 add handler has applied its normal single-format value.
  function wrapAddButton(id,titleId,yearId){
    const b=document.getElementById(id); if(!b||!b.onclick)return;
    const old=b.onclick;
    b.onclick=(e)=>{
      const title=document.getElementById(titleId)?.value||'';
      const year=document.getElementById(yearId)?.value||'';
      const hybrid=isHybridTitle(title)||(id==='qAdd'&&document.getElementById('qGenrePicker')?.dataset.autoHybrid==='1');
      old.call(b,e);
      if(hybrid){
        const candidates=allFilms().filter(f=>String(f.year||'')===String(year||f.year||'')&&normKey(displayTitle(f))===normKey(title));
        const f=candidates[candidates.length-1]||state.customFilms[state.customFilms.length-1];
        if(f){state.formatOverrides[f.id]='hybrid';save();render();}
      }
    };
  }
  wrapAddButton('qAdd','qTitle','qYear');
  wrapAddButton('addMovie','newTitle','newYear');

  // Letterboxd RSS may contain either a movieId or tvId. Use TMDB details to auto-classify newly imported items.
  parseLbRss=function(xml){
    const doc=new DOMParser().parseFromString(xml,'application/xml');
    if(doc.querySelector('parsererror'))throw new Error('Letterboxd RSSを解析できませんでした');
    return [...doc.querySelectorAll('item')].map(it=>{
      const movieId=childTextByLocal(it,'movieId'),tvId=childTextByLocal(it,'tvId');
      return {title:childTextByLocal(it,'filmTitle'),year:childTextByLocal(it,'filmYear'),rating:childTextByLocal(it,'memberRating'),tmdbId:movieId||tvId,tmdbType:tvId?'tv':'movie',watchedDate:childTextByLocal(it,'watchedDate'),link:childTextByLocal(it,'link')};
    }).filter(x=>x.title&&x.year);
  };

  const enrich21=enrichFromTmdb;
  enrichFromTmdb=async function(meta){
    let out=await enrich21(meta);
    if(!meta.tmdbId||!getTmdbCredential())return out;
    try{
      const type=meta.tmdbType==='tv'?'tv':'movie';
      const d=await tmdbFetch('/'+type+'/'+meta.tmdbId,{language:'en-US'});
      const c=classifyTmdbDetail(d,meta.title);
      if(type==='tv')c.media='other';
      out={...out,_autoClass:c,tmdbType:type};
    }catch(_){ }
    return out;
  };
  const addLb21=addLbFilm;
  addLbFilm=function(meta){
    const f=addLb21(meta); if(!f)return f;
    const c=meta._autoClass;
    if(c){
      if(c.media==='movie')delete state.mediaTypeOverrides[f.id];else state.mediaTypeOverrides[f.id]=c.media;
      state.originOverrides[f.id]=c.origin;
      if(state.formatOverrides[f.id]!=='hybrid')state.formatOverrides[f.id]=c.format;
      state.genreOverrides[f.id]=c.genres;
      if(c.runtime)state.runtimeOverrides[f.id]=c.runtime;
    }
    if(isHybridTitle(f))state.formatOverrides[f.id]='hybrid';
    save();
    return f;
  };

  // Edit sheet: format is normally exclusive, but hybrid works as a genuine two-value selection.
  function bindHybridFormatEditor(f){
    const wrap=document.getElementById('editGenrePicker'); if(!wrap)return;
    const row=wrap.querySelectorAll('.struct-row')[2]; if(!row)return;
    let selected=new Set(formatValue(f)==='hybrid'?['live','animation']:[formatValue(f)]);
    function paint(){row.querySelectorAll('.struct-chip').forEach(b=>b.classList.toggle('on',selected.has(b.dataset.structValue)));}
    paint();
    row.querySelectorAll('.struct-chip').forEach(b=>b.onclick=()=>{
      const v=b.dataset.structValue;
      if(selected.has(v)){if(selected.size>1)selected.delete(v);}else selected.add(v);
      state.formatOverrides[f.id]=selected.size>1?'hybrid':[...selected][0];
      paint();save();render();updateSheetMeta(f);
    });
  }
  function updateSheetMeta(f){
    const el=document.getElementById('sheetMeta');if(!el)return;
    const rt=runtimeValue(f);
    el.textContent=`${f.year||''} · ${mediaLabel(f)} · ${originValue(f)} · ${formatLabel(f)}${rt?' · '+rt+'分':''}`;
  }
  const open21=openSheet;
  openSheet=function(id){open21(id);const f=filmById(id);if(f){bindHybridFormatEditor(f);updateSheetMeta(f);}};

  // v19's format filter is single-valued. Temporarily bypass it, then apply hybrid-aware matching.
  function applyFormatFilter(root,cardSel,sectionSel,suffix){
    const wanted=document.getElementById('formatFilter'+suffix)?.value||''; if(!wanted)return;
    document.querySelectorAll(`${root} ${cardSel}`).forEach(card=>{
      const f=filmById(decodeURIComponent(card.dataset.id||'')); if(f&&!formatMatches(f,wanted))card.remove();
    });
    document.querySelectorAll(`${root} ${sectionSel}`).forEach(sec=>{if(!sec.querySelector(cardSel))sec.style.display='none';});
    if(suffix==='Rank')document.querySelectorAll(`${root} .score-bin`).forEach(bin=>{if(!bin.querySelector(cardSel))bin.style.display='none';});
  }
  const renderRank21=renderRank;
  renderRank=function(){
    const s=document.getElementById('formatFilterRank'),v=s?.value||''; if(s&&v)s.value='';
    renderRank21(); if(s)s.value=v; applyFormatFilter('#rankRoot','.rank-card','.rank-star','Rank');
  };
  const renderClassify21=renderClassify;
  renderClassify=function(){
    const s=document.getElementById('formatFilterClassify'),v=s?.value||''; if(s&&v)s.value='';
    renderClassify21(); if(s)s.value=v; applyFormatFilter('#classifyRoot','.card','.section','Classify');
  };
  const fr=document.getElementById('formatFilterRank');if(fr)fr.onchange=renderRank;
  const fc=document.getElementById('formatFilterClassify');if(fc)fc.onchange=renderClassify;

  const match21=match;
  match=function(f,q){if(match21(f,q))return true;if(!q)return true;return window.Movie30SearchQueries.taxonomyLabel(q,formatLabel(f));};

  render();
})();
;
// Feature module 9
(() => {
  // v22: exact-score comparison workflow, faster rank navigation and continuous drag auto-scroll.
  const style = document.createElement('style');
  style.textContent = `
    .tabs{grid-template-columns:repeat(3,1fr)!important}
    .star-jump{position:sticky;z-index:24;display:flex;gap:5px;overflow-x:auto;-webkit-overflow-scrolling:touch;padding:7px 3px;margin:5px 0 8px;background:rgba(7,9,12,.96);backdrop-filter:blur(12px);border-bottom:1px solid rgba(255,255,255,.06);scrollbar-width:none}
    .star-jump::-webkit-scrollbar{display:none}.star-jump button{flex:0 0 auto;border:1px solid var(--line);background:#10151c;color:#d4dbe4;border-radius:999px;padding:6px 9px;font-size:10px;font-weight:800}.star-jump button.unrated{border-color:#8d7130;color:#ffe08a}.star-jump button:disabled{opacity:.3}
    .rank-star,.uns-panel{scroll-margin-top:150px}
    .compare-bg{display:none;position:fixed;inset:0;background:rgba(0,0,0,.72);z-index:200;align-items:flex-end;justify-content:center;touch-action:none;overscroll-behavior:contain}.compare-bg.open{display:flex}.compare-sheet{width:min(760px,100%);max-height:94vh;max-height:94dvh;overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;background:#10151c;border:1px solid #2a323d;border-radius:20px 20px 0 0;padding:12px 10px calc(16px + env(safe-area-inset-bottom))}.compare-head{position:sticky;top:-12px;z-index:2;background:#10151c;padding:6px 2px 10px;border-bottom:1px solid var(--line)}.compare-title{font-size:18px;font-weight:900}.compare-sub{font-size:10px;color:var(--muted);line-height:1.45;margin-top:4px}.compare-nav{display:flex;gap:6px;margin-top:8px}.compare-nav .btn{flex:1}.compare-score{margin-top:10px;border:1px solid var(--line);border-radius:12px;overflow:hidden;background:#0b0f14}.compare-score-head{display:flex;justify-content:space-between;align-items:center;padding:8px 10px;background:#121923;border-bottom:1px solid var(--line)}.compare-score-head strong{font-size:18px}.compare-score-head small{font-size:9px;color:var(--muted)}.compare-film{padding:8px 10px;border-top:1px solid rgba(255,255,255,.055)}.compare-film:first-of-type{border-top:0}.compare-film strong{font-size:11.5px}.compare-film small{display:block;font-size:9px;color:var(--muted);margin-top:2px}.compare-slot{width:100%;border:0;border-top:1px dashed #35513f;border-bottom:1px dashed #35513f;background:rgba(67,209,125,.06);color:#a9e8bd;padding:7px 8px;font-size:10px;font-weight:800}.compare-slot:active{background:rgba(67,209,125,.16)}.compare-empty{font-size:10px;color:var(--muted);padding:9px 10px}.compare-close{width:100%;margin-top:12px}.just-placed{animation:placedFlash 2.4s ease-out}@keyframes placedFlash{0%,30%{outline:3px solid var(--accent);box-shadow:0 0 0 5px rgba(67,209,125,.18)}100%{outline:0 solid transparent;box-shadow:none}}
    .uns-card{cursor:pointer}.uns-head small{color:#d8b45c!important}
    @media(max-width:560px){.star-jump button{padding:6px 8px}.compare-sheet{padding-left:7px;padding-right:7px}.compare-title{font-size:17px}}
  `;
  document.head.appendChild(style);

  // Retire the old high/mid/low workflow visually; keep legacy state for backward compatibility.
  const classifyTab = document.querySelector('.tab[data-page="classify"]');
  if (classifyTab) classifyTab.style.display = 'none';
  const classifyPage = document.getElementById('page-classify');
  if (classifyPage) classifyPage.style.display = 'none';
  if (view.page === 'classify') view.page = 'rank';
  const choiceGrid = document.querySelector('#sheetBg .choicegrid');
  if (choiceGrid) choiceGrid.style.display = 'none';
  document.querySelectorAll('#page-data .panel h2').forEach(h => {
    if (h.textContent.includes('星内の上・中・下')) h.closest('.panel')?.classList.add('hidden');
  });

  // A blank exact score means "unrated / pending comparison" from now on.
  const addFilmV21 = addFilm;
  addFilm = function(title, year, category, star, score, meta = {}) {
    const blank = score === '' || score == null;
    return addFilmV21(title, year, category, star, score, blank ? {...meta, keepUnscored:true} : meta);
  };

  // Comparison overlay.
  const compareBg = document.createElement('div');
  compareBg.id = 'compareBg';
  compareBg.className = 'compare-bg';
  compareBg.innerHTML = `<div class="compare-sheet"><div class="compare-head"><div class="compare-title" id="compareTitle"></div><div class="compare-sub" id="compareSub"></div><div class="compare-nav"><button class="btn" id="compareUp">もっと上を見る</button><button class="btn" id="compareDown">もっと下を見る</button></div></div><div id="compareBody"></div><button class="btn compare-close" id="compareClose">閉じる</button></div>`;
  document.body.appendChild(compareBg);
  let compareCtx = null;
  let compareScrollLock = null;
  function lockCompareScroll() {
    if (compareScrollLock) return;
    const body = document.body, html = document.documentElement;
    const y = window.scrollY;
    compareScrollLock = {y, body: {position:body.style.position, top:body.style.top, left:body.style.left, right:body.style.right, width:body.style.width}, overflow:html.style.overflow, behavior:html.style.scrollBehavior};
    html.style.overflow = 'hidden';
    html.style.scrollBehavior = 'auto';
    Object.assign(body.style,{position:'fixed',top:`-${y}px`,left:'0',right:'0',width:'100%'});
  }
  function unlockCompareScroll() {
    if (!compareScrollLock) return;
    const {y, body:prior, overflow, behavior} = compareScrollLock;
    compareScrollLock = null;
    Object.assign(document.body.style,prior);
    document.documentElement.style.overflow = overflow;
    window.scrollTo(0,y);
    document.documentElement.style.scrollBehavior = behavior;
  }
  compareBg.addEventListener('touchmove',event=>{if(event.target===compareBg&&event.cancelable)event.preventDefault();},{passive:false});

  function starBounds(star) {
    const s = Number(star);
    const r = STAR_RANGES[sk(s)];
    if (r && Number.isFinite(r[0]) && Number.isFinite(r[1])) return [Number(r[0]), Number(r[1])];
    const map = state.scoreMap?.[sk(s)] || DEFAULT_MAP?.[sk(s)] || {low:0,mid:50,high:100};
    return [Number(map.low ?? 0), Number(map.high ?? 100)];
  }
  function suggestedScore(f) {
    const existing = effectiveScore(f);
    if (existing != null && Number.isFinite(Number(existing))) return Number(existing);
    const [lo, hi] = starBounds(filmStar(f));
    return Math.max(0, Math.min(100, Math.round((lo + hi) / 2)));
  }
  function orderedAtScore(score, exceptId) {
    const arr = allFilms().filter(f => f.id !== exceptId && Number(effectiveScore(f)) === Number(score));
    return rankSorted(arr, Number(score));
  }
  function scoreBlock(score, candidateId) {
    const films = orderedAtScore(score, candidateId);
    const rows = [];
    for (let i = 0; i <= films.length; i++) {
      let label = films.length ? (i === 0 ? 'ここに入れる（この点数の先頭）' : i === films.length ? 'ここに入れる（この点数の末尾）' : 'ここに入れる') : 'この点数に入れる';
      rows.push(`<button class="compare-slot" type="button" data-score="${score}" data-index="${i}">${label}</button>`);
      if (i < films.length) {
        const x = films[i];
        rows.push(`<div class="compare-film"><strong>${esc(displayTitle(x))}</strong><small>${esc(x.year||'')} · ${Number(score)}点</small></div>`);
      }
    }
    return `<section class="compare-score"><div class="compare-score-head"><strong>${score}点</strong><small>${films.length}本</small></div>${rows.join('')}</section>`;
  }
  function renderCompare() {
    if (!compareCtx) return;
    const f = filmById(compareCtx.id); if (!f) return;
    const hi = Math.min(100, compareCtx.center + 3), lo = Math.max(0, compareCtx.center - 3);
    document.getElementById('compareTitle').textContent = displayTitle(f);
    document.getElementById('compareSub').textContent = `★${filmStar(f)}を目安に${lo}〜${hi}点を表示中。既存作品と比べて、入れたい位置の「ここに入れる」を押すと点数と同点内順位を同時に確定します。`;
    const blocks = [];
    for (let s = hi; s >= lo; s--) blocks.push(scoreBlock(s, f.id));
    const body = document.getElementById('compareBody');
    body.innerHTML = blocks.join('');
    body.querySelectorAll('.compare-slot').forEach(b => b.onclick = () => placeCompared(f.id, Number(b.dataset.score), Number(b.dataset.index)));
    document.getElementById('compareUp').disabled = hi >= 100;
    document.getElementById('compareDown').disabled = lo <= 0;
  }
  function openCompare(id) {
    const f = filmById(id); if (!f) return;
    compareCtx = {id, center:suggestedScore(f)};
    renderCompare();
    lockCompareScroll();
    compareBg.classList.add('open');
    compareBg.querySelector('.compare-sheet').scrollTop = 0;
  }
  function closeCompare() { compareBg.classList.remove('open'); compareCtx = null; unlockCompareScroll(); }
  function placeCompared(id, score, index) {
    const f = filmById(id); if (!f) return;
    for (const k of Object.keys(state.rankOrder || {})) state.rankOrder[k] = (state.rankOrder[k] || []).filter(x => x !== id);
    state.exactScores[id] = score;
    const st = scoreToStar(score);
    state.starOverrides[id] = st;
    state.assignments[id] = nearestTier(st, score); // legacy-only compatibility
    const ids = orderedAtScore(score, id).map(x => x.id);
    ids.splice(Math.max(0, Math.min(ids.length, index)), 0, id);
    state.rankOrder[String(score)] = ids;
    save();
    closeCompare();
    view.page = 'rank';
    save();
    render();
    setTimeout(() => focusRankCard(id), 80);
    toast(`${score}点に確定しました`);
  }
  function focusRankCard(id) {
    let card = document.querySelector(`.rank-card[data-id="${encodeURIComponent(id)}"]`);
    if (!card) {
      // Filters can hide the just-rated film. Clear only ranking filters so it can be found.
      const search = document.getElementById('searchRank'); if (search) search.value = '';
      for (const p of ['genreFilterRank','mediaFilterRank','originFilterRank','formatFilterRank','decadeFilterRank','runtimeFilterRank']) { const e=document.getElementById(p); if(e)e.value=''; }
      renderRank();
      card = document.querySelector(`.rank-card[data-id="${encodeURIComponent(id)}"]`);
    }
    if (!card) return;
    card.scrollIntoView({behavior:'smooth', block:'center'});
    card.classList.add('just-placed');
    setTimeout(() => card?.classList.remove('just-placed'), 2600);
  }
  document.getElementById('compareClose').onclick = closeCompare;
  compareBg.onclick = e => { if (e.target === compareBg) closeCompare(); };
  document.getElementById('compareUp').onclick = () => { if(compareCtx){ compareCtx.center=Math.min(100,compareCtx.center+6); renderCompare(); } };
  document.getElementById('compareDown').onclick = () => { if(compareCtx){ compareCtx.center=Math.max(0,compareCtx.center-6); renderCompare(); } };

  // Editing an already-scored film can also jump straight into comparison mode.
  const sheetTools = document.querySelector('#sheetBg .tools');
  if (sheetTools && !document.getElementById('compareCurrent')) {
    const b = document.createElement('button'); b.id='compareCurrent'; b.className='btn'; b.type='button'; b.textContent='他作品と比較して位置調整';
    sheetTools.insertBefore(b, sheetTools.firstChild);
    b.onclick = () => { const id=selectedId; closeSheet(); if(id)openCompare(id); };
  }

  // Star table-of-contents for quick jumps.
  const rankRoot = document.getElementById('rankRoot');
  let jumpBar = document.getElementById('starJumpBar');
  if (!jumpBar && rankRoot) {
    jumpBar = document.createElement('nav'); jumpBar.id='starJumpBar'; jumpBar.className='star-jump'; rankRoot.insertAdjacentElement('beforebegin', jumpBar);
  }
  function compactStar(s) { return s === .5 ? '½' : (Number.isInteger(s) ? `${s}★` : `${Math.floor(s)}½★`); }
  function findStarSection(star) {
    const label = stars(star);
    return [...document.querySelectorAll('#rankRoot .rank-star')].find(sec => sec.querySelector('.rank-star-head strong')?.textContent?.trim() === label) || null;
  }
  function renderJumpBar() {
    if (!jumpBar) return;
    const uns = document.querySelector('#rankRoot .uns-panel');
    jumpBar.innerHTML = `${uns?'<button type="button" class="unrated" data-jump-uns="1">未確定</button>':''}` + STAR_ORDER.map(s => `<button type="button" data-jump-star="${s}">${compactStar(s)}</button>`).join('');
    jumpBar.querySelectorAll('[data-jump-star]').forEach(b => {
      const star=Number(b.dataset.jumpStar), target=findStarSection(star); b.disabled=!target;
      b.onclick=()=>{const t=findStarSection(star);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});};
    });
    const ub=jumpBar.querySelector('[data-jump-uns]'); if(ub)ub.onclick=()=>document.querySelector('#rankRoot .uns-panel')?.scrollIntoView({behavior:'smooth',block:'start'});
    // The later sticky-stack layout owns this offset. Avoid a synchronous layout
    // read after rebuilding every rank card; keep the initial legacy fallback.
    if(!window.__movie30StickyStack97&&!jumpBar.style.top){
      const h=document.querySelector('.top')?.getBoundingClientRect().height||96;
      jumpBar.style.top=`${Math.round(h)}px`;
    }
  }
  window.addEventListener('resize',()=>{if(jumpBar&&!window.__movie30StickyStack97){const h=document.querySelector('.top')?.getBoundingClientRect().height||96;jumpBar.style.top=`${Math.round(h)}px`;}});

  // Continuous drag auto-scroll. Holding near the top/bottom keeps moving the page even without more pointer events.
  let dragPoint = null, dragRaf = 0;
  function nearestScoreList(x,y) {
    if (dragCtx?.ghost) dragCtx.ghost.style.display='none';
    const el=document.elementFromPoint(x,y);
    if (dragCtx?.ghost) dragCtx.ghost.style.display='';
    const direct=el?.closest?.('.score-list'); if(direct&&direct.offsetParent!==null)return direct;
    let best=null,bestD=Infinity;
    for(const list of document.querySelectorAll('#rankRoot .score-list')){
      if(list.offsetParent===null)continue;
      const r=list.getBoundingClientRect(); if(r.bottom<0||r.top>innerHeight)continue;
      const dx=x<r.left?r.left-x:x>r.right?x-r.right:0;
      const dy=y<r.top?r.top-y:y>r.bottom?y-r.bottom:0;
      const d=dy*4+dx; if(d<bestD){bestD=d;best=list;}
    }
    return best;
  }
  function placeDragNearest(x,y){
    if(!dragCtx)return;
    const list=nearestScoreList(x,y); if(!list)return;
    document.querySelectorAll('.drop-hot').forEach(e=>e.classList.remove('drop-hot')); list.classList.add('drop-hot');
    const card=dragCtx.card, others=[...list.querySelectorAll('.rank-card')].filter(c=>c!==card);
    if(!others.length){list.appendChild(card);return;}
    let nearest=others[0],best=Infinity;
    for(const c of others){const r=c.getBoundingClientRect(),cy=r.top+r.height/2,d=Math.abs(y-cy);if(d<best){best=d;nearest=c;}}
    const r=nearest.getBoundingClientRect(); list.insertBefore(card,y<r.top+r.height/2?nearest:nearest.nextSibling);
  }
  function stopDragAuto(){if(dragRaf)cancelAnimationFrame(dragRaf);dragRaf=0;dragPoint=null;}
  function dragAutoFrame(){
    dragRaf=0; if(!dragCtx||!dragPoint)return;
    const y=dragPoint.y, top=(document.querySelector('.top')?.getBoundingClientRect().bottom||90), upper=Math.min(innerHeight*.38,top+150), lower=Math.max(innerHeight*.62,innerHeight-145);
    let dy=0;
    if(y<upper){const p=Math.max(0,Math.min(1,(upper-y)/Math.max(70,upper-top+70)));dy=-(5+36*p*p);}
    else if(y>lower){const p=Math.max(0,Math.min(1,(y-lower)/Math.max(70,innerHeight-lower)));dy=5+36*p*p;}
    if(dy){window.scrollBy(0,dy);placeDragNearest(dragPoint.x,dragPoint.y);}
    dragRaf=requestAnimationFrame(dragAutoFrame);
  }
  function ensureDragAuto(){if(!dragRaf)dragRaf=requestAnimationFrame(dragAutoFrame);}
  const startDragV21=startDrag, endDragV21=endDrag, cancelDragV21=cancelDrag;
  startDrag=function(e){startDragV21(e);if(dragCtx){dragPoint={x:e.clientX,y:e.clientY};ensureDragAuto();}};
  moveDrag=function(e){if(!dragCtx)return;e.preventDefault();dragCtx.lastClientY=e.clientY;if(Math.hypot(e.clientX-dragCtx.startX,e.clientY-dragCtx.startY)>4)dragCtx.moved=true;dragPoint={x:e.clientX,y:e.clientY};moveGhost(e);placeDragNearest(e.clientX,e.clientY);ensureDragAuto();};
  endDrag=function(e){stopDragAuto();endDragV21(e);};
  cancelDrag=function(){stopDragAuto();cancelDragV21();};

  const renderRankV21 = renderRank;
  renderRank = function(){
    renderRankV21();
    const uns = document.querySelector('#rankRoot .uns-panel');
    if (uns) {
      const head=uns.querySelector('.uns-head');
      if(head){const strong=head.querySelector('strong');if(strong)strong.textContent='未確定';const small=head.querySelector('small');if(small)small.textContent='比較して点数を決める';}
      uns.querySelectorAll('[data-uns]').forEach(b=>{b.onclick=()=>openCompare(decodeURIComponent(b.dataset.uns));});
    }
    renderJumpBar();
  };

  save(false);
  render();
})();
;
// Feature module 10
(() => {
  // v23: two-stage exact-score placement + optional GitHub live-state sync for GPT.
  const style = document.createElement('style');
  style.textContent = `
    .compare-stage-score{width:100%;text-align:left;border:1px solid var(--line);background:#0b0f14;color:#f5f7fa;border-radius:12px;padding:0;margin:9px 0;overflow:hidden}
    .compare-stage-score:active{background:#111923}.compare-stage-score-head{display:flex;align-items:center;justify-content:space-between;padding:9px 10px;background:#121923;border-bottom:1px solid var(--line)}
    .compare-stage-score-head strong{font-size:18px}.compare-stage-score-head small{font-size:9px;color:var(--muted)}
    .compare-edge{padding:8px 10px;border-top:1px solid rgba(255,255,255,.05)}.compare-edge:first-of-type{border-top:0}.compare-edge span{display:block;font-size:9px;color:var(--muted);margin-bottom:2px}.compare-edge b{font-size:11px}
    .compare-stage-empty{padding:10px;font-size:10px;color:var(--muted)}.compare-stage-cta{padding:7px 10px;text-align:center;font-size:10px;font-weight:900;color:#a9e8bd;border-top:1px dashed #35513f;background:rgba(67,209,125,.055)}
    .gpt-sync-grid{display:grid;gap:8px}.gpt-sync-line{display:flex;gap:7px;align-items:center}.gpt-sync-line .field{flex:1;min-width:0}.gpt-sync-note{font-size:10px;line-height:1.55;color:var(--muted)}
    .gpt-sync-status{font-size:10px;line-height:1.45;color:var(--muted);padding:7px 9px;border:1px solid var(--line);border-radius:9px;background:#0b0f14}.gpt-sync-status.ok{color:#a9e8bd;border-color:#31553d}.gpt-sync-status.bad{color:#ffb5b5;border-color:#613636}
    .gpt-sync-toggle{display:flex;gap:7px;align-items:center;font-size:11px}
  `;
  document.head.appendChild(style);

  const compareBg = document.getElementById('compareBg');
  const compareBody = document.getElementById('compareBody');
  const compareTitle = document.getElementById('compareTitle');
  const compareSub = document.getElementById('compareSub');
  const compareUp = document.getElementById('compareUp');
  const compareDown = document.getElementById('compareDown');
  const compareClose = document.getElementById('compareClose');

  let pendingCompareId = null;
  let stageCtx = null;

  function orderedAt(score, exceptId) {
    const arr = allFilms().filter(f => f.id !== exceptId && Number(effectiveScore(f)) === Number(score));
    return rankSorted(arr, Number(score));
  }
  function initialScoreBounds(f) {
    const star = Number(filmStar(f));
    const r = STAR_RANGES?.[sk(star)];
    let lo, hi;
    if (r && Number.isFinite(Number(r[0])) && Number.isFinite(Number(r[1]))) {
      lo = Number(r[0]); hi = Number(r[1]);
    } else {
      const m = state.scoreMap?.[sk(star)] || DEFAULT_MAP?.[sk(star)] || {low:0, high:100};
      lo = Number(m.low ?? 0); hi = Number(m.high ?? 100);
    }
    const cur = effectiveScore(f);
    if (cur != null && Number.isFinite(Number(cur))) {
      lo = Math.min(lo, Number(cur)); hi = Math.max(hi, Number(cur));
    }
    return [Math.max(0, lo), Math.min(100, hi)];
  }
  function edgeHtml(f, label, score) {
    if (!f) return '';
    return `<div class="compare-edge"><span>${label}</span><b>${esc(displayTitle(f))}</b><span>${esc(f.year||'')} · ${score}点</span></div>`;
  }
  function scoreChoiceHtml(score, id) {
    const arr = orderedAt(score, id);
    let inside = '';
    if (!arr.length) {
      inside = `<div class="compare-stage-empty">この点数の作品はまだありません</div>`;
    } else if (arr.length === 1) {
      inside = edgeHtml(arr[0], 'この点数の作品', score);
    } else {
      inside = edgeHtml(arr[0], 'いちばん上', score) + edgeHtml(arr[arr.length-1], 'いちばん下', score);
    }
    return `<button type="button" class="compare-stage-score" data-stage-score="${score}">
      <div class="compare-stage-score-head"><strong>${score}点</strong><small>${arr.length}本</small></div>
      ${inside}<div class="compare-stage-cta">${score}点を選ぶ</div>
    </button>`;
  }
  function renderStageOne() {
    if (!stageCtx) return;
    const f = filmById(stageCtx.id); if (!f) return;
    stageCtx.stage = 'score';
    compareTitle.textContent = `${displayTitle(f)} — 点数を選ぶ`;
    compareSub.textContent = 'まず各点の「いちばん上」と「いちばん下」だけ表示しています。近い点数を選ぶと、次にその点数の中だけで正確な位置を決めます。';
    const blocks = [];
    for (let s = stageCtx.hi; s >= stageCtx.lo; s--) blocks.push(scoreChoiceHtml(s, f.id));
    compareBody.innerHTML = blocks.join('');
    compareBody.querySelectorAll('[data-stage-score]').forEach(b => {
      b.onclick = () => renderStageTwo(Number(b.dataset.stageScore));
    });
    compareUp.style.display = '';
    compareDown.style.display = '';
    compareUp.textContent = 'さらに上の点数';
    compareDown.textContent = 'さらに下の点数';
    compareUp.disabled = stageCtx.hi >= 100;
    compareDown.disabled = stageCtx.lo <= 0;
  }
  function stageTwoRows(score, id) {
    const arr = orderedAt(score, id), out = [];
    for (let i = 0; i <= arr.length; i++) {
      const label = !arr.length ? 'この点数に入れる' :
        i === 0 ? 'ここに入れる（先頭）' :
        i === arr.length ? 'ここに入れる（末尾）' : 'ここに入れる';
      out.push(`<button class="compare-slot" type="button" data-final-score="${score}" data-final-index="${i}">${label}</button>`);
      if (i < arr.length) {
        const x = arr[i];
        out.push(`<div class="compare-film"><strong>${esc(displayTitle(x))}</strong><small>${esc(x.year||'')} · ${score}点</small></div>`);
      }
    }
    return out.join('');
  }
  function renderStageTwo(score) {
    if (!stageCtx) return;
    const f = filmById(stageCtx.id); if (!f) return;
    stageCtx.stage = 'position'; stageCtx.score = score;
    compareTitle.textContent = `${displayTitle(f)} — ${score}点のどこに入れる？`;
    compareSub.textContent = '次はこの点数の作品だけを全部表示しています。入れたい境目を選ぶと、点数と同点内順位が確定します。';
    compareBody.innerHTML = `<section class="compare-score"><div class="compare-score-head"><strong>${score}点</strong><small>${orderedAt(score, f.id).length}本</small></div>${stageTwoRows(score, f.id)}</section>`;
    compareBody.querySelectorAll('[data-final-score]').forEach(b => {
      b.onclick = () => placeFinal(f.id, Number(b.dataset.finalScore), Number(b.dataset.finalIndex));
    });
    compareUp.style.display = '';
    compareDown.style.display = 'none';
    compareUp.textContent = '← 点数選択に戻る';
    compareUp.disabled = false;
  }
  function focusPlaced(id) {
    let card = document.querySelector(`.rank-card[data-id="${encodeURIComponent(id)}"]`);
    if (!card) {
      const search = document.getElementById('searchRank'); if (search) search.value = '';
      for (const p of ['genreFilterRank','mediaFilterRank','originFilterRank','formatFilterRank','decadeFilterRank','runtimeFilterRank']) {
        const e = document.getElementById(p); if (e) e.value = '';
      }
      renderRank();
      card = document.querySelector(`.rank-card[data-id="${encodeURIComponent(id)}"]`);
    }
    if (!card) return;
    card.scrollIntoView({behavior:'smooth', block:'center'});
    card.classList.add('just-placed');
    setTimeout(() => card?.classList.remove('just-placed'), 2600);
  }
  function placeFinal(id, score, index) {
    const f = filmById(id); if (!f) return;
    for (const k of Object.keys(state.rankOrder || {})) state.rankOrder[k] = (state.rankOrder[k] || []).filter(x => x !== id);
    state.exactScores[id] = score;
    const st = scoreToStar(score);
    state.starOverrides[id] = st;
    state.assignments[id] = nearestTier(st, score);
    const ids = orderedAt(score, id).map(x => x.id);
    ids.splice(Math.max(0, Math.min(ids.length, index)), 0, id);
    state.rankOrder[String(score)] = ids;
    save();
    compareClose?.click();
    view.page = 'rank';
    save();
    render();
    setTimeout(() => focusPlaced(id), 80);
    toast(`${score}点に確定しました`);
  }
  function startTwoStage(id) {
    const f = filmById(id); if (!f) return;
    const [lo, hi] = initialScoreBounds(f);
    stageCtx = {id, lo, hi, stage:'score', score:null};
    renderStageOne();
    compareBg?.querySelector('.compare-sheet')?.scrollTo({top:0});
  }

  document.addEventListener('click', e => {
    const uns = e.target.closest?.('[data-uns]');
    if (uns) pendingCompareId = decodeURIComponent(uns.dataset.uns);
    if (e.target.closest?.('#compareCurrent')) pendingCompareId = selectedId;
  }, true);

  if (compareBg) {
    new MutationObserver(() => {
      if (compareBg.classList.contains('open')) {
        if (pendingCompareId) {
          const id = pendingCompareId; pendingCompareId = null;
          setTimeout(() => startTwoStage(id), 0);
        }
      } else {
        stageCtx = null;
      }
    }).observe(compareBg, {attributes:true, attributeFilter:['class']});
  }
  if (compareUp) compareUp.onclick = () => {
    if (!stageCtx) return;
    if (stageCtx.stage === 'position') {
      renderStageOne();
      compareBg?.querySelector('.compare-sheet')?.scrollTo({top:0, behavior:'smooth'});
    } else {
      stageCtx.hi = Math.min(100, stageCtx.hi + 5);
      renderStageOne();
    }
  };
  if (compareDown) compareDown.onclick = () => {
    if (!stageCtx || stageCtx.stage !== 'score') return;
    stageCtx.lo = Math.max(0, stageCtx.lo - 5);
    renderStageOne();
  };



  const TOKEN_KEY = 'movie30_github_sync_token_v1';
  const SETTINGS_KEY = 'movie30_github_sync_settings_v1';
  const LAST_KEY = 'movie30_github_sync_last_v1';
  let syncTimer = 0;

  function getToken(){ try{return localStorage.getItem(TOKEN_KEY)||''}catch(_){return ''} }
  function getSyncSettings(){ try{return {auto:true,...(JSON.parse(localStorage.getItem(SETTINGS_KEY)||'null')||{})}}catch(_){return {auto:true}} }
  function setSyncSettings(v){ try{localStorage.setItem(SETTINGS_KEY,JSON.stringify(v))}catch(_){} }
  function getLastSync(){ try{return JSON.parse(localStorage.getItem(LAST_KEY)||'null')||{}}catch(_){return {}} }

  const dataPage = document.getElementById('page-data');
  let syncStatus = null, tokenInput = null, autoInput = null;
  if (dataPage && !document.getElementById('gptSyncPanel')) {
    const panel=document.createElement('div');
    panel.id='gptSyncPanel'; panel.className='panel';
    panel.innerHTML=`<h2>GPT用 最新ランキング同期</h2>
      <div class="gpt-sync-grid">
        <div class="gpt-sync-note">一度設定すると、採点や順位変更のあとに <b>live-state.json</b> を自動更新します。以後このチャットで「次なに見る？」のように言えば、GPT側からGitHubの最新データを取得できます。</div>
        <div class="gpt-sync-note">GitHubの <b>fine-grained personal access token</b> をこのリポジトリだけに限定し、Contents: Read and write を付けて使います。トークンはこの端末のブラウザ内だけに保存され、バックアップやGitHubには書き出しません。</div>
        <div class="gpt-sync-note" style="color:#ffd58a">※ このリポジトリ自体が公開なので、同期した採点・順位データも公開されます。</div>
        <div class="gpt-sync-line"><input class="field" id="gptSyncToken" type="password" autocomplete="off" placeholder="github_pat_…"><button class="btn" id="gptSyncSave">設定</button></div>
        <label class="gpt-sync-toggle"><input id="gptSyncAuto" type="checkbox"> 変更後に自動同期</label>
        <div class="tools"><button class="btn" id="gptSyncNow">今すぐ同期</button><button class="btn" id="gptSyncClear">トークン削除</button></div>
        <div class="gpt-sync-status" id="gptSyncStatus"></div>
      </div>`;
    const backup=[...dataPage.querySelectorAll('.panel')].find(p=>p.textContent.includes('バックアップ・書き出し'));
    if(backup)dataPage.insertBefore(panel,backup); else dataPage.appendChild(panel);
    syncStatus=panel.querySelector('#gptSyncStatus');
    tokenInput=panel.querySelector('#gptSyncToken');
    autoInput=panel.querySelector('#gptSyncAuto');
    const settings=getSyncSettings();
    autoInput.checked=settings.auto!==false;
    tokenInput.value=getToken();
    panel.querySelector('#gptSyncSave').onclick=async()=>{
      const v=tokenInput.value.trim();
      if(!v){ setSyncUi('トークンを入力してください。','bad'); return; }
      try{localStorage.setItem(TOKEN_KEY,v)}catch(_){}
      setSyncSettings({auto:false});
      setSyncUi('設定しました。最初の同期を実行します…');
      await syncToGithub(true);
    };
    autoInput.onchange=()=>{setSyncSettings({auto:autoInput.checked}); if(autoInput.checked)scheduleSync(200);};
    panel.querySelector('#gptSyncNow').onclick=()=>syncToGithub(true);
    panel.querySelector('#gptSyncClear').onclick=()=>{
      try{localStorage.removeItem(TOKEN_KEY);localStorage.removeItem(LAST_KEY);localStorage.removeItem('movie30_github_verified_blob_v1')}catch(_){}
      tokenInput.value=''; setSyncUi('トークンを削除しました。');
    };
  }
  function setSyncUi(msg,kind=''){
    if(!syncStatus)return;
    syncStatus.className='gpt-sync-status'+(kind?' '+kind:'');
    syncStatus.textContent=msg;
  }
  function refreshSyncUi(){
    const token=getToken(), last=getLastSync();
    if(!token){setSyncUi('未設定。同期を使う場合だけトークンを設定してください。');return;}
    if(last.at){
      const d=new Date(last.at);
      setSyncUi(`設定済み · 最終同期 ${d.toLocaleString('ja-JP')}`,'ok');
    }else setSyncUi('トークン設定済み。まだ同期していません。');
  }
  async function syncToGithub(manual=false){
    // Includes the settings button and any legacy timer already queued at boot.
    if(window.__movie30SyncGithub)return window.__movie30SyncGithub(manual);
    if(manual)setSyncUi('同期の準備が完了していません。再試行してください。','bad');
  }
  function scheduleSync(delay=2200){
    const settings=getSyncSettings();
    if(!settings.auto||!getToken())return;
    if(syncTimer)clearTimeout(syncTimer);
    syncTimer=setTimeout(()=>{syncTimer=0;syncToGithub(false);},delay);
  }
  const saveV22=save;
  save=function(...args){
    const out=saveV22(...args);
    scheduleSync();
    return out;
  };

  refreshSyncUi();
  scheduleSync(1000);
})();
;
// Feature module 11
(() => {
  const EXTRA_GENRES_V24 = ["青春・若者","子供向け"];

  function rawGenresV24(f){
    const g = state.genreOverrides?.[f.id];
    return Array.isArray(g) ? [...new Set(g)] : [];
  }
  function setRawGenresV24(id, genres){
    state.genreOverrides[id] = [...new Set((genres || []).filter(Boolean))];
    save();
  }
  function appendV24Chips(id, selected=[]){
    const wrap=document.getElementById(id); if(!wrap)return;
    const picker=wrap.querySelector('.genre-picker')||wrap;
    const chosen=new Set(selected);
    for(const g of EXTRA_GENRES_V24){
      if(picker.querySelector(`[data-genre="${g}"]`))continue;
      const b=document.createElement('button');
      b.type='button'; b.className='genre-chip'+(chosen.has(g)?' on':''); b.dataset.genre=g; b.textContent=g;
      b.onclick=()=>b.classList.toggle('on');
      picker.appendChild(b);
    }
  }

  appendV24Chips('newGenrePicker');
  appendV24Chips('qGenrePicker');

  const openSheetV23=openSheet;
  openSheet=function(id){
    openSheetV23(id);
    const f=filmById(id); if(!f)return;
    const wrap=document.getElementById('editGenrePicker'); if(!wrap)return;
    appendV24Chips('editGenrePicker', rawGenresV24(f));
    const selected=new Set(rawGenresV24(f));
    wrap.querySelectorAll('.genre-chip').forEach(b=>{
      const g=b.dataset.genre||b.textContent.trim();
      b.classList.toggle('on',selected.has(g));
      b.onclick=()=>{
        if(selected.has(g))selected.delete(g); else selected.add(g);
        b.classList.toggle('on',selected.has(g));
        setRawGenresV24(f.id,[...selected]);
        render();
      };
    });
  };

  for(const id of ['genreFilterRank','genreFilterClassify']){
    const s=document.getElementById(id); if(!s)continue;
    for(const g of EXTRA_GENRES_V24) if(![...s.options].some(o=>o.value===g)) s.add(new Option(g,g));
  }

  function filterExtra(rootSelector,cardSelector,sectionSelector,value){
    if(!EXTRA_GENRES_V24.includes(value))return;
    document.querySelectorAll(`${rootSelector} ${cardSelector}`).forEach(card=>{
      const f=filmById(decodeURIComponent(card.dataset.id||''));
      if(f&&!rawGenresV24(f).includes(value))card.remove();
    });
    document.querySelectorAll(`${rootSelector} ${sectionSelector}`).forEach(sec=>{if(!sec.querySelector(cardSelector))sec.style.display='none'});
  }

  const renderRankV23=renderRank;
  renderRank=function(){
    const s=document.getElementById('genreFilterRank'),v=s?.value||'';
    if(s&&EXTRA_GENRES_V24.includes(v))s.value='';
    renderRankV23();
    if(s)s.value=v;
    filterExtra('#rankRoot','.rank-card','.rank-star',v);
    if(EXTRA_GENRES_V24.includes(v))document.querySelectorAll('#rankRoot .score-bin').forEach(bin=>{if(!bin.querySelector('.rank-card'))bin.style.display='none'});
  };
  const renderClassifyV23=renderClassify;
  renderClassify=function(){
    const s=document.getElementById('genreFilterClassify'),v=s?.value||'';
    if(s&&EXTRA_GENRES_V24.includes(v))s.value='';
    renderClassifyV23();
    if(s)s.value=v;
    filterExtra('#classifyRoot','.card','.section',v);
  };
  const rf=document.getElementById('genreFilterRank'); if(rf)rf.onchange=renderRank;
  const cf=document.getElementById('genreFilterClassify'); if(cf)cf.onchange=renderClassify;

  render();
})();
;
// Feature module 12
(() => {
  const EXTRA_GENRES_V25 = ["差別・人権","哲学・思想","心理・内面","社会問題・生活"];
  const LEGACY_PHILOSOPHY_V25 = "精神・哲学";

  function rawGenresV25(f){
    const g = state.genreOverrides?.[f.id];
    return Array.isArray(g) ? [...new Set(g)] : [];
  }
  function setRawGenresV25(id, genres){
    state.genreOverrides[id] = [...new Set((genres || []).filter(Boolean))];
    save();
  }

  // One-way migration requested by the user: every existing "精神・哲学" tag becomes "哲学・思想".
  // "心理・内面" starts as a separate empty tag and can be assigned independently afterwards.
  let migratedV25=false;
  state.genreOverrides=state.genreOverrides||{};
  for(const f of allFilms()){
    const gs=rawGenresV25(f);
    if(!gs.includes(LEGACY_PHILOSOPHY_V25))continue;
    state.genreOverrides[f.id]=[...new Set(gs.map(g=>g===LEGACY_PHILOSOPHY_V25?"哲学・思想":g))];
    migratedV25=true;
  }
  if(migratedV25)save(false);

  function appendV25Chips(id, selected=[]){
    const wrap=document.getElementById(id); if(!wrap)return;
    // Never show the retired combined tag again.
    wrap.querySelectorAll(`[data-genre="${LEGACY_PHILOSOPHY_V25}"]`).forEach(x=>x.remove());
    const picker=wrap.querySelector('.genre-picker')||wrap;
    const chosen=new Set(selected.map(g=>g===LEGACY_PHILOSOPHY_V25?"哲学・思想":g));
    for(const g of EXTRA_GENRES_V25){
      if(picker.querySelector(`[data-genre="${g}"]`))continue;
      const b=document.createElement('button');
      b.type='button'; b.className='genre-chip'+(chosen.has(g)?' on':''); b.dataset.genre=g; b.textContent=g;
      b.onclick=()=>b.classList.toggle('on');
      picker.appendChild(b);
    }
  }

  appendV25Chips('newGenrePicker');
  appendV25Chips('qGenrePicker');

  const openSheetV24=openSheet;
  openSheet=function(id){
    openSheetV24(id);
    const f=filmById(id); if(!f)return;
    const wrap=document.getElementById('editGenrePicker'); if(!wrap)return;
    appendV25Chips('editGenrePicker', rawGenresV25(f));
    const selected=new Set(rawGenresV25(f));
    wrap.querySelectorAll('.genre-chip').forEach(b=>{
      const g=b.dataset.genre||b.textContent.trim();
      b.classList.toggle('on',selected.has(g));
      b.onclick=()=>{
        if(selected.has(g))selected.delete(g); else selected.add(g);
        b.classList.toggle('on',selected.has(g));
        setRawGenresV25(f.id,[...selected]);
        render();
      };
    });
  };

  for(const id of ['genreFilterRank','genreFilterClassify']){
    const s=document.getElementById(id); if(!s)continue;
    [...s.options].filter(o=>o.value===LEGACY_PHILOSOPHY_V25).forEach(o=>o.remove());
    for(const g of EXTRA_GENRES_V25) if(![...s.options].some(o=>o.value===g)) s.add(new Option(g,g));
  }

  function filterExtraV25(rootSelector,cardSelector,sectionSelector,value){
    if(!EXTRA_GENRES_V25.includes(value))return;
    document.querySelectorAll(`${rootSelector} ${cardSelector}`).forEach(card=>{
      const f=filmById(decodeURIComponent(card.dataset.id||''));
      if(f&&!rawGenresV25(f).includes(value))card.remove();
    });
    document.querySelectorAll(`${rootSelector} ${sectionSelector}`).forEach(sec=>{if(!sec.querySelector(cardSelector))sec.style.display='none'});
  }

  const renderRankV24=renderRank;
  renderRank=function(){
    const s=document.getElementById('genreFilterRank'),v=s?.value||'';
    if(s&&EXTRA_GENRES_V25.includes(v))s.value='';
    renderRankV24();
    if(s)s.value=v;
    filterExtraV25('#rankRoot','.rank-card','.rank-star',v);
    if(EXTRA_GENRES_V25.includes(v))document.querySelectorAll('#rankRoot .score-bin').forEach(bin=>{if(!bin.querySelector('.rank-card'))bin.style.display='none'});
  };
  const renderClassifyV24=renderClassify;
  renderClassify=function(){
    const s=document.getElementById('genreFilterClassify'),v=s?.value||'';
    if(s&&EXTRA_GENRES_V25.includes(v))s.value='';
    renderClassifyV24();
    if(s)s.value=v;
    filterExtraV25('#classifyRoot','.card','.section',v);
  };
  const rf=document.getElementById('genreFilterRank'); if(rf)rf.onchange=renderRank;
  const cf=document.getElementById('genreFilterClassify'); if(cf)cf.onchange=renderClassify;

  render();
})();
;
// Feature module 13
(() => {
  // v26: manual Letterboxd sync is server-verified through GitHub Actions when the saved PAT is available.
  const GH_OWNER='gjbkic', GH_REPO='movie-ratings', GH_BRANCH='main';
  const GH_TOKEN_KEY='movie30_gpt_sync_token_v1';
  const TRIGGER_PATH='letterboxd-sync-trigger.txt';
  const RESULT_PATH='letterboxd-sync-result.json';
  const RSS_PATH='letterboxd-gjbkic.xml';

  const sleep = ms => new Promise(r => setTimeout(r, ms));
  function ghToken(){ try{return localStorage.getItem(GH_TOKEN_KEY)||''}catch(_){return ''} }
  function decodeB64Utf8(b64){
    const bin=atob(String(b64||'').replace(/\s/g,''));
    const bytes=new Uint8Array(bin.length);
    for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }
  function encodeB64Utf8(text){
    const bytes=new TextEncoder().encode(String(text||''));
    let bin='';
    for(let i=0;i<bytes.length;i+=0x8000)bin+=String.fromCharCode(...bytes.subarray(i,i+0x8000));
    return btoa(bin);
  }
  async function gh(path,opt={}){
    const token=ghToken();
    if(!token)throw new Error('GitHub同期トークンがありません');
    const r=await fetch(`https://api.github.com/repos/${GH_OWNER}/${GH_REPO}/contents/${path}`,{
      ...opt,
      cache:'no-store',
      headers:{
        'Accept':'application/vnd.github+json',
        'Authorization':`Bearer ${token}`,
        'X-GitHub-Api-Version':'2022-11-28',
        ...(opt.headers||{})
      }
    });
    if(!r.ok){let msg=`GitHub HTTP ${r.status}`;try{const j=await r.json();if(j?.message)msg+=': '+j.message}catch(_){}throw new Error(msg)}
    return await r.json();
  }
  async function ghText(path){
    const j=await gh(path);
    return {text:decodeB64Utf8(j.content||''),sha:j.sha||''};
  }
  async function putTrigger(value){
    let cur=await ghText(TRIGGER_PATH);
    const body={message:'Trigger Letterboxd RSS refresh',content:encodeB64Utf8(value+'\n'),branch:GH_BRANCH,sha:cur.sha};
    try{
      return await gh(TRIGGER_PATH,{method:'PUT',body:JSON.stringify(body),headers:{'Content-Type':'application/json'}});
    }catch(e){
      // One retry protects against a simultaneous live-state commit / stale blob SHA.
      cur=await ghText(TRIGGER_PATH);
      body.sha=cur.sha;
      return await gh(TRIGGER_PATH,{method:'PUT',body:JSON.stringify(body),headers:{'Content-Type':'application/json'}});
    }
  }
  async function serverFetchRss(){
    const trigger=`movie30-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
    await putTrigger(trigger);
    const started=Date.now();
    let result=null;
    while(Date.now()-started<70000){
      await sleep(2200);
      try{
        const r=JSON.parse((await ghText(RESULT_PATH)).text);
        if(r?.trigger===trigger){ result=r; break; }
      }catch(_){}
    }
    if(!result)throw new Error('サーバー側のLetterboxd確認が70秒以内に完了しませんでした');
    if(result.status!=='ok')throw new Error(result.error||'サーバー側でLetterboxd RSSを取得できませんでした');
    const xml=(await ghText(RSS_PATH)).text;
    if(!/<(?:rss|item)[\s>]/i.test(xml))throw new Error('取得したRSSが不正です');
    return {xml,result};
  }

  async function applyRss(xml){
    const items=parseLbRss(xml);
    let added=0,updated=0,skipped=0;
    const seen=new Set();
    for(const raw of items){
      const sig=(raw.tmdbId||normKey(raw.title)+raw.year);
      if(seen.has(sig))continue;
      seen.add(sig);
      const rating=Number(raw.rating);
      if(!Number.isFinite(rating)||rating<.5){skipped++;continue}
      const existing=findExistingFilm(raw);
      if(existing){
        if(filmStar(existing)!==rating){state.starOverrides[existing.id]=rating;updated++}
        if(raw.tmdbId&&!titleInfo(existing).tmdbId)state.titleOverrides[existing.id]={...(state.titleOverrides[existing.id]||{}),tmdbId:Number(raw.tmdbId)};
        continue;
      }
      const meta=await enrichFromTmdb({...raw,tmdbId:raw.tmdbId?Number(raw.tmdbId):null,englishTitle:raw.title});
      if(addLbFilm(meta))added++;
    }
    save();render();
    return {items,added,updated,skipped};
  }

  const proxyFetchV20=fetchLbRss;
  syncLetterboxd=async function(silent=false){
    if(silent)return;
    const st=getLbSettings(),username=(document.getElementById('lbUsername')?.value||st.username||'gjbkic').trim();
    if(!username)return;
    saveLbSettings({username,auto:false});
    const btn=document.getElementById('syncLetterboxd');
    const old=btn?.textContent||'今すぐ同期';
    if(btn){btn.disabled=true;btn.textContent='確認中…'}
    let verified=null,source='';
    try{
      let xml='';
      if(username.toLowerCase()==='gjbkic'&&ghToken()){
        setLbStatus('GitHubサーバーからLetterboxdを実取得しています…（通常10〜30秒）');
        try{
          const z=await serverFetchRss(); xml=z.xml; verified=z.result; source='GitHub実取得';
        }catch(serverErr){
          setLbStatus('サーバー確認に失敗したため予備経路を確認中…');
          xml=await proxyFetchV20(username); source='予備経路';
          window.__movie30LbServerError=serverErr?.message||String(serverErr);
        }
      }else{
        setLbStatus('Letterboxd RSSを確認中…');
        xml=await proxyFetchV20(username); source='予備経路';
      }
      const z=await applyRss(xml);
      const parsedLatest=z.items[0]||{};
      const count=verified?.itemCount??z.items.length;
      const latestTitle=verified?.latestTitle||parsedLatest.title||'';
      const latestDate=verified?.latestWatchedDate||parsedLatest.watchedDate||'';
      let msg=`同期完了：新規 ${z.added}本${z.updated?`／★更新 ${z.updated}本`:''}${z.skipped?`／未評価 ${z.skipped}件`:''}`;
      msg+=` · ${source}でRSS ${count}件を確認`;
      if(latestTitle)msg+=` · 最新「${latestTitle}」${latestDate?` (${latestDate})`:''}`;
      if(source==='予備経路'&&window.__movie30LbServerError)msg+=` · サーバー確認失敗: ${window.__movie30LbServerError}`;
      setLbStatus(msg,source==='GitHub実取得'?'ok':'');
    }catch(e){
      setLbStatus('同期できませんでした：'+(e?.message||String(e)),'bad');
    }finally{
      if(btn){btn.disabled=false;btn.textContent=old}
    }
  };

  const btn=document.getElementById('syncLetterboxd');
  if(btn)btn.onclick=()=>syncLetterboxd(false);
  const panel=btn?.closest('.panel');
  if(panel){
    const tips=panel.querySelectorAll('.tip');
    if(tips[0])tips[0].textContent='「今すぐ同期」でLetterboxdを実際に確認します。GitHub同期トークン設定済みならサーバー側でRSSを取り直し、取得件数・最新作品まで表示して確認します。';
  }
})();
;
// Feature module 14
(() => {
  const EXTRA_GENRES_V27 = [
    "世界観","青春・若者","子供向け","差別・人権","哲学・思想","心理・内面","社会問題・生活",
    "スポーツ","胸糞","感動","切ない","どんでん返し"
  ];
  const EXTRA_SET_V27 = new Set(EXTRA_GENRES_V27);
  const LEGACY_V27='精神・哲学';

  function rawGenresV27(f){
    const g=state.genreOverrides?.[f.id];
    return Array.isArray(g)?[...new Set(g)]:[];
  }
  function setGenresPreserveV27(id, genres){
    state.genreOverrides[id]=[...new Set((genres||[]).filter(Boolean).map(g=>g===LEGACY_V27?'哲学・思想':g))];
  }
  function genreOptionsV27(wrap){
    if(!wrap)return null;
    const rows=[...wrap.querySelectorAll('.struct-row')];
    const row=rows.find(r=>(r.querySelector('.struct-label')?.textContent||'').includes('ジャンル')) || rows[rows.length-1];
    return row?.querySelector('.struct-options') || wrap;
  }
  function placeWorldviewV27(host,b){
    if(!host||!b)return;
    const fantasy=host.querySelector('.struct-chip[data-struct-value="ファンタジー"]');
    const adventure=host.querySelector('.struct-chip[data-struct-value="アドベンチャー"]');
    if(fantasy){
      host.insertBefore(b,fantasy.nextSibling);
    }else if(adventure){
      host.insertBefore(b,adventure);
    }else if(b.parentElement!==host){
      host.appendChild(b);
    }
  }
  function ensureExtraChipsV27(id, selected=[]){
    const wrap=document.getElementById(id); if(!wrap)return;
    wrap.querySelectorAll(`[data-genre="${LEGACY_V27}"]`).forEach(x=>x.remove());
    const host=genreOptionsV27(wrap), chosen=new Set((selected||[]).map(g=>g===LEGACY_V27?'哲学・思想':g));
    // Move chips created by older patches into the actual genre row and normalize their appearance.
    for(const old of [...wrap.querySelectorAll('.genre-chip')]){
      old.classList.add('struct-chip');
      if(host && old.parentElement!==host)host.appendChild(old);
    }
    for(const g of EXTRA_GENRES_V27){
      let b=wrap.querySelector(`.genre-chip[data-genre="${g}"]`);
      if(!b){
        b=document.createElement('button');
        b.type='button'; b.className='struct-chip genre-chip'; b.dataset.genre=g; b.textContent=g;
        host?.appendChild(b);
      }
      if(g==='世界観') placeWorldviewV27(host,b);
      b.classList.toggle('on',chosen.has(g));
      b.onclick=()=>b.classList.toggle('on');
    }
  }
  function selectedExtrasV27(id){
    const wrap=document.getElementById(id); if(!wrap)return [];
    return [...wrap.querySelectorAll('.genre-chip.on')].map(b=>b.dataset.genre||b.textContent.trim()).map(g=>g===LEGACY_V27?'哲学・思想':g).filter(g=>EXTRA_SET_V27.has(g));
  }

  ensureExtraChipsV27('newGenrePicker',[]);
  ensureExtraChipsV27('qGenrePicker',[]);

  // New/manual additions: v19 only knows the original genre list, so merge extra tags after it creates the film.
  for(const [buttonId,pickerId] of [['addMovie','newGenrePicker'],['qAdd','qGenrePicker']]){
    const btn=document.getElementById(buttonId); if(!btn)continue;
    const previous=btn.onclick;
    btn.onclick=async function(ev){
      const extras=selectedExtrasV27(pickerId);
      const before=new Set((state.customFilms||[]).map(f=>f.id));
      const out=previous?.call(this,ev);
      if(out&&typeof out.then==='function')await out;
      const created=(state.customFilms||[]).find(f=>!before.has(f.id));
      if(created&&extras.length){
        setGenresPreserveV27(created.id,[...rawGenresV27(created),...extras]);
        save(); render();
      }
      // v19 rebuilds the picker after a successful add, so put the extra chips back.
      ensureExtraChipsV27(pickerId,[]);
      return out;
    };
  }

  // Editing: unify all extra tags and keep them when an original/base genre is toggled.
  const openSheetV26=openSheet;
  openSheet=function(id){
    openSheetV26(id);
    const f=filmById(id); if(!f)return;
    const wrap=document.getElementById('editGenrePicker'); if(!wrap)return;
    let extras=new Set(rawGenresV27(f).map(g=>g===LEGACY_V27?'哲学・思想':g).filter(g=>EXTRA_SET_V27.has(g)));
    ensureExtraChipsV27('editGenrePicker',[...extras]);

    wrap.querySelectorAll('.genre-chip').forEach(b=>{
      const g=b.dataset.genre||b.textContent.trim();
      b.classList.toggle('on',extras.has(g));
      b.onclick=()=>{
        extras.has(g)?extras.delete(g):extras.add(g);
        b.classList.toggle('on',extras.has(g));
        const currentBase=rawGenresV27(f).filter(x=>x!==LEGACY_V27&&!EXTRA_SET_V27.has(x));
        setGenresPreserveV27(f.id,[...currentBase,...extras]);
        save(); render();
      };
    });

    // v19's base-genre handler rewrites genreOverrides using only its original list.
    // Restore currently selected extra tags immediately after a base genre click.
    wrap.addEventListener('click',e=>{
      const b=e.target.closest('.struct-chip[data-multi="1"]');
      if(!b || b.classList.contains('genre-chip'))return;
      const currentBase=rawGenresV27(f).filter(x=>x!==LEGACY_V27&&!EXTRA_SET_V27.has(x));
      setGenresPreserveV27(f.id,[...currentBase,...extras]);
      save();
    });
  };

  // Filters: bypass older/base genre filtering for any extra tag, then filter the rendered cards ourselves.
  for(const id of ['genreFilterRank','genreFilterClassify']){
    const s=document.getElementById(id); if(!s)continue;
    [...s.options].filter(o=>o.value===LEGACY_V27).forEach(o=>o.remove());
    for(const g of EXTRA_GENRES_V27){
      if([...s.options].some(o=>o.value===g))continue;
      const opt=new Option(g,g);
      if(g==='世界観'){
        const fantasy=[...s.options].find(o=>o.value==='ファンタジー');
        const adventure=[...s.options].find(o=>o.value==='アドベンチャー');
        if(fantasy) s.insertBefore(opt,fantasy.nextSibling);
        else if(adventure) s.insertBefore(opt,adventure);
        else s.add(opt);
      }else s.add(opt);
    }
  }
  function filterExtraV27(rootSelector,cardSelector,sectionSelector,value){
    if(!EXTRA_SET_V27.has(value))return;
    document.querySelectorAll(`${rootSelector} ${cardSelector}`).forEach(card=>{
      const f=filmById(decodeURIComponent(card.dataset.id||''));
      if(f&&!rawGenresV27(f).includes(value))card.remove();
    });
    document.querySelectorAll(`${rootSelector} ${sectionSelector}`).forEach(sec=>{
      if(!sec.querySelector(cardSelector))sec.style.display='none';
    });
  }
  const renderRankV26=renderRank;
  renderRank=function(){
    const s=document.getElementById('genreFilterRank'),v=s?.value||'';
    if(s&&EXTRA_SET_V27.has(v))s.value='';
    renderRankV26();
    if(s)s.value=v;
    filterExtraV27('#rankRoot','.rank-card','.rank-star',v);
    if(EXTRA_SET_V27.has(v))document.querySelectorAll('#rankRoot .score-bin').forEach(bin=>{if(!bin.querySelector('.rank-card'))bin.style.display='none'});
  };
  const renderClassifyV26=renderClassify;
  renderClassify=function(){
    const s=document.getElementById('genreFilterClassify'),v=s?.value||'';
    if(s&&EXTRA_SET_V27.has(v))s.value='';
    renderClassifyV26();
    if(s)s.value=v;
    filterExtraV27('#classifyRoot','.card','.section',v);
  };
  const rf=document.getElementById('genreFilterRank'); if(rf)rf.onchange=renderRank;
  const cf=document.getElementById('genreFilterClassify'); if(cf)cf.onchange=renderClassify;

  render();
})();
;
// Feature module 15
(() => {
  // v28: make all genre toggles use one persistence path, and bridge the actual v23 GitHub token key to v26.
  const ALL_EXTRA_V28 = new Set([
    '世界観','青春・若者','子供向け','差別・人権','精神・哲学','社会問題・生活',
    'スポーツ','胸糞','感動','切ない','どんでん返し'
  ]);

  // v23 saved the PAT under this key. v26 accidentally looked under a different key.
  // Mirror it locally so v26's server-verified Letterboxd path is actually used.
  try {
    const real = localStorage.getItem('movie30_github_sync_token_v1') || '';
    const mistaken = localStorage.getItem('movie30_gpt_sync_token_v1') || '';
    if (real && !mistaken) localStorage.setItem('movie30_gpt_sync_token_v1', real);
  } catch (_) {}

  function rawGenresV28(f){
    const g = state.genreOverrides?.[f.id];
    return Array.isArray(g) ? [...new Set(g.filter(Boolean))] : [];
  }
  function genreNameV28(b){
    return b?.dataset?.genre || b?.dataset?.structValue || (b?.textContent||'').trim();
  }
  function isGenreButtonV28(b){
    if (!b) return false;
    if (b.classList.contains('genre-chip')) return true;
    return b.classList.contains('struct-chip') && b.dataset.multi === '1';
  }
  function normalizeEditGenreHandlersV28(f){
    const wrap = document.getElementById('editGenrePicker');
    if (!wrap || !f) return;
    const selected = new Set(rawGenresV28(f));
    const buttons = [...wrap.querySelectorAll('.genre-chip, .struct-chip[data-multi="1"]')]
      .filter(isGenreButtonV28);
    for (const b of buttons){
      const g = genreNameV28(b);
      if (!g) continue;
      b.classList.toggle('on', selected.has(g));
      b.onclick = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        const now = new Set(rawGenresV28(f));
        if (now.has(g)) now.delete(g); else now.add(g);
        state.genreOverrides[f.id] = [...now];
        b.classList.toggle('on', now.has(g));
        save();
      };
    }
  }

  const openSheetV27 = openSheet;
  openSheet = function(id){
    openSheetV27(id);
    const f = filmById(id);
    if (!f) return;
    // Run after every older openSheet wrapper has finished rebinding its buttons.
    normalizeEditGenreHandlersV28(f);
  };

  // Guard against an older handler rewriting only the original genre whitelist.
  // If the picker is rebuilt while the sheet is open, rebind the unified handlers again.
  const editWrap = document.getElementById('editGenrePicker');
  if (editWrap) {
    new MutationObserver(() => {
      const f = filmById(selectedId);
      if (f) normalizeEditGenreHandlersV28(f);
    }).observe(editWrap, {childList:true, subtree:true});
  }

  // Make the sync status explicit if the correct GitHub token is present.
  const syncBtn = document.getElementById('syncLetterboxd');
  const panel = syncBtn?.closest('.panel');
  if (panel) {
    const tip = panel.querySelector('.tip');
    try {
      if (tip && localStorage.getItem('movie30_github_sync_token_v1')) {
        tip.textContent = '「今すぐ同期」でGitHubサーバーからLetterboxd RSSを実取得します。完了まで通常10〜60秒ほどかかり、取得件数と最新作品を表示します。';
      }
    } catch (_) {}
  }
})();
;
// Feature module 16
(() => {
  // v29: cache self-heal + stable live-state autosync + final guard for all extra genre chips.
  const BUILD_V29='20260926a';
  const EXTRAS_V29=['青春・若者','子供向け','差別・人権','哲学・思想','心理・内面','社会問題・生活','スポーツ','胸糞','感動','切ない'];
  const EXTRA_SET_V29=new Set(EXTRAS_V29);
  const LEGACY_V29='精神・哲学';

  // The app shell handles cache freshness; never self-redirect during startup.
  // Previous timer caused a second page load on every launch for old Home Screen shortcuts.

  // --- Ensure every extra genre is visibly present in all pickers ---
  function genreHostV29(wrap){
    if(!wrap)return null;
    const rows=[...wrap.querySelectorAll('.struct-row')];
    const row=rows.find(r=>(r.querySelector('.struct-label')?.textContent||'').includes('ジャンル'))||rows[rows.length-1];
    return row?.querySelector('.struct-options')||wrap;
  }
  function ensureExtrasV29(id,selected=[]){
    const wrap=document.getElementById(id); if(!wrap)return;
    wrap.querySelectorAll(`[data-genre="${LEGACY_V29}"]`).forEach(x=>x.remove());
    const host=genreHostV29(wrap), set=new Set((selected||[]).map(g=>g===LEGACY_V29?'哲学・思想':g));
    for(const g of EXTRAS_V29){
      let b=wrap.querySelector(`.genre-chip[data-genre="${g}"]`);
      if(!b){
        b=document.createElement('button');
        b.type='button'; b.className='struct-chip genre-chip'; b.dataset.genre=g; b.textContent=g;
        host?.appendChild(b);
      }
      b.classList.add('struct-chip','genre-chip');
      b.classList.toggle('on',set.has(g));
      if(host&&b.parentElement!==host)host.appendChild(b);
    }
  }
  ensureExtrasV29('newGenrePicker',[]);
  ensureExtrasV29('qGenrePicker',[]);

  const openSheetV29=openSheet;
  openSheet=function(id){
    openSheetV29(id);
    const f=filmById(id); if(!f)return;
    const selected=Array.isArray(state.genreOverrides?.[f.id])?state.genreOverrides[f.id]:[];
    ensureExtrasV29('editGenrePicker',selected);
  };

  // Remove the retired combined tag from genre filters and guarantee both replacement tags exist.
  for(const id of ['genreFilterRank','genreFilterClassify']){
    const s=document.getElementById(id);if(!s)continue;
    [...s.options].filter(o=>o.value===LEGACY_V29).forEach(o=>o.remove());
    for(const g of ['哲学・思想','心理・内面'])if(![...s.options].some(o=>o.value===g))s.add(new Option(g,g));
  }

  // --- Stop legacy autosync from committing on every incidental save. ---
  // Preserve the user's intent in a new setting, then force the old v23 scheduler off.
  const LEGACY_SETTINGS='movie30_github_sync_settings_v1';
  const STABLE_AUTO='movie30_github_stable_auto_v1';
  const TOKEN_KEY='movie30_github_sync_token_v1';
  const FP_KEY='movie30_github_synced_fingerprint_v1';
  let wantedAuto=true;
  try{
    const legacy=JSON.parse(localStorage.getItem(LEGACY_SETTINGS)||'null')||{};
    const saved=localStorage.getItem(STABLE_AUTO);
    wantedAuto=saved==null ? legacy.auto!==false : saved==='1';
    localStorage.setItem(STABLE_AUTO,wantedAuto?'1':'0');
    localStorage.setItem(LEGACY_SETTINGS,JSON.stringify({...legacy,auto:false}));
  }catch(_){}

  const autoBox=document.getElementById('gptSyncAuto');
  if(autoBox){
    autoBox.checked=wantedAuto;
    autoBox.onchange=()=>{
      wantedAuto=!!autoBox.checked;
      try{
        localStorage.setItem(STABLE_AUTO,wantedAuto?'1':'0');
        const legacy=JSON.parse(localStorage.getItem(LEGACY_SETTINGS)||'null')||{};
        localStorage.setItem(LEGACY_SETTINGS,JSON.stringify({...legacy,auto:false}));
      }catch(_){}
      if(wantedAuto)window.__movie30ScheduleCloudSync?.();
    };
  }

  function fpV29(source=state){
    const s={
      exactScores:source.exactScores||{},rankOrder:source.rankOrder||{},customFilms:source.customFilms||[],
      starOverrides:source.starOverrides||{},titleOverrides:source.titleOverrides||{},categoryOverrides:source.categoryOverrides||{},
      mediaTypeOverrides:source.mediaTypeOverrides||{},genreOverrides:source.genreOverrides||{},originOverrides:source.originOverrides||{},
      formatOverrides:source.formatOverrides||{},runtimeOverrides:source.runtimeOverrides||{},rerankV2:source.rerankV2||null
    };
    const str=JSON.stringify(s);
    let h=2166136261;
    for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}
    return String(h>>>0)+':'+str.length;
  }
  window.__movie30GithubDataFingerprintV29=fpV29;

  let stableTimer=0;
  function scheduleStableSyncV29(){
    if(!wantedAuto)return;
    let token=''; try{token=localStorage.getItem(TOKEN_KEY)||''}catch(_){}
    if(!token)return;
    const cur=fpV29(); let last=''; try{last=localStorage.getItem(FP_KEY)||''}catch(_){}
    if(cur===last&&!window.__movie30CloudNeedsVerification?.())return;
    clearTimeout(stableTimer);
    stableTimer=setTimeout(()=>{
      if(!wantedAuto)return;
      const now=fpV29(); let prev=''; try{prev=localStorage.getItem(FP_KEY)||''}catch(_){}
      if(now===prev&&!window.__movie30CloudNeedsVerification?.())return;
      if(window.__movie30SyncGithub)window.__movie30SyncGithub(false);else document.getElementById('gptSyncNow')?.click();
    },3500);
  }
  const saveBeforeV29=save;
  save=function(...args){
    const out=saveBeforeV29(...args);
    scheduleStableSyncV29();
    return out;
  };

  // A small build marker in Data page makes stale-cache diagnosis easy next time.
  const data=document.getElementById('page-data');
  if(data&&!document.getElementById('movie30BuildV29')){
    const d=document.createElement('div'); d.id='movie30BuildV29';
    d.style.cssText='font-size:9px;color:var(--muted);text-align:center;padding:8px 0 2px';
    d.textContent='app build '+BUILD_V29;
    data.appendChild(d);
  }

  render();
})();
;
// Feature module 17
(() => {
  // v30: one-step undo for accidental ranking drags.
  const style=document.createElement('style');
  style.textContent=`
    #undoLastDrag{white-space:nowrap;padding:8px 9px}
    #undoLastDrag:disabled{opacity:.32;cursor:default}
    @media(max-width:560px){#undoLastDrag{font-size:10px;padding:8px 7px}}
  `;
  document.head.appendChild(style);

  const topActions=document.querySelector('.topactions');
  let undoBtn=document.getElementById('undoLastDrag');
  if(!undoBtn&&topActions){
    undoBtn=document.createElement('button');
    undoBtn.id='undoLastDrag';
    undoBtn.type='button';
    undoBtn.className='btn';
    undoBtn.textContent='↩ 戻す';
    undoBtn.title='直前のドラッグ移動を元に戻す';
    undoBtn.disabled=true;
    topActions.insertBefore(undoBtn,topActions.firstChild);
  }

  const clone=v=>JSON.parse(JSON.stringify(v||{}));
  const rankSnapshot=()=>({
    exactScores:clone(state.exactScores),
    rankOrder:clone(state.rankOrder),
    starOverrides:clone(state.starOverrides),
    assignments:clone(state.assignments)
  });
  const sig=s=>JSON.stringify(s);

  let pendingBefore=null;
  let undoState=null;

  function setUndoAvailable(on){
    if(undoBtn)undoBtn.disabled=!on;
  }
  function clearUndo(){
    undoState=null;
    setUndoAvailable(false);
  }

  const startDragV29=startDrag;
  startDrag=function(e){
    const card=e?.currentTarget?.closest?.('.rank-card');
    const list=card?.closest?.('.score-list');
    pendingBefore=(card&&list)?{
      id:decodeURIComponent(card.dataset.id||''),
      snapshot:rankSnapshot(),
      signature:sig(rankSnapshot())
    }:null;
    return startDragV29(e);
  };

  const endDragV29=endDrag;
  endDrag=function(e){
    const before=pendingBefore;
    pendingBefore=null;
    const out=endDragV29(e);
    if(before){
      const after=rankSnapshot();
      if(before.signature!==sig(after)){
        undoState={id:before.id,snapshot:before.snapshot,after,afterUpdatedAt:Number(state.updatedAt||0),epoch:window.__movie30HistoryEpoch||0};
        setUndoAvailable(true);
      }
    }
    return out;
  };

  const cancelDragV29=cancelDrag;
  cancelDrag=function(){
    pendingBefore=null;
    return cancelDragV29();
  };

  let undoPending=false;
  const warning=async()=>{
    const db=await openMovie30Db();if(!db)return;
    const rows=await new Promise(resolve=>{try{const tx=db.transaction('snapshots','readonly'),r=tx.objectStore('snapshots').getAll();r.onsuccess=()=>resolve((r.result||[]).filter(x=>String(x.id).startsWith('drag-undo-')&&x.status!=='complete'));r.onerror=tx.onabort=()=>resolve([])}catch(_){resolve([])}});
    if(!rows.length)return;
    let el=document.getElementById('movie30-drag-undo-warning');if(!el){el=document.createElement('div');el.id='movie30-drag-undo-warning';el.setAttribute('role','alert');el.style.cssText='position:sticky;top:0;z-index:502;padding:12px;background:#502b17;color:white';document.body.prepend(el)}
    el.textContent='未解決のドラッグUndo候補があります。内容をJSON保存して確認してください。 ';
    const b=document.createElement('button');b.textContent='Undo候補をJSON保存';b.onclick=()=>{const u=URL.createObjectURL(new Blob([JSON.stringify({type:'movie30-drag-undo-candidates',candidates:rows.map(movie30ExportUndoArchive)},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='films-drag-undo-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),2000)};el.append(b);
  };
  void window.__movie30StorageReady?.then(()=>warning());
  if(undoBtn)undoBtn.onclick=async()=>{
    if(!undoState||undoPending)return;
    const u=undoState,policy=Object.hasOwn(state,'scorePolicy')?state.scorePolicy:'legacy-v23';
    if(window.__movie30RecoveryBlocked||window.__movie30SaveFailed||window.__movie30TabConflict||window.__movie30BalancedScorePreview===true||policy!=='legacy-v23'||
      Number(state.updatedAt||0)!==Number(u.afterUpdatedAt||0)||(window.__movie30HistoryEpoch||0)!==u.epoch||sig(rankSnapshot())!==sig(u.after)){
      setSaveStatus('ドラッグUndoを停止しました · 保存状態と後の編集を確認してください');movie30StorageWarning(true,false);return;
    }
    undoPending=true;
    const before=deepCopy(state),candidate=deepCopy(state),archiveId='drag-undo-'+Date.now()+'-'+Math.random().toString(36).slice(2,9);
    try{
      for(const key of ['exactScores','rankOrder','starOverrides','assignments'])candidate[key]=clone(u.snapshot[key]);
      if(!movie30ValidState(candidate))throw Error('Invalid drag Undo candidate');
      const db=await openMovie30Db();
      const archived=db&&await new Promise(resolve=>{try{const tx=db.transaction('snapshots','readwrite');tx.objectStore('snapshots').add({id:archiveId,status:'pending',json:JSON.stringify({before,candidate}),updatedAt:Number(state.updatedAt||0)});tx.oncomplete=()=>resolve(true);tx.onerror=tx.onabort=()=>resolve(false)}catch(_){resolve(false)}});
      const recorded=archived&&await movie30Record(archiveId);
      if(!recorded||recorded.status!=='pending'||recorded.json!==JSON.stringify({before,candidate})||JSON.stringify(state)!==JSON.stringify(before))throw Error('Drag Undo archive unavailable or state changed');
      state=candidate;const pending=save(false),applied=JSON.stringify(state),saved=await pending;
      if(saved!==true){if(JSON.stringify(state)===applied){state=before;render()}throw Error('Drag Undo save failed')}
      if(JSON.stringify(state)!==applied){throw Error('Drag Undo changed during save')}
      const completed=await new Promise(resolve=>{try{const tx=db.transaction('snapshots','readwrite');tx.objectStore('snapshots').put({id:archiveId,status:'complete',json:JSON.stringify({before,candidate}),updatedAt:Number(state.updatedAt||0)});tx.oncomplete=()=>resolve(true);tx.onerror=tx.onabort=()=>resolve(false)}catch(_){resolve(false)}});
      if(!completed||(await movie30Record(archiveId))?.status!=='complete'){
        window.__movie30SaveFailed=true;setSaveStatus('作品は保存済み · Undo候補の完了記録を確認できません · JSONを保存してください');movie30StorageWarning(true,false);void warning();render();return;
      }
      clearUndo();render();
      const card=document.querySelector(`.rank-card[data-id="${encodeURIComponent(u.id)}"]`);
      if(card){card.scrollIntoView({behavior:'smooth',block:'center'});card.classList.add('just-placed');setTimeout(()=>card?.classList.remove('just-placed'),1800)}
      toast('直前のドラッグを戻しました');
    }catch(error){setSaveStatus('ドラッグUndoを保存できません · 候補を維持しました');movie30StorageWarning(true,false);void warning();console.error('Drag Undo stopped',error)}
    finally{undoPending=false}
  };
})();
;
// Feature module 18
(() => {
  // v31: add TV series as a top-level media type without disturbing movie-genre "ドラマ".
  const DRAMA_VALUE='tvseries';
  const DRAMA_LABEL='TVシリーズ';
  // Keep the existing localStorage key so anything briefly tagged under the prior label migrates cleanly.
  const DRAMA_STORE='movie30_media_drama_ids_v1';
  const VALID_MEDIA31=new Set(['movie','documentary','tvseries','other']);

  function readDramaIds(){
    try{
      const a=JSON.parse(localStorage.getItem(DRAMA_STORE)||'[]');
      return new Set(Array.isArray(a)?a:[]);
    }catch(_){return new Set();}
  }
  function writeDramaIds(set){
    try{localStorage.setItem(DRAMA_STORE,JSON.stringify([...set]))}catch(_){}
  }
  let dramaIds=readDramaIds();

  // v21 predates this type and normalizes unknown media values back to movie on load.
  // Restore separately remembered TV-series ids after v21 has finished.
  for(const id of [...dramaIds]){
    if(filmById(id)) state.mediaTypeOverrides[id]=DRAMA_VALUE;
    else dramaIds.delete(id);
  }
  writeDramaIds(dramaIds);

  function rawMedia31(f){
    if(!f)return 'movie';
    if(dramaIds.has(f.id))return DRAMA_VALUE;
    const v=String(state.mediaTypeOverrides?.[f.id]||f.mediaType||'movie');
    if(v==='series'||v==='drama')return dramaIds.has(f.id)?DRAMA_VALUE:'other';
    return VALID_MEDIA31.has(v)?v:'movie';
  }
  function mediaLabel31(f){
    const v=rawMedia31(f);
    return v==='documentary'?'ドキュメンタリー':v==='tvseries'?'TVシリーズ':v==='other'?'その他':'映画';
  }
  function setMedia31(f,value){
    if(!f)return;
    if(value===DRAMA_VALUE){
      dramaIds.add(f.id);
      state.mediaTypeOverrides[f.id]=DRAMA_VALUE;
    }else{
      dramaIds.delete(f.id);
      if(value==='movie')delete state.mediaTypeOverrides[f.id];
      else state.mediaTypeOverrides[f.id]=value;
    }
    writeDramaIds(dramaIds);
  }

  // Hidden legacy selects are not shown, but keep their option lists coherent.
  for(const id of ['newMediaType','qMediaType','editMediaType']){
    const s=document.getElementById(id); if(!s)continue;
    [...s.options].filter(o=>o.value==='drama'||o.value==='tvseries').forEach(o=>o.remove());
    const opt=new Option(DRAMA_LABEL,DRAMA_VALUE);
    const other=[...s.options].find(o=>o.value==='other');
    if(other)s.insertBefore(opt,other);else s.add(opt);
  }

  const addMediaChoice={newGenrePicker:'movie',qGenrePicker:'movie'};
  function mediaRow31(wrap){return wrap?.querySelectorAll('.struct-row')?.[0]||null;}
  function ensureDramaButton31(wrap){
    const row=mediaRow31(wrap); if(!row)return null;
    const host=row.querySelector('.struct-options')||row;
    host.querySelectorAll('[data-struct-value="drama"]').forEach(x=>x.remove());
    let b=host.querySelector(`[data-struct-value="${DRAMA_VALUE}"]`);
    if(!b){
      b=document.createElement('button');
      b.type='button'; b.className='struct-chip'; b.dataset.structValue=DRAMA_VALUE; b.dataset.multi='0'; b.textContent=DRAMA_LABEL;
      const other=host.querySelector('[data-struct-value="other"]');
      if(other)host.insertBefore(b,other);else host.appendChild(b);
    }else b.textContent=DRAMA_LABEL;
    return b;
  }
  function paintMediaRow31(row,value){
    row?.querySelectorAll('.struct-chip').forEach(b=>b.classList.toggle('on',b.dataset.structValue===value));
  }
  function bindAddMedia31(id,value){
    const wrap=document.getElementById(id); if(!wrap)return;
    ensureDramaButton31(wrap);
    const row=mediaRow31(wrap); if(!row)return;
    const selected=VALID_MEDIA31.has(value)?value:'movie';
    addMediaChoice[id]=selected;
    paintMediaRow31(row,selected);
    row.querySelectorAll('.struct-chip').forEach(b=>{
      const v=b.dataset.structValue;
      if(!VALID_MEDIA31.has(v))return;
      b.onclick=(ev)=>{
        ev.preventDefault(); ev.stopPropagation();
        addMediaChoice[id]=v;
        paintMediaRow31(row,v);
      };
    });
  }
  bindAddMedia31('newGenrePicker','movie');
  bindAddMedia31('qGenrePicker','movie');

  // TMDB selection can rebuild the quick-add picker; rebind our fourth media choice afterwards.
  const selectTmdbV30=selectTmdb;
  selectTmdb=async function(id){
    const out=await selectTmdbV30(id);
    const wrap=document.getElementById('qGenrePicker'),row=mediaRow31(wrap);
    const active=[...row?.querySelectorAll('.struct-chip.on')||[]].find(b=>VALID_MEDIA31.has(b.dataset.structValue));
    bindAddMedia31('qGenrePicker',active?.dataset.structValue||'movie');
    return out;
  };

  // v19 owns creation; overwrite only the chosen top-level media type after a successful add.
  function wrapAdd31(buttonId,pickerId){
    const btn=document.getElementById(buttonId); if(!btn||!btn.onclick)return;
    const previous=btn.onclick;
    btn.onclick=async function(ev){
      const chosen=addMediaChoice[pickerId]||'movie';
      const before=new Set((state.customFilms||[]).map(f=>f.id));
      const out=previous.call(this,ev);
      if(out&&typeof out.then==='function')await out;
      const created=(state.customFilms||[]).find(f=>!before.has(f.id));
      if(created){
        setMedia31(created,chosen);
        save(); render();
      }
      bindAddMedia31(pickerId,'movie');
      return out;
    };
  }
  wrapAdd31('addMovie','newGenrePicker');
  wrapAdd31('qAdd','qGenrePicker');

  function updateSheetMeta31(f){
    const el=document.getElementById('sheetMeta'); if(!el||!f)return;
    const origin=state.originOverrides?.[f.id]||'ハリウッド';
    const fv=state.formatOverrides?.[f.id]||'live';
    const format=fv==='animation'?'アニメ':fv==='hybrid'?'実写・アニメ':'実写';
    const rt=Number(state.runtimeOverrides?.[f.id]??f.runtime);
    el.textContent=`${f.year||''} · ${mediaLabel31(f)} · ${origin} · ${format}${Number.isFinite(rt)&&rt>0?' · '+rt+'分':''}`;
  }

  const openSheetV30=openSheet;
  openSheet=function(id){
    openSheetV30(id);
    const f=filmById(id); if(!f)return;
    const wrap=document.getElementById('editGenrePicker'); if(!wrap)return;
    ensureDramaButton31(wrap);
    const row=mediaRow31(wrap); if(!row)return;
    let current=rawMedia31(f);
    paintMediaRow31(row,current);
    row.querySelectorAll('.struct-chip').forEach(b=>{
      const v=b.dataset.structValue;
      if(!VALID_MEDIA31.has(v))return;
      b.onclick=(ev)=>{
        ev.preventDefault(); ev.stopPropagation();
        current=v;
        setMedia31(f,v);
        paintMediaRow31(row,current);
        save();
        updateSheetMeta31(f);
      };
    });
    // Older origin/format callbacks carry an old media value in their closure; if this is TV series,
    // re-assert it after those clicks so changing another field cannot silently erase the type.
    [...wrap.querySelectorAll('.struct-row')].slice(1,3).forEach(r=>r.querySelectorAll('.struct-chip').forEach(b=>{
      const old=b.onclick;
      b.onclick=function(ev){
        const out=old?.call(this,ev);
        if(current===DRAMA_VALUE){setMedia31(f,DRAMA_VALUE);save();updateSheetMeta31(f);}
        return out;
      };
    }));
    updateSheetMeta31(f);
  };

  // Add the fourth type to ranking/classification filters.
  for(const id of ['mediaFilterRank','mediaFilterClassify']){
    const s=document.getElementById(id); if(!s)continue;
    [...s.options].filter(o=>o.value==='drama'||o.value==='tvseries').forEach(o=>o.remove());
    const opt=new Option(DRAMA_LABEL,DRAMA_VALUE);
    const other=[...s.options].find(o=>o.value==='other');
    if(other)s.insertBefore(opt,other);else s.add(opt);
  }
  function filterDrama31(root,cardSel,sectionSel,value){
    if(value!==DRAMA_VALUE)return;
    document.querySelectorAll(`${root} ${cardSel}`).forEach(card=>{
      const f=filmById(decodeURIComponent(card.dataset.id||''));
      if(f&&rawMedia31(f)!==DRAMA_VALUE)card.remove();
    });
    document.querySelectorAll(`${root} ${sectionSel}`).forEach(sec=>{if(!sec.querySelector(cardSel))sec.style.display='none'});
    if(root==='#rankRoot')document.querySelectorAll('#rankRoot .score-bin').forEach(bin=>{if(!bin.querySelector(cardSel))bin.style.display='none'});
  }
  const renderRankV30=renderRank;
  renderRank=function(){
    const s=document.getElementById('mediaFilterRank'),v=s?.value||'';
    if(s&&v===DRAMA_VALUE)s.value='';
    renderRankV30();
    if(s)s.value=v;
    filterDrama31('#rankRoot','.rank-card','.rank-star',v);
  };
  const renderClassifyV30=renderClassify;
  renderClassify=function(){
    const s=document.getElementById('mediaFilterClassify'),v=s?.value||'';
    if(s&&v===DRAMA_VALUE)s.value='';
    renderClassifyV30();
    if(s)s.value=v;
    filterDrama31('#classifyRoot','.card','.section',v);
  };
  const mr=document.getElementById('mediaFilterRank');if(mr)mr.onchange=renderRank;
  const mc=document.getElementById('mediaFilterClassify');if(mc)mc.onchange=renderClassify;

  // Search can also match the new top-level type label.
  const matchV30=match;
  match=function(f,q){
    if(matchV30(f,q))return true;
    if(!q)return true;
    return window.Movie30SearchQueries.taxonomyLabel(q,mediaLabel31(f));
  };

  // Replace the old diagnostic build marker text; index/app-version remain the authority.
  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build 20260924t';

  save(false);
  render();
})();
;
// Feature module 19
(() => {
  // v33: authoritative rebuild of media/origin taxonomy.
  // Origin = 日本 / ハリウッド / その他. Korea, France, UK-only, etc. => その他.
  // Media = 映画 / TVシリーズ / その他. Short-video-like works => その他.
  const BUILD33='20260925v';
  const MEDIA=[['movie','映画'],['drama','TVシリーズ'],['other','その他']];
  const ORIGIN=[['日本','日本'],['ハリウッド','ハリウッド'],['その他','その他']];
  const MEDIA_OK=new Set(MEDIA.map(x=>x[0]));
  const ORIGIN_OK=new Set(ORIGIN.map(x=>x[0]));
  const MEDIA_KEY='movie30_media_v33_v1';
  const ORIGIN_KEY='movie30_origin_v33_v1';
  const MANUAL_KEY='movie30_reclass_v33_manual_v1';
  const PROGRESS_KEY='movie30_reclass_v33_progress_v1';
  const RESET_KEY='movie30_reclass_v33_reset_v1';
  const RESET_VERSION='20260925-hollywood-1';
  const LEGACY_TV_KEY='movie30_media_drama_ids_v1';

  const readObj=k=>{try{const v=JSON.parse(localStorage.getItem(k)||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch(_){return {}}};
  const writeObj=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}};
  const readSet=k=>{try{const v=JSON.parse(localStorage.getItem(k)||'[]');return new Set(Array.isArray(v)?v:[])}catch(_){return new Set()}};
  const writeSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify([...v]))}catch(_){}};

  let mediaMap=readObj(MEDIA_KEY), originMap=readObj(ORIGIN_KEY), manual=readSet(MANUAL_KEY);
  for(const id of Object.keys(originMap)) if(originMap[id]==='邦画') originMap[id]='日本';

  function info(f){
    const x=titleInfo(f)||{};
    return {title:String(displayTitle(f)||''),original:String(x.originalTitle||''),english:String(x.englishTitle||f.lbTitle||''),category:String(filmCategory(f)||''),year:Number(f.year)||0};
  }
  function blob(f){const x=info(f);return `${x.title} ${x.original} ${x.english} ${x.category}`.toLowerCase();}
  function norm(s){return String(s||'').normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]+/g,'');}
  function japaneseHint(f){
    const x=info(f),b=blob(f),cat=x.category;
    if(cat==='邦画'||cat==='日本'||cat.includes('スタジオジブリ')||cat.includes('コナン映画')||cat==='ほかアニメ')return true;
    if(/[\u3040-\u30ff]/.test(x.original))return true;
    return /(?:新世紀エヴァンゲリオン|end of evangelion|perfect blue|パーフェクトブルー|東京ゴッドファーザーズ|tokyo godfathers|千年女優|millennium actress|風の谷のナウシカ|もののけ姫|千と千尋|魔女の宅急便|となりのトトロ|紅の豚|ハウルの動く城|天空の城ラピュタ|崖の上のポニョ|かぐや姫の物語|君の名は|天気の子|すずめの戸締まり|ドラえもん|名探偵コナン|ルパン三世|カリオストロ|チェンソーマン|chainsaw man|鬼滅の刃|呪術廻戦|akira\b|アキラ|攻殻機動隊|battle royale|バトル.?ロワイアル|七人の侍|羅生門|用心棒|生きる|天国と地獄|ゴジラ|リング\b|呪怨|告白|万引き家族|drive my car|ドライブ.?マイ.?カー|誰も知らない|海街diary|ソナチネ|踊る大捜査線|十角館|ani\*?kuri|on your mark)/i.test(b);
  }
  function tvHint(f){
    const x=info(f),b=blob(f),raw=String(f.mediaType||'');
    if(f.tmdbType==='tv'||raw==='series'||raw==='drama')return true;
    if(/(?:squid game|イカゲーム|chernobyl|チェルノブイリ|十角館の殺人|the decagon house murders|breaking bad|better call saul|true detective|black mirror|mindhunter|band of brothers|the wire)/i.test(b))return true;
    if((/^(?:spec|spec ~ first blood)$/i.test(x.title.trim())||/^(?:spec|spec ~ first blood)$/i.test(x.english.trim()))&&x.year===2010)return true;
    return (x.title==='新世紀エヴァンゲリオン'||/^neon genesis evangelion$/i.test(x.english.trim()))&&x.year===1995;
  }
  function miscHint(f){
    const b=blob(f),rt=Number(state.runtimeOverrides?.[f.id]??f.runtime),raw=String(f.mediaType||'');
    if(/(?:lecture|講座|making[ -]?of|メイキング|music video|ミュージック.?ビデオ|\bmv\b|\bpv\b|ani\*?kuri|on your mark|concert|コンサート|the eras tour|ライブ映像|live at|short video|ショートビデオ)/i.test(b))return true;
    return raw==='other'&&Number.isFinite(rt)&&rt>0&&rt<=40&&!tvHint(f);
  }
  function heuristicMedia(f){if(miscHint(f))return 'other';if(tvHint(f))return 'drama';return 'movie';}
  function heuristicOrigin(f){if(japaneseHint(f))return '日本';return 'その他';}
  function countryOrigin(countries,language=''){
    const cs=Array.isArray(countries)?countries.filter(Boolean):[];
    if(cs.includes('JP'))return '日本';
    if(cs.includes('US'))return 'ハリウッド';
    if(cs.length)return 'その他';
    return language==='ja'?'日本':'その他';
  }
  function mediaOf(f){const type=state.letterboxdMeta?.[f?.id]?.contentType;if(type==='tv_episode'||type==='tv_series')return 'drama';return MEDIA_OK.has(mediaMap[f?.id])?mediaMap[f.id]:'movie';}
  function originOf(f){return ORIGIN_OK.has(originMap[f?.id])?originMap[f.id]:'その他';}
  function mediaLabel(f){return (MEDIA.find(x=>x[0]===mediaOf(f))||MEDIA[0])[1];}
  function persist(){writeObj(MEDIA_KEY,mediaMap);writeObj(ORIGIN_KEY,originMap);const tv=new Set(Object.entries(mediaMap).filter(([,v])=>v==='drama').map(([id])=>id));writeSet(LEGACY_TV_KEY,tv);}
  function apply(){for(const f of allFilms()){const m=MEDIA_OK.has(mediaMap[f.id])?mediaMap[f.id]:heuristicMedia(f);const o=ORIGIN_OK.has(originMap[f.id])?originMap[f.id]:heuristicOrigin(f);mediaMap[f.id]=m;originMap[f.id]=o;state.mediaTypeOverrides[f.id]=m;state.originOverrides[f.id]=o;}persist();}
  function setMedia(f,v,manualPick=false){if(!f||!MEDIA_OK.has(v))return;mediaMap[f.id]=v;state.mediaTypeOverrides[f.id]=v;if(manualPick){manual.add(f.id);writeSet(MANUAL_KEY,manual)}persist();}
  function setOrigin(f,v,manualPick=false){if(!f||!ORIGIN_OK.has(v))return;originMap[f.id]=v;state.originOverrides[f.id]=v;if(manualPick){manual.add(f.id);writeSet(MANUAL_KEY,manual)}persist();}

  let reset=false;try{reset=localStorage.getItem(RESET_KEY)===RESET_VERSION}catch(_){}
  if(!reset){
    mediaMap={};originMap={};manual=new Set();
    for(const f of allFilms()){mediaMap[f.id]=heuristicMedia(f);originMap[f.id]=heuristicOrigin(f);}
    writeSet(MANUAL_KEY,manual);writeSet(PROGRESS_KEY,new Set());
    try{localStorage.setItem(RESET_KEY,RESET_VERSION)}catch(_){}
  }
  apply();save(false);

  function row(wrap,i){return wrap?.querySelectorAll('.struct-row')?.[i]||null;}
  function fillRow(r,options,selected,onPick){if(!r)return;const host=r.querySelector('.struct-options')||r;host.innerHTML=options.map(([v,l])=>`<button type="button" class="struct-chip${v===selected?' on':''}" data-struct-value="${v}" data-multi="0">${l}</button>`).join('');host.querySelectorAll('.struct-chip').forEach(b=>b.onclick=e=>{e.preventDefault();e.stopPropagation();const v=b.dataset.structValue;host.querySelectorAll('.struct-chip').forEach(x=>x.classList.toggle('on',x===b));onPick?.(v);});}
  function mapOldOrigin(v){if(v==='邦画'||v==='日本')return '日本';if(v==='ハリウッド')return 'ハリウッド';return 'その他';}
  const addChoice={newGenrePicker:{media:'movie',origin:'その他'},qGenrePicker:{media:'movie',origin:'その他'}};
  function bindAdd(id,m='movie',o='その他'){
    const wrap=document.getElementById(id);if(!wrap)return;
    m=MEDIA_OK.has(m)?m:'movie';o=ORIGIN_OK.has(o)?o:mapOldOrigin(o);addChoice[id]={media:m,origin:o};
    fillRow(row(wrap,0),MEDIA,m,v=>addChoice[id].media=v);fillRow(row(wrap,1),ORIGIN,o,v=>addChoice[id].origin=v);
  }
  bindAdd('newGenrePicker');bindAdd('qGenrePicker');

  const selectTmdbBase=selectTmdb;
  selectTmdb=async function(id){
    const out=await selectTmdbBase(id),wrap=document.getElementById('qGenrePicker');
    const oldM=[...row(wrap,0)?.querySelectorAll('.struct-chip.on')||[]][0]?.dataset.structValue||'movie';
    const oldO=[...row(wrap,1)?.querySelectorAll('.struct-chip.on')||[]][0]?.dataset.structValue||'その他';
    bindAdd('qGenrePicker',oldM==='drama'?'drama':oldM==='other'?'other':'movie',mapOldOrigin(oldO));return out;
  };
  function wrapAdd(buttonId,pickerId){
    const btn=document.getElementById(buttonId);if(!btn||!btn.onclick)return;const prev=btn.onclick;
    btn.onclick=async function(ev){const chosen={...(addChoice[pickerId]||{media:'movie',origin:'その他'})},before=new Set((state.customFilms||[]).map(f=>f.id));const out=prev.call(this,ev);if(out&&typeof out.then==='function')await out;const f=(state.customFilms||[]).find(x=>!before.has(x.id));if(f){setMedia(f,chosen.media,true);setOrigin(f,chosen.origin,true);save();render();}bindAdd(pickerId);return out;};
  }
  wrapAdd('addMovie','newGenrePicker');wrapAdd('qAdd','qGenrePicker');

  function updateMeta(f){const el=document.getElementById('sheetMeta');if(!el||!f)return;const fv=state.formatOverrides?.[f.id]||'live',fl=fv==='animation'?'アニメ':fv==='hybrid'?'実写・アニメ':'実写',rt=Number(state.runtimeOverrides?.[f.id]??f.runtime);el.textContent=`${f.year||''} · ${mediaLabel(f)} · ${originOf(f)} · ${fl}${Number.isFinite(rt)&&rt>0?' · '+rt+'分':''}`;}
  const openSheetBase=openSheet;
  openSheet=function(id){openSheetBase(id);const f=filmById(id),wrap=document.getElementById('editGenrePicker');if(!f||!wrap)return;fillRow(row(wrap,0),MEDIA,mediaOf(f),v=>{setMedia(f,v,true);save();updateMeta(f)});fillRow(row(wrap,1),ORIGIN,originOf(f),v=>{setOrigin(f,v,true);save();updateMeta(f)});updateMeta(f);};

  function setFilter(id,label,options){const s=document.getElementById(id);if(!s)return;const old=s.value;s.innerHTML=`<option value="">${label}: すべて</option>`+options.map(([v,l])=>`<option value="${v}">${l}</option>`).join('');if([...s.options].some(o=>o.value===old))s.value=old;}
  function normalizeFilters(){for(const suffix of ['Rank','Classify']){setFilter('mediaFilter'+suffix,'種別',MEDIA);setFilter('originFilter'+suffix,'制作区分',ORIGIN);}}
  function postFilter(root,cardSel,sectionSel,m,o){if(m||o){const films=filmLookupForRender();document.querySelectorAll(`${root} ${cardSel}`).forEach(card=>{const f=films.get(decodeURIComponent(card.dataset.id||''));if(f&&((m&&mediaOf(f)!==m)||(o&&originOf(f)!==o)))card.remove();});}document.querySelectorAll(`${root} ${sectionSel}`).forEach(sec=>{if(!sec.querySelector(cardSel))sec.style.display='none'});if(root==='#rankRoot')document.querySelectorAll('#rankRoot .score-bin').forEach(bin=>{if(!bin.querySelector(cardSel))bin.style.display='none'});}
  const renderRankBase=renderRank;
  renderRank=function(){normalizeFilters();const ms=document.getElementById('mediaFilterRank'),os=document.getElementById('originFilterRank'),m=ms?.value||'',o=os?.value||'';if(ms)ms.value='';if(os)os.value='';renderRankBase();normalizeFilters();if(ms&&[...ms.options].some(x=>x.value===m))ms.value=m;if(os&&[...os.options].some(x=>x.value===o))os.value=o;postFilter('#rankRoot','.rank-card','.rank-star',m,o);};
  const renderClassBase=renderClassify;
  renderClassify=function(){normalizeFilters();const ms=document.getElementById('mediaFilterClassify'),os=document.getElementById('originFilterClassify'),m=ms?.value||'',o=os?.value||'';if(ms)ms.value='';if(os)os.value='';renderClassBase();normalizeFilters();if(ms&&[...ms.options].some(x=>x.value===m))ms.value=m;if(os&&[...os.options].some(x=>x.value===o))os.value=o;postFilter('#classifyRoot','.card','.section',m,o);};
  normalizeFilters();
  for(const [id,fn] of [['mediaFilterRank',renderRank],['originFilterRank',renderRank],['mediaFilterClassify',renderClassify],['originFilterClassify',renderClassify]]){const e=document.getElementById(id);if(e)e.onchange=fn;}
  const matchBase=match;match=function(f,q){if(matchBase(f,q))return true;if(!q)return true;return window.Movie30SearchQueries.taxonomyLabel(q,`${mediaLabel(f)} ${originOf(f)}`);};

  const addLbBase=addLbFilm;
  addLbFilm=function(meta){const f=addLbBase(meta);if(!f)return f;mediaMap[f.id]=meta?.tmdbType==='tv'?'drama':heuristicMedia(f);originMap[f.id]=heuristicOrigin(f);apply();save();return f;};

  const data=document.getElementById('page-data');let panel=document.getElementById('reclassStatus33');
  if(data&&!panel){panel=document.createElement('div');panel.id='reclassStatus33';panel.className='panel';panel.innerHTML='<h2>作品分類の再確認</h2><div class="api-status" id="reclassText33">準備中…</div>';const marker=document.getElementById('movie30BuildV29');if(marker)data.insertBefore(panel,marker);else data.appendChild(panel);}
  const status=(t,cls='')=>{const e=document.getElementById('reclassText33');if(e){e.textContent=t;e.className='api-status '+cls;}};

  function scoreCandidate(f,r){const x=info(f),yr=Number(String(r.release_date||r.first_air_date||'').slice(0,4))||0,a=[x.title,x.original,x.english].map(norm).filter(Boolean),b=[r.title,r.original_title,r.name,r.original_name].map(norm).filter(Boolean);let s=0;if(x.year&&yr&&x.year===yr)s+=8;if(a.some(u=>b.includes(u)))s+=9;else if(a.some(u=>b.some(v=>u&&v&&(u.includes(v)||v.includes(u)))))s+=4;if(r.media_type===(heuristicMedia(f)==='drama'?'tv':'movie'))s+=2;return s;}
  async function resolveTmdb(f){
    if(typeof tmdbFetch!=='function'||typeof getTmdbCredential!=='function'||!getTmdbCredential())return null;
    const x=info(f),q=x.english||x.original||x.title;if(!q)return null;
    const res=await tmdbFetch('/search/multi',{query:q,language:'en-US',include_adult:'false'}),arr=(res?.results||[]).filter(r=>r.media_type==='movie'||r.media_type==='tv');if(!arr.length)return null;
    arr.sort((a,b)=>scoreCandidate(f,b)-scoreCandidate(f,a));const r=arr[0];if(scoreCandidate(f,r)<8)return null;
    let media=r.media_type==='tv'?'drama':'movie',origin='その他';
    if(r.media_type==='tv')origin=countryOrigin(r.origin_country||[],r.original_language||'');
    else{
      try{const d=await tmdbFetch('/movie/'+r.id,{language:'en-US'}),countries=(d?.production_countries||[]).map(c=>c.iso_3166_1);origin=countryOrigin(countries,r.original_language||'');const rt=Number(d?.runtime);if((miscHint(f))||(Number.isFinite(rt)&&rt>0&&rt<=40&&String(f.mediaType||'')==='other'))media='other';}
      catch(_){origin=r.original_language==='ja'?'日本':heuristicOrigin(f);}
    }
    if(miscHint(f))media='other';
    return {media,origin};
  }
  let running=false;
  async function deepReclass(){
    if(running)return;running=true;let credential='';try{credential=getTmdbCredential?.()||''}catch(_){}
    if(!credential){status('一次分類は完了。TMDB設定があると全作品をさらに照合できます。');running=false;return;}
    const films=allFilms(),done=readSet(PROGRESS_KEY),queue=films.filter(f=>!done.has(f.id));if(!queue.length){status(`再分類完了 · ${films.length}作品を確認済み`,'ok');running=false;return;}
    let completed=done.size,index=0,dirty=0;status(`再分類中… ${completed}/${films.length}`);
    async function worker(){while(true){const i=index++;if(i>=queue.length)return;const f=queue[i];try{const c=await resolveTmdb(f);if(c&&!manual.has(f.id)){mediaMap[f.id]=c.media;originMap[f.id]=c.origin;state.mediaTypeOverrides[f.id]=c.media;state.originOverrides[f.id]=c.origin;dirty++;}}catch(_){}done.add(f.id);completed++;if(completed%10===0||completed===films.length){writeSet(PROGRESS_KEY,done);persist();if(dirty){save(false);dirty=0;}status(`再分類中… ${Math.min(completed,films.length)}/${films.length}`);}await new Promise(r=>setTimeout(r,80));}}
    await Promise.all([worker(),worker(),worker()]);writeSet(PROGRESS_KEY,done);apply();save();render();status(`再分類完了 · ${films.length}作品を確認済み`,'ok');running=false;
  }
  setTimeout(deepReclass,1000);
  const marker=document.getElementById('movie30BuildV29');if(marker)marker.textContent='app build '+BUILD33;
  render();
})();
;
// Feature module 20
(() => {
  // v34: keep card media badges in sync with the v33 authoritative media taxonomy.
  // IMPORTANT: no MutationObserver here. The previous observer rescanned all 600+ cards
  // after every text mutation and could create an update loop on iPhone.
  const BUILD34='20260925x';

  function mediaLabel34(f){
    const v=String(state.mediaTypeOverrides?.[f?.id] || f?.mediaType || 'movie');
    if(v==='drama'||v==='series') return 'TVシリーズ';
    if(v==='other') return 'その他';
    return '映画';
  }

  function fixBadges34(root=document){
    root.querySelectorAll?.('[data-id]').forEach(card=>{
      const pill=card.querySelector?.('.media-pill');
      if(!pill) return;
      const raw=card.dataset.id||'';
      let id=raw;
      try{id=decodeURIComponent(raw)}catch(_){}
      const f=filmById(id);
      if(!f) return;
      const label=mediaLabel34(f);
      if(pill.textContent!==label) pill.textContent=label;
    });
  }

  const renderRankPrev=renderRank;
  renderRank=function(){
    const out=renderRankPrev();
    fixBadges34(document.getElementById('rankRoot')||document);
    return out;
  };

  const renderClassifyPrev=renderClassify;
  renderClassify=function(){
    const out=renderClassifyPrev();
    fixBadges34(document.getElementById('classifyRoot')||document);
    return out;
  };

  // One initial pass is enough; subsequent changes are handled by the render wrappers above.
  fixBadges34();
  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD34;
})();
;
// Feature module 21
(() => {
  // v36: Letterboxd TV ids must use /tv/{id}, not /movie/{id}.
  // Also repair the current unscored Letterboxd batch from the verified RSS and prefer ja-JP titles.
  const BUILD36='20260925z';
  const BAD_CLEANUP_KEY='movie30_lb_bad_batch_cleanup_v35';
  try{localStorage.setItem(BAD_CLEANUP_KEY,'1')}catch(_){}

  const GENRE_ID_MAP={
    878:'SF',28:'アクション',9648:'ミステリー',53:'スリラー',27:'ホラー',80:'クライム',18:'ドラマ',
    35:'コメディ',10749:'恋愛',10402:'ミュージカル',10752:'戦争',36:'歴史',14:'ファンタジー',12:'アドベンチャー'
  };

  function localText(el,name){
    for(const c of el?.children||[])if(c.localName===name)return (c.textContent||'').trim();
    return '';
  }
  function normalizeUri(v){return String(v||'').trim().replace(/\/$/,'');}
  function parseLb36(xml){
    const doc=new DOMParser().parseFromString(String(xml||''),'application/xml');
    if(doc.querySelector('parsererror'))throw new Error('Letterboxd RSSを解析できませんでした');
    return [...doc.querySelectorAll('item')].map(it=>{
      const movieId=localText(it,'movieId'),tvId=localText(it,'tvId'),link=localText(it,'link');
      return {
        title:localText(it,'filmTitle'),year:localText(it,'filmYear'),rating:localText(it,'memberRating'),
        tmdbId:tvId||movieId,tmdbType:tvId?'tv':'movie',watchedDate:localText(it,'watchedDate'),
        link,uri:link
      };
    }).filter(x=>x.title&&x.year);
  }
  parseLbRss=parseLb36;

  function classify36(d,type){
    const countryCodes=type==='tv'
      ? (d.origin_country||[]).filter(Boolean)
      : (d.production_countries||[]).map(x=>x.iso_3166_1).filter(Boolean);
    const lang=String(d.original_language||'');
    const origin=countryCodes.includes('US')?'ハリウッド':(countryCodes.includes('JP')?'日本':(lang==='ja'?'日本':'その他'));
    const ids=(d.genres||[]).map(g=>Number(g.id));
    const genres=[...new Set(ids.map(id=>GENRE_ID_MAP[id]).filter(Boolean))];
    const animation=ids.includes(16);
    const documentary=ids.includes(99);
    const runtime=Number(type==='tv'?(Array.isArray(d.episode_run_time)?d.episode_run_time[0]:null):d.runtime)||null;
    return {origin,media:type==='tv'?'other':(documentary?'documentary':'movie'),format:animation?'animation':'live',genres,runtime};
  }

  // Replace v21's wrapper: it called the old movie-only enrichment first, which is exactly what caused
  // tvId 88570 (Your Turn to Kill) to become movieId 88570 (Cat Food).
  enrichFromTmdb=async function(meta){
    const type=meta?.tmdbType==='tv'?'tv':'movie';
    const id=meta?.tmdbId;
    const fallback={...meta,englishTitle:meta?.englishTitle||meta?.title||'',tmdbType:type};
    if(!id||!getTmdbCredential())return fallback;
    try{
      const d=await tmdbFetch(`/${type}/${id}`,{language:'ja-JP'});
      const title=String(type==='tv'?(d.name||meta.title||''):(d.title||meta.title||'')).trim();
      const original=String(type==='tv'?(d.original_name||''):(d.original_title||'')).trim();
      return {
        ...meta,
        title:title||meta.title,
        originalTitle:original,
        englishTitle:meta.title||meta.englishTitle||title,
        year:String(type==='tv'?(d.first_air_date||meta.year||''):(d.release_date||meta.year||'')).slice(0,4)||meta.year,
        tmdbId:Number(id),tmdbType:type,_autoClass:classify36(d,type)
      };
    }catch(_){
      return fallback;
    }
  };

  function readObj(key){try{const v=JSON.parse(localStorage.getItem(key)||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch(_){return {}}}
  function writeObj(key,v){try{localStorage.setItem(key,JSON.stringify(v))}catch(_){}}
  function readArr(key){try{const v=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(v)?v:[]}catch(_){return []}}
  function persistMediaOrigin36(id,media,origin){
    if(media){const m=readObj('movie30_media_v33_v1');m[id]=media;writeObj('movie30_media_v33_v1',m);state.mediaTypeOverrides[id]=media;}
    if(origin){const o=readObj('movie30_origin_v33_v1');o[id]=origin;writeObj('movie30_origin_v33_v1',o);state.originOverrides[id]=origin;}
    const tv=new Set(readArr('movie30_media_drama_ids_v1'));
    if(media==='drama')tv.add(id);else tv.delete(id);
    try{localStorage.setItem('movie30_media_drama_ids_v1',JSON.stringify([...tv]))}catch(_){}
  }

  function applyBaseline36(f,item){
    const rating=Number(item.rating);
    f.title=item.title;
    f.originalTitle='';
    f.englishTitle=item.title;
    f.lbTitle=item.title;
    f.year=item.year?Number(item.year)||item.year:f.year;
    f.uri=item.link||f.uri;
    f.tmdbId=item.tmdbId?Number(item.tmdbId):null;
    f.tmdbType=item.tmdbType;
    if(Number.isFinite(rating)&&rating>=.5){f.star=rating;state.starOverrides[f.id]=rating;}
    state.titleOverrides[f.id]={...(state.titleOverrides[f.id]||{}),title:item.title,originalTitle:'',englishTitle:item.title,tmdbId:f.tmdbId};
    if(item.tmdbType==='tv')persistMediaOrigin36(f.id,'drama',null);
  }

  async function enrichExisting36(f,item){
    if(!item.tmdbId||!getTmdbCredential())return false;
    try{
      const type=item.tmdbType==='tv'?'tv':'movie';
      const d=await tmdbFetch(`/${type}/${item.tmdbId}`,{language:'ja-JP'});
      const c=classify36(d,type);
      const localTitle=String(type==='tv'?(d.name||item.title):(d.title||item.title)).trim()||item.title;
      const original=String(type==='tv'?(d.original_name||''):(d.original_title||'')).trim();
      const jpTitle=(c.origin==='日本'&&localTitle)?localTitle:item.title;
      f.title=jpTitle;
      f.originalTitle=original;
      f.englishTitle=item.title;
      f.lbTitle=item.title;
      f.tmdbId=Number(item.tmdbId);
      f.tmdbType=type;
      const y=String(type==='tv'?(d.first_air_date||item.year||''):(d.release_date||item.year||'')).slice(0,4);
      if(y)f.year=Number(y)||y;
      state.titleOverrides[f.id]={...(state.titleOverrides[f.id]||{}),title:jpTitle,originalTitle:original,englishTitle:item.title,tmdbId:Number(item.tmdbId)};
      persistMediaOrigin36(f.id,type==='tv'?'drama':(c.media==='documentary'?'other':'movie'),c.origin);
      if(state.formatOverrides[f.id]!=='hybrid')state.formatOverrides[f.id]=c.format;
      if(c.genres.length)state.genreOverrides[f.id]=c.genres;
      if(c.runtime)state.runtimeOverrides[f.id]=c.runtime;
      f._lbMetaFixedV36=true;
      return true;
    }catch(_){return false;}
  }

  async function mapLimit36(items,limit,fn){
    let i=0;
    async function worker(){while(i<items.length){const n=i++;await fn(items[n],n)}}
    await Promise.all(Array.from({length:Math.min(limit,items.length)},worker));
  }

  async function repairCurrentBatch36(){
    try{
      const r=await fetch('./letterboxd-gjbkic.xml?v='+Date.now(),{cache:'no-store'});
      if(!r.ok)return;
      const xml=await r.text();
      const doc=new DOMParser().parseFromString(xml,'application/xml');
      const channel=(doc.querySelector('channel > title')?.textContent||'').toLowerCase();
      if(!channel.includes('letterboxd - gjbkic'))return;
      const items=parseLb36(xml),byUri=new Map(items.map(x=>[normalizeUri(x.link),x]));
      const targets=(state.customFilms||[]).filter(f=>{
        if(f.source!=='letterboxd')return false;
        if(Object.prototype.hasOwnProperty.call(state.exactScores||{},f.id))return false;
        return byUri.has(normalizeUri(f.uri));
      });
      if(!targets.length)return;

      let baseline=0;
      for(const f of targets){
        const item=byUri.get(normalizeUri(f.uri));
        if(!item)continue;
        applyBaseline36(f,item);baseline++;
      }
      if(baseline){save(false);render();}

      let enriched=0;
      await mapLimit36(targets,4,async f=>{
        const item=byUri.get(normalizeUri(f.uri));
        if(item&&await enrichExisting36(f,item))enriched++;
      });
      if(baseline||enriched){
        save();render();
        toast(`Letterboxdの作品情報を${baseline}本修正しました`);
      }
    }catch(_){}
  }

  // Run after the rest of the current synchronous patch stack has settled.
  setTimeout(repairCurrentBatch36,350);
  const marker=document.getElementById('movie30BuildV29');if(marker)marker.textContent='app build '+BUILD36;
})();
;
// Feature module 22
(() => {
  // v35: remove the accidental 30-item Letterboxd bulk import and never trust proxy RSS for gjbkic.
  const BUILD='20260925y';
  const BASE_TOTAL=623;
  const CLEANUP_KEY='movie30_lb_bad_batch_cleanup_v35';
  const GH_OWNER='gjbkic', GH_REPO='movie-ratings', GH_BRANCH='main';
  const TOKEN_KEY='movie30_github_sync_token_v1';
  const TRIGGER_PATH='letterboxd-sync-trigger.txt';
  const RESULT_PATH='letterboxd-sync-result.json';
  const RSS_PATH='letterboxd-gjbkic.xml';

  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  const token=()=>{try{return localStorage.getItem(TOKEN_KEY)||''}catch(_){return ''}};
  function b64decode(s){const bin=atob(String(s||'').replace(/\s/g,'')),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return new TextDecoder().decode(a)}
  function b64encode(s){const a=new TextEncoder().encode(String(s||''));let bin='';for(let i=0;i<a.length;i+=0x8000)bin+=String.fromCharCode(...a.subarray(i,i+0x8000));return btoa(bin)}
  async function gh(path,opt={}){
    const t=token(); if(!t)throw new Error('GitHub同期トークンがありません');
    const r=await fetch(`https://api.github.com/repos/${GH_OWNER}/${GH_REPO}/contents/${path}`,{...opt,cache:'no-store',headers:{Accept:'application/vnd.github+json',Authorization:`Bearer ${t}`,'X-GitHub-Api-Version':'2022-11-28',...(opt.headers||{})}});
    if(!r.ok){let m=`GitHub HTTP ${r.status}`;try{const j=await r.json();if(j?.message)m+=': '+j.message}catch(_){}throw new Error(m)}
    return await r.json();
  }
  async function ghText(path){const j=await gh(path);return {text:b64decode(j.content||''),sha:j.sha||''}}
  async function putTrigger(v){
    let cur=await ghText(TRIGGER_PATH);
    let body={message:'Trigger Letterboxd RSS refresh',content:b64encode(v+'\n'),branch:GH_BRANCH,sha:cur.sha};
    try{return await gh(TRIGGER_PATH,{method:'PUT',body:JSON.stringify(body),headers:{'Content-Type':'application/json'}})}catch(_){cur=await ghText(TRIGGER_PATH);body.sha=cur.sha;return await gh(TRIGGER_PATH,{method:'PUT',body:JSON.stringify(body),headers:{'Content-Type':'application/json'}})}
  }
  function validateOwnRss(xml){
    const doc=new DOMParser().parseFromString(String(xml||''),'application/xml');
    if(doc.querySelector('parsererror'))throw new Error('RSS形式が不正です');
    const channelTitle=(doc.querySelector('channel > title')?.textContent||'').trim().toLowerCase();
    const creators=[...doc.querySelectorAll('item')].slice(0,10).map(it=>[...it.children].find(c=>c.localName==='creator')?.textContent?.trim().toLowerCase()||'').filter(Boolean);
    if(!channelTitle.includes('letterboxd - gjbkic'))throw new Error('gjbkic本人のRSSと確認できませんでした');
    if(creators.length&&creators.some(x=>x!=='gjbkic'))throw new Error('RSS作成者がgjbkicと一致しません');
    return true;
  }
  async function serverRss(){
    const trigger=`movie30-safe-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
    await putTrigger(trigger);
    const started=Date.now();let result=null;
    while(Date.now()-started<70000){await sleep(2200);try{const r=JSON.parse((await ghText(RESULT_PATH)).text);if(r?.trigger===trigger){result=r;break}}catch(_){}}
    if(!result)throw new Error('サーバー側の確認が70秒以内に完了しませんでした');
    if(result.status!=='ok')throw new Error(result.error||'Letterboxd RSS取得失敗');
    const xml=(await ghText(RSS_PATH)).text;validateOwnRss(xml);return {xml,result};
  }
  async function verifiedSnapshot(){
    const r=await fetch('./letterboxd-gjbkic.xml?v='+Date.now(),{cache:'no-store'});
    if(!r.ok)throw new Error('保存済み本人RSSを取得できませんでした');
    const xml=await r.text();validateOwnRss(xml);return xml;
  }

  function removeFilmCompletely(id){
    state.customFilms=(state.customFilms||[]).filter(f=>f.id!==id);
    for(const k of ['assignments','starOverrides','exactScores','titleOverrides','categoryOverrides','mediaTypeOverrides','genreOverrides','originOverrides','formatOverrides','runtimeOverrides']){
      if(state[k]&&typeof state[k]==='object')delete state[k][id];
    }
    for(const k of Object.keys(state.rankOrder||{}))state.rankOrder[k]=(state.rankOrder[k]||[]).filter(x=>x!==id);
  }
  function cleanupBadBatch(){
    try{if(localStorage.getItem(CLEANUP_KEY)==='1')return 0}catch(_){}
    const excess=Math.max(0,allFilms().length-BASE_TOTAL);
    if(!excess){try{localStorage.setItem(CLEANUP_KEY,'1')}catch(_){}return 0}
    const candidates=(state.customFilms||[]).filter(f=>f.source==='letterboxd'&&!Object.prototype.hasOwnProperty.call(state.exactScores||{},f.id)).sort((a,b)=>Number(b._seq||0)-Number(a._seq||0));
    const doomed=candidates.slice(0,excess);
    for(const f of doomed)removeFilmCompletely(f.id);
    if(doomed.length){save(false);render()}
    // Mark complete only if the app is back at the known-good total; otherwise leave it retryable and do not delete unrelated entries.
    if(allFilms().length<=BASE_TOTAL){try{localStorage.setItem(CLEANUP_KEY,'1')}catch(_){}}
    return doomed.length;
  }

  async function applyVerified(xml){
    validateOwnRss(xml);
    const items=parseLbRss(xml),seen=new Set();let added=0,updated=0,skipped=0;
    for(const raw of items){
      const sig=raw.tmdbId||normKey(raw.title)+raw.year;if(seen.has(sig))continue;seen.add(sig);
      const rating=Number(raw.rating);if(!Number.isFinite(rating)||rating<.5){skipped++;continue}
      const existing=findExistingFilm(raw);
      if(existing){
        if(filmStar(existing)!==rating){state.starOverrides[existing.id]=rating;updated++}
        if(raw.tmdbId&&!titleInfo(existing).tmdbId)state.titleOverrides[existing.id]={...(state.titleOverrides[existing.id]||{}),tmdbId:Number(raw.tmdbId)};
        continue;
      }
      const meta=await enrichFromTmdb({...raw,tmdbId:raw.tmdbId?Number(raw.tmdbId):null,englishTitle:raw.title});
      if(addLbFilm(meta))added++;
    }
    save();render();return {items,added,updated,skipped};
  }

  const removed=cleanupBadBatch();
  if(removed)toast(`誤同期の${removed}本を取り消しました`);

  syncLetterboxd=async function(silent=false){
    if(silent)return;
    const st=getLbSettings(),username=(document.getElementById('lbUsername')?.value||st.username||'gjbkic').trim();
    if(!username)return;
    saveLbSettings({username,auto:false});
    const btn=document.getElementById('syncLetterboxd'),old=btn?.textContent||'今すぐ同期';
    if(btn){btn.disabled=true;btn.textContent='本人RSS確認中…'}
    try{
      let xml,result=null,source='';
      if(username.toLowerCase()==='gjbkic'){
        if(token()){
          setLbStatus('GitHubサーバーでgjbkic本人のLetterboxd RSSを確認しています…');
          const z=await serverRss();xml=z.xml;result=z.result;source='GitHub本人確認済み';
        }else{
          setLbStatus('GitHub同期トークンがないため、最後にサーバー確認済みのRSSだけを使用します…');
          xml=await verifiedSnapshot();source='保存済み本人RSS';
        }
      }else{
        throw new Error('安全のため自動同期はgjbkicアカウントだけに限定しました');
      }
      const z=await applyVerified(xml),latest=z.items[0]||{},count=result?.itemCount??z.items.length;
      let msg=`同期完了：新規 ${z.added}本${z.updated?`／★更新 ${z.updated}本`:''}${z.skipped?`／未評価 ${z.skipped}件`:''} · ${source}でRSS ${count}件を確認`;
      if(latest.title)msg+=` · 最新「${latest.title}」${latest.watchedDate?` (${latest.watchedDate})`:''}`;
      setLbStatus(msg,'ok');
    }catch(e){setLbStatus('同期を中止しました：'+(e?.message||String(e)),'bad')}
    finally{if(btn){btn.disabled=false;btn.textContent=old}}
  };
  const btn=document.getElementById('syncLetterboxd');if(btn)btn.onclick=()=>syncLetterboxd(false);
  const panel=btn?.closest('.panel');if(panel){const tip=panel.querySelector('.tip');if(tip)tip.textContent='誤取り込み防止のため、gjbkic本人と確認できたRSSだけを反映します。プロキシ取得に失敗しても別経路の内容を自動登録しません。';}

  const marker=document.getElementById('movie30BuildV29');if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 23
(() => {
  // v37: user-defined genre/theme tags without touching score/rank data.
  const BUILD='20260925zc';
  const EXTRA=['comfort','大作','娯楽'];
  const SET=new Set(EXTRA);

  function rawGenres(f){
    const g=state.genreOverrides?.[f?.id];
    return Array.isArray(g)?[...new Set(g)]:[];
  }
  function setGenres(id,genres){
    state.genreOverrides=state.genreOverrides||{};
    state.genreOverrides[id]=[...new Set((genres||[]).filter(Boolean))];
  }
  function genreHost(wrap){
    if(!wrap)return null;
    const rows=[...wrap.querySelectorAll('.struct-row')];
    const row=rows.find(r=>(r.querySelector('.struct-label')?.textContent||'').includes('ジャンル'))||rows[rows.length-1];
    return row?.querySelector('.struct-options')||wrap;
  }
  function ensure(id,selected=[]){
    const wrap=document.getElementById(id);if(!wrap)return;
    const host=genreHost(wrap),chosen=new Set(selected||[]);
    for(const g of EXTRA){
      let b=wrap.querySelector(`.genre-chip[data-genre="${g}"]`);
      if(!b){
        b=document.createElement('button');
        b.type='button';b.className='struct-chip genre-chip';b.dataset.genre=g;b.textContent=g;
        host?.appendChild(b);
      }
      b.classList.add('struct-chip','genre-chip');
      if(host&&b.parentElement!==host)host.appendChild(b);
      b.classList.toggle('on',chosen.has(g));
      b.onclick=()=>b.classList.toggle('on');
    }
  }
  function selected(id){
    const wrap=document.getElementById(id);if(!wrap)return [];
    return [...wrap.querySelectorAll('.genre-chip.on')]
      .map(b=>b.dataset.genre||b.textContent.trim())
      .filter(g=>SET.has(g));
  }

  ensure('newGenrePicker',[]);
  ensure('qGenrePicker',[]);

  // Preserve these tags on new/manual additions even though legacy genre code does not know them.
  for(const [buttonId,pickerId] of [['addMovie','newGenrePicker'],['qAdd','qGenrePicker']]){
    const btn=document.getElementById(buttonId);if(!btn||!btn.onclick)continue;
    const prev=btn.onclick;
    btn.onclick=async function(ev){
      const extras=selected(pickerId);
      const before=new Set((state.customFilms||[]).map(f=>f.id));
      const out=prev.call(this,ev);if(out&&typeof out.then==='function')await out;
      const created=(state.customFilms||[]).find(f=>!before.has(f.id));
      if(created&&extras.length){
        setGenres(created.id,[...rawGenres(created),...extras]);
        save();render();
      }
      ensure(pickerId,[]);
      return out;
    };
  }

  // Editing.
  const openPrev=openSheet;
  openSheet=function(id){
    openPrev(id);
    const f=filmById(id);if(!f)return;
    const chosen=new Set(rawGenres(f).filter(g=>SET.has(g)));
    ensure('editGenrePicker',[...chosen]);
    const wrap=document.getElementById('editGenrePicker');
    wrap?.querySelectorAll('.genre-chip').forEach(b=>{
      const g=b.dataset.genre||b.textContent.trim();if(!SET.has(g))return;
      b.classList.toggle('on',chosen.has(g));
      b.onclick=()=>{
        chosen.has(g)?chosen.delete(g):chosen.add(g);
        b.classList.toggle('on',chosen.has(g));
        const base=rawGenres(f).filter(x=>!SET.has(x));
        setGenres(f.id,[...base,...chosen]);save();render();
      };
    });
  };

  const editWrap=document.getElementById('editGenrePicker');
  if(editWrap&&!editWrap.dataset.v37Guard){
    editWrap.dataset.v37Guard='1';
    editWrap.addEventListener('click',()=>setTimeout(()=>{
      const f=filmById(selectedId);if(!f)return;
      const chosen=[...editWrap.querySelectorAll('.genre-chip.on')]
        .map(b=>b.dataset.genre||b.textContent.trim()).filter(g=>SET.has(g));
      const base=rawGenres(f).filter(x=>!SET.has(x));
      setGenres(f.id,[...base,...chosen]);save(false);
    },0));
  }

  // Filters. v38 turns these options into multi-select AND filtering.
  for(const id of ['genreFilterRank','genreFilterClassify']){
    const s=document.getElementById(id);if(!s)continue;
    for(const g of EXTRA)if(![...s.options].some(o=>o.value===g))s.add(new Option(g,g));
  }
  function postFilter(root,cardSel,sectionSel,value){
    if(!SET.has(value))return;
    document.querySelectorAll(`${root} ${cardSel}`).forEach(card=>{
      let id=card.dataset.id||'';try{id=decodeURIComponent(id)}catch(_){}
      const f=filmById(id);if(f&&!rawGenres(f).includes(value))card.remove();
    });
    document.querySelectorAll(`${root} ${sectionSel}`).forEach(sec=>{if(!sec.querySelector(cardSel))sec.style.display='none'});
    if(root==='#rankRoot')document.querySelectorAll('#rankRoot .score-bin').forEach(bin=>{if(!bin.querySelector(cardSel))bin.style.display='none'});
  }
  const renderRankPrev=renderRank;
  renderRank=function(){
    const s=document.getElementById('genreFilterRank'),v=s?.value||'';
    if(s&&SET.has(v))s.value='';
    const out=renderRankPrev();
    if(s)s.value=v;
    postFilter('#rankRoot','.rank-card','.rank-star',v);
    return out;
  };
  const renderClassPrev=renderClassify;
  renderClassify=function(){
    const s=document.getElementById('genreFilterClassify'),v=s?.value||'';
    if(s&&SET.has(v))s.value='';
    const out=renderClassPrev();
    if(s)s.value=v;
    postFilter('#classifyRoot','.card','.section',v);
    return out;
  };
  const rf=document.getElementById('genreFilterRank');if(rf)rf.onchange=renderRank;
  const cf=document.getElementById('genreFilterClassify');if(cf)cf.onchange=renderClassify;

  const marker=document.getElementById('movie30BuildV29');if(marker)marker.textContent='app build '+BUILD;
  render();
})();
;
// Feature module 24
(() => {
  // v38: multi-genre combination search. Selected genres are ANDed together.
  const BUILD='20260925zb';
  const style=document.createElement('style');
  style.textContent=`
    .genre-combo{flex:1 0 100%;display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:1px;min-height:0}
    .genre-combo:empty{display:none}
    .genre-combo-chip{border:1px solid var(--accent);background:rgba(67,209,125,.09);color:#eafff1;border-radius:999px;padding:6px 9px;font-size:10px;font-weight:750}
    .genre-combo-chip span{opacity:.72;margin-left:4px}
    .genre-combo-clear{border:1px solid var(--line);background:var(--panel);color:var(--muted);border-radius:999px;padding:6px 9px;font-size:10px}
  `;
  document.head.appendChild(style);

  const chosen={Rank:new Set(),Classify:new Set()};

  function filmGenres38(f){
    const g=state.genreOverrides?.[f?.id];
    return Array.isArray(g)?g:[];
  }
  function cleanSections(root,cardSel,sectionSel){
    document.querySelectorAll(`${root} ${sectionSel}`).forEach(sec=>{if(!sec.querySelector(cardSel))sec.style.display='none';});
    if(root==='#rankRoot')document.querySelectorAll('#rankRoot .score-bin').forEach(bin=>{if(!bin.querySelector(cardSel))bin.style.display='none';});
  }
  function applyCombo(root,cardSel,sectionSel,set){
    if(!set.size)return;
    const wanted=[...set];
    document.querySelectorAll(`${root} ${cardSel}`).forEach(card=>{
      let id=card.dataset.id||'';try{id=decodeURIComponent(id)}catch(_){}
      const f=filmById(id);if(!f)return;
      const gs=filmGenres38(f);
      if(!wanted.every(g=>gs.includes(g)))card.remove();
    });
    cleanSections(root,cardSel,sectionSel);
  }

  function comboHost(suffix){
    const select=document.getElementById('genreFilter'+suffix);if(!select)return null;
    let host=document.getElementById('genreCombo'+suffix);
    if(!host){
      host=document.createElement('div');host.id='genreCombo'+suffix;host.className='genre-combo';
      select.insertAdjacentElement('afterend',host);
    }
    return host;
  }
  function paintCombo(suffix){
    const host=comboHost(suffix),set=chosen[suffix];if(!host)return;
    host.innerHTML='';
    for(const g of set){
      const b=document.createElement('button');b.type='button';b.className='genre-combo-chip';
      b.innerHTML=`${esc(g)}<span>×</span>`;
      b.onclick=()=>{set.delete(g);paintCombo(suffix);suffix==='Rank'?renderRank():renderClassify();};
      host.appendChild(b);
    }
    if(set.size){
      const c=document.createElement('button');c.type='button';c.className='genre-combo-clear';c.textContent='ジャンル解除';
      c.onclick=()=>{set.clear();paintCombo(suffix);suffix==='Rank'?renderRank():renderClassify();};
      host.appendChild(c);
    }
  }
  function prepareSelect(suffix){
    const s=document.getElementById('genreFilter'+suffix);if(!s)return;
    const first=s.options?.[0];if(first&&first.value==='')first.textContent='ジャンル追加…';
    s.value='';
    s.onchange=()=>{
      const v=s.value;
      if(v)chosen[suffix].add(v);
      s.value='';paintCombo(suffix);
      suffix==='Rank'?renderRank():renderClassify();
    };
    comboHost(suffix);paintCombo(suffix);
  }

  const rankPrev=renderRank;
  renderRank=function(){
    const s=document.getElementById('genreFilterRank');
    if(s)s.value=''; // bypass all legacy single-genre filters
    const out=rankPrev();
    if(s){s.value='';const first=s.options?.[0];if(first&&first.value==='')first.textContent='ジャンル追加…';}
    applyCombo('#rankRoot','.rank-card','.rank-star',chosen.Rank);
    paintCombo('Rank');
    return out;
  };
  const classPrev=renderClassify;
  renderClassify=function(){
    const s=document.getElementById('genreFilterClassify');
    if(s)s.value='';
    const out=classPrev();
    if(s){s.value='';const first=s.options?.[0];if(first&&first.value==='')first.textContent='ジャンル追加…';}
    applyCombo('#classifyRoot','.card','.section',chosen.Classify);
    paintCombo('Classify');
    return out;
  };

  prepareSelect('Rank');prepareSelect('Classify');

  // Several older patches attached concrete render function objects to controls.
  // Rebind them so combination filtering is always re-applied after any other filter/search changes.
  const sr=document.getElementById('searchRank');if(sr)sr.oninput=renderRank;
  const sc=document.getElementById('searchClassify');if(sc)sc.oninput=renderClassify;
  for(const id of ['mediaFilterRank','originFilterRank','formatFilterRank','decadeFilterRank','runtimeFilterRank']){const e=document.getElementById(id);if(e)e.onchange=renderRank;}
  for(const id of ['mediaFilterClassify','originFilterClassify','formatFilterClassify','decadeFilterClassify','runtimeFilterClassify']){const e=document.getElementById(id);if(e)e.onchange=renderClassify;}
  const gr=document.getElementById('genreFilterRank');if(gr)gr.onchange=()=>{const v=gr.value;if(v)chosen.Rank.add(v);gr.value='';paintCombo('Rank');renderRank();};
  const gc=document.getElementById('genreFilterClassify');if(gc)gc.onchange=()=>{const v=gc.value;if(v)chosen.Classify.add(v);gc.value='';paintCombo('Classify');renderClassify();};

  const marker=document.getElementById('movie30BuildV29');if(marker)marker.textContent='app build '+BUILD;
  render();
})();
;
// Feature module 25
(() => {
  // v39: safely backfill missing runtimes from TMDB without touching scores or ranking.
  const BUILD='20260925zd';
  const CHECKED_KEY='movie30_runtime_checked_v39';
  const BATCH=12;
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  const readChecked=()=>{try{return new Set(JSON.parse(localStorage.getItem(CHECKED_KEY)||'[]'))}catch(_){return new Set()}};
  const writeChecked=s=>{try{localStorage.setItem(CHECKED_KEY,JSON.stringify([...s]))}catch(_){}};
  const norm=s=>String(s||'').normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]+/g,'');
  const yearOf=d=>Number(String(d?.release_date||d?.first_air_date||'').slice(0,4))||0;
  const runtimeOf=(d,type)=>{
    if(type==='tv'){
      const xs=[];
      if(Array.isArray(d?.episode_run_time))xs.push(...d.episode_run_time);
      xs.push(d?.last_episode_to_air?.runtime,d?.next_episode_to_air?.runtime);
      const n=xs.map(Number).find(x=>Number.isFinite(x)&&x>0);
      return n||null;
    }
    const n=Number(d?.runtime);return Number.isFinite(n)&&n>0?n:null;
  };
  function currentRuntime(f){const n=Number(state.runtimeOverrides?.[f.id]??f.runtime);return Number.isFinite(n)&&n>0?n:null;}
  function info(f){const x=titleInfo(f)||{};return {x,titles:[displayTitle(f),x.title,x.originalTitle,x.englishTitle,f.lbTitle].filter(Boolean),year:Number(f.year)||0};}
  function mediaType(f){return (f?.tmdbType==='tv'||String(state.mediaTypeOverrides?.[f.id]||f?.mediaType||'')==='drama')?'tv':'movie';}
  function knownTmdbId(f){const x=titleInfo(f)||{};return Number(f?.tmdbId||x.tmdbId||state.titleOverrides?.[f.id]?.tmdbId||0)||null;}
  async function resolveTmdb(f){
    const type=mediaType(f),known=knownTmdbId(f);
    if(known)return {type,id:known};
    const z=info(f),queries=[...new Set(z.titles.map(String).filter(Boolean))];
    for(const q of queries){
      const params={query:q,language:'en-US'};
      if(z.year){if(type==='tv')params.first_air_date_year=z.year;else params.year=z.year;}
      let s;try{s=await tmdbFetch('/search/'+type,params)}catch(_){continue}
      const wanted=new Set(queries.map(norm));
      const candidates=(s?.results||[]).filter(r=>{
        const ry=yearOf(r); if(z.year&&ry&&ry!==z.year)return false;
        return wanted.has(norm(r.title||r.name||''))||wanted.has(norm(r.original_title||r.original_name||''));
      });
      if(candidates.length===1)return {type,id:Number(candidates[0].id)};
      if(candidates.length>1){const exactYear=candidates.find(r=>yearOf(r)===z.year);if(exactYear)return {type,id:Number(exactYear.id)};}
    }
    return null;
  }
  async function fetchOne(f){
    const ref=await resolveTmdb(f);if(!ref)return {ok:false,reason:'nomatch'};
    let d;try{d=await tmdbFetch('/'+ref.type+'/'+ref.id,{language:'ja-JP'})}catch(_){d=await tmdbFetch('/'+ref.type+'/'+ref.id,{language:'en-US'})}
    const rt=runtimeOf(d,ref.type);if(!rt)return {ok:false,reason:'noruntime'};
    state.runtimeOverrides=state.runtimeOverrides||{};state.runtimeOverrides[f.id]=rt;
    if(!knownTmdbId(f)){
      state.titleOverrides=state.titleOverrides||{};
      state.titleOverrides[f.id]={...(state.titleOverrides[f.id]||{}),tmdbId:ref.id};
    }
    return {ok:true,runtime:rt};
  }

  const data=document.getElementById('page-data');let panel=document.getElementById('runtimeBackfill39'),statusEl=null,btn=null;
  if(data&&!panel){
    panel=document.createElement('div');panel.id='runtimeBackfill39';panel.className='panel';
    panel.innerHTML='<h2>上映時間の取得</h2><div class="api-status" id="runtimeStatus39">未取得作品を確認中…</div><div style="margin-top:8px"><button type="button" class="btn" id="runtimeFetch39">未取得を追加取得</button></div><div class="tip">TMDBで作品を照合できたものだけ取得します。映画は上映時間、TVシリーズは1話あたりの標準時間です。点数・順位は変更しません。</div>';
    const marker=document.getElementById('movie30BuildV29');if(marker)data.insertBefore(panel,marker);else data.appendChild(panel);
  }
  statusEl=document.getElementById('runtimeStatus39');btn=document.getElementById('runtimeFetch39');
  const missing=()=>allFilms().filter(f=>!currentRuntime(f));
  const paint=(extra='')=>{if(statusEl)statusEl.textContent=`上映時間あり ${allFilms().length-missing().length}本 / ${allFilms().length}本${extra?' · '+extra:''}`;};
  let busy=false;
  async function run(limit=BATCH,automatic=false){
    if(busy)return;
    if(typeof tmdbFetch!=='function'||typeof getTmdbCredential!=='function'||!getTmdbCredential()){paint('TMDB設定が必要です');return;}
    busy=true;if(btn)btn.disabled=true;
    const checked=readChecked();
    const todo=missing().filter(f=>!checked.has(f.id)).slice(0,limit);
    let added=0,done=0;
    for(const f of todo){
      if(statusEl)statusEl.textContent=`上映時間取得中… ${done+1}/${todo.length} · ${displayTitle(f)}`;
      try{const r=await fetchOne(f);if(r.ok)added++;checked.add(f.id)}catch(_){}
      done++;writeChecked(checked);await sleep(180);
    }
    if(added){save(false);render();}
    const left=missing().filter(f=>!checked.has(f.id)).length;
    paint(`今回 ${added}本取得${left?` · 未確認 ${left}本`:''}`);
    busy=false;if(btn)btn.disabled=false;
    if(!automatic&&todo.length===0)toast('取得できる未確認作品はありません');
  }
  if(btn)btn.onclick=()=>run(30,false);
  paint();
  // Light background fill only: enough to improve data over time without making iPhone startup heavy.
  setTimeout(()=>run(BATCH,true),4500);
  const marker=document.getElementById('movie30BuildV29');if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 26
(() => {
  // v40: TV-series-only subtype (main series / special) stored as internal genre tags.
  // This avoids any score/rank changes and keeps the value in existing live-state sync.
  const BUILD='20260926b';
  const TAG_MAIN='TV本編';
  const TAG_SP='TV特番・SP';
  const TV_TAGS=new Set([TAG_MAIN,TAG_SP]);

  const style=document.createElement('style');
  style.textContent=`
    .tv-subtype-row-v40{margin-top:7px}
    .tv-subtype-filter-v40[hidden]{display:none!important}
  `;
  document.head.appendChild(style);

  function rawGenres(f){
    const g=state.genreOverrides?.[f?.id];
    return Array.isArray(g)?[...new Set(g)]:[];
  }
  function setGenres(f,arr){
    if(!f)return false;
    state.genreOverrides=state.genreOverrides||{};
    const next=[...new Set((arr||[]).filter(Boolean))];
    const prev=rawGenres(f);
    if(prev.length===next.length&&prev.every((x,i)=>x===next[i]))return false;
    state.genreOverrides[f.id]=next;
    return true;
  }
  function mediaOf(f){
    const v=String(state.mediaTypeOverrides?.[f?.id]||f?.mediaType||'movie');
    return (v==='drama'||v==='series'||f?.tmdbType==='tv')?'drama':v;
  }
  function subtypeOf(f){
    if(mediaOf(f)!=='drama')return '';
    const gs=rawGenres(f);
    return gs.includes(TAG_SP)?'sp':'main';
  }
  function setSubtype(f,subtype){
    if(!f)return false;
    const base=rawGenres(f).filter(g=>!TV_TAGS.has(g));
    if(mediaOf(f)==='drama')base.push(subtype==='sp'?TAG_SP:TAG_MAIN);
    return setGenres(f,base);
  }
  function clearSubtype(f){
    if(!f)return false;
    return setGenres(f,rawGenres(f).filter(g=>!TV_TAGS.has(g)));
  }

  // Existing TV works default to 本編. No scores/ranks/ordinary genres are touched.
  let seeded=false;
  for(const f of allFilms()){
    if(mediaOf(f)==='drama'){
      const gs=rawGenres(f);
      if(!gs.some(g=>TV_TAGS.has(g))){setGenres(f,[...gs,TAG_MAIN]);seeded=true;}
    }else if(rawGenres(f).some(g=>TV_TAGS.has(g))){clearSubtype(f);seeded=true;}
  }
  if(seeded)save(false);

  function pickerMedia(wrap){
    if(!wrap)return 'movie';
    const rows=[...wrap.querySelectorAll('.struct-row')];
    const mediaRow=rows.find(r=>(r.querySelector('.struct-label')?.textContent||'').includes('種別'))||rows[0];
    return mediaRow?.querySelector('.struct-chip.on')?.dataset.structValue||'movie';
  }
  function selectedSubtype(wrap){
    return wrap?.querySelector('.tv-subtype-row-v40 .struct-chip.on')?.dataset.tvSubtype||'main';
  }
  function ensureTvRow(id,selected='main'){
    const wrap=document.getElementById(id);if(!wrap)return null;
    let row=wrap.querySelector('.tv-subtype-row-v40');
    if(!row){
      row=document.createElement('div');
      row.className='struct-row tv-subtype-row-v40';
      row.innerHTML='<div class="struct-label">TV区分</div><div class="struct-options"><button type="button" class="struct-chip" data-tv-subtype="main">本編</button><button type="button" class="struct-chip" data-tv-subtype="sp">特番・SP</button></div>';
      const rows=[...wrap.querySelectorAll('.struct-row')];
      const mediaRow=rows.find(r=>(r.querySelector('.struct-label')?.textContent||'').includes('種別'))||rows[0];
      if(mediaRow)mediaRow.insertAdjacentElement('afterend',row);else wrap.appendChild(row);
    }
    const media=pickerMedia(wrap);
    row.style.display=media==='drama'?'':'none';
    const cur=selected==='sp'?'sp':'main';
    row.querySelectorAll('[data-tv-subtype]').forEach(b=>{
      b.classList.toggle('on',b.dataset.tvSubtype===cur);
      b.onclick=e=>{
        e.preventDefault();
        row.querySelectorAll('[data-tv-subtype]').forEach(x=>x.classList.toggle('on',x===b));
        wrap.dataset.tvSubtypeV40=b.dataset.tvSubtype;
        if(id==='editGenrePicker'){
          const f=filmById(selectedId);if(!f)return;
          if(mediaOf(f)==='drama'&&setSubtype(f,b.dataset.tvSubtype)){save();render();}
        }
      };
    });
    wrap.dataset.tvSubtypeV40=cur;
    return row;
  }
  function refreshPicker(id,f=null){
    const wrap=document.getElementById(id);if(!wrap)return;
    const media=pickerMedia(wrap);
    let sub=f?subtypeOf(f):(wrap.dataset.tvSubtypeV40||'main');
    ensureTvRow(id,sub||'main');
    const row=wrap.querySelector('.tv-subtype-row-v40');if(row)row.style.display=media==='drama'?'':'none';
  }
  function bindPickerWatch(id){
    const wrap=document.getElementById(id);if(!wrap||wrap.dataset.tvWatchV40)return;
    wrap.dataset.tvWatchV40='1';
    wrap.addEventListener('click',()=>setTimeout(()=>{
      const media=pickerMedia(wrap);
      if(id==='editGenrePicker'){
        const f=filmById(selectedId);if(!f)return;
        let changed=false;
        if(media==='drama'){
          // v33 has already written the media override by this point.
          if(!rawGenres(f).some(g=>TV_TAGS.has(g)))changed=setSubtype(f,wrap.dataset.tvSubtypeV40||'main')||changed;
        }else if(rawGenres(f).some(g=>TV_TAGS.has(g)))changed=clearSubtype(f)||changed;
        refreshPicker(id,f);
        if(changed)save();
      }else refreshPicker(id,null);
    },0), true);
  }

  for(const id of ['newGenrePicker','qGenrePicker']){ensureTvRow(id,'main');bindPickerWatch(id);}

  // Quick TMDB selection can rebuild the picker, so restore the dependent row afterward.
  if(typeof selectTmdb==='function'){
    const selectTmdbPrev=selectTmdb;
    selectTmdb=async function(...args){const out=await selectTmdbPrev.apply(this,args);refreshPicker('qGenrePicker');return out;};
  }

  // Preserve TV subtype when adding a work, even though older genre handlers only know ordinary genres.
  for(const [buttonId,pickerId] of [['addMovie','newGenrePicker'],['qAdd','qGenrePicker']]){
    const btn=document.getElementById(buttonId);if(!btn||!btn.onclick)continue;
    const prev=btn.onclick;
    btn.onclick=async function(ev){
      const wrap=document.getElementById(pickerId);
      const media=pickerMedia(wrap),sub=selectedSubtype(wrap);
      const before=new Set((state.customFilms||[]).map(f=>f.id));
      const out=prev.call(this,ev);if(out&&typeof out.then==='function')await out;
      const created=(state.customFilms||[]).find(f=>!before.has(f.id));
      if(created){
        let changed=false;
        if(media==='drama')changed=setSubtype(created,sub)||changed;
        else changed=clearSubtype(created)||changed;
        if(changed){save();render();}
      }
      refreshPicker(pickerId);
      return out;
    };
  }

  // Letterboxd TV imports default to 本編 unless the user later changes them.
  if(typeof addLbFilm==='function'){
    const addLbPrev=addLbFilm;
    addLbFilm=function(meta){
      const f=addLbPrev(meta);if(!f)return f;
      if(meta?.tmdbType==='tv'||mediaOf(f)==='drama')setSubtype(f,'main');
      return f;
    };
  }

  const openPrev=openSheet;
  openSheet=function(id){
    openPrev(id);
    const f=filmById(id);if(!f)return;
    refreshPicker('editGenrePicker',f);bindPickerWatch('editGenrePicker');
    const meta=document.getElementById('sheetMeta');
    if(meta&&mediaOf(f)==='drama'&&!/\b(?:本編|特番・SP)$/.test(meta.textContent||''))meta.textContent+=` · ${subtypeOf(f)==='sp'?'特番・SP':'本編'}`;
  };

  function makeTvFilter(suffix){
    const media=document.getElementById('mediaFilter'+suffix);if(!media)return null;
    const id='tvSubtypeFilter'+suffix;
    let s=document.getElementById(id);
    if(!s){
      s=document.createElement('select');s.id=id;s.className=(media.className||'filter-select')+' tv-subtype-filter-v40';
      s.innerHTML='<option value="">TV区分: すべて</option><option value="main">本編</option><option value="sp">特番・SP</option>';
      media.insertAdjacentElement('afterend',s);
    }
    const refresh=()=>{
      const show=media.value==='drama';
      s.hidden=!show;
      if(!show)s.value='';
    };
    refresh();
    s.onchange=()=>suffix==='Rank'?renderRank():renderClassify();
    return {media,s,refresh};
  }
  const tvFilters={Rank:makeTvFilter('Rank'),Classify:makeTvFilter('Classify')};

  function applyTvFilter(root,cardSel,sectionSel,suffix){
    const x=tvFilters[suffix];if(!x)return;
    x.refresh();
    const wanted=x.s.value;if(!wanted||x.media.value!=='drama')return;
    document.querySelectorAll(`${root} ${cardSel}`).forEach(card=>{
      let id=card.dataset.id||'';try{id=decodeURIComponent(id)}catch(_){}
      const f=filmById(id);if(f&&subtypeOf(f)!==wanted)card.remove();
    });
    document.querySelectorAll(`${root} ${sectionSel}`).forEach(sec=>{if(!sec.querySelector(cardSel))sec.style.display='none';});
    if(root==='#rankRoot')document.querySelectorAll('#rankRoot .score-bin').forEach(bin=>{if(!bin.querySelector(cardSel))bin.style.display='none';});
  }

  const renderRankPrev=renderRank;
  renderRank=function(){const out=renderRankPrev();applyTvFilter('#rankRoot','.rank-card','.rank-star','Rank');return out;};
  const renderClassPrev=renderClassify;
  renderClassify=function(){const out=renderClassPrev();applyTvFilter('#classifyRoot','.card','.section','Classify');return out;};

  // Older patches captured previous render functions in controls; point them at the final wrappers.
  const sr=document.getElementById('searchRank');if(sr)sr.oninput=renderRank;
  const sc=document.getElementById('searchClassify');if(sc)sc.oninput=renderClassify;
  for(const id of ['mediaFilterRank','originFilterRank','formatFilterRank','decadeFilterRank','runtimeFilterRank']){const e=document.getElementById(id);if(e)e.onchange=()=>{tvFilters.Rank?.refresh();renderRank();};}
  for(const id of ['mediaFilterClassify','originFilterClassify','formatFilterClassify','decadeFilterClassify','runtimeFilterClassify']){const e=document.getElementById(id);if(e)e.onchange=()=>{tvFilters.Classify?.refresh();renderClassify();};}

  const marker=document.getElementById('movie30BuildV29');if(marker)marker.textContent='app build '+BUILD;
  render();
})();
;
// Feature module 27
(() => {
  // v41: review-based TV classification. Corrects Letterboxd/TMDB entries that are
  // semantically TV series/specials even when their source entity is typed as a movie.
  const BUILD='20260926c';
  const MEDIA_KEY='movie30_media_v33_v1';
  const LEGACY_TV_KEY='movie30_media_drama_ids_v1';
  const TAG_MAIN='TV本編', TAG_SP='TV特番・SP';
  const TV_TAGS=new Set([TAG_MAIN,TAG_SP]);

  const CURRENT_SPECIAL_IDS=new Set([
    'custom-1790322758188-46qe', // 逃げ恥 新春SP
    'custom-1790322761655-im7g', // 半沢直樹 エピソードゼロ
    'custom-1790322761955-twge', // リーガル・ハイ SP2
    'custom-1790322762266-mrn9', // リーガル・ハイ SP
    'custom-1790322763462-yaoz', // IWGP スープの回
    'custom-1790322764349-xp48', // Stranger Things 5: The Finale
    'custom-1790423279439-sn81', // ストロベリーナイト 2010 TV special
    'custom-1790423279786-lguu', // TRICK 新作SP2
    'custom-1790423280120-qki8', // TRICK 新作SP
    'custom-1790423280570-6eki'  // TRICK 新作SP3
  ]);

  const CURRENT_MAIN_IDS=new Set([
    'custom-1790322756823-bi61', // JoJo Stone Ocean
    'custom-1790322757185-u25f', // JoJo Stardust Crusaders
    'custom-1790322757548-hd0x', // JoJo Golden Wind
    'custom-1790322757929-0kod', // JoJo Diamond is Unbreakable
    'custom-1790423280875-9b4j'  // 踊る大捜査線 TV series
  ]);

  const readObj=k=>{try{const v=JSON.parse(localStorage.getItem(k)||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch(_){return {}}};
  const writeObj=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}};
  const writeSet=(k,s)=>{try{localStorage.setItem(k,JSON.stringify([...s]))}catch(_){}};
  function rawGenres(f){const g=state.genreOverrides?.[f?.id];return Array.isArray(g)?[...new Set(g)]:[];}
  function textOf(f){const x=titleInfo(f)||{};return [displayTitle(f),x.title,x.originalTitle,x.englishTitle,f?.lbTitle].filter(Boolean).join(' ');}
  function norm(s){return String(s||'').normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();}

  function titleSpecial(f){
    const t=norm(textOf(f)),y=Number(f?.year)||0;
    if(CURRENT_SPECIAL_IDS.has(f?.id))return true;
    if(y===2010&&/(?:^| )ストロベリーナイト(?: |$)|strawberry night/.test(t))return true;
    return /(?:逃げるは恥だが役に立つ.*(?:新春|スペシャル)|full-time wife escapist.*new year.*special|半沢直樹.*エピソードゼロ|hanzawa naoki.*spin.?off|リーガル.?ハイ.*スペシャル|legal high.*\bsp\b|池袋ウエストゲートパーク.*スープ|ikebukuro west gate park.*\bsp\b|stranger things 5.*finale|トリック.*新作スペシャル|trick shinsaku special|今日から俺は.*スペシャル|義母と娘のブルース.*スペシャル|コンフィデンスマンjp.*(?:運勢編|スペシャル)|踊る大捜査線.*スペシャル)/i.test(t);
  }
  function titleMain(f){
    if(CURRENT_MAIN_IDS.has(f?.id))return true;
    const t=norm(textOf(f)),y=Number(f?.year)||0;
    if(y===1995&&/(?:新世紀エヴァンゲリオン|neon genesis evangelion)/i.test(t))return true;
    if(y===2010&&/(?:^| )spec(?: ~ first blood)?(?: |$)/i.test(t))return true;
    return /(?:jojo's bizarre adventure: (?:stone ocean|stardust crusaders|golden wind|diamond is unbreakable)|踊る大捜査線|bayside shakedown|十角館の殺人|the decagon house murders|squid game|イカゲーム|chernobyl|チェルノブイリ|breaking bad|better call saul|true detective|black mirror|mindhunter|band of brothers|the wire)/i.test(t);
  }

  function currentMedia(f,map){return String(state.mediaTypeOverrides?.[f?.id]||map[f?.id]||f?.mediaType||'movie');}
  function shouldBeTV(f,map){return titleSpecial(f)||titleMain(f)||f?.tmdbType==='tv'||['drama','series'].includes(currentMedia(f,map));}
  function setSubtype(f,sp){
    state.genreOverrides=state.genreOverrides||{};
    const base=rawGenres(f).filter(g=>!TV_TAGS.has(g));
    base.push(sp?TAG_SP:TAG_MAIN);
    const prev=rawGenres(f),next=[...new Set(base)];
    if(prev.length===next.length&&prev.every((x,i)=>x===next[i]))return false;
    state.genreOverrides[f.id]=next;return true;
  }

  const map=readObj(MEDIA_KEY);
  let mediaChanged=false,stateChanged=false;
  const films=allFilms();
  for(const f of films){
    if(!shouldBeTV(f,map))continue;
    if(map[f.id]!=='drama'){map[f.id]='drama';mediaChanged=true;}
    state.mediaTypeOverrides=state.mediaTypeOverrides||{};
    if(state.mediaTypeOverrides[f.id]!=='drama'){state.mediaTypeOverrides[f.id]='drama';stateChanged=true;}
    const sp=titleSpecial(f);
    if(sp||titleMain(f)||!rawGenres(f).some(g=>TV_TAGS.has(g)))stateChanged=setSubtype(f,sp)||stateChanged;
  }
  if(mediaChanged){
    writeObj(MEDIA_KEY,map);
    writeSet(LEGACY_TV_KEY,new Set(Object.entries(map).filter(([,v])=>v==='drama').map(([id])=>id)));
  }
  if(stateChanged)save(false);

  // v33 keeps its media map in a closure. If this pass corrected a movie->TV item,
  // reload once so all existing filters/edit controls read the corrected map too.
  if(mediaChanged){
    let reloaded=false;try{reloaded=sessionStorage.getItem('movie30_tvclass_reload_v41')===BUILD}catch(_){}
    if(!reloaded){try{sessionStorage.setItem('movie30_tvclass_reload_v41',BUILD);setTimeout(()=>location.reload(),120);return;}catch(_){}}
  }

  const marker=document.getElementById('movie30BuildV29');if(marker)marker.textContent='app build '+BUILD;
  render();
})();
;
// Feature module 28
(() => {
  // v43: undo the assistant-added watched-TV seed from v42 only.
  // Existing user data / Letterboxd entries are not removed.
  const BUILD='20260926f';
  const IDS=new Set([
    'seed-tv-hanzawa-2013','seed-tv-legalhigh-2012','seed-tv-legalhigh2-2013',
    'seed-tv-trick-2000','seed-tv-trick2-2002','seed-tv-trick3-2003',
    'seed-tv-hero-2001','seed-tv-hero-2014','seed-tv-999-2016','seed-tv-9992-2018',
    'seed-tv-spec-2010','seed-tv-strawberrynight-2012','seed-tv-galileo-2007',
    'seed-tv-liargame-2007','seed-tv-codeblue-2008','seed-tv-boss-2009'
  ]);
  const CLEAN_KEY='movie30_undo_tv_seed_v43_20260926f';
  let done=false;try{done=localStorage.getItem(CLEAN_KEY)==='1'}catch(_){}
  if(!done){
    const before=(state.customFilms||[]).length;
    state.customFilms=(state.customFilms||[]).filter(f=>!IDS.has(f.id));
    for(const key of ['assignments','starOverrides','exactScores','titleOverrides','categoryOverrides','mediaTypeOverrides','genreOverrides','originOverrides','formatOverrides','runtimeOverrides']){
      if(!state[key])continue;
      for(const id of IDS)delete state[key][id];
    }
    for(const k of Object.keys(state.rankOrder||{}))state.rankOrder[k]=(state.rankOrder[k]||[]).filter(id=>!IDS.has(id));
    const cleanObjKey=k=>{try{const o=JSON.parse(localStorage.getItem(k)||'{}');if(o&&typeof o==='object'&&!Array.isArray(o)){for(const id of IDS)delete o[id];localStorage.setItem(k,JSON.stringify(o));}}catch(_){}};
    cleanObjKey('movie30_media_v33_v1');
    cleanObjKey('movie30_origin_v33_v1');
    try{
      const arr=JSON.parse(localStorage.getItem('movie30_media_drama_ids_v1')||'[]');
      if(Array.isArray(arr))localStorage.setItem('movie30_media_drama_ids_v1',JSON.stringify(arr.filter(id=>!IDS.has(id))));
      localStorage.setItem(CLEAN_KEY,'1');
    }catch(_){}
    if((state.customFilms||[]).length!==before){save();render();toast('今回追加したTV作品を取り消しました');}
  }
  const marker=document.getElementById('movie30BuildV29');if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 29
(() => {
  // v44: four cross-genre descriptive tags. No automatic assignment and no score/rank changes.
  const BUILD='20260927a';
  const EXTRA=['雰囲気・美学','時間','特殊構造','バイオレンス'];
  const SET=new Set(EXTRA);

  function rawGenres(f){
    const g=state.genreOverrides?.[f?.id];
    return Array.isArray(g)?[...new Set(g)]:[];
  }
  function setGenres(f,genres,touch=true){
    if(!f)return false;
    state.genreOverrides=state.genreOverrides||{};
    const next=[...new Set((genres||[]).filter(Boolean))];
    const prev=rawGenres(f);
    if(prev.length===next.length&&prev.every((x,i)=>x===next[i]))return false;
    state.genreOverrides[f.id]=next;
    save(touch);return true;
  }
  function genreHost(wrap){
    if(!wrap)return null;
    const rows=[...wrap.querySelectorAll('.struct-row')];
    const row=rows.find(r=>(r.querySelector('.struct-label')?.textContent||'').includes('ジャンル'))||rows[rows.length-1];
    return row?.querySelector('.struct-options')||wrap;
  }
  function removeEditChips(){
    const wrap=document.getElementById('editGenrePicker');
    if(!wrap)return;
    wrap.querySelectorAll('.genre-chip[data-v44="1"]').forEach(b=>b.remove());
  }
  function ensure(id,selected=[]){
    const wrap=document.getElementById(id);if(!wrap)return;
    const host=genreHost(wrap),chosen=new Set(selected||[]);
    for(const g of EXTRA){
      let b=wrap.querySelector(`.genre-chip[data-v44="1"][data-genre="${g}"]`);
      if(!b){
        b=document.createElement('button');
        b.type='button';b.className='struct-chip genre-chip';b.dataset.genre=g;b.dataset.v44='1';b.textContent=g;
        host?.appendChild(b);
      }
      if(host&&b.parentElement!==host)host.appendChild(b);
      b.classList.toggle('on',chosen.has(g));
      b.onclick=e=>{e.preventDefault();b.classList.toggle('on');};
    }
  }
  function selected(id){
    const wrap=document.getElementById(id);if(!wrap)return [];
    return [...wrap.querySelectorAll('.genre-chip[data-v44="1"].on')]
      .map(b=>b.dataset.genre).filter(g=>SET.has(g));
  }

  ensure('newGenrePicker',[]);ensure('qGenrePicker',[]);

  // New/manual additions: capture these tags before older handlers rebuild the picker.
  for(const [buttonId,pickerId] of [['addMovie','newGenrePicker'],['qAdd','qGenrePicker']]){
    const btn=document.getElementById(buttonId);if(!btn||!btn.onclick)continue;
    const prev=btn.onclick;
    btn.onclick=async function(ev){
      const extras=selected(pickerId);
      const before=new Set((state.customFilms||[]).map(f=>f.id));
      const out=prev.call(this,ev);if(out&&typeof out.then==='function')await out;
      const created=(state.customFilms||[]).find(f=>!before.has(f.id));
      if(created&&extras.length){
        const base=rawGenres(created).filter(g=>!SET.has(g));
        setGenres(created,[...base,...extras]);render();
      }
      ensure(pickerId,[]);
      return out;
    };
  }

  // TMDB selection can rebuild the quick-add picker.
  if(typeof selectTmdb==='function'){
    const prevSelect=selectTmdb;
    selectTmdb=async function(...args){
      const keep=selected('qGenrePicker');
      const out=await prevSelect.apply(this,args);
      ensure('qGenrePicker',keep);return out;
    };
  }

  // Editing. Remove our prior buttons before older wrappers run so legacy extra-tag code never captures them.
  const openPrev=openSheet;
  openSheet=function(id){
    removeEditChips();
    openPrev(id);
    const f=filmById(id);if(!f)return;
    ensure('editGenrePicker',rawGenres(f).filter(g=>SET.has(g)));
    const wrap=document.getElementById('editGenrePicker');
    wrap?.querySelectorAll('.genre-chip[data-v44="1"]').forEach(b=>{
      b.onclick=e=>{
        e.preventDefault();
        b.classList.toggle('on');
        const chosen=selected('editGenrePicker');
        const base=rawGenres(f).filter(g=>!SET.has(g));
        if(setGenres(f,[...base,...chosen]))render();
      };
    });
  };

  // Base/older tag handlers may rewrite genreOverrides. Restore the four v44 selections after their click handlers finish.
  const editWrap=document.getElementById('editGenrePicker');
  if(editWrap&&!editWrap.dataset.v44Guard){
    editWrap.dataset.v44Guard='1';
    editWrap.addEventListener('click',()=>setTimeout(()=>{
      const f=filmById(selectedId);if(!f)return;
      const chosen=selected('editGenrePicker');
      const base=rawGenres(f).filter(g=>!SET.has(g));
      setGenres(f,[...base,...chosen],false);
    },0));
  }

  // v38 already provides the multi-genre AND filter; it only needs these options to exist.
  for(const id of ['genreFilterRank','genreFilterClassify']){
    const s=document.getElementById(id);if(!s)continue;
    for(const g of EXTRA)if(![...s.options].some(o=>o.value===g))s.add(new Option(g,g));
    const first=s.options?.[0];if(first&&first.value==='')first.textContent='ジャンル追加…';
  }

  const marker=document.getElementById('movie30BuildV29');if(marker)marker.textContent='app build '+BUILD;
  render();
})();
;
// Feature module 30
(() => {
  // v45: apply the user's first-pass audit corrections only.
  // Genre/media metadata only; scores and ranking are untouched.
  const BUILD='20260927b';
  const KEY='movie30_genre_audit_v45_20260927b';

  function genres(id){
    const g=state.genreOverrides?.[id];
    return Array.isArray(g)?[...new Set(g.filter(Boolean))]:[];
  }
  function setGenres(id,next){
    state.genreOverrides=state.genreOverrides||{};
    state.genreOverrides[id]=[...new Set((next||[]).filter(Boolean))];
  }
  function add(id,...tags){
    const cur=genres(id), s=new Set(cur);
    for(const t of tags)if(t)s.add(t);
    setGenres(id,[...s]);
  }
  function remove(id,...tags){
    const rm=new Set(tags);
    setGenres(id,genres(id).filter(g=>!rm.has(g)));
  }

  let done=false;
  try{done=localStorage.getItem(KEY)==='1'}catch(_){}
  if(!done){
    // 時間・特殊構造
    add('lb-64-leq4','時間','特殊構造');                       // TENET
    add('lb-160-2b8e','時間');                                  // BTTF 1
    add('lb-163-2aYI','時間');                                  // BTTF 2
    add('lb-428-2aTS','時間');                                  // BTTF 3
    add('lb-303-2aQY','SF','時間');                              // Terminator
    add('lb-349-2aGY','時間');                                  // Terminator 2
    add('lb-111-4pD0','時間');                                  // Edge of Tomorrow
    add('lb-164-2b3e','時間');                                  // Groundhog Day
    add('lb-265-fdo','時間','特殊構造');                         // Source Code
    add('lb-439-1OPa','時間');                                  // The Girl Who Leapt Through Time
    add('lb-86-cUqs','時間');                                   // Your Name.
    add('lb-401-9vE4','時間');                                  // Avengers: Endgame
    add('lb-124-103U','時間');                                  // Men in Black 3
    add('lb-259-N7ZC','時間');                                  // A Samurai in Time
    add('custom-1790322768630-3s2i','時間');                    // Kiss that Kills

    // バイオレンス・特殊構造・思想/心理
    add('lb-457-IG','バイオレンス');                            // Drive
    add('lb-61-297o','特殊構造');                               // Mulholland Drive
    add('lb-8-6YK','特殊構造');                                 // Eternal Sunshine
    add('lb-58-293w','特殊構造');                               // The Prestige
    add('lb-438-2ahu','哲学・思想','心理・内面','特殊構造');      // Being John Malkovich
    remove('lb-269-1dE0','時間');                               // The NeverEnding Story

    // スポーツ: Forrest Gump only removed. User explicitly keeps Animatrix and Whiplash.
    remove('lb-12-728','スポーツ');                             // Forrest Gump
    add('lb-336-qH0','スポーツ');                               // The Animatrix
    add('lb-524-7bQA','スポーツ');                              // Whiplash

    // Clear classification omissions from the highlighted audit block.
    add('lb-239-kidw','ミステリー','サスペンス','ドラマ','娯楽'); // Masquerade Hotel
    add('lb-386-wbAi','ドラマ','スポーツ','青春・若者');           // We Are Rockets! TV
    add('custom-1790322764890-2w6w','TV本編','サスペンス','アクション','娯楽'); // VIVANT
    add('custom-1790322766063-ab5l','TV本編','恋愛');             // First Love

    try{localStorage.setItem(KEY,'1')}catch(_){}
    try{save(false)}catch(_){try{save()}catch(__){}}
    try{render()}catch(_){}
    try{toast('分類の監査修正を反映しました')}catch(_){}
  }

  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 31
(() => {
  // v46: remove the unwatched 2018 TV series "チア☆ダン / We Are Rockets!" only.
  // Keep the 2017 theatrical film. Prevent the TV entry from being re-imported from Letterboxd.
  const BUILD='20260927c';
  const ID='lb-386-wbAi';
  const KEY='movie30_remove_we_are_rockets_tv_v46_20260927c';

  function isTvChiad(meta){
    const y=String(meta?.year||'');
    const t=String(meta?.title||meta?.lbTitle||meta?.englishTitle||'');
    return y==='2018' && /(?:チア\s*[☆★・]?\s*ダン|we\s+are\s+rockets!?)/i.test(t);
  }

  // Hide the base entry everywhere in the app.
  if(typeof allFilms==='function'){
    const prevAllFilms=allFilms;
    allFilms=function(){return prevAllFilms().filter(f=>f?.id!==ID);};
  }

  // Do not let a later Letterboxd sync add the same 2018 TV series back.
  if(typeof parseLbRss==='function'){
    const prevParse=parseLbRss;
    parseLbRss=function(xml){return prevParse(xml).filter(x=>!isTvChiad(x));};
  }
  if(typeof addLbFilm==='function'){
    const prevAdd=addLbFilm;
    addLbFilm=function(meta){if(isTvChiad(meta))return null;return prevAdd(meta);};
  }

  let done=false;try{done=localStorage.getItem(KEY)==='1'}catch(_){}
  if(!done){
    // Remove only this title's watch/rating/metadata state.
    for(const k of ['assignments','starOverrides','exactScores','titleOverrides','categoryOverrides','mediaTypeOverrides','genreOverrides','originOverrides','formatOverrides','runtimeOverrides']){
      if(state[k])delete state[k][ID];
    }
    state.customFilms=(state.customFilms||[]).filter(f=>f?.id!==ID&&!isTvChiad(f));
    for(const score of Object.keys(state.rankOrder||{})){
      state.rankOrder[score]=(state.rankOrder[score]||[]).filter(id=>id!==ID);
    }

    // Clean structural caches used by later patches.
    for(const storageKey of ['movie30_media_v33_v1','movie30_origin_v33_v1']){
      try{
        const o=JSON.parse(localStorage.getItem(storageKey)||'{}');
        if(o&&typeof o==='object'&&!Array.isArray(o)){delete o[ID];localStorage.setItem(storageKey,JSON.stringify(o));}
      }catch(_){}
    }
    try{
      const a=JSON.parse(localStorage.getItem('movie30_media_drama_ids_v1')||'[]');
      if(Array.isArray(a))localStorage.setItem('movie30_media_drama_ids_v1',JSON.stringify(a.filter(id=>id!==ID)));
    }catch(_){}

    try{localStorage.setItem(KEY,'1')}catch(_){}
    try{save(false)}catch(_){try{save()}catch(__){}}
    try{render()}catch(_){}
    try{toast('チア☆ダン（2018）TV版を削除しました')}catch(_){}
  }

  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 32
(() => {
  // v47: correct known media-type and live/animation classification mistakes.
  // Scores/ranks are never changed.
  const BUILD='20260927d';
  const MEDIA_KEY='movie30_media_v33_v1';
  const LEGACY_TV_KEY='movie30_media_drama_ids_v1';
  const TV_MAIN='TV本編', TV_SP='TV特番・SP';
  const TV_TAGS=new Set([TV_MAIN,TV_SP]);

  const readObj=k=>{try{const v=JSON.parse(localStorage.getItem(k)||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch(_){return {}}};
  const writeObj=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}};
  const writeSet=(k,s)=>{try{localStorage.setItem(k,JSON.stringify([...s]))}catch(_){}};
  const uniq=a=>[...new Set((a||[]).filter(Boolean))];
  const rawGenres=f=>uniq(state.genreOverrides?.[f?.id]||[]);
  const textOf=f=>{const x=titleInfo(f)||{};return [displayTitle(f),x.title,x.originalTitle,x.englishTitle,f?.lbTitle].filter(Boolean).join(' ')};
  const norm=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();

  const mediaMap=readObj(MEDIA_KEY);
  let mediaChanged=false,stateChanged=false,formatChanged=false;

  function setMedia(f,v){
    if(!f)return;
    state.mediaTypeOverrides=state.mediaTypeOverrides||{};
    if(state.mediaTypeOverrides[f.id]!==v){state.mediaTypeOverrides[f.id]=v;stateChanged=true;}
    if(mediaMap[f.id]!==v){mediaMap[f.id]=v;mediaChanged=true;}
  }
  function setGenres(f,next){
    if(!f)return;
    state.genreOverrides=state.genreOverrides||{};
    const prev=rawGenres(f),n=uniq(next);
    if(prev.length!==n.length||prev.some((x,i)=>x!==n[i])){state.genreOverrides[f.id]=n;stateChanged=true;}
  }
  function setTvSubtype(f,sp,{removeSeriesMovie=false}={}){
    let g=rawGenres(f).filter(x=>!TV_TAGS.has(x));
    if(removeSeriesMovie)g=g.filter(x=>x!=='シリーズ劇場版');
    g.push(sp?TV_SP:TV_MAIN);setGenres(f,g);
  }
  function removeTvSubtype(f){setGenres(f,rawGenres(f).filter(x=>!TV_TAGS.has(x)));}
  function setFormat(f,v){
    if(!f)return;
    state.formatOverrides=state.formatOverrides||{};
    if(state.formatOverrides[f.id]!==v){state.formatOverrides[f.id]=v;formatChanged=true;}
  }

  const films=allFilms();
  const byId=new Map(films.map(f=>[f.id,f]));

  // TV specials that were stored as films/main-series.
  for(const id of ['lb-250-bAcS','lb-254-6ZCG']){
    const f=byId.get(id);if(f){setMedia(f,'drama');setTvSubtype(f,true,{removeSeriesMovie:true});}
  }
  {
    const f=byId.get('lb-475-F1U6'); // そして誰もいなくなった (2017), two-night TV special
    if(f){setMedia(f,'drama');setTvSubtype(f,true);}
  }

  // The theatrical Bayside Shakedown entries are films, not TV-main entries.
  for(const id of ['custom-1789385860847-w7kt','custom-1789385860756-dujj','custom-1789385860718-itqh']){
    const f=byId.get(id);if(f){setMedia(f,'movie');removeTvSubtype(f);}
  }

  // Ani*Kuri15 is a collection of animated shorts: keep it out of the TV-drama bucket.
  for(const f of films){
    const t=norm(textOf(f)),y=Number(f.year)||0;
    if(y===2007&&/(?:ani\*?kuri\s*15|アニ.?クリ\s*15|ネコの集会|\bgood morning\b)/i.test(t)){
      setMedia(f,'other');removeTvSubtype(f);setFormat(f,'animation');
    }
  }

  // Definite animation items that had been marked live action.
  for(const f of films){
    const t=norm(textOf(f)),y=Number(f.year)||0;
    if(
      /(?:spider.?man.*(?:into|across).*spider.?verse|スパイダーマン.*スパイダーバース)/i.test(t) ||
      /(?:the animatrix|アニマトリックス)/i.test(t) ||
      /(?:fantastic mr\.? fox|ファンタスティック mr\.?fox)/i.test(t) ||
      /jojo's bizarre adventure: (?:stone ocean|stardust crusaders|golden wind|diamond is unbreakable)/i.test(t) ||
      (y===2002&&/(?:lilo\s*&\s*stitch|リロ(?:・|＆|&)?スティッチ)/i.test(t)) ||
      (y===1950&&/(?:^| )cinderella(?: |$)|シンデレラ/i.test(t)) ||
      (y===1984&&/(?:ドラえもん.*のび太の魔界大冒険|doraemon: nobita's great adventure in the world of magic)/i.test(t)) ||
      (y===1972&&/(?:ユキの太陽|yuki's sun)/i.test(t))
    ) setFormat(f,'animation');
  }

  // Definite live/hybrid items that had been marked animation.
  for(const f of films){
    const t=norm(textOf(f)),y=Number(f.year)||0;
    if(y===2017&&/(?:beauty and the beast|美女と野獣)/i.test(t))setFormat(f,'live');
    if(y===2010&&/(?:alice in wonderland|不思議の国のアリス)/i.test(t))setFormat(f,'live');
    if(y===1964&&/(?:mary poppins|メリー.?ポピンズ)/i.test(t))setFormat(f,'hybrid');
  }

  if(mediaChanged){
    writeObj(MEDIA_KEY,mediaMap);
    writeSet(LEGACY_TV_KEY,new Set(Object.entries(mediaMap).filter(([,v])=>v==='drama').map(([id])=>id)));
  }
  if(stateChanged||formatChanged){try{save(false)}catch(_){try{save()}catch(__){}}}

  // v33 keeps mediaMap in a closure, so one reload is needed after the first correction pass.
  if(mediaChanged){
    let reloaded=false;try{reloaded=sessionStorage.getItem('movie30_mediafix_reload_v47')===BUILD}catch(_){}
    if(!reloaded){
      try{sessionStorage.setItem('movie30_mediafix_reload_v47',BUILD);setTimeout(()=>location.reload(),120);return;}catch(_){}
    }
  }

  try{render()}catch(_){}
  const marker=document.getElementById('movie30BuildV29');if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 33
(() => {
  // v48: user-approved genre corrections from the full-library audit.
  // Genre metadata only; scores and ranking are untouched.
  const BUILD='20260927e';
  const KEY='movie30_genre_audit_v48_20260927e';

  const uniq=a=>[...new Set((a||[]).filter(Boolean))];
  const rawGenres=f=>uniq(state.genreOverrides?.[f?.id]||[]);
  const textOf=f=>{const x=titleInfo(f)||{};return [displayTitle(f),x.title,x.originalTitle,x.englishTitle,f?.lbTitle].filter(Boolean).join(' ')};
  const norm=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();

  function find(re,year=null){
    return allFilms().filter(f=>(year==null||Number(f.year)===Number(year))&&re.test(norm(textOf(f))));
  }
  function edit(re,year,{add=[],remove=[]}={}){
    for(const f of find(re,year)){
      state.genreOverrides=state.genreOverrides||{};
      const rm=new Set(remove), s=new Set(rawGenres(f).filter(g=>!rm.has(g)));
      for(const g of add)s.add(g);
      state.genreOverrides[f.id]=[...s];
    }
  }

  let done=false;try{done=localStorage.getItem(KEY)==='1'}catch(_){}
  if(!done){
    edit(/(?:black swan|ブラック.?スワン)/i,2010,{remove:['ミステリー']});
    edit(/(?:mad max.*fury road|マッドマックス.*怒りのデス.?ロード)/i,2015,{remove:['クライム']});
    edit(/(?:grave of the fireflies|火垂るの墓)/i,1988,{remove:['差別・人権']});
    edit(/(?:porco rosso|紅の豚)/i,1992,{remove:['差別・人権']});
    edit(/(?:jojo rabbit|ジョジョ.?ラビット)/i,2019,{add:['コメディ']});
    edit(/(?:gladiator|グラディエーター)/i,2000,{remove:['差別・人権']});
    edit(/(?:wall.?e|ウォーリー)/i,2008,{remove:['ファンタジー']});
    edit(/(?:gattaca|ガタカ)/i,1997,{add:['哲学・思想']});
    edit(/(?:pan'?s labyrinth|パンズ.?ラビリンス)/i,2006,{add:['ファンタジー']});
    edit(/(?:silver linings playbook|世界にひとつのプレイブック)/i,2012,{add:['ドラマ','コメディ','心理・内面']});
    edit(/(?:2001.*space odyssey|2001年宇宙の旅)/i,1968,{remove:['心理・内面']});
    edit(/(?:cinema paradiso|ニュー.?シネマ.?パラダイス)/i,1988,{remove:['大作']});
    edit(/(?:million dollar baby|ミリオンダラー.?ベイビー)/i,2004,{add:['スポーツ']});
    edit(/(?:shutter island|シャッター.?アイランド)/i,2010,{remove:['差別・人権']});
    edit(/(?:12 angry men|十二人の怒れる男)/i,1957,{add:['ドラマ']});
    edit(/(?:pulp fiction|パルプ.?フィクション)/i,1994,{add:['コメディ']});
    edit(/(?:saving private ryan|プライベート.?ライアン)/i,1998,{add:['バイオレンス']});
    edit(/(?:parasite|パラサイト.*半地下)/i,2019,{add:['ドラマ','コメディ','スリラー']});
    edit(/(?:the sixth sense|sixth sense|シックス.?センス)/i,1999,{add:['ホラー']});
    edit(/(?:silence of the lambs|羊たちの沈黙)/i,1991,{add:['ホラー']});
    edit(/(?:minority report|マイノリティ.?リポート)/i,2002,{add:['哲学・思想']});
    edit(/(?:sonatine|ソナチネ)/i,1993,{remove:['大作']});
    edit(/(?:chainsaw man.*reze|チェンソーマン.*レゼ)/i,2025,{add:['バイオレンス']});
    edit(/(?:children of men|トゥモロー.?ワールド)/i,2006,{remove:['ファンタジー']});
    edit(/(?:the girl with the dragon tattoo|ドラゴン.?タトゥーの女)/i,2011,{add:['スリラー','バイオレンス']});
    edit(/(?:grand budapest hotel|グランド.?ブダペスト.?ホテル)/i,2014,{add:['コメディ']});
    edit(/(?:everything everywhere all at once|エブリシング.?エブリウェア|eeaao)/i,2022,{add:['SF']});
    edit(/(?:district 9|第9地区)/i,2009,{remove:['恋愛','ファンタジー']});
    edit(/(?:nightcrawler|ナイトクローラー)/i,2014,{remove:['アクション']});
    edit(/(?:prisoners|プリズナーズ)/i,2013,{remove:['comfort']});
    edit(/(?:paprika|パプリカ)/i,2006,{remove:['社会問題・生活']});
    edit(/(?:amadeus|アマデウス)/i,1984,{add:['歴史'],remove:['差別・人権']});
    edit(/(?:^| )cure(?: |$)|キュア/i,1997,{add:['ホラー','ミステリー','クライム'],remove:['社会問題・生活']});
    edit(/(?:rain man|レインマン)/i,1988,{remove:['クライム']});
    edit(/(?:howl'?s moving castle|ハウルの動く城)/i,2004,{remove:['歴史']});
    edit(/(?:perks of being a wallflower|ウォールフラワー)/i,2012,{remove:['サスペンス']});
    edit(/(?:l\.?a\.? confidential|l\.a\.コンフィデンシャル|laコンフィデンシャル)/i,1997,{add:['クライム']});
    edit(/(?:zodiac|ゾディアック)/i,2007,{add:['クライム']});
    edit(/(?:^| )split(?: |$)|スプリット/i,2016,{add:['心理・内面']});
    edit(/(?:thermae romae|テルマエ.?ロマエ)(?!.*ii|.*Ⅱ|.*2)/i,2012,{add:['時間'],remove:['戦争']});
    edit(/(?:thermae romae ii|テルマエ.?ロマエ(?:Ⅱ|2))/i,2014,{add:['時間'],remove:['戦争']});
    edit(/(?:gone girl|ゴーン.?ガール)/i,2014,{add:['心理・内面']});
    edit(/(?:the best offer|鑑定士と顔のない依頼人)/i,2013,{remove:['社会問題・生活']});
    edit(/(?:scarface|スカーフェイス)/i,1983,{add:['バイオレンス']});
    edit(/(?:snowpiercer|スノーピアサー)/i,2013,{add:['社会問題・生活','差別・人権','バイオレンス']});
    edit(/(?:hacksaw ridge|ハクソー.?リッジ)/i,2016,{add:['バイオレンス']});
    edit(/(?:donnie darko|ドニー.?ダーコ)/i,2001,{add:['SF','心理・内面']});
    edit(/(?:12 years a slave|それでも夜は明ける)/i,2013,{remove:['戦争']});
    edit(/(?:saw ii|saw 2|ソウ2|ソウ ii)/i,2005,{add:['ホラー','バイオレンス']});
    edit(/(?:midsommar|ミッドサマー)/i,2019,{add:['雰囲気・美学','心理・内面']});
    edit(/(?:school of rock|スクール.?オブ.?ロック)/i,2003,{add:['コメディ']});
    edit(/(?:sister act|天使にラブ.?ソングを)/i,1992,{add:['コメディ'],remove:['差別・人権','社会問題・生活']});
    edit(/(?:^| )yesterday(?: |$)|イエスタデイ/i,2019,{add:['恋愛','コメディ']});

    try{localStorage.setItem(KEY,'1')}catch(_){}
    try{save(false)}catch(_){try{save()}catch(__){}}
    try{render()}catch(_){}
    try{toast('指定したジャンル修正を反映しました')}catch(_){}
  }

  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 34
(() => {
  // v49: second user-approved genre audit batch.
  // Genre metadata only; scores and ranking are untouched.
  const BUILD='20260927f';
  const KEY='movie30_genre_audit_v49_20260927f';

  const uniq=a=>[...new Set((a||[]).filter(Boolean))];
  const rawGenres=f=>uniq(state.genreOverrides?.[f?.id]||[]);
  const textOf=f=>{const x=titleInfo(f)||{};return [displayTitle(f),x.title,x.originalTitle,x.englishTitle,f?.lbTitle].filter(Boolean).join(' ')};
  const norm=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();

  function find(re,year=null){
    return allFilms().filter(f=>(year==null||Number(f.year)===Number(year))&&re.test(norm(textOf(f))));
  }
  function edit(re,year,{add=[],remove=[]}={}){
    for(const f of find(re,year)){
      state.genreOverrides=state.genreOverrides||{};
      const rm=new Set(remove), s=new Set(rawGenres(f).filter(g=>!rm.has(g)));
      for(const g of add)s.add(g);
      state.genreOverrides[f.id]=[...s];
    }
  }

  let done=false;try{done=localStorage.getItem(KEY)==='1'}catch(_){}
  if(!done){
    edit(/l\.?a\.? confidential|l\.a\.コンフィデンシャル|laコンフィデンシャル/i,1997,{add:['ドラマ']});
    edit(/zodiac|ゾディアック/i,2007,{add:['ドラマ']});
    edit(/(?:^| )split(?: |$)|スプリット/i,2016,{remove:['ヒーロー']});
    edit(/midsommar|ミッドサマー/i,2019,{remove:['ファンタジー']});
    edit(/2001.*space odyssey|2001年宇宙の旅/i,1968,{remove:['時間']});
    edit(/american history x|アメリカン.?ヒストリー.?x/i,1998,{remove:['歴史']});
    edit(/la haine|憎しみ/i,1995,{add:['ドラマ'],remove:['歴史','世界観']});
    edit(/(?:^| )leon(?: |$)|léon|レオン/i,1994,{add:['クライム']});
    edit(/usual suspects|ユージュアル.?サスペクツ/i,1995,{add:['クライム']});
    edit(/life is beautiful|la vita è bella|ライフ.?イズ.?ビューティフル/i,1997,{add:['コメディ']});
    edit(/shawshank|ショーシャンク/i,1994,{remove:['大作']});
    edit(/requiem for a dream|レクイエム.?フォー.?ア.?ドリーム/i,2000,{add:['ドラマ']});
    edit(/little miss sunshine|リトル.?ミス.?サンシャイン/i,2006,{add:['コメディ']});
    edit(/amélie|amelie|アメリ/i,2001,{add:['コメディ'],remove:['社会問題・生活']});
    edit(/gran torino|グラン.?トリノ/i,2008,{remove:['大作']});
    edit(/hot fuzz|ホット.?ファズ/i,2007,{add:['アクション','クライム']});
    edit(/angels.*demons|天使と悪魔/i,2009,{add:['スリラー']});
    edit(/(?:^| )upgrade(?: |$)|アップグレード/i,2018,{add:['バイオレンス','スリラー']});
    edit(/the fugitive|逃亡者/i,1993,{add:['アクション','クライム','ドラマ']});
    edit(/(?:^| )fargo(?: |$)|ファーゴ/i,1996,{add:['コメディ','ドラマ']});
    edit(/oppenheimer|オッペンハイマー/i,2023,{add:['ドラマ','特殊構造']});
    edit(/テセウスの船|the ship of theseus/i,2020,{add:['SF']});
    edit(/king'?s speech|英国王のスピーチ/i,2010,{add:['歴史'],remove:['大作']});
    edit(/hurt locker|ハート.?ロッカー/i,2008,{remove:['歴史','差別・人権']});
    edit(/benjamin button|ベンジャミン.?バトン/i,2008,{remove:['時間','差別・人権','社会問題・生活']});
    edit(/(?:^| )arrival(?: |$)|メッセージ/i,2016,{add:['時間']});
    edit(/(?:^| )in time(?: |$)|time\/タイム|time.?タイム/i,2011,{add:['時間'],remove:['ファンタジー']});

    edit(/stand by me doraemon(?: |$)|スタンド.?バイ.?ミー.?ドラえもん(?: |$)/i,2014,{add:['時間','シリーズ劇場版']});
    edit(/stand by me doraemon 2|スタンド.?バイ.?ミー.?ドラえもん2/i,2020,{add:['時間','シリーズ劇場版']});
    edit(/(?:^| )exit 8(?: |$)|8番出口/i,2025,{add:['特殊構造','心理・内面','ホラー','ミステリー','スリラー']});
    edit(/(?:^| )inside out(?: |$)|インサイド.?ヘッド(?: |$)/i,2015,{add:['世界観']});
    edit(/project hail mary|プロジェクト.?ヘイル.?メアリー/i,2026,{remove:['ファンタジー']});
    edit(/independence day|インディペンデンス.?デイ/i,1996,{remove:['ファンタジー']});
    edit(/war of the worlds|宇宙戦争/i,2005,{remove:['ファンタジー']});
    edit(/close encounters of the third kind|未知との遭遇/i,1977,{remove:['ファンタジー']});
    edit(/jurassic park|ジュラシック.?パーク/i,null,{remove:['ファンタジー']});
    edit(/jurassic world|ジュラシック.?ワールド/i,null,{remove:['ファンタジー']});
    edit(/(?:^| )passengers(?: |$)|パッセンジャー/i,2016,{add:['恋愛'],remove:['ファンタジー']});
    edit(/e[xX]isten[zZ]|イグジステンズ/i,1999,{add:['特殊構造']});
    edit(/thirteenth floor|13f|13F/i,1999,{add:['ミステリー']});
    edit(/dark city|ダーク.?シティ/i,1998,{add:['心理・内面']});
    edit(/men in black|メン.?イン.?ブラック/i,null,{add:['コメディ']});
    edit(/john wick|ジョン.?ウィック/i,2014,{add:['世界観']});
    edit(/philosopher'?s stone|sorcerer'?s stone|賢者の石/i,2001,{add:['世界観']});
    edit(/monsters,? inc|モンスターズ.?インク/i,2001,{remove:['社会問題・生活']});
    edit(/(?:^| )toy story(?: |$)|トイ.?ストーリー(?: |$)/i,1995,{add:['コメディ','アドベンチャー']});
    edit(/zootopia|ズートピア/i,null,{add:['世界観','コメディ']});
    edit(/summer wars|サマーウォーズ/i,2009,{add:['世界観']});
    edit(/district 9|第9地区/i,2009,{add:['差別・人権']});

    edit(/whiplash|セッション/i,2014,{remove:['ミュージカル']});
    edit(/hotel transylvania|モンスター.?ホテル/i,2012,{remove:['ミュージカル']});
    edit(/bohemian rhapsody|ボヘミアン.?ラプソディ/i,2018,{remove:['ミュージカル']});

    // Interpreting the user's listed Disney titles in context as the requested musical-tag additions.
    edit(/(?:^| )frozen(?: |$)|アナと雪の女王(?: |$)/i,2013,{add:['ミュージカル']});
    edit(/tangled|ラプンツェル/i,2010,{add:['ミュージカル']});
    edit(/(?:^| )moana(?: |$)|モアナと伝説の海/i,2016,{add:['ミュージカル']});
    edit(/little mermaid|リトル.?マーメイド/i,1989,{add:['ミュージカル']});
    edit(/(?:^| )cinderella(?: |$)|シンデレラ/i,1950,{add:['ミュージカル']});
    edit(/beauty and the beast|美女と野獣/i,2017,{add:['ミュージカル']});
    edit(/(?:^| )aladdin(?: |$)|アラジン/i,1992,{add:['ミュージカル']});
    edit(/(?:^| )aladdin(?: |$)|アラジン/i,2019,{add:['ミュージカル']});
    edit(/lion king|ライオン.?キング/i,1994,{add:['ミュージカル']});
    edit(/lion king|ライオン.?キング/i,2019,{add:['ミュージカル']});
    edit(/wizard of oz|オズの魔法使い/i,1939,{add:['ミュージカル']});
    edit(/sound of music|サウンド.?オブ.?ミュージック/i,1965,{add:['ミュージカル','恋愛']});

    edit(/machinist|マシニスト/i,2004,{add:['心理・内面'],remove:['バイオレンス']});
    edit(/third murder|3度目の殺人|三度目の殺人/i,2017,{remove:['バイオレンス']});
    edit(/end of evangelion|air.?まごころ|新世紀エヴァンゲリオン.*air/i,1997,{add:['バイオレンス']});
    edit(/equalizer|イコライザー/i,2014,{add:['バイオレンス']});
    edit(/the invitation|invitation|インビテーション/i,2015,{add:['ホラー','ドラマ','心理・内面'],remove:['クライム','アクション','バイオレンス']});
    edit(/trainspotting|トレインスポッティング/i,1996,{add:['ドラマ','コメディ','心理・内面']});
    edit(/wolf children|おおかみこどもの雨と雪/i,2012,{add:['ファンタジー']});
    edit(/boss baby|ボス.?ベイビー/i,2017,{remove:['心理・内面']});
    edit(/boy and the beast|バケモノの子/i,2015,{add:['アクション','アドベンチャー','ドラマ'],remove:['社会問題・生活']});
    edit(/lilo.*stitch|リロ.*スティッチ/i,2002,{add:['コメディ']});
    edit(/wreck.?it ralph|シュガー.?ラッシュ(?: |$)/i,2012,{add:['コメディ']});
    edit(/(?:^| )brave(?: |$)|メリダとおそろしの森/i,2012,{add:['アドベンチャー']});
    edit(/finding nemo|ファインディング.?ニモ/i,2003,{add:['アドベンチャー']});
    edit(/(?:^| )snatch(?: |$)|スナッチ/i,2000,{add:['コメディ']});
    edit(/memories of murder|殺人の追憶/i,2003,{add:['クライム','ドラマ']});
    edit(/mystic river|ミスティック.?リバー/i,2003,{add:['クライム']});
    edit(/(?:^| )mother(?: |$)|母なる証明/i,2009,{add:['ドラマ']});
    edit(/chinatown|チャイナタウン/i,1974,{add:['クライム'],remove:['バイオレンス']});
    edit(/invisible guest|インビジブル.?ゲスト/i,2016,{add:['クライム']});
    edit(/lucky number slevin|ラッキーナンバー7/i,2006,{add:['クライム']});
    edit(/(?:^| )basic(?: |$)|閉ざされた森/i,2003,{remove:['戦争']});
    edit(/(?:^| )argo(?: |$)|アルゴ/i,2012,{add:['ドラマ','歴史','スリラー'],remove:['ミステリー','クライム','アクション']});
    edit(/first avenger|ザ.?ファースト.?アベンジャー/i,2011,{add:['戦争']});
    edit(/train to busan|新感染/i,2016,{remove:['恋愛']});
    edit(/thor.*ragnarok|マイティ.?ソー.*バトルロイヤル/i,2017,{add:['コメディ'],remove:['恋愛']});
    edit(/(?:^| )ant-man(?: |$)|アント.?マン(?: |$)/i,2015,{add:['コメディ']});
    edit(/ant-man and the wasp|アント.?マン.*ワスプ/i,2018,{add:['コメディ']});
    edit(/guardians of the galaxy vol\.? 2|ガーディアンズ.*リミックス/i,2017,{add:['コメディ']});
    edit(/game night|ゲーム.?ナイト/i,2018,{add:['娯楽']});
    edit(/(?:^| )bugonia(?: |$)|ブゴニア/i,2025,{add:['コメディ']});
    edit(/wake up dead man|ウェイクアップ.?デッドマン/i,2025,{add:['クライム','ドラマ','コメディ','スリラー']});
    edit(/one battle after another|ワン.?バトル.?アフター.?アナザー/i,2025,{add:['コメディ','スリラー']});
    edit(/incendies|灼熱の魂/i,2010,{remove:['comfort']});

    try{localStorage.setItem(KEY,'1')}catch(_){}
    try{save(false)}catch(_){try{save()}catch(__){}}
    try{render()}catch(_){}
    try{toast('指定したジャンル修正を反映しました')}catch(_){}
  }

  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 35
(() => {
  // v50: confirmed genre refinements after criteria calibration.
  // Genre metadata only; scores and ranking are untouched.
  const BUILD='20260927g';
  const KEY='movie30_genre_audit_v50_20260927g';
  const uniq=a=>[...new Set((a||[]).filter(Boolean))];

  function editId(id,{add=[],remove=[]}={}){
    const f=allFilms().find(x=>x?.id===id);
    if(!f)return;
    state.genreOverrides=state.genreOverrides||{};
    const current=uniq(state.genreOverrides[id]||[]);
    const rm=new Set(remove), s=new Set(current.filter(g=>!rm.has(g)));
    for(const g of add)s.add(g);
    state.genreOverrides[id]=[...s];
  }

  let done=false;try{done=localStorage.getItem(KEY)==='1'}catch(_){}
  if(!done){
    editId('lb-370-ham',{add:['時間'],remove:['歴史']}); // Looper
    editId('lb-326-4hka',{add:['戦争']}); // Mockingjay Part 1
    editId('lb-99-4hk0',{add:['戦争']}); // Mockingjay Part 2
    editId('lb-262-29Du',{add:['世界観']}); // Gattaca
    editId('lb-344-5YPM',{add:['サスペンス']}); // The Maze Runner

    try{localStorage.setItem(KEY,'1')}catch(_){}
    try{save(false)}catch(_){try{save()}catch(__){}}
    try{render()}catch(_){}
    try{toast('確認済みジャンル修正を反映しました')}catch(_){}
  }

  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 36
(() => {
  // v51: confirmed genre refinements after user review.
  // Genre metadata only; scores and ranking are untouched.
  const BUILD='20260927h';
  const KEY='movie30_genre_audit_v51_20260927h';
  const uniq=a=>[...new Set((a||[]).filter(Boolean))];

  function editId(id,{add=[],remove=[]}={}){
    const f=allFilms().find(x=>x?.id===id);
    if(!f)return;
    state.genreOverrides=state.genreOverrides||{};
    const current=uniq(state.genreOverrides[id]||[]);
    const rm=new Set(remove), s=new Set(current.filter(g=>!rm.has(g)));
    for(const g of add)s.add(g);
    state.genreOverrides[id]=[...s];
  }

  let done=false;try{done=localStorage.getItem(KEY)==='1'}catch(_){}
  if(!done){
    editId('lb-173-oCkK',{add:['コメディ'],remove:['アクション']}); // Glass Onion
    editId('lb-570-3C1m',{add:['コメディ']}); // The Wolf of Wall Street

    try{localStorage.setItem(KEY,'1')}catch(_){}
    try{save(false)}catch(_){try{save()}catch(__){}}
    try{render()}catch(_){}
    try{toast('確認済みジャンル修正を反映しました')}catch(_){}
  }

  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 37
(() => {
  // v52: confirmed genre refinement after criteria calibration.
  // Genre metadata only; scores and ranking are untouched.
  const BUILD='20260927i';
  const KEY='movie30_genre_audit_v52_20260927i';
  const uniq=a=>[...new Set((a||[]).filter(Boolean))];

  function editId(id,{add=[],remove=[]}={}){
    const f=allFilms().find(x=>x?.id===id);
    if(!f)return;
    state.genreOverrides=state.genreOverrides||{};
    const current=uniq(state.genreOverrides[id]||[]);
    const rm=new Set(remove), s=new Set(current.filter(g=>!rm.has(g)));
    for(const g of add)s.add(g);
    state.genreOverrides[id]=[...s];
  }

  let done=false;try{done=localStorage.getItem(KEY)==='1'}catch(_){}
  if(!done){
    editId('custom-1789918000606-jgbg',{add:['哲学・思想']}); // RoboCop

    try{localStorage.setItem(KEY,'1')}catch(_){}
    try{save(false)}catch(_){try{save()}catch(__){}}
    try{render()}catch(_){}
    try{toast('確認済みジャンル修正を反映しました')}catch(_){}
  }

  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 38
(() => {
  // v53: confirmed genre refinements after criteria calibration.
  // Genre metadata only; scores and ranking are untouched.
  const BUILD='20260927j';
  const KEY='movie30_genre_audit_v53_20260927j';
  const uniq=a=>[...new Set((a||[]).filter(Boolean))];

  function editId(id,{add=[],remove=[]}={}){
    const f=allFilms().find(x=>x?.id===id);
    if(!f)return;
    state.genreOverrides=state.genreOverrides||{};
    const current=uniq(state.genreOverrides[id]||[]);
    const rm=new Set(remove), s=new Set(current.filter(g=>!rm.has(g)));
    for(const g of add)s.add(g);
    state.genreOverrides[id]=[...s];
  }

  let done=false;try{done=localStorage.getItem(KEY)==='1'}catch(_){}
  if(!done){
    editId('lb-151-uvFS',{remove:['子供向け']}); // Jujutsu Kaisen 0
    editId('lb-517-k8dm',{add:['SF']}); // Free Guy

    try{localStorage.setItem(KEY,'1')}catch(_){}
    try{save(false)}catch(_){try{save()}catch(__){}}
    try{render()}catch(_){}
    try{toast('確認済みジャンル修正を反映しました')}catch(_){}
  }

  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 39
(() => {
  // v54: confirmed youth/growth genre refinement.
  // Genre metadata only; scores and ranking are untouched.
  const BUILD='20260927k';
  const KEY='movie30_genre_audit_v54_20260927k';
  const uniq=a=>[...new Set((a||[]).filter(Boolean))];

  function editId(id,{add=[],remove=[]}={}){
    const f=allFilms().find(x=>x?.id===id);
    if(!f)return;
    state.genreOverrides=state.genreOverrides||{};
    const current=uniq(state.genreOverrides[id]||[]);
    const rm=new Set(remove), s=new Set(current.filter(g=>!rm.has(g)));
    for(const g of add)s.add(g);
    state.genreOverrides[id]=[...s];
  }

  let done=false;try{done=localStorage.getItem(KEY)==='1'}catch(_){}
  if(!done){
    editId('lb-341-1Qzy',{add:['青春・若者']}); // Gran Torino

    try{localStorage.setItem(KEY,'1')}catch(_){}
    try{save(false)}catch(_){try{save()}catch(__){}}
    try{render()}catch(_){}
    try{toast('確認済みジャンル修正を反映しました')}catch(_){}
  }

  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 40
(() => {
  // v55: confirmed genre refinements after criteria calibration.
  // Genre metadata only; scores and ranking are untouched.
  const BUILD='20260927l';
  const KEY='movie30_genre_audit_v55_20260927l';
  const uniq=a=>[...new Set((a||[]).filter(Boolean))];

  function editId(id,{add=[],remove=[]}={}){
    const f=allFilms().find(x=>x?.id===id);
    if(!f)return;
    state.genreOverrides=state.genreOverrides||{};
    const current=uniq(state.genreOverrides[id]||[]);
    const rm=new Set(remove), s=new Set(current.filter(g=>!rm.has(g)));
    for(const g of add)s.add(g);
    state.genreOverrides[id]=[...s];
  }

  let done=false;try{done=localStorage.getItem(KEY)==='1'}catch(_){}
  if(!done){
    editId('lb-291-dX0',{remove:['差別・人権']}); // The King's Speech
    editId('lb-561-8MHs',{add:['社会問題・生活']}); // Black Panther

    try{localStorage.setItem(KEY,'1')}catch(_){}
    try{save(false)}catch(_){try{save()}catch(__){}}
    try{render()}catch(_){}
    try{toast('確認済みジャンル修正を反映しました')}catch(_){}
  }

  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 41
(() => {
  // v56: confirmed genre refinement after criteria calibration.
  // Genre metadata only; scores and ranking are untouched.
  const BUILD='20260927m';
  const KEY='movie30_genre_audit_v56_20260927m';
  const uniq=a=>[...new Set((a||[]).filter(Boolean))];

  function editId(id,{add=[],remove=[]}={}){
    const f=allFilms().find(x=>x?.id===id);
    if(!f)return;
    state.genreOverrides=state.genreOverrides||{};
    const current=uniq(state.genreOverrides[id]||[]);
    const rm=new Set(remove), s=new Set(current.filter(g=>!rm.has(g)));
    for(const g of add)s.add(g);
    state.genreOverrides[id]=[...s];
  }

  let done=false;try{done=localStorage.getItem(KEY)==='1'}catch(_){}
  if(!done){
    editId('lb-406-29qA',{remove:['社会問題・生活']}); // Toy Story

    try{localStorage.setItem(KEY,'1')}catch(_){}
    try{save(false)}catch(_){try{save()}catch(__){}}
    try{render()}catch(_){}
    try{toast('確認済みジャンル修正を反映しました')}catch(_){}
  }

  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 42
(() => {
  // v57: confirmed genre refinements after criteria calibration.
  // Genre metadata only; scores and ranking are untouched.
  const BUILD='20260927n';
  const KEY='movie30_genre_audit_v57_20260927n';
  const uniq=a=>[...new Set((a||[]).filter(Boolean))];

  function editId(id,{add=[],remove=[]}={}){
    const f=allFilms().find(x=>x?.id===id);
    if(!f)return;
    state.genreOverrides=state.genreOverrides||{};
    const current=uniq(state.genreOverrides[id]||[]);
    const rm=new Set(remove), s=new Set(current.filter(g=>!rm.has(g)));
    for(const g of add)s.add(g);
    state.genreOverrides[id]=[...s];
  }

  let done=false;try{done=localStorage.getItem(KEY)==='1'}catch(_){}
  if(!done){
    editId('lb-372-2b7g',{add:['ドラマ']}); // Scarface
    editId('lb-458-2bg8',{add:['ドラマ']}); // Heat
    editId('lb-414-8gw8',{add:['ドラマ']}); // The Hateful Eight

    try{localStorage.setItem(KEY,'1')}catch(_){}
    try{save(false)}catch(_){try{save()}catch(__){}}
    try{render()}catch(_){}
    try{toast('確認済みジャンル修正を反映しました')}catch(_){}
  }

  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 43
(() => {
  // v58: confirmed genre refinements after criteria calibration.
  // Genre metadata only; scores and ranking are untouched.
  const BUILD='20260927o';
  const KEY='movie30_genre_audit_v58_20260927o';
  const uniq=a=>[...new Set((a||[]).filter(Boolean))];

  function editId(id,{add=[],remove=[]}={}){
    const f=allFilms().find(x=>x?.id===id);
    if(!f)return;
    state.genreOverrides=state.genreOverrides||{};
    const current=uniq(state.genreOverrides[id]||[]);
    const rm=new Set(remove), s=new Set(current.filter(g=>!rm.has(g)));
    for(const g of add)s.add(g);
    state.genreOverrides[id]=[...s];
  }

  let done=false;try{done=localStorage.getItem(KEY)==='1'}catch(_){}
  if(!done){
    editId('lb-36-29FA',{remove:['アクション']}); // GoodFellas
    editId('lb-332-28MA',{add:['サスペンス'],remove:['アクション']}); // The Departed
    editId('lb-425-zu4c',{add:['歴史']}); // Godzilla Minus One

    // Star Wars films in the current library: keep SF, add 戦争 under the broad fictional-war criterion.
    for(const id of [
      'lb-73-27Vc', // Episode I
      'lb-87-27V2', // Episode II
      'lb-49-27US', // Episode III
      'lb-37-72s',  // Episode IV
      'lb-48-27Vw', // Episode V
      'lb-71-27Vm', // Episode VI
      'lb-76-4vru', // Episode VII
      'lb-508-5xme',// Episode VIII
      'lb-433-5xlK',// Episode IX
      'lb-132-aPvy' // Rogue One
    ]) editId(id,{add:['戦争']});

    editId('lb-300-28Vs',{add:['コメディ','社会問題・生活']}); // American Psycho

    try{localStorage.setItem(KEY,'1')}catch(_){}
    try{save(false)}catch(_){try{save()}catch(__){}}
    try{render()}catch(_){}
    try{toast('確認済みジャンル修正を反映しました')}catch(_){}
  }

  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 44
(() => {
  // v59: confirmed genre refinements after criteria calibration.
  // Genre metadata only; scores and ranking are untouched.
  const BUILD='20260927p';
  const KEY='movie30_genre_audit_v59_20260927p';
  const uniq=a=>[...new Set((a||[]).filter(Boolean))];

  function editId(id,{add=[],remove=[]}={}){
    const f=allFilms().find(x=>x?.id===id);
    if(!f)return;
    state.genreOverrides=state.genreOverrides||{};
    const current=uniq(state.genreOverrides[id]||[]);
    const rm=new Set(remove), s=new Set(current.filter(g=>!rm.has(g)));
    for(const g of add)s.add(g);
    state.genreOverrides[id]=[...s];
  }

  let done=false;try{done=localStorage.getItem(KEY)==='1'}catch(_){}
  if(!done){
    editId('lb-2-2a9q',{add:['社会問題・生活']}); // Fight Club
    editId('lb-106-29Ik',{add:['差別・人権']}); // V for Vendetta
    editId('lb-77-2aNq',{add:['歴史']}); // The Godfather Part II
    editId('lb-479-2a1Q',{add:['社会問題・生活','心理・内面']}); // Full Metal Jacket

    try{localStorage.setItem(KEY,'1')}catch(_){}
    try{save(false)}catch(_){try{save()}catch(__){}}
    try{render()}catch(_){}
    try{toast('確認済みジャンル修正を反映しました')}catch(_){}
  }

  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 45
(() => {
  // v60: confirmed genre refinements near the end of the audit.
  // Genre metadata only; scores and ranking are untouched.
  const BUILD='20260927q';
  const KEY='movie30_genre_audit_v60_20260927q';
  const uniq=a=>[...new Set((a||[]).filter(Boolean))];

  function editId(id,{add=[],remove=[]}={}){
    const f=allFilms().find(x=>x?.id===id);
    if(!f)return;
    state.genreOverrides=state.genreOverrides||{};
    const current=uniq(state.genreOverrides[id]||[]);
    const rm=new Set(remove), s=new Set(current.filter(g=>!rm.has(g)));
    for(const g of add)s.add(g);
    state.genreOverrides[id]=[...s];
  }

  let done=false;try{done=localStorage.getItem(KEY)==='1'}catch(_){}
  if(!done){
    editId('lb-67-1RYk',{add:['戦争']}); // Harry Potter and the Deathly Hallows: Part 2
    editId('lb-102-1Y2i',{add:['社会問題・生活','差別・人権','ドラマ']}); // Children of Men
    editId('lb-24-2aHi',{add:['社会問題・生活','差別・人権']}); // The Shawshank Redemption
    editId('lb-437-O1GQ',{add:['ヒーロー']}); // Demon Slayer: Infinity Castle
    editId('lb-517-k8dm',{add:['ヒーロー']}); // Free Guy

    try{localStorage.setItem(KEY,'1')}catch(_){}
    try{save(false)}catch(_){try{save()}catch(__){}}
    try{render()}catch(_){}
    try{toast('確認済みジャンル修正を反映しました')}catch(_){}
  }

  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 46
(() => {
  // v61: confirmed genre refinements after criteria calibration.
  // Genre metadata only; scores and ranking are untouched.
  const BUILD='20260927r';
  const KEY='movie30_genre_audit_v61_20260927r';
  const uniq=a=>[...new Set((a||[]).filter(Boolean))];

  function editId(id,{add=[],remove=[]}={}){
    const f=allFilms().find(x=>x?.id===id);
    if(!f)return;
    state.genreOverrides=state.genreOverrides||{};
    const current=uniq(state.genreOverrides[id]||[]);
    const rm=new Set(remove), s=new Set(current.filter(g=>!rm.has(g)));
    for(const g of add)s.add(g);
    state.genreOverrides[id]=[...s];
  }

  let done=false;try{done=localStorage.getItem(KEY)==='1'}catch(_){}
  if(!done){
    editId('lb-264-FPS',{add:['ファンタジー']}); // In Time
    editId('lb-418-2a1w',{add:['ファンタジー']}); // Independence Day
    editId('lb-142-2bde',{add:['ファンタジー']}); // War of the Worlds
    editId('lb-267-29u8',{add:['ファンタジー']}); // Close Encounters of the Third Kind
    editId('lb-495-Msm',{add:['大作']}); // Incendies

    try{localStorage.setItem(KEY,'1')}catch(_){}
    try{save(false)}catch(_){try{save()}catch(__){}}
    try{render()}catch(_){}
    try{toast('確認済みジャンル修正を反映しました')}catch(_){}
  }

  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 47
(() => {
  // v62: final SF/fantasy boundary refinements after calibration.
  // Genre metadata only; scores and ranking are untouched.
  const BUILD='20260927s';
  const KEY='movie30_genre_audit_v62_20260927s';
  const uniq=a=>[...new Set((a||[]).filter(Boolean))];

  function editId(id,{add=[],remove=[]}={}){
    const f=allFilms().find(x=>x?.id===id);
    if(!f)return;
    state.genreOverrides=state.genreOverrides||{};
    const current=uniq(state.genreOverrides[id]||[]);
    const rm=new Set(remove), s=new Set(current.filter(g=>!rm.has(g)));
    for(const g of add)s.add(g);
    state.genreOverrides[id]=[...s];
  }

  let done=false;try{done=localStorage.getItem(KEY)==='1'}catch(_){}
  if(!done){
    editId('lb-4-jUk4',{remove:['SF']}); // Everything Everywhere All at Once
    editId('lb-27-2b2A',{add:['ファンタジー']}); // Donnie Darko
    editId('lb-111-4pD0',{add:['ファンタジー']}); // Edge of Tomorrow
    editId('lb-264-FPS',{add:['ファンタジー']}); // In Time: keep fantasy

    try{localStorage.setItem(KEY,'1')}catch(_){}
    try{save(false)}catch(_){try{save()}catch(__){}}
    try{render()}catch(_){}
    try{toast('確認済みジャンル修正を反映しました')}catch(_){}
  }

  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 48
(() => {
  // v63: persist Letterboxd registration metadata separately from actual viewing history.
  const BUILD='20260927t';
  const TOKEN_KEY='movie30_github_sync_token_v1';
  const LIVE_PATH='live-state.json';
  const REPO='gjbkic/movie-ratings';
  const META_FP_KEY='movie30_lb_meta_fp_v63';
  const HIST_GZ_B64='H4sIAK4IuWoC/6Vd2XLbSJb9lax66GXG8oikNipiooOkNkqkrBFlq10d/ZAEUmSaABKVAETTDx3zD/MD/TAv/QXz3vUn8yVz780ECBCZtBwT5VCojItELnc5d0v/5S8/dw+7xweH/YPDzs/vfn7gmmcyFz+/6x52+n99t/N4nORCZ7mIIq6J5KhFciUXy5yNomL+87tOv98eY8IZ/UlCGuGkRXD5KvQmX8pkwejX9VJowQZRxHjOPiQBTa7bbb33vJRpxLOlZ2If0lQkSyFjQVPv9loUD0WUsisZ5FIlNPn2IE9LwZ50EfOEzZZqTVRnLapbtTIfcWzhRZGYBXTaC4fNTXjEZkWSwfIFUy8shw/OUpVHIsvYVJpNO2xP7FrA3hQ5ffS09XSWylDogylPzhmcobLD0l9+ghM1533mXO4F1yt2l+Cx0rfPHFwRiNRsGoxy2HoOL7+KrJpef+/0BoFWsFTXBB1HBiQa2DVkgzXf0PQ6zkVca+A3NixCnoosZzcKeNjDJ8OIBys2W3PfcmbiVBj+OG5zv9IaP3BdxKmHhcbJIlKFlqrI2JCDMOkwo5n3nTOfASeAKOBgZ+25XCtgk2upfYup7+y9Ys98A2uPfQxI35ORgPMseW/C43lGK2mT30mQySH8OGefVPSedWgZjkNaFjksk42zqJT6Q/cpqfCFw1c1fvC061itCtkzfvWmSHK7K/02u1984clCsY9JsOQgR+aT7eEGryJZAHOhTLzALucb2CDtEYUt8WUSLnjsU5FDPt+wCw0crz3CiCud8lzLrx4N+cS/ymoI2IgTBw9lcK4oUaxLZ3nk4R2+zpY8WbFHEYo4/Y5im6lAgvq5F/la6ZXnnG7sunrOISZKhyXrPMIBwXbhX1+BxVAwFZnWH3rk9UIliTR6R3lItuunubTl8EnmPJGBhz+uwUyAPkqsynLYkpFKgoi/Cs/mDjScDo88BgxXDAwK3MKugVEyD/tdF1yHkidZuSfXPOJfNx5JHqlAeRjqhmu9YQ+KhAz1HA72oGUGykHj4INvKz43+uzQqfBgLx+LBKm7h0d932fUOvo9GCH1iqZ5BKorEp4hP6Yejeae6lJGKlMpCD6MP8uVsZCOc0cFgLzEjUo69CjvB54YLeKU5FnONQo6jXF66pBgGMLayKsiL7Qg5dtmsufBZPLP/7n0WMXyADKPuIA6HilQY7AfL0qzD1HIpsKcUXtOUw5P+ddzmBDQPyoeehi/rvBR0wcqtpLm0kQqBUsFlFNgdS2DlUcapiIWgBpobocOzchhR42go4EBhnvmuUVZXQ+5hz8exa+FFDHtCAcdKHjs+Sp+rdTJPv0eSWOoT9sfQvYCsAEYg4Ox+xBuskxskPbkzMH4MeJPYksn1414Hizh9Nj4hX1WBciGOcf2lMY+hDbdgN4FjDWHhT+pXGlFTOfAlgUg9EwGwOSoo2E+vT1M4JkGKEDQPPCVPZt7GQO2AqMAhmolEKoEKw8IqQQKbGMKTA/aZDwes//9z//6598fBZ1RBWVlTvj88PhHzMejAClMygd3peno7eX+K5jUlVZxBXg6LoClgHEf+SLhWq1+RL1eq3kEkBumdCW18CxprFXCylNwoGu1QW2nNx4w+YuCQwo8GgH3BYC3FqGEmWQeRQxaZa42nt3as+NPawVsuLay5eAg56aMloAWjcmZCZha7nt710KeMxIhtCvldjo05hW4P0hyL2LlWdJUJYios3e4N+99DgGgw0jsA6IPCOLlwpxr28DfozMUaL6OhP4u8DYIzXE20yJaqgghsQF7ntmCHQE8jt6fSuC/lfCAmhFPc0C7bBCjKuewpfJVRhWiPXkr/jBYvuszGSIRpMO6DkMAbr8KVgge2QdwuBY01dP2kjpdNkgWwD9To5+PXUY4Ryd7KBYyyTziNUOOCSNCDROZ5R5t+CgyoV+V1OxCLQxweCM/XwjwRiJwmTjB13PUuRZxd9ze0wQgpVVQTpjt/MwHHRqhMWBIiQRdA6fU36plAh6QsdSd/ViOtHX3+3xCdltiZAc8gCiUXp5GwiHorHLe4ApYAN1zgPgANBtaD8MHTg58EPpFBDkbRoWPq50bBufxcjCM0Bs00uFFE3W7cQuqkvbEqQm1MJ7lENaII+9RuxciBT4wCsShHVzmEI0hbfQDuGM5GCXgfB4IjwP4IDUAqEouR1zL+VygUcMhRoXOKoNqAa/gJgTgtImRzD0H8ANc3/Goy6Faihi0CHtc8hQWu/mu/zwwcOBjlFv2ccHY7R6S/6g0oLTBmq+E0QYdN354Wpahku7+AINZ03hMCsrN6YOYf0Nr0wRTDpgJQGNBaK3vcAU1iFqWwgaXOsHtLj7ADpIG85rLKUxYct9+TX77h7Ls8aDVC5gLUETooDq1kFMFgOHN8hJS71FxNxhbsdENh8zNOLmHD+gg56CKNjzxREkf1aIA5ZcIwuHlgZeIyMmvAK41uwfE8N5D0D1jF3wD5qB0QBy76YSrBq0O8hzFqZQ7hPw+CHP5FY4EDRD3HMm1BqeqHApRzQu4I5kH1Q9SFfBok4Jg35uwssNnGUodolEEvfoHPImPifiagv4UIfskdV7Q18aLRIHODcQfPVrcHjraVl7kG48K+kWBE5JKvifEMZNf8yUAvSTz6bFZLCNftH6Q5JVMtTcPkKSG7aohSxWoCBnqigclgzggQcnZIC2vNsLb/27c0gfQhnJBNo6dfB/k9Tz2onQBLGo49BP0PKj3QqLM6dDDOTegrT3+wyPH6VVmZKJQvo3TeNZ5AyafApgDWf4CPj2arxr4OXZ6Uh6lsaPLH6WxXrPVZs0jf6LErYPtBBwJEBV+gyPlmCQpMLjnSxnYoAftQpuxByuwvZ6tfhQ8BGsZ8Q3skf2Aw9JdoUv1yq6E1mC493qeVX7lWeko9DDAaCmjUAvCMWWE6MQd7Mg8qxpqG8t0mK8qoLCdw/EPIBJACxiaSgCDj5bCmrD2DKaSTNI5G8epgl/BZyWmotcfRbBSiXXrHUd2o3J2VXz75pGxTxQu+iSSUID+3hNeeBI6BoVNcQ/YJ4fdrwhY95zdFuECA19oUjwpEKvFKj31zLPUwxZwdAw0EwE2D9h1bJIHM5AHivlQ/Oi0yEQR/+DGXyG6s/Hzsx8470FuGAXO+zLxoeTL0GC8JxUrrdGguWPaFEPGXaHY0GrjYd9txgRYJVLg4oQ+/9+zWoM17nmVpTx+86vXS9SbgKpyNEEeHQdKR2lMID2KVGkfjjNDlctdiijyaG6Cjaj4LrxZTdd0xwho38wFlvjQ5XvjsTyqDbcR/sP9R/KqogJ3NvOcSgU5ZolMve7lRKnyoQO0pUKEe3JXQ0CGCawpBHmV+cYXfgUVkaKewAxnKdWu9Bp7kjZo6AjIAA5RymdA6mJebnF7IhciS2FH8Bimwpr+U4dnEYh/+/Dy4lEXFKX9teCR/Obd1MZ0ep7NrW0geGUy5rlVJ6eOzFfMFyIMlQ/V3xZfijwr2B0HO5+wwz2pZvvJWZFqEfNg44FhJQBC0+8Mv1+IGDDUzNjlgzs4OZxAothnLuf8gKwsZq3A0ZgWC5gUiZcniGUqPDg6bdrvQ7wNLHU8h3L5/uk96YDLr7nmB2B1MN6opXHYHL7rlRbgvBYbz2Ze8SQHVQo2HDB9lmdkjp4pppErhmFT3IPYFwSo0hto9CZWRd2LNfusbIqhPaMHHmIsNrfq9MiVseILngU21eMoldDqG5yFEREHQrrFKpsv0qMh20m60qUfe7jE+P8AM6wT5gA5SgcK1F6WKc+q73kBSIn/9t+lYfwEVlRsyv97pvocJ7J45FG6ZEMt+MoUt1AplY2leipvasFE5w4B5AvIej4rUGnaFFd0+sduabvjaNJhPN8UZ8W3IvYWV/EqQknmP9sDs+pf8obYRwBeTHzO52EbBvGA4geVbJQnr3InVxLgyYWIsIRiAy6qfpUm2HbmCLbxVMsV9xhOcw5kD6cADrndPbe7gudP/o0v5/u8lFm6jfWC76Z9zhuVKBlNtIleeWJdcbcqMtkWczKU8NdaAhbe+CqYSp5qr/dZUHwMscdagnv/WRUe7puCtyWSRBYxGwQ5KLDMl8AQyaKQJs3Q1AoOtfGsohdWejyeFT+omD2olfLAgSHgqn0VThZ1wmxGfBFJ0Hcm2eqIuNwMxnefP/70k3HUijjF5BIz+MhTGjIF5Cx9LgDXJnpumCUPlsCmVxHm2fbUCtVD7qTffTHTIgacZSsbnLG5Nv5EjT9OEhWIMoruChj99g9wLj2nO5MRCBnICOLVjLzjubK51O4PqG2PWF1rVSThUi0quNaWqol8AX2amYCWfCkiD16aJZhk3Atos5WHqQDgI8BthjCudeFRl7McT2yOGS4PTvwQCHKaLyPMkO8tXRRgJqcy8kXZqNr0nF0pDJj99nfQe8VXD3PO+NpzyBRPzAqqPs0wqJj5XJOlKTg06oHyBZovwFA9gVQo5fOPNgRPHsuyOIeTUG7I01pErz5enLwfvGcjlbxIAvrcd9QPGlBsxK4E116Mn6nYalWH8alclpuirHPq7JnzUgJY9FbvWLuwvyTwBmwm8C67LCttHSL+ATDaVQTI7APKHHnmRbBSCqZwL0wC9NShGH4tZEg41aMVBzG41EXmC4rwTYSpvLV8yQ3/X2oOawb07onX4DRHRV6aOYzxeBaOR2mSFZnHVuFYD1IEGEOPYixk9IjchciBbWGTkT/KXBm6caBA47kIMb6QBZqnJjPqzKBnFPTPRFimnQo6VmD0J64XIvf4PM5PT0BTg5L/xrcFFiMYqtC+kHtrFAxmg4YMUWPfwHlfbmw24nD/1KmsLFTrBDUtYAy/fnFOvExRwqSHfCUoiStE7vVkd2eN9dta8bA0NIMkkBhFg+XInPvSlK1xpnwhA0wsVqVDZGgoSuT2E3dHwORzLhYbNpgr+FvDimm+9GFX927YRBZu/u+ZrU/zgMXWALcqirBcD/1EuxsXQqRs8K2wRUOn3x/kqgA7PQuUJptjVJoT9zrn/4jHj5U5mTdl52ZfhAozrNith+ecItp6/z8KzI+bOiBTTu4xC84vG4uIqSUqPfNFhFrv1k6q2myZgSGGdQjuy67sjnIBGiMx2dP94aqGyM2K5IVwHKHcMSg1nSiPEncuGrMA2DhAgd2Ya1/JREtHjcDSZWB+J8jiE5HnXiPTePUXzGtRCCJ5weS6r1i2rRNhS0k1RAXwBE/TZVmw9UbGmgH4x9K5IbC1LSV6I2MMNRZ9w7dNZYK1t28xBTYah6m2WTGH7ZXe9FBrwejnADscXGCtlmbgzeR8oU1davcNWggM2AGwZAiGm2fLObdVto7cJUwq5oiHeSgzX/0n+M2ZNx5AQRlP7MJU+AOYJj8M4xhU7uoIrVBeeNflcKY/poonvhSxexgv/AGYixmHnPqqYpsYdkApLYLVwThnFFDxqAbysx5UmkqTETs5elvsxBussP41ORqwew+2srFzsj+w69WX9eBv16OZrMfhUyKYNRxJm793JHBUkaIfTG7uUsaJ2GBBpy/qeaE0xygqdgnNwUpjHb5Z8zUPAfjUckyOqda8HVaO5NGajg89wcln6AnW+oPO3vQN2/zypuUQf7FB+EoYTGzBSc51gL7JHVZzsDsFP31ddMYzYn/22N+pDDPywdGt+7XYJpt6Lq8ZIRHJui/kNsFtBwUN06a6lweO5b4888yOmqOmSlPeyDQnOjl0ChsjjZ3icKxYe+g1GYig1nOBRWL3lVviqLAsi5vOfGGxRbat3tYm9u4uL9Ixx8wT/NwT7kKbJ9Drgq0ZSi/LNIYrA80O/wY7H863WQJfyH+HzJaNnLgJTWLWJB0esg0wVcBaeTWXttl9mdwIYH5bRHnkq3sDL8McpucoB1mGaf6EuBIMHEeQrmKPevFQn2MjZVjj7BNncQ1yIKbkTR8SmNKgqN44c+bTZFLEgIFyH0wzwCZjL1jQP14rdgv+vS/XybNfC4GCVevzdFUBJYvQboAj7iRBMZhPeAxWGYUIBJXv3D6wWqaJHeypamm/iRmjshatrAMuy77hma/eGvwCcG3A0Z4VKpZ7GgFdc935HhU6HXhUkXMMDDnp3LYzO9EfBxB/r3LhdZdKgprHfG/DFA76ieQm3VYiUcLolWg44twPl6PzmgfsyisTCRr2vQQECMH7gzPhOtmr2bf0fxu/iZr9zdZeVnXH3qUgavdKSIZuANa+VWrAXXZn7B33lEKbt0uuGCfFgscSNYCv8OimiDhFBDNfZRK4CXGhucTJlXl1Vy+3ihTYbDCeD0J/wT63zjlFI2Xgr9pov1Qr3PFVeigznCtCzrEClHujiiLExpDakTr6u3P0tlP0f5/WytfxDgY9QJkKva6xxIwwoI2+Z6qGJS+TAKM9tTI/YwvubCry9NRjksu41IdvSNZza6p78MT1pem6qTqVHCHCz4L62E2ximO5aIET0MaRDE0U/9gFiSi5MgjyPQ7MTaEBhqvAhgUOPYlTVCSXMfjuttLrdF/Su+c5bVI3+MPz/FlGIXvitvnKFSEo5r62ho/JHFPBfO4tsJlirgKD5quq6M/dwXVVLGRO7UPO5IgJLrBPoLlkxW8uKU0WIsrY7xhVU/gySI36GkehD1XCu/WoAL2zLBOPZ47UqGIDsO2+xhZODqvzq5MiWAFALaj3bBaJV+nTVVj0u2GX6NDnvn037j6z7j6283vzYmWKADgXZAP9AicGHmwzU9srPDquGvAoUqzT85fz2m5CZ2DgSgqT/KWu2WxPmhqRDzp4qRAmHeayN1ERh2pRRj942eToODhyoH1OiYb9eVKAZXzJ+nu1pp7Zmag85t53iKzL7KlKLzstTv2l1Jh7XYL38wl7HXhi+3AcOw6KZuO5gqFhsltFO906fxD+d3VPd9vV0aS6TKdSa0N7FCTKqdzk2nYoNT97WqaM5YJNxFyts5V0MOWZyUnl5KkObbt9kwk6R+VQdHfHC4rNCzZrtYWBSNGr1NJUjG4BSFNYO8e0gFpXYhOu0vPP6ouM5xT9Oum0nl7o92VPWYQBTyyivgHmGMNyAWqJEFMeYKlSrIXQG7RbGDaYlPF/TAW1I0Id3LfylOBhYye6h6TKtUOVd6vSSviTphI2S1eXtTS2vNtr4tdHOBztwKRENxQvGOyfFYmWmYM3iajTZZ8F9stwrHx7dUhO94i8nIxrvpA7yYbOoaOMMyu0FkFVyFkLyyI5bv94JTHlDfa723h2UtbrJ1g8qG37Yq9Bc9Yqv5jZgqVaA1ZJiLfesLKkf0fakaZP90QRG1BZa+f9ISmIAezbH8Cj+GPZr99a9e6bXfvmCATVvhm+8nZPIbzbMXaS5yremPAJFlHvoFmk69qbtBIlOba7JbtSg0S9avu/bTs2G7YPqLrImabvDYMoO6VtJcGFpLs7Hotst7qh0zFK4c4UqTn8nJLCeFQvoBcvI2HAc4Pdga5zRsyJQkV9qFMercDZRRvSSGgCafeEtiDLahc01E6wu2UZqiVA4w8CnOagA7UqFsvKTzhsvkWai6LEmAqoIGlNU5RUO5lM6rMFQMh3T6JrTmKA/u2rufvLFCppLa1nWWmpExCaVoyhCoxV8kJkxAQUm+GG25/qTv0dXxSbZrCj+ZbJ1tdOoPl4ZC+QomwFZmNE8gX8tITUtWpeONB8c4i79wFUufZ9neovsNt8JTbNKpAtEVhOGzppf+VB41Uuppy30351InIMx6p3YOby7KeGndtSYfecxZk7c+xTNeJKsI9p1XzSyKhsycrCPVDP1aVqDaaqkXJABjIRjvX2TcWcjbbXMsfwuHvQRWa726gvCrV6Ud0pVPtEr2xX5/rFNv2e9VqPL8CLRd9GrZi5PqfOT72yvRtsHd16VGvh2j7G8/0k9UJimgu85tCUulaiaSi7tqrChiMHL+R2Jaq8Mqe+kT2DOnDgD/i8WeNnCI5t6FvFMW82c5nnJ9RoHKwyvmaPMtzpBicaOvJ7NVfhht0lAFsaUmpIcB4fCl1WYxp3cZfHelu9SrW2LwinyssIz9qEd2pVGGjWXDWZ2Bmp1czx9Gin6vyc7Vadb68U216U5BgEHgI0rrdanLQ/VF4O0Wnse/eYpghMJVV7G8xThZGKpOkamscnRlC/YD4DGD9ChbdpMy7RYfMqXuqQ7Sok+3y2BDPIntHPBO32p0bBlaE6JQcQCxFsKIgwxFGLZsxuCziwCxmiLFwoZu7LOTxtUY6Wcsk3/KXQhW1QH7fZykf5I6TjXS1nafEeR0tkwzzd5noIxgTmBqPWhpyZdkJNJcOm4fe4/fqULxIVSd4WYqN15Kr4Ik3x6s7jPjU65jzC3joLUiqjvyURf0YpSn5pj9AztVcm8zQtrxo6bpFMhaxSvHcgmSKZF82C7i3t54Lqsmem+fK0RnAEf2wF+kr++5CvirCt1I+MmhgtsbZivol2Vc2RUdVl57JNDtYGODbyhLWIWBZuu0BqbrKhwUHuBcj2tUgEQHu2hYu7m7Cf2pazmIz7ziCn9UF6hzugtNcCpY8iVLuHeGy2defFf0UsDDAK89sfU5gY3wZdO62Xh8VC2SrI+lad1MuPs6wKg9Qt9Ul5oal11446rWfXWsSRTcKfHbUeT4rUpmFN0PI1e8+clR9VXq6OBU7KwBXVUyfMXuKBP+5Ln/b0e988Ny48VghFJU4s72GtCv6bqrdct7KXJmEn5vbiiX6DsEeX4S3KLG9dj5wYnqfqrqlAUb0FI2lqDM9q8z4FmE8W9it4txeqKG97qq/tzFh1rFEDjYLIeGlAQl2oLZG5OOpVmibA68L27NbV4ZmZ+A0szbrPpKFOeg2So3q3FPbE6WxXJM+Mz1S/lmtIN7Fid5Htbew2PkwiTrDuQYFBpTsphalyOGsO3CMPAyP/E2BOANb2ZrGTFlXZ0lRO1EK0w16LEm+yTUIpmsWo5vkRZQV19M607ugizW1HYr9FZ+/JCJF9RNLe3opoEH4Bg0dNxsMCbEWxy2xAe0J1ssjcZSFdc+Kntt7ZhlyOWg9rFSySxETWakmbk+/XEsq28vUK5EPvrtNGoy6/ypyd7SqPvuGNW8DE7JHP5zLf5QtLMQuWSpHYYaRt90ws0QgDsbDhtnL0qEVAniuv0OuhkwBTluhlgssYmVBQaYaa00LYBM44sHzE0StvRM+2JNuOu6l+z67U1929tHQUeLr8mqqs2AmgbmnM9DA2Xt4A01xj6SlTawxdroj1oFVNbqfXor7l66xRC759NIhilIYrHquiWUy8pXmWeYJOqjOFX7ut66SKOd4IvIcutxCyc9YiGC2prX6dNOI9tef2Bqiz49Yj8psFoE/j51JIj/bgZds40229NQAHIU7hqB8i7jpEGhlkJqBSkl2Q2d/GECZ0dzUmyrb+z0mL8u0FR1WPFtU37xpGO1zzToZzijMJ0wsYtv1u+9JERor9DgPgZZdLt0UzkhisFxRUg5M8bBEM+SYzBgRc7NAeWP/s+3S2HKb3BsreOagjc3XBdYGX9SiViV2Na9++4/KLNCDAtiZTbGQe7VQz77yBWWDfO3X12vyKqSioGiXas7mx+XcHr5SPOsetR/3++z7VLNHwE74mj7GBa7rtOQ2iNd5kdECRC7xqMrEoqVaO3/7Wk5Z0u6FncyhCgFdNLXfD1LUPJ/Jf7gotO8fnrF5U5lh4vxb538XG9nEJN/L23QtboqsiSTblZclNdGwpOocGY2VsTJ0ytvCF2hNbpqlfXdQWUGvSDeg6YdMS2a6rZulniVqnUlSl0A1GJgRGYblCRrlDyRHBduPaW2Vjx9udHcByy05LakXMM89bFL4qk0m8zZmd6sYITH4Mi4y3EEd/G//Dm9PbOtM8VquN2t6RlrUFmnIwAFPVnGBXGNpemsZ8uiZ1Nlcjle6C2TJnUgWbmjxKYRe6056uUb/eDeFviepXB7IJ/IYqdia0xW5NM0tun00b0f1gbV4lkqqAehetmAH4urzQof3qCG+axwgXAo3ysj9bwvcovgG/6qCNkyhKA4j4m4za1q9bgoNHhxNiHyP6uJESMzxwIljUUBX19VvEdBvukwr5BjAsBmGn4AQXOvnppzZD0wt3kv4lBjBjWNWXeahM4HKEqGScM+td7+q33ttea1QtbWkf5apQy12vxz4kHWXum/TM0ORqEYt5xjd1FFF0QP1iz1jmfZkFPJVt38i+8UmC1517lmZZTZcq67hWsCY8XDBeiXmxKrRilN+4Rh1nrnjexWh7ydnsoS221RpbNXyeDTOaYLY216s6VCZRTcQC7Bl5iearnd4+mm5J1R4JfKVvfM3ZPVcrsMPgLyYHCu892dV11Upm9t8SgN8zYZCsg5KiV8jiqBnv6Ma3PWbX/YpHmMiZAHkngCxAJQYrE/8sgd5tgXb4T57j/pgAHi6sU+M6AYxoYAjoCa/J5Xi1CIjJT57RZrlIYxBuukuYF4sltamDasz8w/sY/txc/SG4NjUigTSTdOzVrbrF1tMhFpPhP9FTYl3sogIHAyYjM7ZT6uSQJf8w1yoCbrX3ajgX4n8XCytCjCaPNJjE0vI7mG/fEGiKqMnXswOUGCkvj2/GMvomOI6gplY8f9YiGIqNsgFUmzMw12/jPXa5cHF26RBeRiLFDGdVFNQmc8P50/ZwVHaOWfeMr4ry2O2FQUdvJHeYxj1jd9uI32QTXD0HbbIb+keYPvHUaH3Hzs/snRN3xRflIKGwCY9imJA2ufXWRpfuJ6XIDmyW3VgquXPHx/aFj0kscpIAbasE7gXo6azQC2Fzg0etlx55tlSx9a/bk0BRjSlGOIgCvG8XxXSoCUUty8uK+63XyutMsew2p1jqzSWbDGZPbPD0NBjdeSaz81qt2NoWtmbnzVPs9v5fY3Q8Y9jL3O3Tv/4f/bCBGqxsAAA=';

  state.letterboxdMeta=state.letterboxdMeta||{};
  const norm=(v)=>typeof normKey==='function'?normKey(v):String(v||'').toLowerCase().normalize('NFKC').replace(/[\s・:：\/\\\-_.!?！？'"“”‘’（）()\[\]]+/g,'');
  const key=(v,y)=>norm(v)+'|'+String(y||'');
  function metaFor(f){return state.letterboxdMeta?.[f?.id]||{}}
  window.letterboxdMetaFor=metaFor;
  function aliases(f){const x=titleInfo(f)||{};return [displayTitle(f),x.title,x.originalTitle,x.englishTitle,f?.lbTitle].filter(Boolean)}
  function patchMeta(f,patch){
    if(!f||!patch)return false;
    state.letterboxdMeta=state.letterboxdMeta||{};
    const prev=state.letterboxdMeta[f.id]||{},next={...prev,...patch};
    for(const k of Object.keys(next))if(next[k]==null||next[k]==='')delete next[k];
    if(JSON.stringify(prev)===JSON.stringify(next))return false;
    state.letterboxdMeta[f.id]=next;return true;
  }
  function tokyoDateFromPub(v){
    if(!v)return '';const d=new Date(v);if(Number.isNaN(d.getTime()))return '';
    try{return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(d)}catch(_){return d.toISOString().slice(0,10)}
  }
  async function historicRows(){
    if(typeof DecompressionStream!=='function')return [];
    const bin=atob(HIST_GZ_B64),u8=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);
    const text=await new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
    return JSON.parse(text);
  }

  const openPrev=openSheet;
  openSheet=function(id){
    openPrev(id);const f=filmById(id),m=metaFor(f),el=document.getElementById('sheetMeta');
    if(el&&m.addedDate&&!el.textContent.includes('LB追加'))el.textContent+=` · LB追加 ${m.addedDate}`;
  };

  parseLbRss=function(xml){
    const doc=new DOMParser().parseFromString(xml,'application/xml');
    if(doc.querySelector('parsererror'))throw new Error('Letterboxd RSSを解析できませんでした');
    return [...doc.querySelectorAll('item')].map(it=>({
      title:childTextByLocal(it,'filmTitle'),year:childTextByLocal(it,'filmYear'),
      rating:childTextByLocal(it,'memberRating'),tmdbId:childTextByLocal(it,'movieId'),
      watchedDate:childTextByLocal(it,'watchedDate'),publishedAt:childTextByLocal(it,'pubDate'),
      link:childTextByLocal(it,'link')
    })).filter(x=>x.title&&x.year);
  };
  const findPrev=findExistingFilm;
  findExistingFilm=function(meta){
    const f=findPrev(meta);
    if(f){const p={};if(meta?.publishedAt)p.publishedAt=meta.publishedAt;if(meta?.watchedDate)p.reportedWatchedDate=meta.watchedDate;patchMeta(f,p)}
    return f;
  };
  const addLbPrev=addLbFilm;
  addLbFilm=function(meta){
    const f=addLbPrev(meta);
    if(f){
      const p={};
      if(meta?.publishedAt){p.publishedAt=meta.publishedAt;p.addedDate=tokyoDateFromPub(meta.publishedAt);p.addedDateSource='rss-first-seen'}
      if(meta?.watchedDate)p.reportedWatchedDate=meta.watchedDate;patchMeta(f,p);
    }
    return f;
  };

  importLetterboxdCsv=async function(text){
    const rows=parseCsvText(text);if(rows.length<2)throw new Error('CSVが空です');
    const heads=rows[0].map(x=>x.trim().toLowerCase()),idx=(...names)=>{for(const n of names){const i=heads.indexOf(n.toLowerCase());if(i>=0)return i}return -1};
    const ni=idx('name','title'),yi=idx('year'),ri=idx('rating'),ui=idx('letterboxd uri','letterboxduri','url'),di=idx('date');
    if(ni<0||ri<0)throw new Error('ratings.csvではないようです（Name/Rating列が必要）');
    let added=0,found=0,metaChanged=0;
    for(const r of rows.slice(1)){
      const title=(r[ni]||'').trim(),year=yi>=0?(r[yi]||'').trim():'',rating=Number(r[ri]),uri=ui>=0?(r[ui]||'').trim():'',date=di>=0?(r[di]||'').trim():'';
      if(!title||!Number.isFinite(rating)||rating<.5)continue;
      const meta={title,englishTitle:title,year,rating,uri};let f=findExistingFilm(meta);
      if(f){found++;if(filmStar(f)!==rating)state.starOverrides[f.id]=rating}else{f=addLbFilm(meta);added++}
      if(f&&date&&patchMeta(f,{addedDate:date,addedDateSource:'letterboxd-csv'}))metaChanged++;
    }
    save();render();return {added,found,metaChanged};
  };

  function liveRow(f,score,overallRank,sameScoreRank){
    const x=titleInfo(f),m=metaFor(f);
    return {
      id:f.id,title:displayTitle(f),originalTitle:x.originalTitle||'',englishTitle:x.englishTitle||'',year:f.year||'',
      score:score==null?null:Number(score),star:Number(filmStar(f)),overallRank:overallRank||null,sameScoreRank:sameScoreRank||null,
      category:filmCategory(f)||'',mediaType:state.mediaTypeOverrides?.[f.id]||f.mediaType||'movie',
      genre:state.genreOverrides?.[f.id]||'',origin:state.originOverrides?.[f.id]||'',format:state.formatOverrides?.[f.id]||'',
      runtime:state.runtimeOverrides?.[f.id]||null,exact:Object.prototype.hasOwnProperty.call(state.exactScores||{},f.id),
      letterboxdAddedDate:m.addedDate||null,letterboxdPublishedAt:m.publishedAt||null,
      letterboxdLiked:m.letterboxdLike?.liked??null,
      letterboxdReportedWatchedDate:m.reportedWatchedDate||null
    };
  }
  function liveState(source=state){
    return {exactScores:source.exactScores||{},rankOrder:source.rankOrder||{},customFilms:source.customFilms||[],starOverrides:source.starOverrides||{},
      titleOverrides:source.titleOverrides||{},categoryOverrides:source.categoryOverrides||{},mediaTypeOverrides:source.mediaTypeOverrides||{},
      genreOverrides:source.genreOverrides||{},originOverrides:source.originOverrides||{},formatOverrides:source.formatOverrides||{},
      runtimeOverrides:source.runtimeOverrides||{},letterboxdMeta:source.letterboxdMeta||{},
      ...(source.rerankV2!=null?{rerankV2:source.rerankV2}:{})};
  }
  function livePayload(){
    const scored=new Map(),unrated=[];
    for(const f of allFilms()){const sc=effectiveScore(f);if(sc==null||!Number.isFinite(Number(sc)))unrated.push(f);else{const k=String(Number(sc));if(!scored.has(k))scored.set(k,[]);scored.get(k).push(f)}}
    const ranked=[];let overall=0;
    for(const score of [...scored.keys()].map(Number).sort((a,b)=>b-a)){const arr=rankSorted(scored.get(String(score))||[],score);arr.forEach((f,i)=>ranked.push(liveRow(f,score,++overall,i+1)))}
    return {app:'movie30-live',schema:2,sourceUpdatedAt:Number(state.updatedAt||0),sourceUpdatedIso:state.updatedAt?new Date(Number(state.updatedAt)).toISOString():null,
      ranked,unrated:unrated.map(f=>liveRow(f,null,null,null)),
      state:liveState()
    };
  }
  function headers(token){return {Accept:'application/vnd.github+json',Authorization:`Bearer ${token}`,'X-GitHub-Api-Version':'2022-11-28'}}
  function b64(text){const bytes=new TextEncoder().encode(text);let bin='';for(let i=0;i<bytes.length;i+=0x8000)bin+=String.fromCharCode(...bytes.subarray(i,i+0x8000));return btoa(bin)}
  function status(msg,kind=''){const el=document.getElementById('gptSyncStatus');if(!el)return;el.className='gpt-sync-status'+(kind?' '+kind:'');el.textContent=msg}
  // A session may only write over a revision whose contents it actually knows.
  // Legacy fingerprints are scheduling hints, never evidence of ancestry.
  const canonical=v=>JSON.stringify(v,(_k,x)=>x&&typeof x==='object'&&!Array.isArray(x)?Object.keys(x).sort().reduce((o,k)=>(Object.defineProperty(o,k,{value:x[k],enumerable:true,configurable:true}),o),{}):x);
  function canonicalLiveState(source){
    if(source.rerankV2!==null)return canonical(source);
    const {rerankV2,...legacy}=source;
    return canonical(legacy);
  }
  // Persist the exact GitHub blob revision that was actually acknowledged.
  // The old short fingerprint is only a scheduler hint, not a revision lease.
  const CLOUD_RECEIPT_KEY='movie30_github_verified_blob_v1';
  let cloudBusy=false,cloudBase=null,cloudSha=null,cloudAttempt=null,cloudConflict=false,cloudFollowup=0;
  let cloudRetry=0,cloudRetryManual=false,cloudOverride=null,cloudFailures=0;
  const cloudTimeout=()=>typeof AbortSignal!=='undefined'&&typeof AbortSignal.timeout==='function'?AbortSignal.timeout(60000):undefined;
  function cloudHttpError(label,response){const error=new Error(`${label} (${response.status})`);error.httpStatus=response.status;return error;}
  function transientCloudError(error){return [408,429,500,502,503,504].includes(error?.httpStatus)||['TypeError','TimeoutError','AbortError','NetworkError'].includes(error?.name);}
  const autoCloud=()=>{try{return localStorage.getItem('movie30_github_stable_auto_v1')!=='0'}catch(_){return false}};
  function readCloudReceipt(){
    try{const x=JSON.parse(localStorage.getItem(CLOUD_RECEIPT_KEY)||'null');return x?.repo===REPO&&/^[0-9a-f]{40}$/.test(x.sha)&&Number.isSafeInteger(x.sourceUpdatedAt)?x:null}catch(_){return null}
  }
  function rememberCloudReceipt(sha,sourceUpdatedAt){
    if(!/^[0-9a-f]{40}$/.test(sha)||!Number.isSafeInteger(sourceUpdatedAt))return;
    try{localStorage.setItem(CLOUD_RECEIPT_KEY,JSON.stringify({repo:REPO,sha,sourceUpdatedAt}))}catch(_){}
  }
  function knownCloudRevision(sha,remoteState,remoteStamp,localStamp,receipt,previous){
    // A derived export timestamp can change the blob SHA without changing
    // any actual saved data. Compare the verified state before rejecting a SHA.
    if(remoteState===cloudBase)return true;
    if(cloudSha)return sha===cloudSha;
    if(!Number.isSafeInteger(remoteStamp)||localStamp<remoteStamp)return false;
    if(receipt?.sha===sha&&receipt.sourceUpdatedAt===remoteStamp)return true;
    return previous===remoteState;
  }
  async function equivalentReceiptRevision(sha,remoteState,remoteStamp,localStamp,receipt,token){
    // On a restart, the old receipt may refer to an equivalent blob.
    // Verify its immutable content, never infer equivalence from timestamps.
    if(cloudSha||!receipt||receipt.sha===sha||!Number.isSafeInteger(remoteStamp)||
       receipt.sourceUpdatedAt!==remoteStamp||localStamp<remoteStamp)return false;
    const response=await fetch(`https://api.github.com/repos/${REPO}/git/blobs/${encodeURIComponent(receipt.sha)}`,
      {headers:headers(token),cache:'no-store',signal:cloudTimeout()});
    if(response.status===404)return false;
    if(!response.ok)throw cloudHttpError('以前の同期版の確認に失敗',response);
    try{
      const blob=await response.json();
      if(blob.sha!==receipt.sha||blob.encoding!=='base64'||typeof blob.content!=='string')return false;
      const old=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(blob.content.replace(/\s/g,'')),c=>c.charCodeAt(0))));
      return old.app==='movie30-live'&&old.schema===2&&old.sourceUpdatedAt===remoteStamp&&
        !!old.state&&movie30ValidState(old.state)&&canonicalLiveState(old.state)===remoteState;
    }catch(_){return false}
  }
  function queueCloudSync(manual=false,delay=1200){
    if(!manual&&!autoCloud())return;
    cloudRetryManual=cloudRetryManual||manual;
    if(cloudRetry)return;
    cloudRetry=setTimeout(()=>{cloudRetry=0;const requested=cloudRetryManual;cloudRetryManual=false;
      if(requested||autoCloud())syncMetaCloud(requested)},delay);
  }
  function queueDirtyCloud(){
    if(!autoCloud()||cloudConflict)return;
    let token='',data='',meta='';try{token=localStorage.getItem(TOKEN_KEY)||'';data=localStorage.getItem('movie30_github_synced_fingerprint_v1')||'';meta=localStorage.getItem(META_FP_KEY)||''}catch(_){}
    if(!token){status('GitHubの点数同期にはトークンの設定が必要です。端末の保存データは保持しています。','bad');return}
    if(window.__movie30CloudNeedsVerification()||window.__movie30GithubDataFingerprintV29(state)!==data||metaFp()!==meta)queueCloudSync(false);
  }
  window.__movie30ScheduleCloudSync=queueDirtyCloud;
  window.addEventListener('online',queueDirtyCloud);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')queueDirtyCloud()});
  window.__movie30CloudNeedsVerification=()=>!cloudSha||!!cloudAttempt;
  window.__movie30StorageReady?.then(ok=>{if(ok&&!window.__movie30RecoveryBlocked&&legacySyncAllowed(state))cloudBase=canonicalLiveState(liveState())});
  window.__movie30CloudAdoptStartupState=()=>{if(!cloudBusy&&!cloudSha&&!cloudAttempt&&!window.__movie30RecoveryBlocked&&legacySyncAllowed(state))cloudBase=canonicalLiveState(liveState())};
  function protectCloud(remote,reason,comparison=null){
    window.Movie30Health?.mark('github-conflict');
    cloudConflict=true;
    status('GitHub同期を停止しました：'+reason+'。手元の編集は保持しています。両方のJSONを保存して比較してください。','bad');
    let box=document.getElementById('gptSyncCandidates');
    if(!box){box=document.createElement('div');box.id='gptSyncCandidates';document.getElementById('gptSyncStatus')?.after(box)}
    box.replaceChildren();
    const note=document.createElement('p');note.textContent='端末のJSONは最新の追加編集も含みます。GitHubのJSONは確認時点の内容です。比較・統合が完了するまで同期を再開しません。再読み込み前に両方を保存してください。';box.append(note);
    for(const [label,name,content] of [
      ['現在の端末JSONを保存','movie30_local_conflict.json',()=>JSON.stringify(exportPackage(),null,2)],
      ['GitHub側JSONを保存','movie30_remote_conflict.json',()=>remote]
    ]){const b=document.createElement('button');b.className='btn';b.textContent=label;b.disabled=content===null||(!remote&&name.includes('remote'));b.onclick=()=>download(name,content(),'application/json');box.append(b)}
    if(!comparison)return;
    const {sha,remotePayload,localPayload,sentState}=comparison;
    const localRows=new Map([...localPayload.ranked,...localPayload.unrated].map(f=>[f.id,f]));
    const remoteRows=[...(remotePayload.ranked||[]),...(remotePayload.unrated||[])];
    const missing=remoteRows.filter(f=>!localRows.has(f.id));
    const changed=remoteRows.filter(f=>localRows.has(f.id)&&f.score!==localRows.get(f.id).score);
    const added=[...localRows.values()].filter(f=>!remoteRows.some(r=>r.id===f.id));
    const fields=[...new Set([...Object.keys(remotePayload.state),...Object.keys(localPayload.state)])].filter(k=>canonical(remotePayload.state[k])!==canonical(localPayload.state[k]));
    const details=document.createElement('details'),summary=document.createElement('summary'),diff=document.createElement('pre');
    summary.textContent='同期差分：追加 '+added.length+'件・点数変更 '+changed.length+'件・GitHub側のみ '+missing.length+'件';
    diff.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;max-height:240px;overflow:auto';
    diff.textContent=['GitHub → 端末',...changed.map(f=>f.title+': '+(f.score??'未採点')+' → '+(localRows.get(f.id).score??'未採点')),
      ...added.map(f=>'追加: '+f.title+' ('+(f.score??'未採点')+')'),...missing.map(f=>'GitHub側のみ: '+f.title),
      '差分のある項目: '+fields.join(', ')].join('\n');
    details.append(summary,diff);box.append(details);
    // Never implicitly choose a side. A revision-pinned manual publication is
    // available only when no remote catalog entries would disappear.
    if(missing.length){const p=document.createElement('p');p.textContent='GitHub側にだけ存在する作品があります。端末版で上書きせず、先に両方のデータを比較・統合してください。';box.append(p);return}
    const publish=document.createElement('button');publish.className='btn';publish.textContent='差分を確認して端末版を同期';
    publish.onclick=()=>{
      if(canonicalLiveState(liveState())!==sentState){status('端末の内容が変わりました。再度比較してください。','bad');syncMetaCloud(true);return}
      if(!confirm('現在の端末版を正として公開しますか？ 点数・順位・新ランキング・感想などのGitHub側の差分は置き換わります。元のGitHub版は変更履歴に残ります。先に両方のJSONを保存し、差分を確認してください。'))return;
      cloudOverride={sha,state:sentState};cloudConflict=false;syncMetaCloud(true);
    };
    box.append(publish);
  }
  function legacySyncAllowed(source){
    if(window.__movie30BalancedScorePreview===true)return false;
    return window.Movie30ScoreEntryGate?.assess({app:'movie30-live',schema:2,state:source},{route:'sync',runtime:'legacy-v23'}).status==='accept';
  }
  async function syncMetaCloud(manual=false){
    window.Movie30Health?.mark('github-start');
    if(window.__movie30RecoveryBlocked||window.__movie30SaveFailed||window.__movie30TabConflict){if(manual)status('端末の保存が停止中です。保存エラー・競合を解決してから同期してください。','bad');return}
    if(cloudConflict&&!manual)return;
    if(window.__movie30BulkBoot||cloudBusy||(typeof movie30PendingWrites!=='undefined'&&movie30PendingWrites)){
      if(manual)status('端末の保存・先行同期が完了した後に再試行します。');
      queueCloudSync(manual);return;
    }
    cloudConflict=false;
    if(!legacySyncAllowed(state)){status('点数帯の形式を確認できないためGitHub同期を停止しました。手元のデータは保持しています。','bad');return}
    let token='';try{token=localStorage.getItem(TOKEN_KEY)||''}catch(_){}token=token.trim();
    if(!token){status('トークンが未設定です。端末の保存データは保持しています。','bad');return}cloudBusy=true;const approved=cloudOverride;cloudOverride=null;if(manual)cloudFailures=0;status('GitHubへ同期中…');
    try{
      // Later edits must not be acknowledged by this request.
      const payload=JSON.parse(JSON.stringify(livePayload()));
      const sentDataFp=window.__movie30GithubDataFingerprintV29(payload.state);
      const sentMetaFp=metaFp(payload.state.letterboxdMeta);
      const url=`https://api.github.com/repos/${REPO}/contents/${LIVE_PATH}`;let r=await fetch(url,{headers:{...headers(token),Accept:'application/vnd.github.object+json'},cache:'no-store',signal:cloudTimeout()});
      if(!r.ok)throw cloudHttpError('GitHub確認に失敗',r);
      let entry=await r.json();let remoteText,remote;
      // Contents API omits base64 content above 1 MB. Read that exact immutable
      // blob, not a second request for the potentially changed branch head.
      if(entry.sha&&entry.encoding==='none'){
        const expected=entry.sha;
        r=await fetch(`https://api.github.com/repos/${REPO}/git/blobs/${encodeURIComponent(expected)}`,{headers:headers(token),cache:'no-store',signal:cloudTimeout()});
        if(!r.ok)throw cloudHttpError('GitHub内容確認に失敗',r);
        entry=await r.json();if(entry.sha!==expected)throw new Error('GitHubの版が一致しません。上書きせず停止しました。');
      }
      try{
        if(!entry.sha||entry.encoding!=='base64'||typeof entry.content!=='string')throw Error('missing content');
        remoteText=new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(entry.content.replace(/\s/g,'')),c=>c.charCodeAt(0)));
        remote=JSON.parse(remoteText);
        if(remote.app!=='movie30-live'||remote.schema!==2||!remote.state||!movie30ValidState(remote.state)||window.Movie30ScoreEntryGate?.assess(remote,{route:'sync',runtime:'legacy-v23'}).status!=='accept')throw Error('invalid state');
      }catch(_){protectCloud(remoteText||null,'同期先の内容を検証できません');return}
      if(!legacySyncAllowed(state)){status('送信中に点数帯の形式が変わったため同期を停止しました。','bad');return}
      const sha=entry.sha,remoteState=canonicalLiveState(remote.state),sentState=canonicalLiveState(payload.state);
      if(remote.state.rerankV2!=null&&payload.state.rerankV2==null){
        protectCloud(remoteText,'この端末に同期先の新ランキング履歴がありません');return;
      }
      // A lost PUT response is acknowledged only when the exact sent state is present.
      if(cloudAttempt&&remoteState===cloudAttempt.state){cloudBase=remoteState;cloudSha=sha;cloudAttempt=null}
      let previous=null;
      if(!cloudSha){
        const candidate=movie30Candidates.find(c=>c.source==='indexedDB previous'&&canonicalLiveState(liveState(c.state))===remoteState);
        if(candidate)previous=remoteState;
      }
      const explicit=approved?.sha===sha&&approved.state===sentState;
      const remoteStamp=Number(remote.sourceUpdatedAt),localStamp=Number(payload.sourceUpdatedAt),receipt=readCloudReceipt();
      if(remoteState!==sentState&&!explicit&&
         !knownCloudRevision(sha,remoteState,remoteStamp,localStamp,receipt,previous)&&
         !await equivalentReceiptRevision(sha,remoteState,remoteStamp,localStamp,receipt,token)){
        protectCloud(remoteText,'別端末の変更、または編集元を確認できない差分があります',{sha,remotePayload:remote,localPayload:payload,sentState});return;
      }
      // Only after verification, adopt the actual current revision as the PUT base.
      cloudSha=sha;cloudBase=remoteState;
      if(window.__movie30RecoveryBlocked||window.__movie30SaveFailed||window.__movie30TabConflict||(typeof movie30PendingWrites!=='undefined'&&movie30PendingWrites)||
         sentDataFp!==window.__movie30GithubDataFingerprintV29(state)||sentMetaFp!==metaFp()){
        status('保存状態が変わりました。保存完了後に再確認します。');queueCloudSync(manual);return;
      }
      if(remoteState!==sentState){
        if(payload.state.rerankV2!=null){
          const analysis=window.__movie30RerankSnapshot?.(payload.state.rerankV2);
          if(!analysis||canonical(analysis.rerankV2)!==canonical(payload.state.rerankV2))throw Error('新ランキングの送信内容が一致しません');
          payload.newRanking=analysis;
        }
        const body={message:`Sync live movie ratings + Letterboxd metadata (${Date.now()})`,content:b64(JSON.stringify({...remote,...payload})),sha};
        cloudAttempt={state:sentState};
        r=await fetch(url,{method:'PUT',headers:{...headers(token),'Content-Type':'application/json'},body:JSON.stringify(body),signal:cloudTimeout()});
        if(!r.ok)throw cloudHttpError('GitHub書き込みに失敗。送信元の版を保持しています',r);
        const result=await r.json();
        if(!result.content?.sha)throw new Error('書き込み結果の版を確認できません。次回は内容を再確認します。');
        cloudSha=result.content.sha;cloudBase=sentState;cloudAttempt=null;
      }else{cloudSha=sha;cloudBase=sentState}
      cloudFailures=0;
      rememberCloudReceipt(cloudSha,Number(remoteState===sentState?remote.sourceUpdatedAt:payload.sourceUpdatedAt));
      window.Movie30Health?.mark('github-ok');
      document.getElementById('gptSyncCandidates')?.remove();
      if(!legacySyncAllowed(state)){status('送信中に点数帯の形式が変わりました。現在の編集は未同期です。','bad');return}
      try{
        localStorage.setItem('movie30_github_sync_last_v1',JSON.stringify({sourceUpdatedAt:payload.sourceUpdatedAt,at:Date.now()}));
        localStorage.setItem('movie30_github_synced_fingerprint_v1',sentDataFp);
        localStorage.setItem(META_FP_KEY,sentMetaFp);
      }catch(_){}
      if(canonicalLiveState(liveState())!==sentState){
        status('送信した版は保存済みです。送信中の追加編集は未同期です。');
        clearTimeout(cloudFollowup);cloudFollowup=setTimeout(()=>{if(autoCloud())syncMetaCloud(false)},3500);
      }else if(legacySyncAllowed(state))status('同期しました。点数・順位の同期先データ：'+new Date(Number(remoteState===sentState?remote.sourceUpdatedAt:payload.sourceUpdatedAt)).toLocaleString('ja-JP',{timeZone:'Asia/Tokyo'})+' (日本時間)','ok');
      else status('送信中に点数帯の形式が変わりました。現在の編集は未同期です。','bad');
    }catch(e){
      // Never bypass the revision check or retry an explicit conflict write.
      window.Movie30Health?.mark('github-failed',e);
      if(e?.httpStatus===409||e?.httpStatus===422){
        cloudConflict=true;status('GitHub側の版が変わったか書き込みが拒否されました。手元のデータは保持しています。「今すぐ同期」で再確認してください。 ('+e.httpStatus+')','bad');
      }else if(transientCloudError(e)&&autoCloud()&&!approved&&cloudFailures<3){
        const delay=5000*Math.pow(2,cloudFailures++);
        status('一時的な同期エラー：'+(e?.message||e)+'。未同期の編集を保持して再試行します ('+cloudFailures+'/3)。','bad');queueCloudSync(false,delay);
      }else{status('未同期：'+(e?.message||e)+'。手元の編集は保持しています。「今すぐ同期」で再確認してください。','bad')}
    }finally{cloudBusy=false}
  }
  window.__movie30SyncGithub=syncMetaCloud;
  const syncBtn=document.getElementById('gptSyncNow');if(syncBtn)syncBtn.onclick=()=>syncMetaCloud(true);

  function metaFp(meta=state.letterboxdMeta){const str=JSON.stringify(meta||{});let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return String(h>>>0)+':'+str.length}
  let metaTimer=0;
  function scheduleMetaSync(){
    const cur=metaFp();let prev='';try{prev=localStorage.getItem(META_FP_KEY)||''}catch(_){}if(cur===prev&&!window.__movie30CloudNeedsVerification())return;
    clearTimeout(metaTimer);metaTimer=setTimeout(()=>{
      let latest='';try{latest=localStorage.getItem(META_FP_KEY)||''}catch(_){}
      if(metaFp()===latest&&!window.__movie30CloudNeedsVerification())return;
      let auto=true;try{auto=localStorage.getItem('movie30_github_stable_auto_v1')!=='0'}catch(_){}if(auto)syncMetaCloud(false)},3000);
  }
  const savePrev=save;save=function(...args){const out=savePrev(...args);scheduleMetaSync();return out};

  (async()=>{
    let seeded=0;
    try{
      const rows=await historicRows(),byKey=new Map(rows.map(([d,n,y])=>[key(n,y),d]));
      for(const f of allFilms()){if(metaFor(f).addedDate)continue;let d='';for(const a of aliases(f)){d=byKey.get(key(a,f.year));if(d)break}if(d&&patchMeta(f,{addedDate:d,addedDateSource:'letterboxd-export-2026-09-27'}))seeded++}
    }catch(e){console.warn('Letterboxd historical metadata seed failed',e)}
    if(seeded){try{save(false)}catch(_){try{save()}catch(__){}}scheduleMetaSync();render()}
  })();

  const marker=document.getElementById('movie30BuildV29');if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 49
(() => {
  // v64: confirmed superhero SF/fantasy refinements.
  // Genre metadata only; scores and ranking are untouched.
  const BUILD='20260927u';
  const KEY='movie30_genre_audit_v64_20260927u';
  const uniq=a=>[...new Set((a||[]).filter(Boolean))];

  function editId(id,{add=[],remove=[]}={}){
    const f=allFilms().find(x=>x?.id===id);
    if(!f)return;
    state.genreOverrides=state.genreOverrides||{};
    const current=uniq(state.genreOverrides[id]||[]);
    const rm=new Set(remove), s=new Set(current.filter(g=>!rm.has(g)));
    for(const g of add)s.add(g);
    state.genreOverrides[id]=[...s];
  }

  let done=false;try{done=localStorage.getItem(KEY)==='1'}catch(_){}
  if(!done){
    editId('lb-445-8MH8',{remove:['SF']}); // Doctor Strange
    editId('lb-432-2a8i',{remove:['SF']}); // Spider-Man (2002)
    editId('lb-60-2a88',{remove:['SF']}); // Spider-Man 2
    editId('lb-95-2a7Y',{remove:['SF']}); // Spider-Man 3
    editId('lb-528-3vmW',{add:['ファンタジー']}); // Ant-Man

    try{localStorage.setItem(KEY,'1')}catch(_){}
    try{save(false)}catch(_){try{save()}catch(__){}}
    try{render()}catch(_){}
    try{toast('確認済みジャンル修正を反映しました')}catch(_){}
  }

  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 50
(() => {
  // v65: confirmed superhero/SF genre refinements.
  // Genre metadata only; scores and ranking are untouched.
  const BUILD='20260927v';
  const KEY='movie30_genre_audit_v65_20260927v';
  const uniq=a=>[...new Set((a||[]).filter(Boolean))];

  function editId(id,{add=[],remove=[]}={}){
    const f=allFilms().find(x=>x?.id===id);
    if(!f)return;
    state.genreOverrides=state.genreOverrides||{};
    const current=uniq(state.genreOverrides[id]||[]);
    const rm=new Set(remove), s=new Set(current.filter(g=>!rm.has(g)));
    for(const g of add)s.add(g);
    state.genreOverrides[id]=[...s];
  }

  let done=false;try{done=localStorage.getItem(KEY)==='1'}catch(_){}
  if(!done){
    // Thor trilogy: fantasy/superhero, but no SF.
    for(const id of ['lb-529-1WQU','lb-351-2DqA','lb-408-8MHi']){
      editId(id,{remove:['SF']});
    }

    // All registered Spider-Man films: keep/restore SF.
    for(const id of [
      'lb-432-2a8i','lb-60-2a88','lb-95-2a7Y',
      'lb-79-27PI','lb-562-3utM',
      'lb-40-aboM','lb-407-fegG','lb-519-nwRw','lb-563-ACJE',
      'lb-310-azpY','lb-10-kSz4'
    ]){
      editId(id,{add:['SF']});
    }
    editId('lb-519-nwRw',{add:['ファンタジー']}); // No Way Home

    // Ant-Man 1 & 2: SF yes, fantasy no.
    editId('lb-528-3vmW',{add:['SF'],remove:['ファンタジー']});
    editId('lb-452-cqUW',{add:['SF'],remove:['ファンタジー']});

    // Arrival: explicitly keep/add SF.
    editId('lb-354-aNGk',{add:['SF']});

    try{localStorage.setItem(KEY,'1')}catch(_){}
    try{save(false)}catch(_){try{save()}catch(__){}}
    try{render()}catch(_){}
    try{toast('確認済みジャンル修正を反映しました')}catch(_){}
  }

  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 51
(() => {
const BUILD='20260929a', ADV_KEY='movie30_adv_filter_v66', PRESET_KEY='movie30_filter_presets_v66', HISTORY_KEY='movie30_change_history_v66', AUDIT_KEY='movie30_genre_audit_v66';
const clone=v=>v==null?v:JSON.parse(JSON.stringify(v)), uniq=a=>[...new Set((a||[]).filter(Boolean))];
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??d}catch(_){return d}}, write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}};

const css=document.createElement('style');css.textContent=`
.v66-adv{display:none;background:#0d1117;border:1px solid var(--line);border-radius:12px;padding:10px;margin:-2px 0 10px}.v66-adv.open{display:block}
.v66-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}.v66-lbl{font-size:9px;color:var(--muted);font-weight:700;margin-bottom:4px}.v66-range{display:grid;grid-template-columns:1fr auto 1fr;gap:5px;align-items:center}.v66-range em{font-size:10px;color:var(--muted);font-style:normal}
.v66-chips{display:flex;gap:5px;flex-wrap:wrap}.v66-chip{border:1px solid var(--line);background:#10151c;color:#aeb7c4;border-radius:999px;padding:5px 8px;font-size:9.5px}.v66-chip.inc{border-color:#3e8d5a;color:#c8f3d5}.v66-chip.exc{border-color:#8d4747;color:#ffc5c5}
.v66-actions{display:flex;gap:6px;flex-wrap:wrap;margin-top:9px}.v66-actions .field{flex:1;min-width:150px}.v66-badge{display:none;font-size:9px;color:#a9e8bd;border:1px solid #315c40;border-radius:999px;padding:3px 7px}.v66-badge.on{display:inline-block}
.rank-card.v66-focus{outline:2px solid var(--accent);box-shadow:0 0 0 4px rgba(67,209,125,.13)}.v66-pos{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr 1.35fr;gap:5px;padding-top:5px;border-top:1px solid rgba(255,255,255,.06)}.v66-pos button{border:1px solid var(--line);background:#0c1117;color:#dbe3ec;border-radius:7px;padding:6px 5px;font-size:9.5px}.v66-pos .back{color:#a9e8bd;border-color:#315c40}
.v66-detail{background:#0b0f14;border:1px solid var(--line);border-radius:12px;padding:10px;margin:9px 0}.v66-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}.v66-stat{background:#121923;border-radius:9px;padding:7px;text-align:center}.v66-stat strong{display:block;font-size:15px}.v66-stat span{font-size:8px;color:var(--muted)}.v66-nei{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:7px}.v66-nei>div{background:#111720;border:1px solid var(--line);border-radius:8px;padding:7px;font-size:9px;color:var(--muted)}.v66-nei b{display:block;color:#e3e9f0;font-size:10.5px;margin-top:2px}.v66-note{width:100%;min-height:70px;background:#0b0f14;border:1px solid var(--line);border-radius:8px;color:#e6ebf1;padding:8px}
.v66-bg{display:none;position:fixed;inset:0;background:rgba(0,0,0,.72);z-index:260;align-items:flex-end;justify-content:center}.v66-bg.open{display:flex}.v66-sheet{width:min(820px,100%);max-height:92vh;overflow:auto;background:#10151c;border:1px solid #2a323d;border-radius:20px 20px 0 0;padding:12px 10px calc(16px + env(safe-area-inset-bottom))}.v66-head{position:sticky;top:-12px;z-index:2;background:#10151c;border-bottom:1px solid var(--line);padding:6px 2px 9px}.v66-title{font-size:18px;font-weight:900}.v66-sub{font-size:9.5px;color:var(--muted);margin-top:3px}.v66-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:7px;align-items:center;background:#141b24;border:1px solid var(--line);border-radius:10px;padding:8px;margin-top:6px}.v66-row strong{font-size:10.5px}.v66-row small{display:block;font-size:8.5px;color:var(--muted);margin-top:2px}.v66-mini{border:1px solid var(--line);background:#0c1117;color:#dbe3ec;border-radius:7px;padding:5px 7px;font-size:9px}.v66-good{border-color:#315c40;color:#a9e8bd}.v66-hold{border-color:#77652f;color:#f4d978}.v66-bad{border-color:#703b3b;color:#ffbcbc}.v66-empty{font-size:10px;color:var(--muted);padding:14px;text-align:center}.v66-anom{margin-top:12px;border-top:1px solid var(--line);padding-top:9px}
@media(max-width:650px){.v66-grid{grid-template-columns:1fr}.v66-stats{grid-template-columns:repeat(2,1fr)}.v66-pos{grid-template-columns:1fr 1fr}.v66-pos .back{grid-column:1/-1}}
`;document.head.appendChild(css);

// history
const MAPS=['assignments','starOverrides','exactScores','rankOrder','titleOverrides','categoryOverrides','mediaTypeOverrides','genreOverrides','originOverrides','formatOverrides','runtimeOverrides','letterboxdMeta'];
const snapOf=s=>{const o={};for(const k of MAPS)o[k]=clone(s[k]||{});o.customFilms=clone(s.customFilms||[]);return o},snap=()=>snapOf(state);
let shadow=snap(), applying=false, hist=read(HISTORY_KEY,[]);if(!Array.isArray(hist))hist=[];
async function readHistory66(){
 const saved=await movie30ReadDbRecord(HISTORY_KEY);
 const records=saved?saved.records:JSON.parse(localStorage.getItem(HISTORY_KEY)||'[]');
 if(!Array.isArray(records))throw Error('Invalid history');
 return {records,indexed:!!saved};
}
async function writeHistory66(records,indexed){
 if(!indexed){
  try{
   const json=JSON.stringify(records);
   localStorage.setItem(HISTORY_KEY,json);
   if(localStorage.getItem(HISTORY_KEY)!==json)throw Error('History readback differs');
   return;
  }catch(error){if(error.name!=='QuotaExceededError')throw error}
 }
 const db=await openMovie30Db();
 if(!db)throw Error('Cannot open the history store');
 await new Promise((resolve,reject)=>{
  const tx=db.transaction('snapshots','readwrite');
  tx.oncomplete=()=>resolve();
  tx.onabort=()=>reject(tx.error||Error('History write failed'));
  tx.objectStore('snapshots').put({id:HISTORY_KEY,records});
 });
}
function refreshHistory66(){
 if(!navigator.locks?.request)return;
 return navigator.locks.request('movie30-history-write',async()=>{
  hist=(await readHistory66()).records;renderHist();
 }).catch(error=>console.warn('History could not be loaded',error));
}
window.__movie30PeerHistoryBaseline=()=>{shadow=snap();void refreshHistory66()};
void window.__movie30StorageReady?.then(()=>refreshHistory66());
const sessionHistory=new Map();
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function diff(a,b){const z=[];for(const f of MAPS){const x=a[f]||{},y=b[f]||{},ks=new Set([...Object.keys(x),...Object.keys(y)]);for(const k of ks){const hx=Object.prototype.hasOwnProperty.call(x,k),hy=Object.prototype.hasOwnProperty.call(y,k);if(hx===hy&&same(x[k],y[k]))continue;z.push({f,k,hx,b:hx?clone(x[k]):null})}}if(!same(a.customFilms,b.customFilms)){const before=new Map(a.customFilms.map(f=>[f.id,f])),after=new Map(b.customFilms.map(f=>[f.id,f]));for(const id of new Set([...before.keys(),...after.keys()]))if(!same(before.get(id),after.get(id)))z.push({f:'customFilms',filmId:id,had:before.has(id),b:before.has(id)?clone(before.get(id)):null})}return z}
const fl={exactScores:'点数',rankOrder:'順位',genreOverrides:'ジャンル',runtimeOverrides:'上映時間',titleOverrides:'タイトル',letterboxdMeta:'メモ',starOverrides:'星',mediaTypeOverrides:'種別',originOverrides:'制作区分',formatOverrides:'形式',customFilms:'作品追加・削除'};
function htitle(c){const ids=uniq(c.filter(x=>x.k&&!/^\d+$/.test(x.k)).map(x=>x.k)),fs=uniq(c.map(x=>fl[x.f]||x.f));let t=ids.length===1?(()=>{try{return displayTitle(filmById(ids[0]))}catch(_){return ids[0]}})()+'：':'';return t+fs.slice(0,3).join('・')+'変更'}
window.__movie30CommitHistory=async(beforeJson,afterJson,action)=>{
 if(action?.skip)return true;
 try{
  const before=snapOf(JSON.parse(beforeJson||'{}')),after=snapOf(JSON.parse(afterJson)),changes=diff(before,after);
  if(!changes.length)return true;
  const h={id:Date.now()+'-'+Math.random().toString(36).slice(2,6),at:Date.now(),t:htitle(changes),c:changes};
  return await navigator.locks.request('movie30-history-write',async()=>{
  const {records:latest,indexed}=await readHistory66();
  latest.unshift(h);while(latest.length>50)latest.pop();while(latest.length>1&&JSON.stringify(latest).length>250000)latest.pop();
  await writeHistory66(latest,indexed);
  hist=latest;sessionHistory.set(h.id,{epoch:window.__movie30HistoryEpoch||0,after});renderHist();return true;
 })}catch(error){console.error('History commit failed',error);return false}
};
const oldSave=save;save=function(...a){const r=oldSave(...a);shadow=snap();return r};
let undoPending=false;
async function historyUndoArchives(){
 const db=await openMovie30Db();if(!db)return [];
 return new Promise(resolve=>{try{
  const tx=db.transaction('snapshots','readonly');
  const r=tx.objectStore('snapshots').getAll(IDBKeyRange.bound('history-undo-','history-undo-\uffff'));
  r.onsuccess=()=>resolve((r.result||[]).filter(x=>x.status!=='complete'));
  r.onerror=tx.onabort=()=>resolve([]);
 }catch(_){resolve([])}});
}
async function historyUndoNotice(){
 const rows=await historyUndoArchives();if(!rows.length)return;
 let el=document.getElementById('movie30-history-undo-warning');if(!el){el=document.createElement('div');el.id='movie30-history-undo-warning';el.setAttribute('role','alert');el.style.cssText='position:sticky;top:0;z-index:502;padding:12px;background:#502b17;color:white';document.body.prepend(el)}
 el.textContent='未解決の履歴Undo候補があります。内容をJSON保存して確認してください。 ';
 const b=document.createElement('button');b.textContent='Undo候補をJSON保存';b.onclick=()=>{const u=URL.createObjectURL(new Blob([JSON.stringify({type:'movie30-history-undo-candidates',candidates:rows.map(movie30ExportUndoArchive)},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='films-history-undo-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),2000)};el.append(b);
}
void historyUndoNotice();
async function undo(h){
 if(!h||undoPending)return;
 const policy=x=>Object.prototype.hasOwnProperty.call(x||{},'scorePolicy')?x.scorePolicy:'legacy-v23';
 const expected=window.__movie30BalancedScorePreview===true?'balanced-v1':'legacy-v23';
 const origin=sessionHistory.get(h.id);
 const unchanged=origin&&origin.epoch===(window.__movie30HistoryEpoch||0)&&Array.isArray(h.c)&&h.c.every(c=>{
  if(!c||!['customFilms',...MAPS].includes(c.f))return false;
  if(c.f==='customFilms')return same(state.customFilms.find(f=>f.id===c.filmId),origin.after.customFilms.find(f=>f.id===c.filmId));
  return same(state[c.f]?.[c.k],origin.after[c.f]?.[c.k]);
 });
 if(window.__movie30RecoveryBlocked||window.__movie30SaveFailed||window.__movie30TabConflict||policy(state)!==expected||policy(h)!==expected||Object.prototype.hasOwnProperty.call(h,'type')||
   !unchanged||
   !Array.isArray(h.c)||!h.c.length||h.c.some(c=>!c||!['customFilms',...MAPS].includes(c.f)||c.whole||
     (c.f==='customFilms'?!c.filmId||typeof c.had!=='boolean':!!c.filmId||typeof c.k!=='string'||typeof c.hx!=='boolean'))){
  setSaveStatus('履歴を戻せません · 保存状態と形式を確認しJSONを保存してください');movie30StorageWarning(true,false);return;
 }
 const before=clone(state);
 undoPending=true;
 try{
  if(!(await readHistory66()).records.some(x=>x.id===h.id)||!same(state,before))throw Error('History entry changed');
 }
 catch(_){undoPending=false;setSaveStatus('履歴の保存記録を確認できません · Undoを停止しました');movie30StorageWarning(true,false);return}
 const candidate=clone(before);
 try{
  for(const c of [...h.c].reverse()){
   if(c.filmId){candidate.customFilms=candidate.customFilms.filter(f=>f.id!==c.filmId);if(c.had)candidate.customFilms.push(clone(c.b));continue}
   candidate[c.f]=candidate[c.f]||{};if(c.hx)candidate[c.f][c.k]=clone(c.b);else delete candidate[c.f][c.k];
  }
  if(!movie30ValidState(candidate))throw Error('Undo candidate is incomplete');
  const db=await openMovie30Db();
  const archiveId='history-undo-'+Date.now()+'-'+Math.random().toString(36).slice(2,9);
  const archived=db&&await new Promise(resolve=>{try{
   const tx=db.transaction('snapshots','readwrite');
   tx.objectStore('snapshots').add({id:archiveId,status:'pending',json:JSON.stringify({before,candidate,history:h}),updatedAt:Number(state.updatedAt||0)});
   tx.oncomplete=()=>resolve(true);tx.onerror=tx.onabort=()=>resolve(false);
  }catch(_){resolve(false)}});
  if(!archived||!same(state,before)){setSaveStatus('履歴Undoの退避を確認できません · 元の編集を維持しました');movie30StorageWarning(true,false);void historyUndoNotice();return}
  state=candidate;shadow=snap();
  let saved,applied;
  const pending=oldSave(false,{skip:true});applied=clone(state);saved=await pending;
  if(saved!==true){
   if(same(state,applied)){state=before;shadow=snap();render()}
   setSaveStatus('履歴Undoを保存できません · 変更履歴と退避候補を維持しました');movie30StorageWarning(true,false);void historyUndoNotice();return;
  }
  if(!same(state,applied)){
   setSaveStatus('履歴Undoの保存中に別の編集がありました · 履歴と退避候補を維持しました');movie30StorageWarning(true,false);void historyUndoNotice();return;
  }
  shadow=snap();
  let remaining;
  try{remaining=await navigator.locks.request('movie30-history-write',async()=>{
   const {records:latest,indexed}=await readHistory66();
   if(!latest.some(x=>x.id===h.id))throw Error('History entry changed');
   const next=latest.filter(x=>x.id!==h.id);
   await writeHistory66(next,indexed);
   return next;
  })}
  catch(_){window.__movie30HistorySaveFailed=true;setSaveStatus('Undoした作品は保存済みですが履歴を更新できません');movie30StorageWarning(false,false,true);void historyUndoNotice();render();return}
  await new Promise(resolve=>{try{const tx=db.transaction('snapshots','readwrite');tx.objectStore('snapshots').put({id:archiveId,status:'complete',json:JSON.stringify({before,candidate,history:h}),updatedAt:Number(state.updatedAt||0)});tx.oncomplete=tx.onerror=tx.onabort=()=>resolve()}catch(_){resolve()}});
  hist=remaining;render();renderHist();toast('変更を元に戻しました');
 }catch(error){
  if(same(state,candidate)){state=before;shadow=snap();render()}
  setSaveStatus('履歴Undoを停止しました · JSONを保存してください');movie30StorageWarning(true,false);console.error('History Undo failed',error);
 }finally{undoPending=false}
}

// advanced filters
const def=()=>({include:[],exclude:[],yearMin:'',yearMax:'',runtimeMin:'',runtimeMax:'',scoreMin:'',scoreMax:''});let adv={...def(),...(read(ADV_KEY,{})||{})};adv.include=uniq(adv.include);adv.exclude=uniq(adv.exclude).filter(x=>!adv.include.includes(x));let presets=read(PRESET_KEY,{});if(!presets||typeof presets!=='object'||Array.isArray(presets))presets={};
const genres=()=>{const s=new Set();const q=document.getElementById('genreFilterRank');if(q)for(const o of q.options)if(o.value)s.add(o.value);for(const a of Object.values(state.genreOverrides||{}))for(const g of(Array.isArray(a)?a:[]))s.add(g);return [...s].sort((a,b)=>a.localeCompare(b,'ja'))};
const fg=f=>uniq(state.genreOverrides?.[f?.id]||[]), rt=f=>{const n=Number(state.runtimeOverrides?.[f?.id]??f?.runtime);return Number.isFinite(n)&&n>0?n:null}, nb=v=>v!==''&&Number.isFinite(Number(v))?Number(v):null;
const advOn=()=>adv.include.length||adv.exclude.length||['yearMin','yearMax','runtimeMin','runtimeMax','scoreMin','scoreMax'].some(k=>String(adv[k]??'')!=='');
function pass(f){const g=fg(f),y=Number(f.year),r=rt(f),s=effectiveScore(f),a=nb(adv.yearMin),b=nb(adv.yearMax),c=nb(adv.runtimeMin),d=nb(adv.runtimeMax),e=nb(adv.scoreMin),h=nb(adv.scoreMax);if(adv.include.some(x=>!g.includes(x))||adv.exclude.some(x=>g.includes(x)))return false;if(a!=null&&(!Number.isFinite(y)||y<a))return false;if(b!=null&&(!Number.isFinite(y)||y>b))return false;if(c!=null&&(r==null||r<c))return false;if(d!=null&&(r==null||r>d))return false;if(e!=null&&(s==null||s<e))return false;if(h!=null&&(s==null||s>h))return false;return true}
const filterIds=['searchRank','favoriteFilterRank','categoryFilterRank','genreFilterRank','mediaFilterRank','tvSubtypeFilterRank','originFilterRank','formatFilterRank','decadeFilterRank','runtimeFilterRank'];
const directorFilters=()=>window.__movie30AdvancedFilter93;
const filtered=()=>!!advOn()||filterIds.some(id=>String(document.getElementById(id)?.value||'').trim())||!!directorFilters()?.hasActive?.();
function cap(){const o={adv:clone(adv),directorFilters:directorFilters()?.getFilters?.()||null};for(const id of filterIds)o[id]=document.getElementById(id)?.value||'';return o}
function applyCap(o){if(!o)return;for(const id of filterIds){const e=document.getElementById(id);if(e)e.value=o[id]||''}adv={...def(),...(clone(o.adv)||{})};write(ADV_KEY,adv);drawAdv();if(o.directorFilters)directorFilters()?.setFilters?.(o.directorFilters);else directorFilters()?.reset?.();renderRank()}
function clearFilters(){for(const id of filterIds){const e=document.getElementById(id);if(e)e.value=''}adv=def();write(ADV_KEY,adv);drawAdv();directorFilters()?.reset?.();window.__movie30CompactSearch96?.close?.()}

const tools=document.querySelector('#page-rank .tools');if(tools&&!document.getElementById('advToggle66')){const badge=document.createElement('span');badge.id='advBadge66';badge.className='v66-badge';badge.textContent='詳細絞込中';tools.appendChild(badge);for(const [id,t] of [['advToggle66','詳細絞込'],['auditOpen66','ジャンル監査'],['histOpen66','履歴'],['undo66','↶ Undo']]){const b=document.createElement('button');b.id=id;b.className='btn';b.type='button';b.textContent=t;tools.appendChild(b)}}
let ab=document.getElementById('advBox66');if(!ab&&tools){ab=document.createElement('div');ab.id='advBox66';ab.className='v66-adv';tools.insertAdjacentElement('afterend',ab)}
function drawAdv(){if(!ab)return;const gs=genres();ab.innerHTML=`<div class="v66-grid">
<div><div class="v66-lbl">公開年（範囲）</div><div class="v66-range"><input class="field" id="y166" type="number" placeholder="1980" value="${esc(adv.yearMin||'')}"><em>〜</em><input class="field" id="y266" type="number" placeholder="2026" value="${esc(adv.yearMax||'')}"></div></div>
<div><div class="v66-lbl">上映時間・分（範囲）</div><div class="v66-range"><input class="field" id="r166" type="number" placeholder="最短" value="${esc(adv.runtimeMin||'')}"><em>〜</em><input class="field" id="r266" type="number" placeholder="最長" value="${esc(adv.runtimeMax||'')}"></div></div>
<div><div class="v66-lbl">点数（範囲）</div><div class="v66-range"><input class="field" id="s166" type="number" placeholder="最低" value="${esc(adv.scoreMin||'')}"><em>〜</em><input class="field" id="s266" type="number" placeholder="最高" value="${esc(adv.scoreMax||'')}"></div></div></div>
<div class="v66-lbl" style="margin-top:9px">必須ジャンル（選んだジャンルをすべて含む）</div><div class="v66-chips">${gs.map(g=>`<button type="button" class="v66-chip${adv.include.includes(g)?' inc':''}" data-inc="${encodeURIComponent(g)}">${esc(g)}</button>`).join('')}</div>
<div class="v66-lbl" style="margin-top:9px">除外ジャンル（1つでも含む作品は表示しない）</div><div class="v66-chips">${gs.map(g=>`<button type="button" class="v66-chip${adv.exclude.includes(g)?' exc':''}" data-exc="${encodeURIComponent(g)}">${esc(g)}</button>`).join('')}</div>
<div class="v66-actions"><select class="field" id="preset66"><option value="">保存した条件…</option>${Object.keys(presets).sort().map(n=>`<option value="${encodeURIComponent(n)}">${esc(n)}</option>`).join('')}</select><button class="btn" id="savePreset66">条件保存</button><button class="btn" id="delPreset66">保存条件削除</button><button class="btn" id="clearAdv66">詳細条件クリア</button></div>`;
const bi=(id,k)=>{const e=document.getElementById(id);if(e)e.oninput=()=>{adv[k]=e.value;write(ADV_KEY,adv);renderRank()}};bi('y166','yearMin');bi('y266','yearMax');bi('r166','runtimeMin');bi('r266','runtimeMax');bi('s166','scoreMin');bi('s266','scoreMax');
ab.querySelectorAll('[data-inc]').forEach(b=>b.onclick=()=>{const g=decodeURIComponent(b.dataset.inc),s=new Set(adv.include);s.has(g)?s.delete(g):s.add(g);adv.include=[...s];adv.exclude=adv.exclude.filter(x=>x!==g);write(ADV_KEY,adv);drawAdv();renderRank()});ab.querySelectorAll('[data-exc]').forEach(b=>b.onclick=()=>{const g=decodeURIComponent(b.dataset.exc),s=new Set(adv.exclude);s.has(g)?s.delete(g):s.add(g);adv.exclude=[...s];adv.include=adv.include.filter(x=>x!==g);write(ADV_KEY,adv);drawAdv();renderRank()});
document.getElementById('clearAdv66').textContent='年・時間・点数・必須/除外ジャンルを解除';document.getElementById('clearAdv66').onclick=()=>{adv=def();write(ADV_KEY,adv);drawAdv();renderRank()};document.getElementById('savePreset66').onclick=()=>{const n=(prompt('保存する絞り込み条件の名前')||'').trim();if(!n)return;presets[n]=cap();write(PRESET_KEY,presets);drawAdv();toast('条件を保存しました')};document.getElementById('preset66').onchange=e=>{const n=decodeURIComponent(e.target.value||'');if(n&&presets[n])applyCap(presets[n])};document.getElementById('delPreset66').onclick=()=>{const n=decodeURIComponent(document.getElementById('preset66')?.value||'');if(n&&presets[n]){delete presets[n];write(PRESET_KEY,presets);drawAdv()}};document.getElementById('advBadge66')?.classList.toggle('on',!!advOn());window.__movie30CompactSearch96?.restoreControls?.()}
drawAdv();document.getElementById('advToggle66')?.addEventListener('click',()=>ab?.classList.toggle('open'));

window.__movie30ResetRankFilters66=()=>{clearFilters();renderRank()};
let backFilters=null, focusId=null;
function cardForRank(id){return document.querySelector(`.rank-card[data-id="${encodeURIComponent(id)}"]`)}
function centerRankCard(card){
 const root=document.documentElement,previous=root.style.scrollBehavior;
 const instant=fn=>{root.style.scrollBehavior='auto';try{fn()}finally{root.style.scrollBehavior=previous}};
 instant(()=>card.scrollIntoView({behavior:'auto',block:'center'}));
 const section=card.closest('.rank-star'),bin=card.closest('.score-bin');
 const layers=[
  document.querySelector('.top'),
  document.getElementById('starJumpBar'),
  section?.querySelector('.rank-star-head'),
  bin?.querySelector('.score-label')
 ];
 let covered=0;
 for(const el of layers){
  if(!el)continue;
  const r=el.getBoundingClientRect();
  // Include only sticky items in the top stack; a 50px allowance covers the
  // intentional gaps between the app header, star nav, star heading and score.
  if(r.height>0&&r.top<=covered+50&&r.bottom>covered)covered=r.bottom;
 }
 const r=card.getBoundingClientRect(),height=window.innerHeight;
 const available=Math.max(1,height-covered-16);
 const wanted=covered+Math.max(8,(available-r.height)/2);
 const desired=Math.min(wanted,Math.max(covered+8,height-r.height-8));
 instant(()=>window.scrollTo({left:window.scrollX,top:window.scrollY+r.top-desired,behavior:'auto'}));
}
// Reuse the same lift-and-drag implementation as a manual ≡ gesture.
// The floating card follows a short path across the adjacent card; the real
// card is inserted in the list at the same midpoint used by moveDrag().
let rankSwapInFlight=false;
function swap(id,d){
 if(rankSwapInFlight)return;
 const film=filmById(id),score=film&&effectiveScore(film);
 if(score==null)return;
 const ordered=rankSorted(allFilms().filter(x=>effectiveScore(x)===score),score);
 const index=ordered.findIndex(x=>x.id===id),next=index+d;
 if(index<0)return;
 if(next<0||next>=ordered.length){
  toast('この点数内では端です。点数をまたぐ移動は≡ドラッグで');
  return;
 }
 const card=cardForRank(id),adjacent=cardForRank(ordered[next].id);
 const handle=card?.querySelector('.drag-handle');
 if(!card||!adjacent||!handle)return;
 const a=card.getBoundingClientRect(),b=adjacent.getBoundingClientRect();
 const startX=a.left+Math.min(22,a.width/2),startY=a.top+a.height/2;
 const endX=b.left+Math.min(22,b.width/2);
 // Cross the same half-card threshold a user's finger would cross to insert.
 const endY=d<0?b.top+b.height*.28:b.bottom-b.height*.28;
 rankSwapInFlight=true;
 window.__movie30PendingJump99=null;
 try{
  startDrag({button:0,pointerId:-1,clientX:startX,clientY:startY,currentTarget:handle,preventDefault(){}});
 }catch(error){
  rankSwapInFlight=false;console.warn('Could not start drag-style rank swap',error);return;
 }
 const began=performance.now(),duration=540;
 const move=(now)=>{
  if(!dragCtx){rankSwapInFlight=false;return}
  const t=Math.min(1,(now-began)/duration),eased=t*t*(3-2*t);
  const event={clientX:startX+(endX-startX)*eased,clientY:startY+(endY-startY)*eased,preventDefault(){}};
  moveDrag(event);
  if(t<1){requestAnimationFrame(move);return}
  const ctx=dragCtx;
  dragCtx=null;
  // The arrow has a known neighbor. Hit-testing during the floating motion
  // can cross sticky overlays or several cards, so commit the exact adjacent
  // swap before turning the visible order back into the full saved order.
  const targetList=adjacent?.closest('.score-list');
  if(!ctx.card?.isConnected||!targetList||targetList.dataset.score!==String(score)){
   finishDragUi(ctx);rankSwapInFlight=false;return;
  }
  targetList.insertBefore(ctx.card,d<0?adjacent:adjacent.nextSibling);
  const list=ctx.card.closest('.score-list');
  if(list){
   document.querySelectorAll('.score-list').forEach(l=>{
    movie30StoreVisibleOrder(l.dataset.score,[...l.querySelectorAll('.rank-card')].map(c=>decodeURIComponent(c.dataset.id)));
   });
  }
  finishDragUi(ctx);
  save();renderRank();posTools(id);
  rankSwapInFlight=false;
  window.__movie30SwapMotion={id,phase:'dropped'};
 };
 requestAnimationFrame(move);
}
function posTools(id){
 const c=cardForRank(id);if(!c)return;
 document.querySelectorAll('.v66-pos').forEach(x=>x.remove());document.querySelectorAll('.rank-card.v66-focus').forEach(x=>x.classList.remove('v66-focus'));c.classList.add('v66-focus');
 const d=document.createElement('div');d.className='v66-pos';d.innerHTML=`<button data-sw="-1">↑ 前と入替</button><button data-sw="1">↓ 次と入替</button>${backFilters?'<button class="back" data-back="1">← 検索・絞込結果へ戻る</button>':'<span></span>'}`;c.appendChild(d);
 d.querySelectorAll('[data-sw]').forEach(b=>b.onclick=e=>{e.stopPropagation();swap(id,Number(b.dataset.sw))});
 d.querySelector('[data-back]')?.addEventListener('click',e=>{e.stopPropagation();const s=backFilters;backFilters=null;applyCap(s);setTimeout(()=>{const target=cardForRank(id);if(target)centerRankCard(target)},50)});
}
function jumpFocus(id,afterLayout,center=true){
 focusId=id;
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  const c=cardForRank(id);
  if(c){posTools(id);if(center)centerRankCard(c)}
  focusId=null;
  afterLayout?.();
 }));
}
// Search-to-rank must NEVER inherit html {scroll-behavior:smooth}.
// 'auto' follows the CSS property and previously started a 20,000px
// animation while the user was already dragging the selected movie.
function scrollRankInstant(top){
 const style=document.documentElement.style;
 const old=style.getPropertyValue('scroll-behavior'),priority=style.getPropertyPriority('scroll-behavior');
 style.setProperty('scroll-behavior','auto','important');
 try{
  window.scrollTo({left:window.scrollX,top:Math.max(0,top),behavior:'instant'});
 }catch(error){
  window.scrollTo({left:window.scrollX,top:Math.max(0,top),behavior:'auto'});
 }finally{
  if(old)style.setProperty('scroll-behavior',old,priority);
  else style.removeProperty('scroll-behavior');
 }
}
window.__movie30ScrollRankInstant=scrollRankInstant;
function jumpGlobal(id,pointerEvent){
 const source=cardForRank(id),sourceRect=source?.getBoundingClientRect();
 const anchorTop=sourceRect?.top??null;
 const pointer=pointerEvent?.type==='pointerdown'?{
  button:pointerEvent.button,pointerId:pointerEvent.pointerId,
  clientX:pointerEvent.clientX,clientY:pointerEvent.clientY
 }:null;
 let dragStarted=false,attempts=0;
 window.__movie30PendingJump99={id,until:Date.now()+4200,anchorTop};
 window.__movie30LastJump99={id,phase:'started',anchorTop};
 try{if(filtered())backFilters=cap()}catch(error){console.warn('Movie jump filter snapshot',error)}
 document.activeElement?.blur?.();
 document.querySelectorAll('.movie92-suggestions').forEach(menu=>{menu.hidden=true});
 try{clearFilters()}catch(error){console.warn('Movie jump reset',error)}
 view.page='rank';
 try{render()}catch(error){console.warn('Movie rank redrawn; continuing jump',error)}
 const jump=()=>{
  if(dragStarted)return;
  attempts++;
  const card=cardForRank(id);
  if(!card){window.__movie30LastJump99={id,attempts,found:false};return false}
  if(!card.querySelector('.v66-pos'))posTools(id);
  const current=cardForRank(id),rect=current?.getBoundingClientRect();
  if(!current||!rect)return false;
  // Keep the selected result at the same screen coordinate while the complete
  // ranking is restored underneath it. Never recenter a finger-initiated jump.
  if(anchorTop!=null&&!dragCtx){
   const delta=rect.top-anchorTop;
   if(Math.abs(delta)>1)scrollRankInstant(window.scrollY+delta);
  }
  current.classList.add('movie30-jump-highlight');
  window.__movie30LastJump99={id,attempts,found:true,scrollY:window.scrollY,top:current.getBoundingClientRect().top,phase:pointer?'ready-to-drag':'anchored'};
  setTimeout(()=>current.classList.remove('movie30-jump-highlight'),1800);
  if(pointer){
   const handle=current.querySelector('.drag-handle');
   if(handle){
    window.__movie30PendingJump99=null;
    startDrag({...pointer,currentTarget:handle,preventDefault(){}});
    if(dragCtx){
     dragCtx.fromSearchHandoff=true;
     dragCtx.anchorTop=anchorTop;
     dragCtx.lastClientY=pointer.clientY;
    }
    dragStarted=!!dragCtx;
    window.__movie30LastJump99={id,attempts,found:true,phase:dragStarted?'dragging':'anchored',top:current.getBoundingClientRect().top};
   }
  }
  return true;
 };
 jump();
 requestAnimationFrame(jump);
 setTimeout(jump,180);
 toast(pointer?'全体順位に戻りました。続けてドラッグできます':'全体ランキングの同じ位置に戻りました');
}
window.__movie30JumpToGlobalRank=jumpGlobal;
window.__movie30IsRankFiltered=filtered;
window.__movie30FocusRankCard=posTools;
window.__movie30RefocusRank99=function(){
 const pending=window.__movie30PendingJump99;
 if(!pending||Date.now()>pending.until||dragCtx)return false;
 const card=cardForRank(pending.id);
 if(!card)return false;
 if(!card.querySelector('.v66-pos'))posTools(pending.id);
 const current=cardForRank(pending.id),rect=current?.getBoundingClientRect();
 if(rect&&Number.isFinite(pending.anchorTop)){
  const delta=rect.top-pending.anchorTop;
  if(Math.abs(delta)>1)scrollRankInstant(window.scrollY+delta);
 }
 return true;
};
function decorate(){const f=filtered();for(const c of document.querySelectorAll('#rankRoot .rank-card')){const id=decodeURIComponent(c.dataset.id||''),h=c.querySelector('.drag-handle');if(!h)continue;h.disabled=false;if(f){h.textContent='↗';h.classList.add('movie99-jump');h.title='検索を解除して全体ランキングのこの映画へ';h.onpointerdown=e=>{e.preventDefault();e.stopPropagation();jumpGlobal(id,e)};h.onclick=e=>{e.preventDefault();e.stopPropagation();if(e.detail===0)jumpGlobal(id,e)}}else{h.classList.remove('movie99-jump');h.textContent='≡';h.title='ドラッグで順位変更';h.onpointerdown=startDrag;h.onclick=null}}document.getElementById('advBadge66')?.classList.toggle('on',!!advOn());if(focusId)posTools(focusId)}
const rr=renderRank;renderRank=function(){rr();if(advOn()){document.querySelectorAll('#rankRoot .rank-card').forEach(c=>{const f=filmById(decodeURIComponent(c.dataset.id||''));if(f&&!pass(f))c.remove()});for(const bin of document.querySelectorAll('#rankRoot .score-bin')){const n=bin.querySelectorAll('.rank-card').length,sm=bin.querySelector('.score-label small');if(sm)sm.textContent=n+'本';if(!n)bin.remove()}for(const s of document.querySelectorAll('#rankRoot .rank-star'))if(!s.querySelector('.rank-card'))s.remove()}decorate()};

// richer detail in existing edit sheet
function rankInfo(f){return window.Movie30RankQueries.rankInfo(f,{allFilms,effectiveScore,rankSorted,uniq})}
function legacyDetailSummary(f){const x=rankInfo(f),m=state.letterboxdMeta?.[f.id]||{},sc=effectiveScore(f),gs=fg(f);return `<div class="v66-stats"><div class="v66-stat"><strong>${sc??'—'}</strong><span>点数</span></div><div class="v66-stat"><strong>${x.all?x.all+'位':'—'}</strong><span>全体 ${x.total}本</span></div><div class="v66-stat"><strong>${x.same?x.same+'位':'—'}</strong><span>${sc??'—'}点内 ${x.st}本</span></div><div class="v66-stat"><strong>${rt(f)?rt(f)+'分':'—'}</strong><span>上映時間</span></div></div><div class="v66-nei"><div>ひとつ上<b>${x.up?esc(displayTitle(x.up)):'—'}</b></div><div>ひとつ下<b>${x.down?esc(displayTitle(x.down)):'—'}</b></div></div><div class="tip">公開年：${esc(f.year||'不明')} ／ ジャンル：${gs.length?gs.map(esc).join('・'):'未設定'}${m.reportedWatchedDate?'<br>鑑賞日：'+esc(m.reportedWatchedDate):''}${m.addedDate?' ／ Letterboxd追加：'+esc(m.addedDate):''}</div><div class="v66-lbl">一言メモ</div><textarea id="note66" class="v66-note" placeholder="この点数にした理由、印象、再鑑賞メモなど">${esc(m.note||'')}</textarea><div class="v66-actions"><button class="btn" id="detailJump66">全体順位の位置へ</button></div>`}
function detail(f){const meta=document.getElementById('sheetMeta');if(!meta)return;let b=document.getElementById('detail66');if(!b){b=document.createElement('div');b.id='detail66';b.className='v66-detail';meta.insertAdjacentElement('afterend',b)}b.innerHTML=window.__movie30DetailUnified?.buildSummary?window.__movie30DetailUnified.buildSummary(f):legacyDetailSummary(f);document.getElementById('note66').onchange=e=>{state.letterboxdMeta=state.letterboxdMeta||{};state.letterboxdMeta[f.id]={...(state.letterboxdMeta[f.id]||{}),note:e.target.value};save();toast('メモを保存しました')};document.getElementById('detailJump66').onclick=()=>{const id=f.id;closeSheet();jumpGlobal(id)}}
const os=openSheet;openSheet=function(id){os(id);const f=filmById(id);if(f)detail(f)};

// genre audit
let ast=read(AUDIT_KEY,{});if(!ast||typeof ast!=='object')ast={};let ag='',only=false;
const bg=document.createElement('div');bg.id='auditBg66';bg.className='v66-bg';bg.innerHTML=`<div class="v66-sheet"><div class="v66-head"><div style="display:flex;justify-content:space-between;gap:8px"><div><div class="v66-title">ジャンル監査</div><div class="v66-sub">残す／保留／削除で高速確認。シリーズ内のタグ差分も候補表示。</div></div><button class="btn" id="auditClose66">閉じる</button></div><div class="tools" style="margin-bottom:0"><select class="field" id="auditGenre66"></select><label class="checkline" style="margin:0"><input type="checkbox" id="auditOnly66">未確認のみ</label></div></div><div id="auditBody66"></div></div>`;document.body.appendChild(bg);
function family(f){const x=titleInfo(f)||{},t=[displayTitle(f),x.englishTitle,x.originalTitle].filter(Boolean).join(' ').toLowerCase(),p=[['star wars',/star wars|スター.?ウォーズ/],['harry potter',/harry potter|ハリー.?ポッター/],['spider-man',/spider.?man|スパイダーマン/],['matrix',/\bmatrix\b|マトリックス/],['jurassic',/jurassic|ジュラシック/],['hunger games',/hunger games|ハンガー.?ゲーム/],['toy story',/toy story|トイ.?ストーリー/],['men in black',/men in black|メン.?イン.?ブラック/],['ant-man',/ant.?man|アントマン/],['avengers',/avengers|アベンジャーズ/],['thor',/\bthor\b|マイティ.?ソー/],['john wick',/john wick|ジョン.?ウィック/],['godfather',/godfather|ゴッドファーザー/],['back to future',/back to the future|バック.?トゥ.?ザ.?フューチャー/],['conan',/detective conan|名探偵コナン|コナン /],['doraemon',/doraemon|ドラえもん/]];for(const [k,r] of p)if(r.test(t))return k;return''}
function drawAudit(){const sel=document.getElementById('auditGenre66'),body=document.getElementById('auditBody66');if(!sel||!body)return;const gs=genres();if(!ag||!gs.includes(ag))ag=gs[0]||'';sel.innerHTML=gs.map(g=>`<option value="${encodeURIComponent(g)}"${g===ag?' selected':''}>${esc(g)}</option>`).join('');ast[ag]=ast[ag]||{};const st=ast[ag],all=allFilms(),tag=all.filter(f=>fg(f).includes(ag)).sort((a,b)=>(effectiveScore(b)??-1)-(effectiveScore(a)??-1)),show=only?tag.filter(f=>!st[f.id]):tag,groups=new Map;for(const f of all){const k=family(f);if(k){if(!groups.has(k))groups.set(k,[]);groups.get(k).push(f)}}const an=[];for(const [k,a]of groups){if(a.length<2)continue;const y=a.filter(f=>fg(f).includes(ag)),n=a.filter(f=>!fg(f).includes(ag));if(y.length&&n.length)for(const f of n)an.push({k,f,y:y.length,t:a.length})}body.innerHTML=`<div class="tip">${tag.length}本に付与 ／ 確認済み ${tag.filter(f=>st[f.id]).length}/${tag.length} ／ シリーズ差分候補 ${an.length}</div>${show.length?show.map(f=>`<div class="v66-row"><div><strong>${esc(displayTitle(f))}</strong><small>${f.year||''}${effectiveScore(f)!=null?' · '+effectiveScore(f)+'点':''}${st[f.id]?' · '+(st[f.id]==='keep'?'残す確認済み':'保留中'):''}</small></div><div><button class="v66-mini v66-good" data-k="${encodeURIComponent(f.id)}">残す</button> <button class="v66-mini v66-hold" data-h="${encodeURIComponent(f.id)}">保留</button> <button class="v66-mini v66-bad" data-r="${encodeURIComponent(f.id)}">削除</button></div></div>`).join(''):'<div class="v66-empty">対象なし</div>'}<div class="v66-anom"><b>シリーズ内の差分候補</b>${an.length?an.slice(0,30).map(a=>`<div class="v66-row"><div><strong>${esc(displayTitle(a.f))}</strong><small>${esc(a.k)}：${a.y}/${a.t}作には ${esc(ag)} あり</small></div><button class="v66-mini v66-good" data-a="${encodeURIComponent(a.f.id)}">＋付与</button></div>`).join(''):'<div class="v66-empty">目立つ差分なし</div>'}</div>`;body.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{st[decodeURIComponent(b.dataset.k)]='keep';write(AUDIT_KEY,ast);drawAudit()});body.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{st[decodeURIComponent(b.dataset.h)]='hold';write(AUDIT_KEY,ast);drawAudit()});body.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const id=decodeURIComponent(b.dataset.r),f=filmById(id);state.genreOverrides[id]=fg(f).filter(g=>g!==ag);delete st[id];write(AUDIT_KEY,ast);save();render();drawAudit()});body.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const id=decodeURIComponent(b.dataset.a),f=filmById(id);state.genreOverrides[id]=uniq([...fg(f),ag]);save();render();drawAudit()});sel.onchange=e=>{ag=decodeURIComponent(e.target.value);drawAudit()};const q=document.getElementById('auditOnly66');q.checked=only;q.onchange=()=>{only=q.checked;drawAudit()}}
document.getElementById('auditOpen66').onclick=()=>{ag=document.getElementById('genreFilterRank')?.value||ag||genres()[0]||'';drawAudit();bg.classList.add('open')};document.getElementById('auditClose66').onclick=()=>bg.classList.remove('open');bg.onclick=e=>{if(e.target===bg)bg.classList.remove('open')};

// history sheet
const hb=document.createElement('div');hb.id='histBg66';hb.className='v66-bg';hb.innerHTML=`<div class="v66-sheet"><div class="v66-head" style="display:flex;justify-content:space-between"><div><div class="v66-title">変更履歴</div><div class="v66-sub">直近50件。各変更だけ個別にUndoできます。</div></div><button class="btn" id="histClose66">閉じる</button></div><div id="histBody66"></div></div>`;document.body.appendChild(hb);
function renderHist(){const b=document.getElementById('histBody66');if(!b)return;b.innerHTML=hist.length?hist.map(h=>`<div class="v66-row"><div><strong>${esc(h.t||'変更')}</strong><small>${new Date(h.at).toLocaleString('ja-JP')} · ${h.c.length}項目</small></div><button class="v66-mini v66-bad" data-u="${h.id}">この変更を戻す</button></div>`).join(''):'<div class="v66-empty">まだ履歴はありません。</div>';b.querySelectorAll('[data-u]').forEach(x=>x.onclick=()=>undo(hist.find(h=>h.id===x.dataset.u)));const u=document.getElementById('undo66');if(u)u.disabled=!hist.length}
document.getElementById('histOpen66').onclick=()=>{renderHist();hb.classList.add('open');void refreshHistory66()};document.getElementById('histClose66').onclick=()=>hb.classList.remove('open');hb.onclick=e=>{if(e.target===hb)hb.classList.remove('open')};document.getElementById('undo66').onclick=()=>hist[0]&&undo(hist[0]);renderHist();

// preserve current filters' own handlers but make sure the new handle behavior is refreshed.
for(const id of filterIds.filter(x=>x!=='searchRank')){const e=document.getElementById(id);if(!e)continue;const o=e.onchange;e.onchange=x=>{if(typeof o==='function')o.call(e,x);else renderRank();setTimeout(decorate,0)}}const sr=document.getElementById('searchRank');if(sr){const o=sr.oninput;sr.oninput=x=>{if(typeof o==='function')o.call(sr,x);else renderRank();setTimeout(decorate,0)}}
renderRank();const marker=document.getElementById('movie30BuildV29');if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 52
(() => {
  const BUILD='20260929b';
  const style=document.createElement('style');
  style.textContent=`
    .uns-card-v67{display:flex!important;flex-direction:column;gap:7px;cursor:default!important}
    .uns-main-v67{width:100%;border:0;background:transparent;color:inherit;text-align:left;padding:0;cursor:pointer}
    .uns-genres-v67{font-size:9px;line-height:1.35;color:#aeb7c4;margin-top:4px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
    .uns-genres-v67.empty{color:#d8b45c}
    .uns-actions-v67{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:1px}
    .uns-action-v67{border:1px solid var(--line);background:#0b0f14;color:#dbe3ec;border-radius:7px;padding:6px 5px;font-size:9.5px;font-weight:800}
    .uns-action-v67.score{border-color:#35513f;color:#a9e8bd;background:rgba(67,209,125,.06)}
  `;
  document.head.appendChild(style);

  const uniq=a=>[...new Set((a||[]).filter(Boolean))];
  function decorateUnratedV67(){
    document.querySelectorAll('#rankRoot .uns-card[data-uns]').forEach(old=>{
      if(old.dataset.v67==='1')return;
      const encoded=old.dataset.uns||'';
      let id='';try{id=decodeURIComponent(encoded)}catch(_){id=encoded}
      const f=filmById(id);if(!f)return;
      const scoreAction=old.onclick;
      const genres=uniq(state.genreOverrides?.[id]||[]);
      const wrap=document.createElement('div');
      wrap.className=old.className+' uns-card-v67';
      wrap.dataset.uns=encoded;wrap.dataset.v67='1';
      wrap.innerHTML=`<button type="button" class="uns-main-v67"><strong>${esc(displayTitle(f))}${f.source==='letterboxd'?'<span class="source-pill">LB</span>':''}</strong><div class="uns-genres-v67${genres.length?'':' empty'}">${genres.length?esc(genres.join(' · ')):'ジャンル未設定'}</div><small>${stars(filmStar(f))}${f.year?' · '+esc(f.year):''}</small></button><div class="uns-actions-v67"><button type="button" class="uns-action-v67" data-edit-v67="1">ジャンル編集</button><button type="button" class="uns-action-v67 score" data-score-v67="1">採点</button></div>`;
      old.replaceWith(wrap);
      const openEdit=()=>openSheet(id);
      wrap.querySelector('.uns-main-v67').onclick=openEdit;
      wrap.querySelector('[data-edit-v67]').onclick=openEdit;
      wrap.querySelector('[data-score-v67]').onclick=()=>{
        if(typeof scoreAction==='function')scoreAction.call(old);
        else openEdit();
      };
    });
  }

  const renderRankV67=renderRank;
  renderRank=function(...args){
    const out=renderRankV67(...args);
    decorateUnratedV67();
    return out;
  };
  decorateUnratedV67();
  const marker=document.getElementById('movie30BuildV29');if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 53
(() => {
  const BUILD='20261001a';
  const DAY=86400000;

  const style=document.createElement('style');
  style.textContent=`
    .lb-pending-panel{background:#0d1117;border:1px solid #5a4d2d;border-radius:13px;padding:10px;margin:12px 0}
    .lb-pending-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}
    .lb-pending-card{background:var(--panel2);border:1px solid var(--line);border-radius:9px;padding:7px;color:var(--text)}
    .lb-pending-card strong{display:block;font-size:11px}.lb-pending-card small{display:block;font-size:9px;color:var(--muted);margin-top:3px}
    .lb-pending-genres{font-size:9px;line-height:1.35;color:#aeb7c4;margin-top:4px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
    .lb-pending-genres.empty{color:#d8b45c}.lb-pending-actions{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:7px}
    .lb-pending-actions button{border:1px solid var(--line);background:#0b0f14;color:#dbe3ec;border-radius:7px;padding:6px 5px;font-size:9.5px;font-weight:800}
    .lb-pending-actions .score{border-color:#35513f;color:#a9e8bd;background:rgba(67,209,125,.06)}
    @media(max-width:560px){.lb-pending-grid{grid-template-columns:1fr}}
  `;
  document.head.appendChild(style);

  const uniq=a=>[...new Set((a||[]).filter(Boolean))];
  function isRecentUnrated(raw){
    const s=String(raw?.watchedDate||'').trim();
    if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;
    const t=Date.parse(s+'T00:00:00Z');
    return Number.isFinite(t) && Math.abs(Date.now()-t)<=14*DAY;
  }
  function tokyoDate(v){
    if(!v)return '';
    const d=new Date(v);if(Number.isNaN(d.getTime()))return '';
    try{return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(d)}catch(_){return d.toISOString().slice(0,10)}
  }
  function addPendingLetterboxd(meta){
    const now=Date.now(),id='custom-'+now+'-'+Math.random().toString(36).slice(2,6);
    const title=String(meta?.title||meta?.englishTitle||meta?.originalTitle||'').trim();
    if(!title)return null;
    const f={
      id,title,
      originalTitle:String(meta?.originalTitle||'').trim(),
      englishTitle:String(meta?.englishTitle||meta?.title||'').trim(),
      lbTitle:String(meta?.englishTitle||meta?.title||'').trim(),
      tmdbId:meta?.tmdbId||null,
      year:meta?.year?parseInt(meta.year,10)||meta.year:'',
      uri:meta?.link||meta?.uri||'',
      category:'Letterboxd',order:999999,star:0,oldScore:null,added:true,_seq:now,source:'letterboxd'
    };
    state.customFilms=state.customFilms||[];state.customFilms.push(f);
    state.genreOverrides=state.genreOverrides||{};if(!state.genreOverrides[id])state.genreOverrides[id]=[];
    state.mediaTypeOverrides=state.mediaTypeOverrides||{};state.mediaTypeOverrides[id]='movie';
    state.formatOverrides=state.formatOverrides||{};state.formatOverrides[id]='live';
    state.letterboxdMeta=state.letterboxdMeta||{};
    state.letterboxdMeta[id]={
      ...(state.letterboxdMeta[id]||{}),
      ...(meta?.publishedAt?{publishedAt:meta.publishedAt,addedDate:tokyoDate(meta.publishedAt),addedDateSource:'rss-first-seen'}:{}),
      ...(meta?.watchedDate?{reportedWatchedDate:meta.watchedDate}:{})
    };
    return f;
  }

  function pendingFilms(){
    return allFilms().filter(f=>f?.source==='letterboxd' && effectiveScore(f)==null && !(Number(filmStar(f))>=0.5));
  }
  function renderPendingPanel(){
    document.getElementById('lbPendingPanel68')?.remove();
    const root=document.getElementById('rankRoot');if(!root)return;
    const q=(document.getElementById('searchRank')?.value||'').trim();
    const arr=pendingFilms().filter(f=>!q||match(f,q)).sort((a,b)=>Number(b.year||0)-Number(a.year||0)||Number(b._seq||0)-Number(a._seq||0));
    if(!arr.length)return;
    const panel=document.createElement('div');panel.id='lbPendingPanel68';panel.className='lb-pending-panel';
    panel.innerHTML=`<div class="uns-head"><strong>未採点（Letterboxd ★未取得）</strong><small>${arr.length}本 · ★がRSSに出る前でも先に取り込み</small></div><div class="lb-pending-grid">${arr.map(f=>{const gs=uniq(state.genreOverrides?.[f.id]||[]);return `<div class="lb-pending-card" data-pid="${encodeURIComponent(f.id)}"><button type="button" style="width:100%;border:0;background:transparent;color:inherit;text-align:left;padding:0" data-open-pending="1"><strong>${esc(displayTitle(f))}<span class="source-pill">LB</span></strong><div class="lb-pending-genres${gs.length?'':' empty'}">${gs.length?esc(gs.join(' · ')):'ジャンル未設定'}</div><small>${esc(f.year||'')} · ★未設定</small></button><div class="lb-pending-actions"><button type="button" data-open-pending="1">ジャンル編集</button><button type="button" class="score" data-open-pending="1">★・点数設定</button></div></div>`}).join('')}</div>`;
    root.prepend(panel);
    panel.querySelectorAll('[data-open-pending]').forEach(b=>b.onclick=()=>{const card=b.closest('[data-pid]');if(card)openSheet(decodeURIComponent(card.dataset.pid));});
  }
  const renderRank68=renderRank;
  renderRank=function(...args){const out=renderRank68(...args);renderPendingPanel();return out;};

  syncLetterboxd=async function(silent=false){
    const st=getLbSettings(),username=(document.getElementById('lbUsername')?.value||st.username||'gjbkic').trim();
    if(!username)return false;
    saveLbSettings({username,auto:document.getElementById('lbAutoSync')?.checked??st.auto});
    if(!silent)setLbStatus('Letterboxdを確認中…');
    try{
      const xml=await fetchLbRss(username),items=parseLbRss(xml);
      let added=0,updated=0,pending=0,skipped=0,titlesUpdated=0;const seen=new Set();
      for(const raw of items){
        const sig=(raw.tmdbId||normKey(raw.title)+raw.year);if(seen.has(sig))continue;seen.add(sig);
        const rating=parseFloat(raw.rating),hasRating=Number.isFinite(rating)&&rating>=0.5;
        let existing=findExistingFilm(raw);
        if(existing){
          if(hasRating&&filmStar(existing)!==rating){state.starOverrides[existing.id]=rating;updated++;}
          if(raw.tmdbId&&!titleInfo(existing).tmdbId){
            state.titleOverrides[existing.id]={...(state.titleOverrides[existing.id]||{}),tmdbId:Number(raw.tmdbId)};
            titlesUpdated++;
          }
          continue;
        }
        let meta=await enrichFromTmdb({...raw,tmdbId:raw.tmdbId?Number(raw.tmdbId):null,englishTitle:raw.title});
        if(hasRating){meta.rating=rating;addLbFilm(meta);added++;continue;}
        if(isRecentUnrated(raw)){addPendingLetterboxd(meta);pending++;}
        else skipped++;
      }
      if(added||pending||updated||titlesUpdated){save();render();}
      const bits=[`新規 ${added}本`];if(pending)bits.push(`★未取得 ${pending}本を未採点へ`);if(updated)bits.push(`★更新 ${updated}本`);if(skipped)bits.push(`古い未評価 ${skipped}件は保留`);
      const source=window.__movie30LbFetchSource;
      if(source==='cached')setLbStatus('最新RSSを取得できず、保存済みRSSを反映：'+bits.join('／'));
      else if(source==='fresh-rss2json')setLbStatus('星評価のみ確認。お気に入り・レビューの取得は未完了です。'+bits.join('／'));
      else setLbStatus('同期完了：'+bits.join('／'),'ok');
      return true;
    }catch(e){if(e.name!=='AbortError')setLbStatus('自動同期できませんでした：'+e.message+'。ratings.csvの読み込みは利用できます。','bad');return false;}
  };

  // app-boot schedules the single automatic refresh after storage recovery.

  renderRank();
  const marker=document.getElementById('movie30BuildV29');if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 54
(() => {
  // v69: restore verified/manual Letterboxd refresh after v68 accidentally bypassed it.
  // Keep v68 behavior that imports recent RSS items without stars as pending/unrated.
  const BUILD='20261003a';
  const GH_OWNER='gjbkic', GH_REPO='movie-ratings', GH_BRANCH='main';
  const GH_TOKEN_KEY='movie30_gpt_sync_token_v1';
  const TRIGGER_PATH='letterboxd-sync-trigger.txt';
  const RESULT_PATH='letterboxd-sync-result.json';
  const RSS_PATH='letterboxd-gjbkic.xml';
  const DAY=86400000;
  const cachedSyncV68=syncLetterboxd;
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));

  function ghToken(){
    try{return localStorage.getItem('movie30_github_sync_token_v1')||localStorage.getItem(GH_TOKEN_KEY)||''}
    catch(_){return ''}
  }
  function decodeB64Utf8(b64){
    const bin=atob(String(b64||'').replace(/\s/g,'')),bytes=new Uint8Array(bin.length);
    for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }
  function encodeB64Utf8(text){
    const bytes=new TextEncoder().encode(String(text||''));let bin='';
    for(let i=0;i<bytes.length;i+=0x8000)bin+=String.fromCharCode(...bytes.subarray(i,i+0x8000));
    return btoa(bin);
  }
  async function gh(path,opt={},timeoutMs=15000){
    const token=ghToken();if(!token)throw new Error('GitHub同期トークンがありません');
    const {response:r,text}=await window.Movie30LbTransport.read(`https://api.github.com/repos/${GH_OWNER}/${GH_REPO}/contents/${path}?t=${Date.now()}`,{
      ...opt,cache:'no-store',headers:{
        Accept:'application/vnd.github+json',Authorization:`Bearer ${token}`,'X-GitHub-Api-Version':'2022-11-28',...(opt.headers||{})
      }
    },timeoutMs);
    if(!r.ok){let msg=`GitHub HTTP ${r.status}`;try{const j=JSON.parse(text);if(j?.message)msg+=': '+j.message}catch(_){}throw new Error(msg)}
    return JSON.parse(text);
  }
  async function ghText(path,timeoutMs){
    let j;
    try{j=await gh(path,{},timeoutMs)}
    catch(error){
      // Polls already retry. Only repeat transient reads, never an ambiguous write.
      if(path===RESULT_PATH||error.name!=='TypeError')throw error;
      await sleep(350);
      j=await gh(path,{},timeoutMs);
    }
    return {text:decodeB64Utf8(j.content||''),sha:j.sha||''};
  }
  async function putTrigger(value){
    let cur=await ghText(TRIGGER_PATH);
    const url=`https://api.github.com/repos/${GH_OWNER}/${GH_REPO}/contents/${TRIGGER_PATH}`;
    let body={message:'Trigger Letterboxd RSS refresh',content:encodeB64Utf8(value+'\n'),branch:GH_BRANCH,sha:cur.sha};
    const send=async()=>{
      const {response:r,text}=await window.Movie30LbTransport.read(url,{method:'PUT',cache:'no-store',headers:{Accept:'application/vnd.github+json',Authorization:`Bearer ${ghToken()}`,'X-GitHub-Api-Version':'2022-11-28','Content-Type':'application/json'},body:JSON.stringify(body)});
      if(!r.ok){let msg=`GitHub HTTP ${r.status}`;try{const j=JSON.parse(text);if(j?.message)msg+=': '+j.message}catch(_){}throw new Error(msg)}
    };
    try{await send()}catch(error){
      if(error?.name==='TimeoutError')throw error;
      cur=await ghText(TRIGGER_PATH);
      if(cur.text.trim()===value)return;
      if(cur.sha!==body.sha||error?.name!=='TypeError')throw error;
      await send();
    }
  }
  async function serverFetchRss(){
    const trigger=`movie30-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
    await putTrigger(trigger);
    const started=Date.now();let result=null,readFailures=0;
    while(Date.now()-started<70000){
      await sleep(Math.min(2200,Math.max(0,70000-(Date.now()-started))));
      const remaining=70000-(Date.now()-started);if(remaining<=0)break;
      try{
        const r=JSON.parse((await ghText(RESULT_PATH,Math.min(6000,remaining))).text);
        readFailures=0;
        if(r?.trigger===trigger){result=r;break}
      }catch(error){
        if(++readFailures>=3||/GitHub HTTP (401|403|429)/.test(error.message)||navigator.onLine===false)throw error;
      }
    }
    if(!result)throw new Error('サーバー側のLetterboxd確認が70秒以内に完了しませんでした');
    if(result.status!=='ok')throw new Error(result.error||'サーバー側でLetterboxd RSSを取得できませんでした');
    const xml=(await ghText(RSS_PATH)).text;
    if(!/<(?:rss|item)[\s>]/i.test(xml))throw new Error('取得したRSSが不正です');
    return {xml,result};
  }
  async function browserFetchFresh(username){
    const url=`https://letterboxd.com/${encodeURIComponent(username)}/rss/?movie30=${Date.now()}`;
    const targets=[url,'https://api.allorigins.win/raw?url='+encodeURIComponent(url),'https://corsproxy.io/?url='+encodeURIComponent(url),'https://api.codetabs.com/v1/proxy?quest='+encodeURIComponent(url)];
    // Keep the four fresh sources in order, but do not spend a minute on stalled reads.
    const attemptTimeoutMs=5000;
    let errs=[],timedOut=false;
    for(const target of targets){
      try{const {response:r,text:t}=await window.Movie30LbTransport.read(target,{cache:'no-store',headers:{Accept:'application/rss+xml,application/xml,text/xml,text/plain,*/*'}},attemptTimeoutMs);if(!r.ok)throw new Error('HTTP '+r.status);if(!/<(?:rss|item)[\s>]/i.test(t))throw new Error('RSS形式ではありません');return {xml:t,source:'直接確認'}}catch(e){timedOut=timedOut||e?.name==='TimeoutError';errs.push(e?.message||String(e))}
    }
    if(!timedOut&&String(username).toLowerCase()==='gjbkic'){
      for(const backup of ['./letterboxd-gjbkic.xml','https://raw.githubusercontent.com/gjbkic/movie-ratings/main/letterboxd-gjbkic.xml']){
        try{
          const {response:r,text:t}=await window.Movie30LbTransport.read(backup+'?v='+Date.now(),{cache:'no-store'},4000);
          if(r.ok&&/<(?:rss|item)[\s>]/i.test(t))return {xml:t,source:'保存済みRSS'};
          errs.push('保存済みRSS HTTP '+r.status);
        }catch(error){errs.push('保存済みRSS '+error.message)}
      }
    }
    throw new Error('Letterboxd RSSを取得できませんでした'+(errs.length?' ('+errs.join(' / ')+')':''));
  }
  function isRecentUnrated(raw){
    const s=String(raw?.watchedDate||'').trim();if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;
    const t=Date.parse(s+'T00:00:00Z');return Number.isFinite(t)&&Math.abs(Date.now()-t)<=14*DAY;
  }
  function tokyoDate(v){
    if(!v)return '';const d=new Date(v);if(Number.isNaN(d.getTime()))return '';
    try{return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(d)}catch(_){return d.toISOString().slice(0,10)}
  }
  function addPending(meta){
    const now=Date.now(),id='custom-'+now+'-'+Math.random().toString(36).slice(2,6),title=String(meta?.title||meta?.englishTitle||meta?.originalTitle||'').trim();if(!title)return null;
    const f={id,title,originalTitle:String(meta?.originalTitle||'').trim(),englishTitle:String(meta?.englishTitle||meta?.title||'').trim(),lbTitle:String(meta?.englishTitle||meta?.title||'').trim(),tmdbId:meta?.tmdbId||null,year:meta?.year?parseInt(meta.year,10)||meta.year:'',uri:meta?.link||meta?.uri||'',category:'Letterboxd',order:999999,star:0,oldScore:null,added:true,_seq:now,source:'letterboxd'};
    state.customFilms=state.customFilms||[];state.customFilms.push(f);
    state.genreOverrides=state.genreOverrides||{};state.genreOverrides[id]=state.genreOverrides[id]||[];
    state.mediaTypeOverrides=state.mediaTypeOverrides||{};state.mediaTypeOverrides[id]='movie';
    state.formatOverrides=state.formatOverrides||{};state.formatOverrides[id]='live';
    state.letterboxdMeta=state.letterboxdMeta||{};state.letterboxdMeta[id]={...(state.letterboxdMeta[id]||{}),...(meta?.publishedAt?{publishedAt:meta.publishedAt,addedDate:tokyoDate(meta.publishedAt),addedDateSource:'rss-first-seen'}:{}),...(meta?.watchedDate?{reportedWatchedDate:meta.watchedDate}:{})};
    return f;
  }
  async function applyFreshRss(xml,observedAt){
    const items=parseLbRss(xml,observedAt);let ratedAdded=0,pendingAdded=0,updated=0,skipped=0;const seen=new Set();
    let titlesUpdated=false;
    for(const raw of items){
      const sig=(raw.tmdbId||normKey(raw.title)+raw.year);if(seen.has(sig))continue;seen.add(sig);
      const rating=parseFloat(raw.rating),hasRating=Number.isFinite(rating)&&rating>=0.5;
      let existing=findExistingFilm(raw);
      if(existing){
        if(hasRating&&filmStar(existing)!==rating){state.starOverrides[existing.id]=rating;updated++}
        if(raw.tmdbId&&!titleInfo(existing).tmdbId){
          state.titleOverrides[existing.id]={...(state.titleOverrides[existing.id]||{}),tmdbId:Number(raw.tmdbId)};
          titlesUpdated=true;
        }
        continue;
      }
      if(!hasRating&&!isRecentUnrated(raw)){skipped++;continue;}
      const meta=await enrichFromTmdb({...raw,tmdbId:raw.tmdbId?Number(raw.tmdbId):null,englishTitle:raw.title});
      if(hasRating){meta.rating=rating;if(addLbFilm(meta))ratedAdded++;continue}
      if(addPending(meta))pendingAdded++;
    }
    if(ratedAdded||pendingAdded||updated||titlesUpdated){save();render();}
    return {items,ratedAdded,pendingAdded,totalAdded:ratedAdded+pendingAdded,updated,skipped};
  }

  syncLetterboxd=async function(silent=false){
    if(silent)return cachedSyncV68(true);
    const st=getLbSettings(),username=(document.getElementById('lbUsername')?.value||st.username||'gjbkic').trim();if(!username)return false;
    saveLbSettings({username,auto:document.getElementById('lbAutoSync')?.checked??st.auto});
    const btn=document.getElementById('syncLetterboxd'),old=btn?.textContent||'今すぐ同期';if(btn){btn.disabled=true;btn.textContent='実取得中…'}
    try{
      let xml='',verified=null,source='';
      window.__movie30LbServerErrorV69='';
      if(username.toLowerCase()==='gjbkic'&&ghToken()){
        setLbStatus('GitHubサーバーからLetterboxdを実取得しています…（通常10〜30秒）');
        try{const z=await serverFetchRss();xml=z.xml;verified=z.result;source='GitHub実取得'}catch(serverErr){
          setLbStatus('サーバー確認に失敗したためLetterboxdへ直接確認中…');({xml,source}=await browserFetchFresh(username));window.__movie30LbServerErrorV69=serverErr?.message||String(serverErr);
        }
      }else{
        setLbStatus('Letterboxd RSSを直接確認中…');({xml,source}=await browserFetchFresh(username));
      }
      setLbStatus('Letterboxd RSSを取得しました。作品を照合・反映しています…');
      const z=await applyFreshRss(xml,Date.parse(verified?.fetchedAt)),latest=z.items[0]||{},count=verified?.itemCount??z.items.length,latestTitle=verified?.latestTitle||latest.title||'',latestDate=verified?.latestWatchedDate||latest.watchedDate||'';
      let msg=(source==='保存済みRSS'?'Letterboxdの最新版は取得できませんでした。保存済みRSSを反映：新規 ':'同期完了：新規 ')+z.totalAdded+'本';
      if(z.totalAdded)msg+=`（採点済み ${z.ratedAdded}／未採点 ${z.pendingAdded}）`;
      if(z.updated)msg+=`／★更新 ${z.updated}本`;
      if(z.skipped)msg+=`／古い未評価 ${z.skipped}件は保留`;
      msg+=` · ${source}でRSS ${count}件を確認`;
      if(latestTitle)msg+=` · 最新「${latestTitle}」${latestDate?` (${latestDate})`:''}`;
      if(source==='直接確認'&&window.__movie30LbServerErrorV69)msg+=` · GitHub確認失敗: ${window.__movie30LbServerErrorV69}`;
      setLbStatus(msg,source==='GitHub実取得'?'ok':'');return true;
    }catch(e){
      const server=window.__movie30LbServerErrorV69;
      window.Movie30Health?.mark('lb-failed',e);
      setLbStatus('同期できませんでした：'+(server?'GitHub確認 '+server+' ／ ':'')+(e?.message||String(e)),'bad');return false;
    }
    finally{if(btn){btn.disabled=false;btn.textContent=old}}
  };
  const btn=document.getElementById('syncLetterboxd');if(btn)btn.onclick=()=>syncLetterboxd(false);
  const marker=document.getElementById('movie30BuildV29');if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 55
(() => {
  // v70: Letterboxd sync is starred-items only again.
  // Manual sync still performs a fresh server-side RSS fetch via v69.
  const BUILD='20261003b';
  const parseLbRssV69=parseLbRss;
  parseLbRss=function(xml){
    return parseLbRssV69(xml).filter(x=>{
      const r=parseFloat(x?.rating);
      return Number.isFinite(r)&&r>=0.5;
    });
  };

  // Clarify the restored rule in the UI.
  const btn=document.getElementById('syncLetterboxd');
  const panel=btn?.closest('.panel');
  if(panel){
    const tip=panel.querySelector('.tip');
    if(tip)tip.textContent='「今すぐ同期」でLetterboxdを実際に確認します。★を付けた作品だけ同期し、★なし作品は取り込みません。GitHub同期トークン設定済みならサーバー側でRSSを取り直します。';
  }

  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 56
(() => {
  // v71: one-time repair for the Tales of the Bizarre logging shift caused by
  // the skipped-special sequence in October 2026.
  const BUILD='20261008a';
  const tmdbOf=f=>String((state.titleOverrides?.[f?.id]?.tmdbId ?? f?.tmdbId ?? ''));
  const byTmdb=id=>allFilms().find(f=>tmdbOf(f)===String(id));

  const a=byTmdb(1308067); // 2024 Summer (stale mislogged entry)
  const b=byTmdb(1203652); // 2023 Fall
  const c=byTmdb(1142085); // 2023 Summer
  const d=byTmdb(1048225); // 2022 Fall
  const e=byTmdb(989763);  // 2022 Summer
  const f=byTmdb(845788);  // 2021 Summer

  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD;
  if(!a||!b||!c||!d||!e||!f)return;

  const score=id=>Object.prototype.hasOwnProperty.call(state.exactScores||{},id)
    ? Number(state.exactScores[id]) : null;

  // Only migrate the exact known broken state. This makes the patch idempotent
  // and prevents touching later manual edits.
  const broken =
    score(a.id)===77 &&
    score(b.id)===73 &&
    score(c.id)===76 &&
    score(d.id)===80 &&
    score(e.id)===85 &&
    score(f.id)==null;
  if(!broken)return;

  const clone=v=>JSON.parse(JSON.stringify(v));
  const genres={
    a:clone(state.genreOverrides?.[a.id]||[]),
    b:clone(state.genreOverrides?.[b.id]||[]),
    c:clone(state.genreOverrides?.[c.id]||[]),
    d:clone(state.genreOverrides?.[d.id]||[]),
    e:clone(state.genreOverrides?.[e.id]||[])
  };
  const mapping={
    [a.id]:b.id,
    [b.id]:c.id,
    [c.id]:d.id,
    [d.id]:e.id,
    [e.id]:f.id
  };

  // Move saved same-score positions together with the score.
  const nextRank={};
  for(const [k,list] of Object.entries(state.rankOrder||{})){
    const seen=new Set();
    nextRank[k]=(list||[]).map(id=>mapping[id]||id).filter(id=>{
      if(id===a.id||seen.has(id))return false;
      seen.add(id);return true;
    });
  }
  state.rankOrder=nextRank;

  for(const id of [a.id,b.id,c.id,d.id,e.id,f.id]){
    delete state.exactScores?.[id];
    delete state.starOverrides?.[id];
    delete state.assignments?.[id];
  }

  const setScore=(film,sc,star)=>{
    state.exactScores=state.exactScores||{};
    state.starOverrides=state.starOverrides||{};
    state.exactScores[film.id]=sc;
    state.starOverrides[film.id]=star;
    film.star=star;
  };
  setScore(b,77,2.5);
  setScore(c,73,2);
  setScore(d,76,2);
  setScore(e,80,2.5);
  setScore(f,85,3.5);

  state.genreOverrides=state.genreOverrides||{};
  state.genreOverrides[b.id]=genres.a;
  state.genreOverrides[c.id]=genres.b;
  state.genreOverrides[d.id]=genres.c;
  state.genreOverrides[e.id]=genres.d;
  state.genreOverrides[f.id]=genres.e;
  delete state.genreOverrides[a.id];

  state.mediaTypeOverrides=state.mediaTypeOverrides||{};
  state.formatOverrides=state.formatOverrides||{};
  for(const x of [b,c,d,e,f]){
    state.mediaTypeOverrides[x.id]='drama';
    state.formatOverrides[x.id]='live';
  }

  // 2024 Summer was the stale Letterboxd item that has now been deleted/
  // corrected on Letterboxd. Remove that stale app entry entirely.
  state.customFilms=(state.customFilms||[]).filter(x=>x.id!==a.id);
  for(const key of [
    'assignments','starOverrides','exactScores','titleOverrides','categoryOverrides',
    'mediaTypeOverrides','genreOverrides','originOverrides','formatOverrides',
    'runtimeOverrides','letterboxdMeta'
  ]){
    if(state[key])delete state[key][a.id];
  }
  for(const k of Object.keys(state.rankOrder||{})){
    state.rankOrder[k]=(state.rankOrder[k]||[]).filter(id=>id!==a.id);
  }

  save();
  render();
  try{toast('世にも奇妙な物語のズレを修正しました')}catch(_){}
})();
;
// Feature module 57
(() => {
  // v72: audited display-title normalization across the current 711-item library.
  // Title-only patch: scores, rankings, stars, genres, media/origin/format and runtimes are untouched.
  const BUILD="20261008b";
  const FIXES=[["custom-1789385859985-uylk","Miss Americana","ミス・アメリカーナ"],["custom-1789385860088-xif1","The Guilty","THE GUILTY/ギルティ"],["custom-1789385860147-fi90","Snowpiercer","スノーピアサー"],["custom-1789385860247-k5ps","10 Things I Hate About You","恋のからさわぎ"],["custom-1789385860341-pd09","Funny Games","ファニーゲーム"],["custom-1789385860389-93a2","The Invitation","インビテーション"],["custom-1789385860920-hsho","Cinderella","シンデレラ"],["custom-1789385861007-nhdf","Lilo & Stitch","リロ＆スティッチ"],["custom-1789385861101-oomm","ドラえもん のび太の魔界大冒険","映画ドラえもん のび太の魔界大冒険"],["custom-1790185843981-dk0y","Saw II","ソウ2"],["custom-1790185844045-qhut","Aladdin","アラジン"],["custom-1790185844080-jquu","Strange Days","ストレンジ・デイズ／1999年12月31日"],["custom-1790322756823-bi61","JoJo's Bizarre Adventure: Stone Ocean","ジョジョの奇妙な冒険 ストーンオーシャン"],["custom-1790322757185-u25f","JoJo's Bizarre Adventure: Stardust Crusaders","ジョジョの奇妙な冒険 スターダストクルセイダース"],["custom-1790322757548-hd0x","JoJo's Bizarre Adventure: Golden Wind","ジョジョの奇妙な冒険 黄金の風"],["custom-1790322757929-0kod","JoJo's Bizarre Adventure: Diamond is Unbreakable","ジョジョの奇妙な冒険 ダイヤモンドは砕けない"],["custom-1790322763462-yaoz","池袋ウエストゲートパークスープの回","池袋ウエストゲートパーク スープの回"],["custom-1790508958909-q6d6","Attack on Titan The Final Chapters: Special 1","進撃の巨人 The Final Season 完結編（前編）"],["custom-1790508959270-dbu3","Attack on Titan The Final Chapters: Special 2","進撃の巨人 The Final Season 完結編（後編）"],["custom-1790924446793-9ts4","The Fly","ザ・フライ"],["custom-1790960881562-cn74","Mishima: A Life in Four Chapters","MISHIMA"],["custom-1791018448490-bpdn","Heidi: Girl of the Alps","アルプスの少女ハイジ"],["custom-1791113241748-xivg","Demon Slayer: Kimetsu no Yaiba","鬼滅の刃"],["custom-1791139748091-0goj","JUJUTSU KAISEN","呪術廻戦"],["custom-1791392809782-lca8","Zootopia+","ズートピア＋"],["custom-1791392810098-rjyg","Shrek","シュレック"],["lb-0-hTha","パラサイト","パラサイト 半地下の家族"],["lb-10-kSz4","アクロス・ザ・スパイダーバース","スパイダーマン：アクロス・ザ・スパイダーバース"],["lb-104-4n0g","ジュラシックワールド","ジュラシック・ワールド"],["lb-105-2bfk","パイレーツ・オブ・カリビアン2","パイレーツ・オブ・カリビアン／デッドマンズ・チェスト"],["lb-109-28wi","ナイトミュージアム","ナイト ミュージアム"],["lb-110-2aGu","パイレーツ・オブ・カリビアン3","パイレーツ・オブ・カリビアン／ワールド・エンド"],["lb-119-25zS","バトルロワイヤル","バトル・ロワイアル"],["lb-12-728","フォレストガンプ","フォレスト・ガンプ／一期一会"],["lb-128-nyLU","鬼滅の刃無限列車編","劇場版「鬼滅の刃」無限列車編"],["lb-132-aPvy","ローグワン","ローグ・ワン／スター・ウォーズ・ストーリー"],["lb-134-aPvo","アナと雪の女王 2","アナと雪の女王2"],["lb-140-27Wk","カラテ キッド","ベスト・キッド"],["lb-143-15HA","カラテ キッド","ベスト・キッド"],["lb-147-1WYO","リトルマーメイド","リトル・マーメイド"],["lb-149-AF4","借り物ぐらしのアリエッティ","借りぐらしのアリエッティ"],["lb-15-6hQu","ゴーンガール","ゴーン・ガール"],["lb-151-uvFS","呪術廻戦0","劇場版 呪術廻戦 0"],["lb-152-89tc","ペングインズ","ペンギンズ FROM マダガスカル ザ・ムービー"],["lb-156-ffTY","メアリと魔女","メアリと魔女の花"],["lb-160-2b8e","バックトゥザ・フューチャー 1","バック・トゥ・ザ・フューチャー"],["lb-163-2aYI","バックトゥザ・フューチャー2","バック・トゥ・ザ・フューチャー PART2"],["lb-165-29F6","ホームアローン2","ホーム・アローン2"],["lb-170-fz9w","ミニオンズフィーバー","ミニオンズ フィーバー"],["lb-171-2b0k","バッドマン ダークナイト","ダークナイト"],["lb-173-oCkK","グラス・オニオン","ナイブズ・アウト: グラス・オニオン"],["lb-174-29VI","レクイエムフォーアドリーム","レクイエム・フォー・ドリーム"],["lb-18-2ahY","グッドウィルハンティング","グッド・ウィル・ハンティング／旅立ち"],["lb-182-dR3i","ウィンドリバー","ウインド・リバー"],["lb-187-y2b8","ワンピースフィルムレッド","ONE PIECE FILM RED"],["lb-188-1BWM","時計仕掛けの摩天楼","名探偵コナン 時計じかけの摩天楼"],["lb-189-1BSK","14番目の標的","名探偵コナン 14番目の標的（ターゲット）"],["lb-190-1oLc","世紀末の魔術師","名探偵コナン 世紀末の魔術師"],["lb-191-1D56","瞳の中の暗殺者","名探偵コナン 瞳の中の暗殺者"],["lb-192-1hUc","コナン 天国へのカウントダウン","名探偵コナン 天国へのカウントダウン"],["lb-193-1tqo","コナン ベイカー街の亡霊","名探偵コナン ベイカー街（ストリート）の亡霊"],["lb-194-14eC","銀翼の奇術師","名探偵コナン 銀翼の奇術師（マジシャン）"],["lb-195-14ei","探偵たちの鎮魂歌","名探偵コナン 探偵たちの鎮魂歌（レクイエム）"],["lb-196-14dY","戦慄の楽譜","名探偵コナン 戦慄の楽譜（フルスコア）"],["lb-197-1oRu","漆黒の追跡者","名探偵コナン 漆黒の追跡者（チェイサー）"],["lb-198-42Mo","11人目のストライカー","名探偵コナン 11人目のストライカー"],["lb-199-6Kya","コナン 絶海の探偵","名探偵コナン 絶海の探偵（プライベート・アイ）"],["lb-20-9vEe","アベンジャーズ/インフィニティ・ウォー","アベンジャーズ／インフィニティ・ウォー"],["lb-200-7BEA","コナン 異次元の狙撃手","名探偵コナン 異次元の狙撃手（スナイパー）"],["lb-201-aeu4","業火の向日葵","名探偵コナン 業火の向日葵"],["lb-202-d1km","コナン 純黒の悪夢","名探偵コナン 純黒の悪夢（ナイトメア）"],["lb-203-fyxW","コナン から紅の恋歌","名探偵コナン から紅の恋歌（ラブレター）"],["lb-204-hLIM","コナン ゼロの執行人","名探偵コナン ゼロの執行人"],["lb-205-1UlA","ニューシネマパラダイス","ニュー・シネマ・パラダイス"],["lb-212-acjI","グレイテストショーマン","グレイテスト・ショーマン"],["lb-214-2aoA","実写メリーポピンズ","メリー・ポピンズ"],["lb-220-Cgri","ハイキュー","劇場版ハイキュー!! ゴミ捨て場の決戦"],["lb-221-7VEK","スタンド・バイ・ミー ドラえもん","STAND BY ME ドラえもん"],["lb-222-hSNY","ドラえもん 宝島","映画ドラえもん のび太の宝島"],["lb-223-rkrO","スタンド・バイ・ミードラえもん2","STAND BY ME ドラえもん 2"],["lb-230-43d0","麒麟の翼","麒麟の翼 ～劇場版・新参者～"],["lb-234-2qRS","トリック霊能力者バトルロワイヤル","劇場版TRICK 霊能力者バトルロワイヤル"],["lb-235-8JWk","トリックラストステージ","トリック劇場版 ラストステージ"],["lb-239-kidw","マスカレードホテル","マスカレード・ホテル"],["lb-240-ki8w","キングダム1","キングダム"],["lb-242-kif8","コンフィデンスマンJPロマンス編","コンフィデンスマンJP ロマンス編"],["lb-243-orTE","コンフィデンスマンJPプリンセス編","コンフィデンスマンJP プリンセス編"],["lb-247-1L2a","デスノート1","DEATH NOTE デスノート"],["lb-248-1KJs","デスノート2","DEATH NOTE デスノート the Last name"],["lb-25-17ue","ソーシャルネットワーク","ソーシャル・ネットワーク"],["lb-265-fdo","ミッション8ミニッツ","ミッション：8ミニッツ"],["lb-274-1XZ4","ホームアローン3","ホーム・アローン3"],["lb-277-eOCm","ゲットアウト","ゲット・アウト"],["lb-28-4KHC","インサイドヘッド","インサイド・ヘッド"],["lb-281-2a3i","ダビンチコード","ダ・ヴィンチ・コード"],["lb-292-1S3E","スラムドッグミリオネア","スラムドッグ＄ミリオネア"],["lb-293-99fw","グランドイリュージョン2","グランド・イリュージョン 見破られたトリック"],["lb-294-2Bsu","グランドイリュージョン","グランド・イリュージョン"],["lb-302-2E2E","アバターウェイ・オブ・ウォーター","アバター：ウェイ・オブ・ウォーター"],["lb-304-27M0","バタフライエフェクト","バタフライ・エフェクト"],["lb-305-RKla","コナン 隻眼の残像","名探偵コナン 隻眼の残像（フラッシュバック）"],["lb-307-eSjI","ライオンキング","ライオン・キング"],["lb-31-2uds","ハンガーゲーム","ハンガー・ゲーム"],["lb-310-azpY","スパイダーマン:スパイダーバース","スパイダーマン：スパイダーバース"],["lb-313-29eY","博士の異常な愛情","博士の異常な愛情 または私は如何にして心配するのを止めて水爆を愛するようになったか"],["lb-315-g32A","20年目の告白私が犯人です","22年目の告白－私が殺人犯です－"],["lb-317-7FPC","ファンタスティックビースト 1","ファンタスティック・ビーストと魔法使いの旅"],["lb-320-28r8","ミシシッピバーニング","ミシシッピー・バーニング"],["lb-324-3qi6","アベンジャーズ/エイジ・オブ・ウルトロン","アベンジャーズ／エイジ・オブ・ウルトロン"],["lb-326-4hka","ハンガーゲーム FINAL:レジスタンス","ハンガー・ゲーム FINAL：レジスタンス"],["lb-328-DAQ","ライアーゲーム ファイナルステージ","ライアーゲーム ザ・ファイナルステージ"],["lb-33-29Qy","アズカバンの囚人","ハリー・ポッターとアズカバンの囚人"],["lb-338-a9lm","シンゴジラ","シン・ゴジラ"],["lb-344-5YPM","メイズランナー","メイズ・ランナー"],["lb-35-29QS","ハリーポッターと賢者の石","ハリー・ポッターと賢者の石"],["lb-352-14eM","迷宮の十字路","名探偵コナン 迷宮の十字路（クロスロード）"],["lb-353-Sw0","ブラックスワン","ブラック・スワン"],["lb-356-28dK","ウェストサイドストーリー","ウエスト・サイド物語"],["lb-358-6uNS","ドラえもんひみつ道具博物館","映画ドラえもん のび太のひみつ道具博物館（ミュージアム）"],["lb-359-gxWo","ドラえもん 南極カチコチ大冒険","映画ドラえもん のび太の南極カチコチ大冒険"],["lb-360-v2Wi","マスカレードナイト","マスカレード・ナイト"],["lb-364-fpxe","チアダン","チア☆ダン～女子高生がチアダンスで全米制覇しちゃったホントの話～"],["lb-365-GZY","ゼログラビティ","ゼロ・グラビティ"],["lb-37-72s","スターウォーズ4","スター・ウォーズ エピソード4／新たなる希望"],["lb-381-1alk","007 カジノ・ロワイヤル","007／カジノ・ロワイヤル"],["lb-384-1UhS","shall we ダンス?","Shall we ダンス?"],["lb-390-pUfA","DUNE/デューン 砂の惑星 PART2","デューン 砂の惑星PART2"],["lb-394-2b5O","ロード・オブ・ザ・リング旅の仲間","ロード・オブ・ザ・リング"],["lb-40-aboM","スパイダーマン/ホームカミング","スパイダーマン：ホームカミング"],["lb-401-9vE4","アベンジャーズ/エンドゲーム","アベンジャーズ／エンドゲーム"],["lb-403-uAKS","ウェイクアップデッドマン","ナイブズ・アウト: ウェイク・アップ・デッドマン"],["lb-406-29qA","トイストーリー","トイ・ストーリー"],["lb-407-fegG","スパイダーマン/ファー・フロム・ホーム","スパイダーマン：ファー・フロム・ホーム"],["lb-409-2aIg","バッドマン ビギンズ","バットマン ビギンズ"],["lb-410-29Qe","不死鳥の騎士団","ハリー・ポッターと不死鳥の騎士団"],["lb-418-2a1w","インディペンデンスデイ","インデペンデンス・デイ"],["lb-419-14FI","ウィンターズ ボーン","ウィンターズ・ボーン"],["lb-420-CFrC","インサイドヘッド2","インサイド・ヘッド2"],["lb-425-zu4c","ゴジラマイナスワン","ゴジラ-1.0"],["lb-426-pEeQ","プロジェクトヘイルメアリー","プロジェクト・ヘイル・メアリー"],["lb-428-2aTS","バックトゥザ・フューチャー3","バック・トゥ・ザ・フューチャー PART3"],["lb-430-26uk","ダークシティ","ダーク・シティ"],["lb-437-O1GQ","鬼滅の刃 無限列車編 猗窩座再来","劇場版「鬼滅の刃」無限城編 第一章 猗窩座再来"],["lb-440-iAFu","カメラを止めるな","カメラを止めるな！"],["lb-441-27EA","天使にラブソングを","天使にラブ・ソングを…"],["lb-444-DCs0","コナン 黒鉄のサブマリン","名探偵コナン 黒鉄の魚影（サブマリン）"],["lb-446-bIPo","殺せんせー 前編","暗殺教室"],["lb-447-cdWU","殺せんせー 後編","暗殺教室～卒業編～"],["lb-45-29VS","キャッチミーイフユーキャン","キャッチ・ミー・イフ・ユー・キャン"],["lb-453-2DF6","モンスターホテル","モンスター・ホテル"],["lb-454-edAy","シュガーラッシュオンライン","シュガー・ラッシュ：オンライン"],["lb-455-Ro","トータル・リコール(新)","トータル・リコール"],["lb-46-29Fg","ホームアローン 1","ホーム・アローン"],["lb-466-1Ub6","ミステリートレイン","ミステリー・トレイン"],["lb-468-1GRM","新世紀エヴァンゲリオン Air/まごころを君に","新世紀エヴァンゲリオン劇場版 Air／まごころを、君に"],["lb-47-2aA2","ジュラシックパーク","ジュラシック・パーク"],["lb-48-27Vw","スターウォーズ5","スター・ウォーズ エピソード5／帝国の逆襲"],["lb-486-b8wK","ブレードランナー2049","ブレードランナー 2049"],["lb-49-27US","スターウォーズ3","スター・ウォーズ エピソード3／シスの復讐"],["lb-502-oEGS","コナン 緋色の弾丸","名探偵コナン 緋色の弾丸"],["lb-503-14es","水平線上の陰謀","名探偵コナン 水平線上の陰謀（ストラテジー）"],["lb-504-3mD0","天空の難破船","名探偵コナン 天空の難破船（ロスト・シップ）"],["lb-505-2GDC","沈黙のクオーター","名探偵コナン 沈黙の15分（クォーター）"],["lb-508-5xme","スターウォーズ8","スター・ウォーズ／最後のジェダイ"],["lb-51-1XLm","インクレディブル・ファミリー","Mr.インクレディブル"],["lb-512-fqF4","3度目の殺人","三度目の殺人"],["lb-513-y6Eo","コナン ハロウィンの花嫁","名探偵コナン ハロウィンの花嫁"],["lb-516-23Fk","ベンジャミンバトン","ベンジャミン・バトン 数奇な人生"],["lb-519-nwRw","ノー・ウェイ・ホーム","スパイダーマン：ノー・ウェイ・ホーム"],["lb-52-2b5E","ロード・オブ・ザ・リング二つの塔","ロード・オブ・ザ・リング／二つの塔"],["lb-521-29Qo","炎のゴブレット","ハリー・ポッターと炎のゴブレット"],["lb-522-1RYu","死の秘宝Part1","ハリー・ポッターと死の秘宝 PART1"],["lb-527-7dEc","ジョンウィック","ジョン・ウィック"],["lb-53-29QI","秘密の部屋","ハリー・ポッターと秘密の部屋"],["lb-532-xBoE","ジョーカー フォリアドュ","ジョーカー：フォリ・ア・ドゥ"],["lb-533-2bdy","リトルダンサー","リトル・ダンサー"],["lb-534-9mfO","ボスベイビー","ボス・ベイビー"],["lb-536-JSFG","コナン 100万ドルの五稜星","名探偵コナン 100万ドルの五稜星（みちしるべ）"],["lb-537-14e8","コナン ジョリーロジャー","名探偵コナン 紺碧の棺（ジョリー・ロジャー）"],["lb-539-kMaC","コナン 紺青の拳","名探偵コナン 紺青の拳（フィスト）"],["lb-54-3sAw","ハンガーゲーム2:燃え広がる炎","ハンガー・ゲーム2"],["lb-542-2b6C","ビッグリボウスキ","ビッグ・リボウスキ"],["lb-543-2Pa","ドラゴンタトューの女","ドラゴン・タトゥーの女"],["lb-546-3ZqO","グランドブタペストホテル","グランド・ブダペスト・ホテル"],["lb-55-2a46","モンスターズインク","モンスターズ・インク"],["lb-550-28xK","スクールオブロック","スクール・オブ・ロック"],["lb-563-ACJE","ブランドニューディ","スパイダーマン：ブランド・ニュー・デイ"],["lb-566-2b5u","ロード・オブ・ザ・リング王の帰還","ロード・オブ・ザ・リング／王の帰還"],["lb-57-15gO","ラプンツェル","塔の上のラプンツェル"],["lb-63-8MxC","ガーディアンズ・オブ・ギャラクシー:リミックス","ガーディアンズ・オブ・ギャラクシー：リミックス"],["lb-67-1RYk","死の秘宝Part2","ハリー・ポッターと死の秘宝 PART2"],["lb-68-201Q","ライオンキング","ライオン・キング"],["lb-69-ipeM","僕たちはどう生きるか","君たちはどう生きるか"],["lb-70-29FU","謎のプリンス","ハリー・ポッターと謎のプリンス"],["lb-71-27Vm","スターウォーズ6","スター・ウォーズ エピソード6／ジェダイの帰還"],["lb-73-27Vc","スターウォーズ 1","スター・ウォーズ エピソード1／ファントム・メナス"],["lb-74-70G","パイレーツ・オブ・カリビアン","パイレーツ・オブ・カリビアン／呪われた海賊たち"],["lb-76-4vru","スターウォーズ7","スター・ウォーズ／フォースの覚醒"],["lb-87-27V2","スターウォーズ2","スター・ウォーズ エピソード2／クローンの攻撃"],["lb-98-2bbs","インディ・ジョーンズ レイダース失われたアーク","レイダース／失われたアーク《聖櫃》"],["lb-99-4hk0","ハンガーゲーム FINAL:レボリューション","ハンガー・ゲーム FINAL：レボリューション"]];
  let changed=0;
  state.titleOverrides=state.titleOverrides||{};
  for(const [id,oldTitle,newTitle] of FIXES){
    const f=filmById(id);
    if(!f)continue;
    // Protect later/manual edits: only repair the exact audited old value.
    if(displayTitle(f)!==oldTitle)continue;
    state.titleOverrides[id]={...(state.titleOverrides[id]||{}),title:newTitle};
    changed++;
  }
  if(changed){
    save();
    render();
    try{toast('タイトル表記を '+changed+'件 修正しました')}catch(_){}
  }
  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 58
(() => {
  // v73: rank TOC search shortcut + always-near Letterboxd sync shortcut.
  const BUILD='20261008c';

  const style=document.createElement('style');
  style.textContent=`
    #starJumpBar [data-jump-search]{border-color:#355b77;color:#cbe8ff}
    .top-lb-sync-v73{border:1px solid #355b77;background:#101820;color:#cbe8ff;border-radius:10px;padding:8px 9px;font-size:10px;font-weight:850;white-space:nowrap}
    .top-lb-sync-v73:disabled{opacity:.55}
    @media(max-width:560px){
      .top-lb-sync-v73{padding:7px 8px;font-size:9.5px}
      .topactions{gap:4px}
    }
  `;
  document.head.appendChild(style);

  function enhanceJumpBar(){
    const bar=document.getElementById('starJumpBar');
    if(!bar)return;
    if(!bar.querySelector('[data-jump-search]')){
      const b=document.createElement('button');
      b.type='button';
      b.dataset.jumpSearch='1';
      b.textContent='検索';
      b.onclick=()=>{
        const q=document.getElementById('searchRank');
        if(!q)return;
        q.scrollIntoView({behavior:'smooth',block:'center'});
        setTimeout(()=>{try{q.focus({preventScroll:true})}catch(_){q.focus()}},260);
      };
      bar.insertBefore(b,bar.firstChild);
    }
  }

  function addQuickSync(){
    const actions=document.querySelector('.topactions');
    if(!actions||document.getElementById('topLbSyncV73'))return;
    const b=document.createElement('button');
    b.type='button';
    b.id='topLbSyncV73';
    b.className='top-lb-sync-v73';
    b.textContent='LB同期';
    b.title='Letterboxd同期';
    const add=document.getElementById('quickAdd');
    if(add)actions.insertBefore(b,add);else actions.appendChild(b);
    b.onclick=async()=>{
      if(b.disabled)return;
      const old=b.textContent;
      b.disabled=true;b.textContent='同期中…';
      try{
        if(typeof syncLetterboxd!=='function')throw new Error('同期機能が見つかりません');
        await syncLetterboxd(false);
        const status=document.getElementById('lbStatus')?.textContent;
        if(status)toast(status);
      }catch(e){
        try{toast('Letterboxd同期に失敗しました')}catch(_){}
      }finally{
        b.disabled=false;b.textContent=old;
      }
    };
  }

  const renderRankPrev=renderRank;
  renderRank=function(...args){
    const out=renderRankPrev.apply(this,args);
    enhanceJumpBar();
    return out;
  };

  enhanceJumpBar();
  addQuickSync();

  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 59
(() => {
  // v74: normalize Black Mirror episode display titles.
  const BUILD='20261008d';
  const FIXES=[]; // Retired; original English titles are handled by v81.
  let changed=0;
  state.titleOverrides=state.titleOverrides||{};
  for(const [id,oldTitle,newTitle] of FIXES){
    const f=filmById(id);
    if(!f||displayTitle(f)!==oldTitle) continue;
    state.titleOverrides[id]={...(state.titleOverrides[id]||{}),title:newTitle};
    changed++;
  }
  if(changed){
    save();
    render();
    try{toast('ブラック・ミラーの表記を統一しました')}catch(_){}
  }
  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 60
(() => {
  // v75: numeric scores are authoritative; legacy high/mid/low tiers are retired.
  const BUILD = '20261010a';
  const has = (o,k) => Object.prototype.hasOwnProperty.call(o||{}, k);
  const validScore = v => v !== null && v !== undefined && v !== '' && Number.isFinite(Number(v)) && Number(v) >= 0 && Number(v) <= 100;

  // Never reinterpret a stored score using an old 3-tier/scoreMap conversion.
  // Base oldScore remains as the historical initial score only when no newer exact score exists.
  effectiveScore = function(f) {return window.Movie30RankQueries.effectiveScore(f,state.exactScores)};

  const css=document.createElement('style');
  css.textContent='button.tab[data-page="classify"],#page-classify,.choicegrid,#clearExact{display:none!important}.dist-note-v75{font-size:12px;color:#aeb7c4;margin:12px 0}.lb-audit-v75 .audit-results{max-height:500px;overflow:auto}.lb-audit-v75 table{border-collapse:collapse;width:100%;font-size:12px}.lb-audit-v75 td,.lb-audit-v75 th{padding:7px;border-bottom:1px solid #333;text-align:left}.lb-audit-v75 th{position:sticky;top:0;background:#111820}.lb-audit-v75 .audit-meta{color:#aeb7c4;font-size:12px;line-height:1.6}';
  document.head.appendChild(css);
  const map=document.getElementById('mapRoot');
  if(map && map.parentElement) map.parentElement.style.display='none';
  // The ★ field used to be hidden when the numeric ranking replaced the
  // legacy classifications. Keep numeric scores authoritative, but allow a
  // separate, optional ★ rating for films that have no numeric score.
  const editStar=document.getElementById('editStar');
  const starLabel=editStar?.closest('label');
  if(editStar && starLabel){
    starLabel.style.display='';
    editStar.style.width='100%';
    if(!editStar.querySelector('option[value="0"]')){
      const unset=document.createElement('option');
      unset.value='0';
      unset.textContent='未設定';
      editStar.prepend(unset);
    }
    function refreshStarField(){
      const f=filmById(selectedId);
      if(!f)return;
      const score=effectiveScore(f),scored=score!=null;
      editStar.disabled=scored;
      editStar.value=String(scored?scoreToStar(score):Number(filmStar(f)||0));
      editStar.title=scored?'100点評価から自動表示。星を変更するには点数を未設定にしてください。':'点数を入力せず、星だけを設定できます。';
      starLabel.style.opacity=scored?'0.76':'1';
    }
    const openBeforeStarEditor=openSheet;
    openSheet=function(...args){
      const result=openBeforeStarEditor.apply(this,args);
      refreshStarField();
      return result;
    };
    editStar.onchange=e=>{
      const f=filmById(selectedId);
      if(!f)return;
      if(effectiveScore(f)!=null){refreshStarField();return;}
      const star=Number(e.target.value);
      if(!(star===0||STAR_ORDER.some(s=>Number(s)===star))){
        refreshStarField();return;
      }
      state.starOverrides[f.id]=star;
      // Do not create a 100-point score, infer an obsolete tier, or touch rankOrder.
      save();
      render();
      refreshStarField();
      toast(star===0?'星を未設定にしました':'星を保存しました（点数は未設定のまま）');
    };
    document.getElementById('editScore')?.addEventListener('change',()=>{
      setTimeout(refreshStarField,0);
    });
  }

  // Restore the numeric-score screen if the obsolete classification tab was open.
  if(view.page==='classify') { view.page='rank'; save(false); }

  // One source of truth for each distribution bar: the very same score shown in ranking.
  renderDistribution=function(){
    const root=document.getElementById('distributionRoot');if(!root)return;
    const films=allFilms(), scoredFilms=films.map(f=>({f,score:effectiveScore(f)})).filter(x=>validScore(x.score));
    const scores=scoredFilms.map(x=>x.score), total=films.length, n=scores.length, unscored=total-n;
    const avg=n?scores.reduce((a,b)=>a+b,0)/n:null, sorted=scores.slice().sort((a,b)=>a-b);
    const med=n?(n%2?sorted[(n-1)/2]:(sorted[n/2-1]+sorted[n/2])/2):null;
    const countScore=new Map(),countStar=new Map(STAR_ORDER.map(s=>[Number(s),0]));
    for(const x of scoredFilms){
      countScore.set(x.score,(countScore.get(x.score)||0)+1);
      const star=scoreToStar(x.score);
      countStar.set(star,(countStar.get(star)||0)+1);
    }
    const pct=(k,d)=>d?(100*k/d).toFixed(1)+'%':'0.0%';
    const scoreRows=Array.from(countScore.entries()).sort((a,b)=>b[0]-a[0]);
    const starRows=STAR_ORDER.map(star=>[star,countStar.get(star)||0]);
    const row=(label,count,max,denom)=>'<div class="dist-row"><div class="dist-label">'+label+'</div><div class="dist-count">'+count+'本</div><div class="dist-pct">'+pct(count,denom)+'</div><div class="dist-bar"><div class="dist-fill" style="width:'+(count?Math.max(2,count/max*100):0)+'%"></div></div></div>';
    const mxScore=Math.max(1,...scoreRows.map(x=>x[1])), mxStar=Math.max(1,...starRows.map(x=>x[1]));
    const stat=(num,label)=>'<div class="dist-stat"><strong>'+num+'</strong><span>'+label+'</span></div>';
    root.innerHTML='<div class="dist-summary">'
      +stat(total,'登録作品数')+stat(n,'採点済み')+stat(unscored,'点数未設定')
      +stat(avg===null?'—':avg.toFixed(1),'平均点')+stat(med===null?'—':Number.isInteger(med)?med:med.toFixed(1),'中央値')
      +stat(scores.filter(x=>x>=90).length,'90点以上 · '+pct(scores.filter(x=>x>=90).length,n))
      +stat(scores.filter(x=>x>=95).length,'95点以上 · '+pct(scores.filter(x=>x>=95).length,n))
      +'</div><p class="dist-note-v75">表示中の最新点数から集計。旧「星内・上中下」換算や点数未設定の作品は混ぜません。星別は点数から換算した分布です。</p>'
      +'<div class="dist-grid"><section class="dist-panel"><h2>星別分布（点数から換算）</h2><div class="dist-sub">採点済み'+n+'本に対する割合</div>'
      +starRows.map(x=>row(stars(x[0]),x[1],mxStar,n)).join('')
      +'</section><section class="dist-panel"><h2>1点刻みの分布</h2><div class="dist-sub">採点済み'+n+'本に対する割合 · 0本の点数は省略</div>'
      +(scoreRows.length?scoreRows.map(x=>row(x[0]+'点',x[1],mxScore,n)).join(''):'<div class="dist-empty">点数データがありません</div>')
      +'</section></div>';
  };

  // Remove the retired 星内 column from new CSV exports.
  document.getElementById('downloadCsv').onclick=()=>{
    const header=['邦題／表示名','原題','英題','年','星（点数換算）','点数','カテゴリ','追加映画','TMDB ID'];
    const records=allFilms().map(f=>{
      const info=titleInfo(f),sc=effectiveScore(f);
      return [displayTitle(f),info.originalTitle,info.englishTitle,f.year||'',sc===null?'':scoreToStar(sc),
        sc===null?'':sc,filmCategory(f),!!f.added,info.tmdbId||''];
    });
    const csv=[header,...records].map(r=>r.map(csvCell).join(',')).join('\r\n');
    download('movie30_scores_20261010.csv','\ufeff'+csv,'text/csv;charset=utf-8');
  };

  // Do not silently assign a fabricated score to newly added star-only films.
  const oldAddFilm=addFilm;
  addFilm=function(title,year,category,star,score,meta){
    const extras={...(meta||{})};
    if(score===null||score===undefined||String(score)==='') extras.keepUnscored=true;
    return oldAddFilm(title,year,category,star,score,extras);
  };

  // Read-only full CSV audit. Letterboxd stars are compared with the current point-derived stars,
  // and never overwrite a ranking or a numeric score.
  const host=document.getElementById('page-data');
  if(host&&!document.getElementById('lbAuditV75')){
    const panel=document.createElement('div');
    panel.className='panel lb-audit-v75';panel.id='lbAuditV75';
    panel.innerHTML='<h2>Letterboxdとの全件照合</h2>'
       +'<div class="audit-meta">Letterboxdの最新 ratings.csv を選ぶと、現在の点数と星の差、片方にしかない作品を検出します。比較するだけで採点・順位は変更しません。</div>'
       +'<div class="tools"><label class="btn">ratings.csvを照合<input id="lbAuditFileV75" type="file" accept=".csv,text/csv" hidden></label><button class="btn" id="lbAuditExportV75" disabled>差分CSV</button></div>'
       +'<div class="audit-meta" id="lbAuditSummaryV75">未照合</div><div class="audit-results" id="lbAuditResultsV75"></div>';
    host.insertBefore(panel,host.firstChild);
    let diffRows=[];
    const e=s=>esc(String(s===undefined||s===null?'':s));
    function audit(raw){
      const table=parseCsvText(String(raw).replace(/^\uFEFF/,''));
      if(table.length<2)throw new Error('CSVが空です');
      const heads=table[0].map(x=>x.replace(/^\uFEFF/,'').trim().toLowerCase());
      const ix=(...names)=>names.map(n=>heads.indexOf(n)).find(i=>i>=0)??-1;
      const name=ix('name','title'), year=ix('year'), rating=ix('rating'), uri=ix('letterboxd uri','letterboxduri','url');
      if(name<0||rating<0)throw new Error('ratings.csv の Name / Rating 列がありません');
      const seen=new Set(),missing=[],dif=[],matches=[];
      let valid=0;
      for(const cells of table.slice(1)){
        const title=(cells[name]||'').trim(),rt=Number(cells[rating]||0);
        if(!title||!Number.isFinite(rt)||rt<.5||rt>5)continue;
        valid++;
        const meta={title,englishTitle:title,year:year<0?'':(cells[year]||'').trim(),uri:uri<0?'':(cells[uri]||'').trim()};
        let f=findExistingFilm(meta);
        // Letterboxd and the app sometimes store adjacent release years for one film.
        if(!f){
          const key=String(meta.title||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
          const possible=allFilms().filter(candidate=>{
            const a=[titleInfo(candidate).title,titleInfo(candidate).englishTitle,titleInfo(candidate).originalTitle,candidate.lbTitle];
            const titleMatch=a.some(v=>String(v||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')===key);
            const yearOk=!meta.year||!candidate.year||Math.abs(Number(meta.year)-Number(candidate.year))<=2;
            return titleMatch&&yearOk;
          });
          if(possible.length===1)f=possible[0];
        }
        if(!f){missing.push({title,year:meta.year,rating:rt,uri:meta.uri});continue}
        seen.add(f.id);
        const sc=effectiveScore(f), fromScore=sc===null?null:scoreToStar(sc), appStar=Number(filmStar(f));
        matches.push(f);
        if((fromScore!==null&&Math.abs(fromScore-rt)>0.01) || (Number.isFinite(appStar)&&appStar>0&&Math.abs(appStar-rt)>0.01)){
          dif.push({title:displayTitle(f),year:f.year||'',score:sc,appStar,scoreStar:fromScore,lbStar:rt,uri:meta.uri,id:f.id});
        }
      }
      const onlyApp=allFilms().filter(f=>!seen.has(f.id) && !missing.some(x=>x.uri && f.uri===x.uri));
      diffRows=[
        ...dif.map(f=>['星評価差',f.title,f.year,f.score,f.scoreStar,f.appStar,f.lbStar,f.uri]),
        ...missing.map(f=>['CSVのみ（要同定）',f.title,f.year,'','','',f.rating,f.uri]),
        ...onlyApp.map(f=>['アプリのみ',displayTitle(f),f.year||'',effectiveScore(f),effectiveScore(f)===null?'':scoreToStar(effectiveScore(f)),filmStar(f),'',f.uri||''])
      ];
      document.getElementById('lbAuditSummaryV75').textContent='Letterboxd評価 '+valid+'件／一致候補 '+matches.length+'件／星評価差 '+dif.length+'件／CSVのみ '+missing.length+'件／アプリのみ '+onlyApp.length+'件。※TV・独自追加作品はLetterboxdのratings.csvに含まれない場合があります。';
      const combined=[
        ...dif.map(f=>['星評価差',f.title,f.year,f.score,f.scoreStar,f.appStar,f.lbStar]),
        ...missing.map(f=>['CSVのみ（要同定）',f.title,f.year,'','', '',f.rating]),
        ...onlyApp.map(f=>['アプリのみ',displayTitle(f),f.year||'',effectiveScore(f),'',filmStar(f),''])
      ];
      document.getElementById('lbAuditResultsV75').innerHTML='<table><thead><tr>'+['区分','作品','年','点数','点数→★','アプリ★','LB★'].map(z=>'<th>'+e(z)+'</th>').join('')+'</tr></thead><tbody>'
         +combined.slice(0,250).map(r=>'<tr>'+r.map(v=>'<td>'+e(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>'
         +(combined.length>250?'<p>画面は先頭250件。全件は差分CSVで確認できます。</p>':'');
      document.getElementById('lbAuditExportV75').disabled=!diffRows.length;
    }
    document.getElementById('lbAuditFileV75').onchange=async evt=>{
      const f=evt.target.files?.[0];if(!f)return;
      try{audit(await f.text())}catch(err){document.getElementById('lbAuditSummaryV75').textContent='照合失敗: '+err.message}
      evt.target.value='';
    };
    document.getElementById('lbAuditExportV75').onclick=()=>{
      const header=['区分','作品','年','点数','点数からの星','アプリの星','Letterboxdの星','Letterboxd URI'];
      const csv=[header,...diffRows].map(r=>r.map(csvCell).join(',')).join('\r\n');
      download('movie30_letterboxd_differences.csv','\ufeff'+csv,'text/csv;charset=utf-8');
    };
  }

  // The older render pipeline still runs to preserve integrations, but this takes precedence.
  const originalRender=render;
  render=function(...args){const result=originalRender.apply(this,args);renderDistribution();return result;};
  renderDistribution();
  renderHeader();
  const marker=document.getElementById('movie30BuildV29');if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 61
(() => {
  // v76: audit against the full Letterboxd export (2026-10-09 20:44 UTC).
  // Keep every 100-point score and same-score ordering unchanged.
  const BUILD='20261010b';
  const fixes=[
    ['added-anchor-582',62,1.5,1],
    ['custom-1790322769206-k4pm',80,3,2.5],
    ['custom-1790322763462-yaoz',79,3,2.5],
    ['custom-1790423279439-sn81',84,3,3.5],
    ['custom-1790458138074-p8hs',93,4,4.5],
    ['custom-1790509701063-jule',75,2.5,2],
    ['custom-1791018448490-bpdn',80,3,2.5],
    ['custom-1791449338315-twqr',80,3,2.5]
  ];
  let fixed=0;
  state.starOverrides=state.starOverrides||{};
  for(const [id,expectedScore,previousStar,newStar] of fixes){
    const f=filmById(id);
    if(f && effectiveScore(f)===expectedScore && Number(filmStar(f))===previousStar){
      state.starOverrides[id]=newStar;
      fixed++;
    }
  }
  // Full watched.csv has two watched films with no Letterboxd star.
  // Preserve them as explicitly unscored and unstarred, never assigning invented values.
  const pending=[
    {id:'custom-lb-unrated-bOnU',title:'ジュラシック・ワールド／炎の王国',englishTitle:'Jurassic World: Fallen Kingdom',year:2018,uri:'https://boxd.it/bOnU'},
    {id:'custom-lb-unrated-1Qcu',title:'ALWAYS 三丁目の夕日',englishTitle:'Always - Sunset on Third Street',year:2005,uri:'https://boxd.it/1Qcu'}
  ];
  const norm=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
  let added=0;
  state.customFilms=state.customFilms||[];
  for(const p of pending){
    const exists=allFilms().some(f=>
      f.id===p.id ||
      (f.uri&&f.uri.replace(/\/$/,'')===p.uri) ||
      (String(f.year)===String(p.year) && [titleInfo(f).englishTitle,titleInfo(f).title,f.lbTitle].some(v=>norm(v)===norm(p.englishTitle)))
    );
    if(exists)continue;
    state.customFilms.push({
      id:p.id,title:p.title,englishTitle:p.englishTitle,originalTitle:'',lbTitle:p.englishTitle,
      year:p.year,uri:p.uri,category:'Letterboxd',order:999999,
      star:0,oldScore:null,added:true,_seq:Date.now()+added,source:'letterboxd'
    });
    state.letterboxdMeta=state.letterboxdMeta||{};
    state.letterboxdMeta[p.id]={addedDate:'2026-09-08',addedDateSource:'letterboxd-watched-csv'};
    added++;
  }

  // Prior versions hid films without a star; keep the two new unscored entries editable.
  const previousRenderRank=renderRank;
  renderRank=function(...args){
    const out=previousRenderRank.apply(this,args);
    const root=document.getElementById('rankRoot');
    if(!root)return out;
    const q=String(document.getElementById('searchRank')?.value||'').trim().toLowerCase();
    const cat=document.getElementById('categoryFilterRank')?.value||'';
    // Use exactly the same search and advanced-filter predicates as rated films.
    // Always call match, even with an empty query, for country/language/company filters.
    const advanced=window.__movie30AdvancedFilter93;
    const pendingRows=allFilms().filter(f=>effectiveScore(f)===null && !(Number(filmStar(f))>0) &&
      match(f,q) && (!cat||filmCategory(f)===cat) && (!advanced||advanced.matches(f)));
    if(pendingRows.length){
      const sec=document.createElement('section');
      sec.className='uns-panel';
      sec.innerHTML='<div class="uns-head"><strong>鑑賞済み・点数未設定</strong><span class="meta">'+pendingRows.length+'本</span></div><div class="uns-grid">'+
        pendingRows.map(f=>'<button class="uns-card" data-v76-open="'+encodeURIComponent(f.id)+'"><strong>'+esc(displayTitle(f))+'</strong><small>Letterboxd: 未評価 · '+esc(f.year)+'</small></button>').join('')+'</div>';
      root.insertBefore(sec,root.firstChild);
      sec.querySelectorAll('[data-v76-open]').forEach(b=>b.onclick=()=>openSheet(decodeURIComponent(b.dataset.v76Open)));
    }
    return out;
  };

  // The CSV audit was overly strict about the release year: Sound of Metal and The Raid
  // use a different year in the current app than in Letterboxd.
  function auditFallback(meta){
    const k=norm(meta.title);
    const year=Number(meta.year||0);
    const matches=allFilms().filter(f=>{
      const aliases=[titleInfo(f).title,titleInfo(f).englishTitle,titleInfo(f).originalTitle,f.lbTitle];
      return aliases.some(a=>norm(a)===k) && (!year||!Number(f.year)||Math.abs(Number(f.year)-year)<=2);
    });
    return matches.length===1?matches[0]:null;
  }

  // Patch only the v75 read-only audit's matching helper. This does not alter the normal
  // Letterboxd import logic.
  const auditFile=document.getElementById('lbAuditFileV75');
  if(auditFile){
    const oldHandler=auditFile.onchange;
    // Store transparent guidance; a later independent audit can implement its own matching.
    const note=document.querySelector('#lbAuditV75 .audit-meta');
    if(note)note.textContent+=' 年度表記が1～2年異なる作品（「ザ・レイド」「サウンド・オブ・メタル」など）は同一作品として確認する必要があります。';
  }

  if(fixed||added){save();render();}
  else {renderRank();renderDistribution();}
  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD;
  window.__movie30LetterboxdFullAudit20261010={
    ratings:720,watched:722,appOnly:'On Your Mark',matchedRated:720,
    originalStarDifferences:9,correctedStarOverrides:fixed,
    oneRemainingDifference:'Midsommar: 77 points => 2.5 stars; Letterboxd 2.0 stars',
    addedUnrated:added
  };
})();
;
// Feature module 62
(() => {
  // v77: lossless Letterboxd review importer + compact, tap-to-expand editable notes.
  'use strict';
  const BUILD='20261010c';
  const noteKey='movie30-before-review-import-v77';
  const norm=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
  const esc77=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  const css=document.createElement('style');
  css.textContent=[
    '#note66.v66-note{height:70px;min-height:70px;max-height:70px;resize:none;overflow:hidden;cursor:pointer}',
    '.v77-notehint{font-size:10px;color:var(--muted);margin:-2px 0 8px}',
    '.v77-backdrop{display:none;position:fixed;inset:0;background:rgba(0,0,0,.78);z-index:100100;align-items:center;justify-content:center;padding:12px}',
    '.v77-backdrop.open{display:flex}',
    '.v77-editor{width:min(720px,100%);height:min(84dvh,800px);display:flex;flex-direction:column;gap:12px;background:#10161f;color:#f4f7fb;border:1px solid #3a4656;border-radius:15px;padding:15px;padding-bottom:max(15px,env(safe-area-inset-bottom))}',
    '.v77-editor h3{margin:0;font-size:17px}.v77-editor .v77-help{font-size:11px;color:#9aa7b8}',
    '.v77-editor textarea{flex:1;min-height:120px;width:100%;resize:none;border:1px solid #384658;border-radius:10px;background:#070b11;color:#f4f7fb;font-size:16px;line-height:1.6;padding:13px;white-space:pre-wrap}',
    '.v77-actions{display:flex;justify-content:flex-end;gap:10px}',
    '.v77-report{white-space:pre-wrap;overflow-wrap:anywhere;font-size:12px;line-height:1.65;color:var(--muted);margin-top:9px}',
    '.v77-report.ok{color:#a5e5ba}.v77-report.bad{color:#ffbbbb}',
    '.v77-panel .tip{line-height:1.6}'
  ].join('');
  document.head.appendChild(css);

  // Extend v66's existing detail sheet without changing its layout or score controls.
  const backdrop=document.createElement('div');
  backdrop.className='v77-backdrop';backdrop.id='memoOverlay77';
  backdrop.innerHTML='<div class="v77-editor" role="dialog" aria-modal="true" aria-labelledby="memoTitle77">'
    +'<h3 id="memoTitle77">レビューを表示・編集</h3>'
    +'<div class="v77-help">全文を表示しています。変更するときだけ「保存」を押してください。</div>'
    +'<textarea id="memoFull77" spellcheck="false"></textarea>'
    +'<div class="v77-actions"><button class="btn" id="memoCancel77">キャンセル</button><button class="btn active" id="memoSave77">保存</button></div>'
    +'</div>';
  document.body.appendChild(backdrop);
  let editingId=null,editingOriginal='';
  const fullText=document.getElementById('memoFull77');
  function dismiss(){backdrop.classList.remove('open');editingId=null;fullText.blur();}
  function launch(id){
    const f=filmById(id);if(!f)return;
    editingId=id;
    document.getElementById('memoTitle77').textContent=displayTitle(f)+' — レビュー全文';
    fullText.value=String(state.letterboxdMeta?.[id]?.note||'');
    editingOriginal=fullText.value;
    backdrop.classList.add('open');
  }
  document.getElementById('memoCancel77').onclick=dismiss;
  backdrop.addEventListener('click',e=>{if(e.target===backdrop)dismiss()});
  document.getElementById('memoSave77').onclick=()=>{
    if(!editingId)return;
    state.letterboxdMeta=state.letterboxdMeta||{};
    const v=fullText.value;
    const prev=state.letterboxdMeta[editingId]||{};
    // Textareas normalize CRLF. An unchanged editor must not mark an RSS review manual,
    // or overwrite a newer note that arrived while the editor was open.
    const sameText=(a,b)=>String(a??'').replace(/\r\n?/g,'\n')===String(b??'').replace(/\r\n?/g,'\n');
    if(sameText(v,editingOriginal)||sameText(v,prev.note)){
      dismiss();toast('レビューに変更はありません');return;
    }
    state.letterboxdMeta[editingId]={...prev,note:v,noteSource:'manual',noteEditedAt:new Date().toISOString()};
    save();
    const box=document.getElementById('note66');
    if(box&&selectedId===editingId)box.value=v;
    dismiss();toast('レビューを保存しました');
  };
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&backdrop.classList.contains('open'))dismiss()});
  const previousSheet=openSheet;
  openSheet=function(id){
    previousSheet(id);
    const preview=document.getElementById('note66');
    if(!preview)return;
    preview.readOnly=true;
    preview.setAttribute('aria-label','レビュー全文を表示・編集');
    preview.title='タップで全文を表示・編集';
    preview.onclick=()=>launch(id);
    preview.onchange=null;
    preview.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();launch(id)}});
    const label=preview.previousElementSibling;
    if(label&&label.classList.contains('v66-lbl'))label.textContent='レビュー・一言メモ（タップで全文表示）';
  };

  async function zipText(file, wanted){
    const buf=await file.arrayBuffer();
    const bytes=new Uint8Array(buf),v=new DataView(buf);
    let eocd=-1;
    for(let p=buf.byteLength-22;p>=Math.max(0,buf.byteLength-65557);p--){
      if(v.getUint32(p,true)===0x06054b50){eocd=p;break;}
    }
    if(eocd<0)throw new Error('ZIPのファイル一覧を読み取れませんでした');
    const total=v.getUint16(eocd+10,true);
    let at=v.getUint32(eocd+16,true);
    const result={};
    const decode=new TextDecoder('utf-8');
    for(let i=0;i<total;i++){
      if(v.getUint32(at,true)!==0x02014b50)throw new Error('ZIPのファイル一覧が破損しています');
      const method=v.getUint16(at+10,true),compSize=v.getUint32(at+20,true);
      const nameLen=v.getUint16(at+28,true),extraLen=v.getUint16(at+30,true),commentLen=v.getUint16(at+32,true);
      const localAt=v.getUint32(at+42,true);
      const name=decode.decode(bytes.subarray(at+46,at+46+nameLen));
      if(wanted.includes(name)){
        if(v.getUint32(localAt,true)!==0x04034b50)throw new Error('ZIPの内部データが破損しています');
        const start=localAt+30+v.getUint16(localAt+26,true)+v.getUint16(localAt+28,true);
        const packed=bytes.slice(start,start+compSize);
        let raw;
        if(method===0)raw=packed;
        else if(method===8){
          try{
            if(typeof DecompressionStream!=='function')throw new Error('このブラウザではZIP展開に未対応です');
            const stream=new Blob([packed]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
            raw=new Uint8Array(await new Response(stream).arrayBuffer());
          }catch(err){
            throw new Error('ZIPの展開に失敗しました。下記のJSONファイルを利用するか、ZIP内のreviews.csvを選んでください。詳細: '+err.message);
          }
        }else throw new Error('ZIPの圧縮方式に未対応です: '+method);
        result[name]=decode.decode(raw);
      }
      at+=46+nameLen+extraLen+commentLen;
    }
    if(!result['reviews.csv'])throw new Error('ZIPにreviews.csvが含まれていません');
    return result;
  }
  function rowsFromCsv(raw,kind){
    const parsed=parseCsvText(String(raw||'').replace(/^\uFEFF/,''));
    if(!parsed||!parsed.length)return [];
    const head=parsed[0].map(x=>String(x).toLowerCase().trim());
    const get=(row,col)=>{const n=head.indexOf(col.toLowerCase());return n<0?'':String(row[n]||'')};
    if(!head.includes('name')||!head.includes('year')||!head.includes(kind==='reviews'?'review':'letterboxd uri')){
      throw new Error(kind+' のCSV列が正しくありません');
    }
    return parsed.slice(1).filter(r=>get(r,'Name')).map(row=>({
      title:get(row,'Name'),year:get(row,'Year'),
      ...(kind==='reviews'?{
        date:get(row,'Date'),watchedDate:get(row,'Watched Date'),rewatch:get(row,'Rewatch'),
        text:get(row,'Review'),reviewUrl:get(row,'Letterboxd URI')
      }:{uri:get(row,'Letterboxd URI')})
    }));
  }
  async function loadBundle(file){
    if(/\.json$/i.test(file.name)){
      const data=JSON.parse(await file.text());
      if(data.format!=='movie30-letterboxd-reviews-v1'||!Array.isArray(data.reviews))throw new Error('対応するレビューJSONではありません');
      return data;
    }
    if(/\.csv$/i.test(file.name)){
      return {reviews:rowsFromCsv(await file.text(),'reviews'),ratings:[],source:file.name};
    }
    const files=await zipText(file,['reviews.csv','orphaned/reviews.csv','ratings.csv']);
    const reviews=rowsFromCsv(files['reviews.csv'],'reviews');
    const orphan=files['orphaned/reviews.csv']?rowsFromCsv(files['orphaned/reviews.csv'],'reviews'):[];
    return {reviews:reviews.concat(orphan),ratings:files['ratings.csv']?rowsFromCsv(files['ratings.csv'],'ratings'):[],source:file.name};
  }
  function prepare(bundle){
    const films=allFilms();
    const alias=new Map();
    for(const f of films){
      const x=titleInfo(f);
      const opts=[displayTitle(f),x.title,x.englishTitle,x.originalTitle,f.lbTitle].filter(Boolean);
      for(const label of opts){
        const k=norm(label);
        if(!alias.has(k))alias.set(k,[]);
        if(!alias.get(k).includes(f))alias.get(k).push(f);
      }
    }
    const ratingByKey=new Map();
    for(const r of bundle.ratings||[]){
      const code=String(r.uri||'').match(/\/([0-9A-Za-z]+)\/?$/)?.[1];
      if(code)ratingByKey.set(norm(r.title)+'|'+r.year,code);
    }
    function findFilm(r){
      const title=norm(r.title),year=Number(r.year)||0;
      const filmCode=ratingByKey.get(title+'|'+r.year);
      if(filmCode){
        const codeMatch=films.filter(f=>new RegExp('^lb-\\d+-'+filmCode+'$').test(f.id));
        if(codeMatch.length===1)return codeMatch[0];
      }
      const possibles=alias.get(title)||[];
      if(possibles.length===1&&(!year||Math.abs(Number(possibles[0].year)-year)<=3))return possibles[0];
      const byYear=possibles.filter(f=>Number(f.year)===year);
      if(byYear.length===1)return byYear[0];
      const nearby=possibles.filter(f=>year&&Math.abs(Number(f.year)-year)<=2);
      if(nearby.length===1)return nearby[0];
      return null;
    }
    const grouped=new Map(),unmatched=[];
    let valid=0;
    for(const r of bundle.reviews){
      if(!String(r.text||'').trim())continue;
      valid++;
      const f=findFilm(r);
      if(!f){unmatched.push(r);continue;}
      if(!grouped.has(f.id))grouped.set(f.id,[]);
      grouped.get(f.id).push(r);
    }
    const notes=new Map();
    for(const [id,rs] of grouped){
      rs.sort((a,b)=>String(a.date||'').localeCompare(String(b.date||'')));
      let text;
      if(rs.length===1)text=rs[0].text;
      else text=rs.map((r,i)=>{
        const day=r.watchedDate||r.date||'日付不明';
        return '【'+day+(r.rewatch==='Yes'?'・再鑑賞':'・記録'+(i+1))+'】\n'+r.text;
      }).join('\n\n────────────\n\n');
      notes.set(id,text);
    }
    return {notes,unmatched,valid,records:bundle.reviews.length,ratings:bundle.ratings?.length||0,multi:[...grouped.values()].filter(a=>a.length>1).length};
  }

  const dataPage=document.getElementById('page-data');
  if(dataPage){
    const panel=document.createElement('div');panel.className='panel v77-panel';
    panel.innerHTML='<h2>Letterboxdレビューを一括反映</h2>'
      +'<div class="tip">エクスポートZIP（reviews.csv＋ratings.csv）を読み込み、レビュー全文を映画ごとの一言メモへ登録します。再鑑賞の複数レビューも日付付きで全件保持。deleted内の削除済みレビューは除外します。<b>既存の一言メモは取り込みが成功した時点で置き換えます。</b> 点数・順位・ジャンルには触れません。</div>'
      +'<div class="tools"><label class="btn active">ZIP・レビューJSONを選択<input id="lbReviewFile77" type="file" accept=".zip,.json,.csv,application/zip,application/json,text/csv" hidden></label>'
      +'<button class="btn" id="lbReviewBackup77" type="button">置換前メモの控え</button></div>'
      +'<div class="v77-report" id="lbReviewStatus77">未取り込み。iPhoneの「ファイル」からLetterboxdのZIPを選択できます。</div>';
    dataPage.insertBefore(panel,dataPage.firstChild);
    const status=document.getElementById('lbReviewStatus77');
    function downloadOld(){
      let backup;
      try{backup=JSON.parse(localStorage.getItem(noteKey)||'null')}catch{}
      if(!backup){status.textContent='まだ置換前メモの控えはありません。';return;}
      download('movie30-before-letterboxd-reviews.json',JSON.stringify(backup,null,2),'application/json');
    }
    document.getElementById('lbReviewBackup77').onclick=downloadOld;
    document.getElementById('lbReviewFile77').onchange=async e=>{
      const file=e.target.files?.[0];e.target.value='';if(!file)return;
      status.className='v77-report';
      status.textContent='ZIPのレビューを読み込み、作品照合中…';
      try{
        const bundle=await loadBundle(file),p=prepare(bundle);
        if(p.valid<100||p.notes.size<100)throw new Error('レビュー件数が想定より少ないため中止しました。レビュー本体のCSVかZIPを選んでください。');
        const existing=Object.entries(state.letterboxdMeta||{}).filter(([,m])=>typeof m.note==='string'&&m.note.trim()).map(([id,m])=>({id,title:displayTitle(filmById(id)||{id,title:id}),note:m.note}));
        const warn=p.unmatched.length?'一致しない作品 '+p.unmatched.length+'件（あとで画面に表示）\n':'';
        const yes=confirm('Letterboxdレビュー '+p.valid+'件を読み込みました。\n作品への一致 '+p.notes.size+'本、未一致 '+p.unmatched.length+'件。\n既存メモ '+existing.length+'件をレビューで置き換えます。\n\n点数や順位は変更しません。続行しますか？');
        if(!yes){status.textContent='確認画面でキャンセルしました。データは変更していません。';return;}
        try{localStorage.setItem(noteKey,JSON.stringify({createdAt:new Date().toISOString(),notes:existing}))}catch(err){console.warn('memo backup unavailable',err)}
        state.letterboxdMeta=state.letterboxdMeta||{};
        for(const m of Object.values(state.letterboxdMeta)){if(m&&typeof m==='object')delete m.note;}
        for(const [id,text] of p.notes){
          const old=state.letterboxdMeta[id]||{};
          state.letterboxdMeta[id]={...old,note:text,noteSource:'letterboxd-export',noteImportedAt:new Date().toISOString()};
        }
        save();
        const selected=selectedId&&filmById(selectedId);
        if(selected){
          const preview=document.getElementById('note66');
          if(preview)preview.value=state.letterboxdMeta[selected.id]?.note||'';
        }
        status.className='v77-report ok';
        status.textContent='反映完了：レビュー '+p.valid+'件（'+p.notes.size+'作品、うち複数レビュー '+p.multi+'作品）。'
          +'\n元の一言メモは '+existing.length+'件置換。控えは「置換前メモの控え」から取得可能。'
          +'\n作品が見つからず未反映 '+p.unmatched.length+'件。'
          +(p.unmatched.length?'\n未反映：'+p.unmatched.map(r=>r.title+' ('+r.year+')').join('、'):'')
          +'\n※点数・同点内順位・ジャンルは維持。';
        toast('Letterboxdレビュー '+p.notes.size+'作品を反映しました');
      }catch(err){
        console.error(err);
        status.className='v77-report bad';
        status.textContent='読み込みに失敗：'+String(err?.message||err);
      }
    };
  }
  window.__movie30ReviewImportBuild=BUILD;
})();
;
// Feature module 63
(() => {
  // v78: remove the user's explicitly approved obsolete note even if Safari
  // still holds a local copy older than live-state.json. Match the exact legacy
  // content so any new manual or imported review is left untouched.
  const id='custom-1791377114135-l3hd';
  const old=state.letterboxdMeta?.[id]?.note;
  if(typeof old==='string' && old.length===453 && old.startsWith('1. 「遺体は一体……」／上川隆也')){
    delete state.letterboxdMeta[id].note;
    const preview=document.getElementById('note66');
    if(preview && selectedId===id) preview.value='';
    save();
  }
})();
;
// Feature module 64
(() => {
  // v79: pull-down dismissal and stable iOS sheet scrolling.
  // Does not mutate movie data, rankings, scores or notes.
  const overlay=document.getElementById('sheetBg');
  const sheet=overlay?.querySelector('.sheet');
  if(!overlay||!sheet)return;
  const rules=document.createElement('style');
  rules.textContent=[
    '#sheetBg{overscroll-behavior:contain;overflow:hidden}',
    '#sheetBg.open{touch-action:pan-y}',
    '#sheetBg > .sheet{position:relative;overflow-x:hidden;overflow-y:auto;overscroll-behavior-y:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;max-height:88dvh;will-change:transform}',
    '#sheetBg .v79-pull-bar{position:sticky;top:-14px;z-index:25;margin:-14px -14px 8px;min-height:42px;padding:13px 14px 9px;display:flex;align-items:center;justify-content:center;background:#11161d;border-radius:20px 20px 0 0;touch-action:none;user-select:none;-webkit-user-select:none}',
    '#sheetBg .v79-pull-bar .handle{margin:0;pointer-events:none}',
    '#sheetBg .v79-close{position:absolute;right:13px;top:5px;min-width:66px;min-height:32px;border-radius:999px;border:1px solid #354356;background:#19222e;color:#e4ebf5;font-size:12px;font-weight:650;cursor:pointer;touch-action:manipulation}',
    '#sheetBg .v79-pull-bar:active .handle{background:#99a9bc}',
    '#sheetBg .v79-pull-bar .v79-hint{position:absolute;left:12px;font-size:9px;color:#8793a5}',
    '@media (prefers-reduced-motion:reduce){#sheetBg > .sheet{scroll-behavior:auto!important}}'
  ].join('');
  document.head.appendChild(rules);
  const bar=document.createElement('div');
  bar.className='v79-pull-bar';
  bar.setAttribute('aria-label','下に引っ張ると閉じます');
  bar.innerHTML='<span class="v79-hint">↓ 引っ張って閉じる</span><button class="v79-close" type="button" aria-label="映画の詳細を閉じる">閉じる</button>';
  const handle=sheet.querySelector(':scope > .handle');
  if(handle)bar.insertBefore(handle,bar.firstChild);
  else{
    const h=document.createElement('div');h.className='handle';
    bar.insertBefore(h,bar.firstChild);
  }
  sheet.insertBefore(bar,sheet.firstChild);

  const previousOpen=openSheet, previousClose=closeSheet;
  let pageLocked=false,priorOverflowHtml='',priorOverflowBody='';
  let gesture=null,closeTimer=0;
  function lockBehind(){
    if(pageLocked)return;
    pageLocked=true;
    priorOverflowHtml=document.documentElement.style.overflow;
    priorOverflowBody=document.body.style.overflow;
    document.documentElement.style.overflow='hidden';
    document.body.style.overflow='hidden';
  }
  function unlockBehind(){
    if(!pageLocked)return;
    pageLocked=false;
    document.documentElement.style.overflow=priorOverflowHtml;
    document.body.style.overflow=priorOverflowBody;
  }
  function resetSheetVisual(){
    if(closeTimer){clearTimeout(closeTimer);closeTimer=0;}
    sheet.style.transition='';
    sheet.style.transform='';
    gesture=null;
  }
  openSheet=function(...args){
    resetSheetVisual();
    const result=previousOpen.apply(this,args);
    if(overlay.classList.contains('open')){
      sheet.scrollTop=0;
      lockBehind();
    }
    return result;
  };
  closeSheet=function(...args){
    resetSheetVisual();
    let result;
    try{result=previousClose.apply(this,args)}
    finally{unlockBehind();}
    return result;
  };
  bar.querySelector('.v79-close').onclick=e=>{
    e.preventDefault();e.stopPropagation();closeSheet();
  };
  function scrollableChild(target){
    let node=target;
    while(node&&node!==sheet&&node!==overlay){
      if(node instanceof HTMLElement){
        const style=getComputedStyle(node);
        if(/auto|scroll/.test(style.overflowY)&&node.scrollHeight>node.clientHeight+2)return node;
      }
      node=node.parentElement;
    }
    return null;
  }
  sheet.addEventListener('touchstart',event=>{
    gesture=null;
    if(!overlay.classList.contains('open')||event.touches.length!==1)return;
    const target=event.target;
    if(!(target instanceof Element))return;
    const fromHandle=bar.contains(target);
    if(!fromHandle&&target.closest('button,input,select,[contenteditable="true"],[role="button"]'))return;
    if(target.closest('textarea')&&!target.closest('#note66'))return;
    const child=scrollableChild(target);
    const t=event.touches[0];
    // Keep native content scrolling, but remember quick downward flicks started
    // lower in the sheet even if its content is currently scrolled.
    const nativeScrolling=!fromHandle&&(sheet.scrollTop>1||(child&&child.scrollTop>1));
    const box=sheet.getBoundingClientRect();
    gesture={y:t.clientY,x:t.clientX,fromHandle,nativeScrolling,
      fromLowerHalf:t.clientY>=box.top+box.height*0.48,
      dragging:false,dy:0,started:performance.now()};
  },{passive:true});
  sheet.addEventListener('touchmove',event=>{
    const g=gesture;
    if(!g||event.touches.length!==1||!overlay.classList.contains('open'))return;
    const t=event.touches[0],dy=t.clientY-g.y,dx=t.clientX-g.x;
    if(dy<0||(Math.abs(dx)>11&&Math.abs(dx)>Math.abs(dy))){gesture=null;return;}
    g.dy=Math.max(0,dy);
    // When the user begins below a scrolled area, don't steal native scrolling.
    // A quick flick from the lower half may still dismiss at touchend.
    if(g.nativeScrolling)return;
    if(!g.dragging){
      if(dy<7||dy<Math.abs(dx)*1.1)return;
      g.dragging=true;
    }
    if(event.cancelable)event.preventDefault();
    sheet.style.transition='none';
    sheet.style.transform='translate3d(0,'+Math.min(320,Math.round(g.dy*0.85))+'px,0)';
  },{passive:false});
  function finishTouch(cancelled,event){
    const g=gesture;gesture=null;
    if(!g)return;
    const touch=event.changedTouches?.[0];
    if(touch)g.dy=Math.max(g.dy,touch.clientY-g.y);
    const speed=g.dy/Math.max(1,performance.now()-g.started);
    const normalDismiss=g.dragging&&(g.dy>=105||(g.dy>55&&speed>0.7));
    // A lower-half flick works even after the sheet has been scrolled.
    // Require both distance and velocity so slow reading scrolls remain native.
    const lowerFlick=g.nativeScrolling&&g.fromLowerHalf&&
      ((g.dy>=65&&speed>0.55)||g.dy>=140);
    if(!g.dragging&&!lowerFlick)return;
    if(!cancelled&&(normalDismiss||lowerFlick)){
      sheet.style.transition='transform 150ms ease-out';
      sheet.style.transform='translate3d(0,100dvh,0)';
      closeTimer=setTimeout(()=>{
        closeTimer=0;
        if(overlay.classList.contains('open'))closeSheet();
        else resetSheetVisual();
      },155);
    }else if(g.dragging){
      sheet.style.transition='transform 160ms ease-out';
      sheet.style.transform='';
      closeTimer=setTimeout(()=>{closeTimer=0;sheet.style.transition='';},180);
    }
  }
  sheet.addEventListener('touchend',event=>finishTouch(false,event),{passive:true});
  sheet.addEventListener('touchcancel',event=>finishTouch(true,event),{passive:true});
  overlay.addEventListener('touchmove',event=>{
    if(event.target===overlay&&event.cancelable)event.preventDefault();
  },{passive:false});
  const observer=new MutationObserver(()=>{
    if(overlay.classList.contains('open'))lockBehind();
    else unlockBehind();
  });
  observer.observe(overlay,{attributes:true,attributeFilter:['class']});
})();
;

// Feature module 66
(() => {
  'use strict';
  // The upper "鑑賞済み・点数未設定" card already displays these two films.
  // Do not delete underlying films or their unscored status.
  const css=document.createElement('style');
  css.textContent='#lbPendingPanel68{display:none!important}';
  document.head.appendChild(css);
  document.getElementById('lbPendingPanel68')?.remove();
  const earlierRenderRank=renderRank;
  renderRank=function(...args){
    const result=earlierRenderRank.apply(this,args);
    document.getElementById('lbPendingPanel68')?.remove();
    return result;
  };

  // Letterboxd <description> contains HTML, including a poster and the written review.
  // Convert only user-authored text, preserving paragraph and line breaks.
  function reviewText(description){
    if(!description||!String(description).trim())return '';
    const d=new DOMParser().parseFromString(description,'text/html');
    d.querySelectorAll('img,script,style,iframe,svg,video,audio').forEach(e=>e.remove());
    d.querySelectorAll('br').forEach(e=>e.replaceWith(d.createTextNode('\n')));
    d.querySelectorAll('p,div,li,blockquote').forEach(e=>e.after(d.createTextNode('\n\n')));
    return (d.body.textContent||'').replace(/\u00a0/g,' ').replace(/[ \t]+\n/g,'\n')
      .replace(/\n[ \t]+/g,'\n').replace(/\n{3,}/g,'\n\n').trim();
  }
  const normalize=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
  const fold=s=>String(s||'').replace(/\s+/g,' ').trim();
  const previousParse=parseLbRss;
  let lastParsed=[];
  parseLbRss=function(xml){
    const items=previousParse(xml);
    const doc=new DOMParser().parseFromString(xml,'application/xml');
    if(doc.querySelector('parsererror'))return items;
    const extra=[...doc.querySelectorAll('item')].filter(it=>
      childTextByLocal(it,'filmTitle')&&childTextByLocal(it,'filmYear')
    );
    const canon=v=>String(v||'').replace(/[?#].*$/,'').replace(/\/+$/,'').toLowerCase();
    const nodeFor=raw=>{
      const url=canon(raw?.link||raw?.uri);
      if(url){
        const byUrl=extra.filter(it=>canon(childTextByLocal(it,'link'))===url);
        if(byUrl.length===1)return byUrl[0];
      }
      const title=normalize(raw?.title||raw?.englishTitle||raw?.originalTitle);
      const year=Number(raw?.year)||0;
      if(title){
        const byTitle=extra.filter(it=>
          normalize(childTextByLocal(it,'filmTitle'))===title &&
          (!year||Number(childTextByLocal(it,'filmYear'))===year)
        );
        if(byTitle.length===1)return byTitle[0];
      }
      const tmdb=String(raw?.tmdbId||raw?.letterboxdMovieId||'').trim();
      if(tmdb){
        const byTmdb=extra.filter(it=>
          childTextByLocal(it,'movieId')===tmdb &&
          (!year||Number(childTextByLocal(it,'filmYear'))===year)
        );
        if(byTmdb.length===1)return byTmdb[0];
      }
      return null;
    };
    const withReview=items.map(raw=>{
      const item=nodeFor(raw);
      if(!item)return raw;
      return {...raw,
        review:reviewText(childTextByLocal(item,'description')),
        reviewGuid:childTextByLocal(item,'guid'),
        reviewRewatch:childTextByLocal(item,'rewatch'),
      };
    });
    lastParsed=withReview;
    return withReview;
  };
  function lookupFilm(raw){
    const options=allFilms();
    const year=Number(raw.year)||0;
    const url=String(raw.link||'').replace(/\/+$/,'');
    const byUri=url?options.filter(f=>String(f.uri||'').replace(/\/+$/,'')===url):[];
    if(byUri.length===1)return byUri[0];
    if(raw.tmdbId){
      const byTmdb=options.filter(f=>{
        const m=state.letterboxdMeta?.[f.id]||{};
        if(m.contentType==='tv_episode'||m.contentType==='tv_series')return false;
        return String(titleInfo(f).tmdbId||f.tmdbId||'')===String(raw.tmdbId);
      });
      if(byTmdb.length===1)return byTmdb[0];
    }
    const key=normalize(raw.title);
    if(!key)return null;
    const named=options.filter(f=>{
      const n=titleInfo(f);
      return [displayTitle(f),n.title,n.englishTitle,n.originalTitle,f.lbTitle].some(t=>normalize(t)===key);
    });
    const byYear=named.filter(f=>Number(f.year)===year);
    if(byYear.length===1)return byYear[0];
    if(named.length===1 && (!year||!Number(named[0].year)||Math.abs(Number(named[0].year)-year)<=2))return named[0];
    const near=named.filter(f=>year&&Math.abs(Number(f.year)-year)<=2);
    return near.length===1?near[0]:null;
  }
  function collectReviews(items){
    state.letterboxdMeta=state.letterboxdMeta||{};
    let added=0,updated=0,already=0,manual=0,unmatched=0;
    const seen=new Set();
    for(const raw of items){
      const body=String(raw.review||'').trim();
      if(!body)continue;
      const f=lookupFilm(raw);
      if(!f){unmatched++;continue;}
      const guid=String(raw.reviewGuid||raw.link+'|'+raw.watchedDate+'|'+raw.title);
      if(seen.has(guid))continue;
      seen.add(guid);
      const id=f.id,m=state.letterboxdMeta[id]||{};
      const previous=String(m.note||'');
      const register=m.rssReviewRecords&&typeof m.rssReviewRecords==='object'
        ?{...m.rssReviewRecords}:{};
      const old=register[guid];
      if(m.noteSource==='manual'){
        // Only a whole-note match proves there are no independent in-app edits.
        // Matching a substring would discard edits to other rewatch reviews or notes.
        if(typeof old?.body!=='string'||!(previous===old.body||old.block&&previous===old.block)){
          manual++;continue;
        }
        m.noteSource='letterboxd-rss';
        delete m.noteEditedAt;
      }
      if(old?.body===body){already++;continue;}
      const date=raw.watchedDate||'日付未設定';
      const block='【'+date+(raw.reviewRewatch==='Yes'?'・再鑑賞':'・Letterboxd RSS')+'】\n'+body;

      let next=previous,change='';
      if(!previous){
        next=body;change='added';
        register[guid]={body,block:body};
      }else if(old && typeof old.body==='string'){
        // Update an identifiable previous RSS block, never overwrite text edited in-app.
        if(previous===old.body || old.block && previous.includes(old.block)){
          const oldBlock=previous===old.body?old.body:old.block;
          next=previous.replace(oldBlock,()=>previous===old.body?body:block);
          change='updated';
          register[guid]={body,block:next===body?body:block};
        }else{
          manual++;continue;
        }
      }else if(fold(previous).includes(fold(body))){
        // The same review was already imported from the Letterboxd ZIP.
        register[guid]={body,block:''};already++;
      }else{
        // Preserve ZIP reviews (including rewatches); append distinct RSS entries once.
        next=previous+'\n\n────────────\n\n'+block;change='added';
        register[guid]={body,block};
      }
      if(next!==previous){
        m.note=next;
        m.noteSource=previous?(m.noteSource||'letterboxd-export'):'letterboxd-rss';
        m.noteImportedAt=new Date().toISOString();
        if(change==='updated')updated++;
        else added++;
      }
      m.rssReviewRecords=register;
      state.letterboxdMeta[id]=m;
    }
    if(added||updated||already){
      // Registering previously imported reviews is needed to avoid repeat imports.
      save();
      const preview=document.getElementById('note66');
      if(preview && selectedId)preview.value=state.letterboxdMeta[selectedId]?.note||'';
    }
    return {added,updated,already,manual,unmatched};
  }
  const previousSync=syncLetterboxd;
  syncLetterboxd=async function(...args){
    lastParsed=[];
    const result=await previousSync.apply(this,args);
    if(result===false)return result;
    if(!lastParsed.length)return result;
    const stat=collectReviews(lastParsed);
    const label=document.getElementById('lbStatus');
    if(label){
      const parts=[];
      if(stat.added)parts.push('レビュー追加 '+stat.added+'件');
      if(stat.updated)parts.push('レビュー更新 '+stat.updated+'件');
      if(stat.already)parts.push('レビュー既存 '+stat.already+'件');
      if(stat.manual)parts.push('手編集保護 '+stat.manual+'件');
      if(stat.unmatched)parts.push('レビュー未一致 '+stat.unmatched+'件');
      if(parts.length)label.textContent+=' ／ '+parts.join('・');
    }
    return result;
  };
  // Some previous patches attached a direct callback. Make the button use this wrapper.
  const button=document.getElementById('syncLetterboxd');
  if(button)button.onclick=()=>syncLetterboxd(false);
  window.__movie30RssReviewSync80=true;
})();
;
// Feature module 67
// v81 retired: the TV-aware Japanese title policy is implemented in v82.
;
// Feature module 68
(() => {
  'use strict';
  // v82: type-aware Letterboxd identity, TV season/episode localization, and safe backfill.
  // Never change exactScores, rankOrder, assignments, starOverrides or review text here.
  const BUILD='20261010l', TV_CACHE='movie30_tv_catalog_v82';
  const norm=v=>String(v||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
  const canonicalUri=v=>String(v||'').replace(/[?#].*$/,'').replace(/\/+$/,'').toLowerCase();
  const BM_PREFIX=/^Black\s+Mirror\s*[:：]\s*(.+)$/i;
  // Japanese episode titles already checked against Japanese distribution listings.
  const bmKnown=[
    ['The National Anthem','国歌',1,1],
    ['Fifteen Million Merits','1500万メリット',1,2],
    ['The Entire History of You','人生の軌跡のすべて',1,3],
    ['Be Right Back','ずっと側にいて',2,1],
    ['White Bear','シロクマ',2,2],
    ['The Waldo Moment','時の“クマ”ウォルドー',2,3],
    ['White Christmas','ホワイトクリスマス',2,4],
    ['Nosedive','ランク社会',3,1],
    ['Playtest','拡張現実ゲーム',3,2],
    ['Shut Up and Dance','秘密',3,3],
    ['San Junipero','サン・ジュニペロ',3,4],
    ['Men Against Fire','虫けら掃討作戦',3,5],
    ['Hated in the Nation','殺意の追跡',3,6]
  ];
  const bmMap=new Map(bmKnown.map(([en,ja,s,e])=>[norm(en),{en,ja,s,e}]));
  const bmOldIds={
    'custom-1791447953969-ah3e':'The National Anthem',
    'custom-1791449338315-twqr':'Fifteen Million Merits',
    'custom-1791469824035-6gcd':'The Entire History of You',
    'custom-1791469823654-dpbh':'Be Right Back'
  };
  const tvRequests=new Map(),searchRequests=new Map(),episodeMetaByUri=new Map();
  let parsedLast=[];
  let statusEl=null;
  function episodeParts(title){
    const m=String(title||'').trim().match(/^(.{2,75}?)\s*[:：]\s*(.{2,})$/);
    return m?{series:m[1].trim(),episode:m[2].trim()}:null;
  }
  function englishOf(f){
    if(bmOldIds[f.id])return 'Black Mirror: '+bmOldIds[f.id];
    const i=titleInfo(f);
    for(const v of [i.englishTitle,i.originalTitle,f.lbTitle,f.englishTitle,f.title,i.title]){
      if(BM_PREFIX.test(String(v||'')))return 'Black Mirror: '+String(v).match(BM_PREFIX)[1].trim();
    }
    for(const v of [i.title,f.title]){
      const m=String(v||'').match(/^ブラック[・･]ミラー[「『](.+)[」』]$/);
      if(m){const k=bmKnown.find(x=>x[1]===m[1]);if(k)return 'Black Mirror: '+k[0];}
    }
    return '';
  }
  function kind(raw){
    const t=String(raw?.title||'');
    if(BM_PREFIX.test(t))return 'tv_episode';
    if(raw?.tmdbType==='tv'||raw?.tvId)return episodeParts(t)?'tv_episode':'tv_series';
    return episodeParts(t)?'candidate_episode':'movie';
  }
  // Make RSS deduplication key title+year for episode candidates, not the untrusted
  // movieId: Letterboxd can attach the same TMDb movieId to different episodes.
  const parseBefore=parseLbRss;
  parseLbRss=function(xml){
    const items=parseBefore(xml);
    parsedLast=items.map(raw=>{
      const out={...raw};
      const k=kind(out);
      if(k!=='movie'){
        out.letterboxdMovieId=out.tmdbType==='movie'?out.tmdbId:null;
        out.tvId=out.tmdbType==='tv'?out.tmdbId:null;
        out.tmdbId=null;
        out.tmdbType=k;
      }
      return out;
    });
    return parsedLast;
  };
  function aliases(f){
    const x=titleInfo(f);
    const values=[x.title,x.originalTitle,x.englishTitle,f.title,f.lbTitle,f.originalTitle,f.englishTitle];
    if(englishOf(f))values.push(englishOf(f));
    return new Set(values.map(norm).filter(Boolean));
  }
  findExistingFilm=function(raw){
    if(!raw)return null;
    const available=allFilms();
    const uri=canonicalUri(raw.link||raw.uri);
    if(uri){
      const exact=available.filter(f=>canonicalUri(f.uri)===uri);
      if(exact.length===1)return exact[0];
    }
    const title=norm(raw.title||raw.englishTitle||raw.originalTitle);
    const year=Number(raw.year)||0;
    if(title){
      const same=available.filter(f=>aliases(f).has(title)&&(!year||!Number(f.year)||Math.abs(Number(f.year)-year)<=2));
      if(same.length===1)return same[0];
      if(same.length>1){
        const byUri=same.filter(f=>uri&&canonicalUri(f.uri)===uri);
        return byUri.length===1?byUri[0]:null;
      }
    }
    // A bare TMDb ID is never an episode identifier. For films, require a
    // compatible release year, a single match and no existing TV episode metadata.
    if(kind(raw)!=='movie'||!raw.tmdbId)return null;
    const matches=available.filter(f=>{
      const m=state.letterboxdMeta?.[f.id]||{};
      if(m.contentType==='tv_episode'||m.contentType==='tv_series')return false;
      // A manually added film can have its verified ID only in the poster
      // metadata. Letterboxd may later change its title and URL slug.
      const id=titleInfo(f).tmdbId||f.tmdbId||m.poster84?.tmdbId;
      return id&&String(id)===String(raw.tmdbId)&&(!year||!Number(f.year)||Math.abs(year-Number(f.year))<=1);
    });
    return matches.length===1?matches[0]:null;
  };

  const readCache=()=>{try{return JSON.parse(localStorage.getItem(TV_CACHE)||'{}')||{}}catch(_){return {}}};
  let tvCache=readCache();
  const saveCache=()=>{try{localStorage.setItem(TV_CACHE,JSON.stringify(tvCache))}catch(_){}};
  const cached=(key)=>{const x=tvCache[key];return x&&Date.now()-x.at<21*86400000?x.data:null;};
  const cache=(key,data)=>{tvCache[key]={at:Date.now(),data};saveCache();return data;};
  const credential=()=>{try{return !!getTmdbCredential()}catch(_){return false}};
  async function tvInfo(id){
    const key='show:'+id,old=cached(key);if(old)return old;
    if(!credential())return null;
    if(!tvRequests.has(key))tvRequests.set(key,(async()=>{
      const [en,ja]=await Promise.all([
        tmdbFetch('/tv/'+id,{language:'en-US'}),
        tmdbFetch('/tv/'+id,{language:'ja-JP'}).catch(()=>null)
      ]);
      return cache(key,{enName:en.name||'',jaName:ja?.name||'',seasons:(en.seasons||[]).filter(s=>s.season_number>=0).map(s=>({n:s.season_number,year:Number((s.air_date||'').slice(0,4))||0}))});
    })().catch(()=>null).finally(()=>tvRequests.delete(key)));
    return tvRequests.get(key);
  }
  async function seasonInfo(id,n){
    const key='season:'+id+':'+n,old=cached(key);if(old)return old;
    if(!credential())return null;
    if(!tvRequests.has(key))tvRequests.set(key,(async()=>{
      const [en,ja]=await Promise.all([
        tmdbFetch('/tv/'+id+'/season/'+n,{language:'en-US'}),
        tmdbFetch('/tv/'+id+'/season/'+n,{language:'ja-JP'}).catch(()=>null)
      ]);
      const localized=new Map((ja?.episodes||[]).map(e=>[e.episode_number,String(e.name||'').trim()]));
      return cache(key,(en.episodes||[]).map(e=>({
        s:Number(e.season_number??n),e:Number(e.episode_number),id:e.id,
        en:String(e.name||'').trim(),ja:localized.get(e.episode_number)||'',
        year:Number((e.air_date||'').slice(0,4))||0,runtime:e.runtime||null
      })));
    })().catch(()=>null).finally(()=>tvRequests.delete(key)));
    return tvRequests.get(key);
  }
  async function seriesIdFor(name){
    if(norm(name)===norm('Black Mirror'))return 42009;
    if(!credential())return null;
    const key=norm(name);
    if(!searchRequests.has(key))searchRequests.set(key,(async()=>{
      const result=await tmdbFetch('/search/tv',{query:name,language:'en-US'});
      const exact=(result.results||[]).filter(x=>norm(x.name)===key||norm(x.original_name)===key);
      return exact.length===1?exact[0].id:null;
    })().catch(()=>null).finally(()=>searchRequests.delete(key)));
    return searchRequests.get(key);
  }
  async function findEpisode(sid,episode,year){
    const series=await tvInfo(sid);if(!series)return null;
    const y=Number(year)||0;
    const all=series.seasons.filter(x=>x.n>=0);
    const near=y?all.filter(x=>x.year&&Math.abs(x.year-y)<=2):all;
    const first=near.length?near:all;
    async function inspect(seasons){
      // No fuzzy matching: do not ever bind a review to an adjacent episode.
      const batches=await Promise.all(seasons.slice(0,18).map(async x=>seasonInfo(sid,x.n)));
      const found=batches.flatMap(a=>a||[]).filter(e=>norm(e.en)===norm(episode)&&(!y||!e.year||Math.abs(y-e.year)<=2));
      return found.length===1?found[0]:null;
    }
    return (await inspect(first))||(near.length&&near.length!==all.length?await inspect(all.filter(x=>!near.includes(x))):null);
  }
  function japaneseEpisode(en,ja){return ja&&norm(ja)!==norm(en)?ja:'';}
  const enrichBefore=enrichFromTmdb;
  enrichFromTmdb=async function(meta){
    const k=kind(meta);
    if(k==='tv_series'){
      const sid=Number(meta.tvId)||0;
      if(!sid)return {...meta,tmdbId:null};
      const details=await tvInfo(sid);
      const localized=details?.jaName&&norm(details.jaName)!==norm(details.enName)?details.jaName:meta.title;
      return {...meta,title:localized,englishTitle:details?.enName||meta.title,
        tmdbId:null,tmdbType:'tv_series',tmdbSeriesId:sid};
    }
    if(k==='tv_episode'||k==='candidate_episode'){
      const parts=episodeParts(meta.title);
      const bm=parts&&norm(parts.series)===norm('Black Mirror');
      const known=bm&&bmMap.get(norm(parts.episode));
      let sid=Number(meta.tvId)||0;
      if(!sid&&parts)sid=await seriesIdFor(parts.series)||0;
      const hit=sid&&parts&&credential()?await findEpisode(sid,parts.episode,meta.year):null;
      if(hit||bm){
        const details=sid?await tvInfo(sid):null;
        const enSeries=details?.enName||parts?.series||'';
        const jpSeries=bm?'ブラック・ミラー':(details?.jaName&&norm(details.jaName)!==norm(enSeries)?details.jaName:enSeries);
        const jaTitle=japaneseEpisode(hit?.en,hit?.ja)||(known?.ja||'');
        const title=jaTitle?jpSeries+'「'+jaTitle+'」':meta.title;
        const enriched={...meta,title,englishTitle:meta.title,originalTitle:meta.title,
          tmdbId:null,tmdbType:'tv_episode',tmdbSeriesId:sid||42009,
          seasonNumber:hit?.s??known?.s??null,episodeNumber:hit?.e??known?.e??null,
          episodeTmdbId:hit?.id||null};
        if(meta.link||meta.uri)episodeMetaByUri.set(canonicalUri(meta.link||meta.uri),enriched);
        return enriched;
      }
    }
    // The title was not verified as a TV episode. Preserve the film path,
    // including the original Letterboxd movieId for colon-titled movies.
    return enrichBefore({...meta,tmdbId:meta.tmdbId||meta.letterboxdMovieId||null,
      tmdbType:meta.tmdbType==='tv_series'?'tv':'movie'});
  };
  function setMedia(f,k){
    if(k!=='tv_episode'&&k!=='tv_series')return;
    state.mediaTypeOverrides[f.id]='drama';
    // Keep the older v33 media-filter store in sync for subsequent reloads.
    try{
      const key='movie30_media_v33_v1',data=JSON.parse(localStorage.getItem(key)||'{}')||{};
      if(data[f.id]!=='drama'){data[f.id]='drama';localStorage.setItem(key,JSON.stringify(data));}
      const tvKey='movie30_media_drama_ids_v1',list=JSON.parse(localStorage.getItem(tvKey)||'[]')||[];
      if(!list.includes(f.id)){list.push(f.id);localStorage.setItem(tvKey,JSON.stringify(list));}
    }catch(_){}
  }
  function storeTv(f,meta){
    if(!f||!meta||!['tv_episode','tv_series'].includes(meta.tmdbType))return false;
    const original=state.letterboxdMeta?.[f.id]||{};
    state.letterboxdMeta=state.letterboxdMeta||{};
    const newMeta={...original,contentType:meta.tmdbType,
      tmdbSeriesId:meta.tmdbSeriesId||null,
      seasonNumber:meta.seasonNumber??null,
      episodeNumber:meta.episodeNumber??null,
      episodeTmdbId:meta.episodeTmdbId||null,
      letterboxdMovieId:meta.letterboxdMovieId||original.letterboxdMovieId||null};
    state.letterboxdMeta[f.id]=newMeta;
    setMedia(f,meta.tmdbType);
    if(meta.tmdbType==='tv_episode'){
      // Do not interpret a Letterboxd standalone movie ID as a series/episode ID.
      if(f.source==='letterboxd'&&f.tmdbId){newMeta.legacyMovieId=f.tmdbId;f.tmdbId=null;}
      const override=state.titleOverrides[f.id]||{};
      if(override.tmdbId){newMeta.legacyMovieId=override.tmdbId;delete override.tmdbId;}
      const wanted=String(meta.title||'');
      const current=displayTitle(f),en=String(meta.englishTitle||'');
      if(wanted&&wanted!==current&&
        (norm(current)===norm(en)||norm(current)===norm(f.title)||englishOf(f)||original.titleSource==='tmdb-tv')){
        state.titleOverrides[f.id]={...override,title:wanted,englishTitle:en||override.englishTitle||f.englishTitle||''};
        newMeta.titleSource='tmdb-tv';
      }
    }else if(meta.title&&displayTitle(f)===f.title&&meta.title!==f.title){
      state.titleOverrides[f.id]={...(state.titleOverrides[f.id]||{}),title:meta.title,englishTitle:meta.englishTitle||''};
      newMeta.titleSource='tmdb-tv';
    }
    return true;
  }
  const oldAddLb=addLbFilm;
  addLbFilm=function(meta){
    const f=oldAddLb(meta);
    if(f&&['tv_episode','tv_series'].includes(meta?.tmdbType)){storeTv(f,meta);save(false);}
    return f;
  };
  function backfillBlackMirror(){
    let n=0;
    for(const f of allFilms()){
      const en=englishOf(f),match=en.match(BM_PREFIX);
      if(!match)continue;
      const known=bmMap.get(norm(match[1]));
      const old=state.letterboxdMeta?.[f.id]||{};
      const m={...old,contentType:'tv_episode',tmdbSeriesId:42009,
        seasonNumber:known?.s??old.seasonNumber??null,episodeNumber:known?.e??old.episodeNumber??null};
      state.letterboxdMeta=state.letterboxdMeta||{};
      if(JSON.stringify(old)!==JSON.stringify(m))n++;
      state.letterboxdMeta[f.id]=m;
      if(state.mediaTypeOverrides[f.id]!=='drama')n++;
      setMedia(f,'tv_episode');
      const wanted=known?'ブラック・ミラー「'+known.ja+'」':'';
      if(wanted&&displayTitle(f)!==wanted){
        state.titleOverrides[f.id]={...(state.titleOverrides[f.id]||{}),title:wanted,englishTitle:en};
        n++;
      }
      if(state.titleOverrides[f.id]?.tmdbId){
        m.legacyMovieId=state.titleOverrides[f.id].tmdbId;
        delete state.titleOverrides[f.id].tmdbId;
        n++;
      }
      if(f.source==='letterboxd'&&f.tmdbId){
        m.legacyMovieId=m.legacyMovieId||f.tmdbId;
        m.letterboxdMovieId=m.letterboxdMovieId||f.tmdbId;f.tmdbId=null;n++;
      }
    }
    if(n)save(false);
    return n;
  }
  const oldRender=render,oldRank=renderRank,oldOpen=openSheet;
  render=function(...a){backfillBlackMirror();return oldRender.apply(this,a);};
  renderRank=function(...a){backfillBlackMirror();return oldRank.apply(this,a);};
  openSheet=function(...a){
    const out=oldOpen.apply(this,a);
    const id=a[0],m=state.letterboxdMeta?.[id];
    const metaEl=document.getElementById('sheetMeta');
    if(metaEl&&m?.contentType==='tv_episode'){
      const label='ドラマ・各話'+(m.seasonNumber!=null&&m.episodeNumber!=null?' · S'+m.seasonNumber+'E'+m.episodeNumber:'');
      if(!metaEl.textContent.includes(label))metaEl.textContent+=' · '+label;
    }
    return out;
  };

  const oldSync=syncLetterboxd;
  syncLetterboxd=async function(...a){
    parsedLast=[];
    const result=await oldSync.apply(this,a);
    if(result===false)return result;
    let changed=0;
    for(const raw of parsedLast){
      const meta=episodeMetaByUri.get(canonicalUri(raw.link||raw.uri));
      if(!meta)continue;
      const f=findExistingFilm(raw);
      if(f&&storeTv(f,meta))changed++;
    }
    if(changed){save(false);render();}
    backfillBlackMirror();
    return result;
  };
  const syncBtn=document.getElementById('syncLetterboxd');
  if(syncBtn)syncBtn.onclick=()=>syncLetterboxd(false);

  async function refreshTvTitles(force=false){
    if(!credential()){
      if(statusEl)statusEl.textContent='TMDbキー未設定：確認済みの邦題は表示済み。その他の作品はキー設定後に取得できます。';
      return;
    }
    if(force){tvCache={};saveCache();}
    let updated=0,checked=0,fail=0;
    const targets=allFilms().filter(f=>englishOf(f)||state.letterboxdMeta?.[f.id]?.contentType==='tv_episode');
    for(const f of targets){
      const en=englishOf(f)||titleInfo(f).englishTitle||f.lbTitle||'';
      if(!episodeParts(en))continue;
      const prior=state.letterboxdMeta?.[f.id]||{};
      try{
        const enriched=await enrichFromTmdb({title:en,englishTitle:en,year:f.year,
          link:f.uri,tmdbType:'tv_episode',tvId:prior.tmdbSeriesId||undefined,
          letterboxdMovieId:prior.letterboxdMovieId||null});
        if(enriched.tmdbType==='tv_episode'){
          const before=displayTitle(f);
          storeTv(f,enriched);
          if(before!==displayTitle(f))updated++;
          checked++;
        }
      }catch(_){fail++;}
    }
    if(checked){save(false);render();}
    if(statusEl)statusEl.textContent='ドラマ各話照合：'+checked+'話、邦題更新 '+updated+'話'+(fail?'、取得失敗 '+fail+'話':'')+'。点数・順位・レビューは維持。';
  }
  const page=document.getElementById('page-data');
  if(page&&!document.getElementById('tvEpisodePanel82')){
    const panel=document.createElement('div');
    panel.className='panel';panel.id='tvEpisodePanel82';
    panel.innerHTML='<h2>ドラマ・各話の照合</h2><p class="tip">LetterboxdのURLとシーズン・話数で作品を区別。TMDbの日本語タイトルを利用し、翻訳がない場合は原題を維持します。</p>'
      +'<div class="tools"><button type="button" class="btn" id="refreshTvTitles82">ドラマの日本語タイトルを再取得</button></div>'
      +'<div class="sync-status" id="tvStatus82"></div>';
    page.insertBefore(panel,page.firstChild);
    statusEl=document.getElementById('tvStatus82');
    document.getElementById('refreshTvTitles82').onclick=async()=>{
      const b=document.getElementById('refreshTvTitles82');
      b.disabled=true;statusEl.textContent='ドラマ各話を照合中…';
      try{await refreshTvTitles(true)}finally{b.disabled=false;}
    };
  }
  backfillBlackMirror();
  render();
  // Check cached/current TMDb credentials for the user's existing episodes too.
  if(credential())setTimeout(()=>refreshTvTitles(false),250);
  window.__movie30TvEpisodeV82={version:BUILD,knownBlackMirrorEpisodes:bmKnown.length};
  const marker=document.getElementById('movie30BuildV29');
  if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 69
(() => {
'use strict';
// v83: viewing diary is separate from numeric scores, film ranks and reviews.
const BUILD='20261011a';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=v=>String(v||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
const u=v=>String(v||'').split(/[?#]/)[0].replace(/\/+$/,'').toLowerCase();
const validDate=v=>/^\d{4}-\d\d-\d\d$/.test(String(v||''))&&!Number.isNaN(Date.parse(v+'T00:00:00Z'))?v:'';
const meta=id=>(state.letterboxdMeta=state.letterboxdMeta||{},state.letterboxdMeta[id]=state.letterboxdMeta[id]||{});
const events=f=>Array.isArray(state.letterboxdMeta?.[f.id]?.watchHistory)?state.letterboxdMeta[f.id].watchHistory:[];
const latest=f=>events(f).map(x=>validDate(x.date)).filter(Boolean).sort().at(-1)||'';
const logged=f=>events(f).map(x=>x.recordedAt||'').filter(Boolean).sort().at(-1)||'';
const rewatches=f=>events(f).filter(x=>x.rewatch).length;

const WATCHED_SOURCE83='letterboxd-watched-csv';
function materializeWatchedDates83(){
  // For this user's Letterboxd workflow, watched.csv Date is normally the view date.
  // Keep that source explicit; a backdated entry can later be flagged as historical.
  let added=0,known=0,missing=0;
  const metaMap=state.letterboxdMeta||{};
  for(const f of allFilms()){
    const m=metaMap[f.id];
    if(!m?.watchedFlag)continue;
    const date=validDate(m.watchedAddedDate);
    if(!date){missing++;continue;}
    const rows=Array.isArray(m.watchHistory)?m.watchHistory:(m.watchHistory=[]);
    // A more specific diary/RSS/manual viewing already exists. No fake second viewing.
    if(rows.length){known++;continue;}
    const id='csv:watched:'+f.id+'|'+date;
    if((m.watchHistoryDeleted||[]).includes(id)){known++;continue;}
    rows.push({
      id,date,recordedAt:'',rewatch:false,
      retroactive:!!m.historicalWatched,source:WATCHED_SOURCE83,
      inferred:true,manualEdited:false
    });
    added++;
  }
  return {added,known,missing};
}
function watchedDateStats83(){
  let total=0,inferred=0,explicit=0,flagged=0,undated=0;
  for(const f of allFilms()){
    const m=state.letterboxdMeta?.[f.id]||{},rows=Array.isArray(m.watchHistory)?m.watchHistory:[];
    for(const r of rows){
      total++;
      if(r.source===WATCHED_SOURCE83)inferred++;else explicit++;
      if(r.retroactive)flagged++;
      if(!validDate(r.date))undated++;
    }
  }
  return {total,inferred,explicit,flagged,undated};
}
function updateWatchStats83(){
  const el=document.getElementById('watchImportStatus83');
  if(!el)return;
  const s=watchedDateStats83();
  el.textContent='保存済み鑑賞履歴：'+s.total+'件（Letterboxd追加日を鑑賞日とみなしたもの '
    +s.inferred+'件／Diary・RSS・手入力 '+s.explicit+'件）'
    +(s.flagged?'／過去に見た作品のチェック '+s.flagged+'件':'')
    +'。追加日より前に見た作品は詳細画面でチェック・日付修正できます。';
}

let sortMode='rank';try{sortMode=localStorage.getItem('movie30_watch_sort_v83')||'rank'}catch(_){}
if(!['rank','watched-new','watched-old','rewatch','logged-new'].includes(sortMode))sortMode='rank';
let listLimit=80;
let posterGrid83=false;
try{posterGrid83=localStorage.getItem('movie30_poster_grid_v83')==='true'}catch(_){}
let tocYear='all',tocMonth='all';

let parsed=[], parsedLikes=[];
const priorParse=parseLbRss;
parseLbRss=function(xml,observedAt){
  const list=priorParse(xml);
  const doc=new DOMParser().parseFromString(xml,'application/xml');
  if(doc.querySelector('parsererror'))return list;
  const nodes=[...doc.querySelectorAll('item')].filter(i=>childTextByLocal(i,'filmTitle')&&childTextByLocal(i,'filmYear'));
  // Read likes from the same XML item as the identity, including unrated items.
  parsedLikes=nodes.map(el=>({
    title:childTextByLocal(el,'filmTitle'),
    year:Number(childTextByLocal(el,'filmYear')),
    link:childTextByLocal(el,'link'),
    liked:childTextByLocal(el,'memberLike').trim().toLowerCase(),
    observedAt,
    publishedAt:Date.parse(childTextByLocal(el,'pubDate'))
  }));
  const nodeUrl=v=>u(v);
  const nodeFor=x=>{
    const url=nodeUrl(x?.link||x?.uri);
    if(url){
      const byUrl=nodes.filter(el=>nodeUrl(childTextByLocal(el,'link'))===url);
      if(byUrl.length===1)return byUrl[0];
    }
    const title=norm(x?.title||x?.englishTitle||x?.originalTitle),year=Number(x?.year)||0;
    if(title){
      const byTitle=nodes.filter(el=>norm(childTextByLocal(el,'filmTitle'))===title&&
        (!year||Number(childTextByLocal(el,'filmYear'))===year));
      if(byTitle.length===1)return byTitle[0];
    }
    const tmdb=String(x?.tmdbId||x?.letterboxdMovieId||'').trim();
    if(tmdb){
      const byTmdb=nodes.filter(el=>childTextByLocal(el,'movieId')===tmdb&&
        (!year||Number(childTextByLocal(el,'filmYear'))===year));
      if(byTmdb.length===1)return byTmdb[0];
    }
    return null;
  };
  parsed=list.map(x=>{
    const el=nodeFor(x);if(!el)return x;
    return {...x,reviewGuid:x.reviewGuid||childTextByLocal(el,'guid'),
      recordedAt:childTextByLocal(el,'pubDate'),
      rewatch:childTextByLocal(el,'rewatch'),
      memberLike:childTextByLocal(el,'memberLike')};
  });
  return parsed;
};
function findByRss(x){
  const films=allFilms(),url=u(x.link||x.uri);
  if(url){const a=films.filter(f=>u(f.uri)===url);if(a.length===1)return a[0];}
  if(x.tmdbId){
    const a=films.filter(f=>{
      const m=state.letterboxdMeta?.[f.id]||{};
      if(m.contentType==='tv_episode'||m.contentType==='tv_series')return false;
      return String(titleInfo(f).tmdbId||f.tmdbId||'')===String(x.tmdbId);
    });
    if(a.length===1)return a[0];
  }
  const k=norm(x.title),y=Number(x.year)||0;
  if(!k)return null;
  const a=films.filter(f=>{
    if(y&&Number(f.year)&&Math.abs(Number(f.year)-y)>2)return false;
    const t=titleInfo(f);
    return [t.title,t.englishTitle,t.originalTitle,f.title,f.englishTitle,f.originalTitle,f.lbTitle].some(v=>norm(v)===k);
  });
  return a.length===1?a[0]:null;
}
function mergeRssLikes(items,touched){
  const films=allFilms();
  const checked=new Set();
  let changes=0;
  for(const item of items.slice().sort((a,b)=>b.publishedAt-a.publishedAt)){
    if(!['yes','no'].includes(item.liked)||!Number.isFinite(item.publishedAt))continue;
    const url=u(item.link);
    const linked=url?films.filter(f=>u(f.uri)===url):[];
    const matching=linked.length?linked:films.filter(f=>{
      if(Number(f.year)!==item.year)return false;
      const title=titleInfo(f);
      return [title.title,title.englishTitle,title.originalTitle,f.title,f.englishTitle,
        f.originalTitle,f.lbTitle].some(value=>norm(value)===norm(item.title));
    });
    if(matching.length!==1||checked.has(matching[0].id))continue;
    checked.add(matching[0].id);
    const m=meta(matching[0].id);
    const previous=m.letterboxdLike;
    // A like can change without the diary entry being republished.
    const stamp=Number.isFinite(item.observedAt)?Math.max(item.publishedAt,item.observedAt):item.publishedAt;
    if(previous?.publishedAt>stamp)continue;
    const liked=item.liked==='yes';
    if(previous?.liked===liked)continue;
    m.letterboxdLike={...previous,liked,publishedAt:stamp};
    changes++;
    touched.add(matching[0].id);
  }
  return changes;
}
function mergeRss(list){
  const touched=new Set();
  const likesChanged=mergeRssLikes(parsedLikes,touched);
  let added=0,updated=0,unmatched=0;
  for(const x of list){
    const f=findByRss(x);if(!f){unmatched++;continue;}
    const key=String(x.reviewGuid||'').trim()||(u(x.link)+'|'+x.watchedDate+'|'+x.title);
    if(!key)continue;
    const id='rss:'+key,m=meta(f.id);
    if((m.watchHistoryDeleted||[]).includes(id))continue;
    const rows=m.watchHistory=m.watchHistory||[];
    const old=rows.find(r=>r.id===id);
    const time=Date.parse(x.recordedAt||''),recordedAt=Number.isFinite(time)?new Date(time).toISOString():'';
    const date=validDate(x.watchedDate);
    const retroactive=!!(date&&recordedAt&&time-Date.parse(date+'T00:00:00Z')>14*86400000);
    const data={id,date,recordedAt,rewatch:String(x.rewatch||'').toLowerCase()==='yes',
      retroactive,source:'letterboxd-rss',manualEdited:false};
    if(!old){
      // Replace an unedited inferred date when the same viewing has RSS evidence.
      const duplicate=rows.findIndex(v=>v.source===WATCHED_SOURCE83&&!v.manualEdited&&
        v.date===date&&!v.rewatch);
      if(duplicate>=0)rows.splice(duplicate,1);
      rows.push(data);added++;touched.add(f.id);
    }
    else if(!old.manualEdited){
      let change=false;
      for(const k of ['date','recordedAt','rewatch','retroactive'])if(old[k]!==data[k]){old[k]=data[k];change=true;}
      if(change){updated++;touched.add(f.id);}
    }
  }
  if(touched.size){
    save();drawList();
    if(selectedId&&touched.has(selectedId))drawEditor(selectedId);
  }
  return {added,updated,unmatched,likesChanged};
}
async function importSavedRss(){
  const status=document.getElementById('watchImportStatus83');
  try{
    const response=await fetch('letterboxd-gjbkic.xml?v='+Date.now(),{cache:'no-store'});
    if(!response.ok)throw Error('HTTP '+response.status);
    parsedLikes=[];
    const list=parseLbRss(await response.text()),r=mergeRss(list);
    if(status)status.textContent='RSS '+list.length+'件を確認：新規鑑賞記録 '+r.added+'件、更新 '+r.updated+'件、未一致 '+r.unmatched+'件';
  }catch(e){if(status)status.textContent='取得失敗：'+(e?.message||e);}
}

// Import the complete Letterboxd export without changing scores, stars or ranks.
function csv83(raw){
  const rows=parseCsvText(String(raw||'').replace(/^\uFEFF/,''));
  if(!rows.length)return [];
  const keys=rows[0].map(x=>String(x||'').trim().toLowerCase().replace(/\s+/g,' '));
  return rows.slice(1).map(row=>{
    const get=(...names)=>{for(const n of names){const i=keys.indexOf(n.toLowerCase());if(i>=0)return String(row[i]||'').trim();}return '';};
    return {title:get('name','title'),year:get('year'),uri:get('letterboxd uri','url','letterboxduri'),
      watchedDate:get('watched date','watcheddate'),recordDate:get('date'),rewatch:get('rewatch'),
      row};
  }).filter(x=>x.title);
}
async function zipCsv83(file){
  const buf=await file.arrayBuffer(),view=new DataView(buf),bytes=new Uint8Array(buf);
  let end=-1;
  for(let p=buf.byteLength-22;p>=Math.max(0,buf.byteLength-65557);p--){
    if(view.getUint32(p,true)===0x06054b50){end=p;break;}
  }
  if(end<0)throw Error('ZIP形式が正しくありません');
  const count=view.getUint16(end+10,true);let at=view.getUint32(end+16,true);
  const names=new TextDecoder('utf-8'),out={};
  for(let n=0;n<count;n++){
    if(at+46>buf.byteLength||view.getUint32(at,true)!==0x02014b50)throw Error('ZIP一覧が破損しています');
    const method=view.getUint16(at+10,true),packedSize=view.getUint32(at+20,true),size=view.getUint32(at+24,true);
    const nameLen=view.getUint16(at+28,true),extraLen=view.getUint16(at+30,true),commentLen=view.getUint16(at+32,true);
    const local=view.getUint32(at+42,true);
    const name=names.decode(bytes.subarray(at+46,at+46+nameLen)),basename=name.split('/').at(-1).toLowerCase();
    if(['diary.csv','watched.csv'].includes(basename)){
      if(size>12*1024*1024||packedSize>12*1024*1024)throw Error('CSVのサイズが大きすぎます');
      if(local+30>buf.byteLength||view.getUint32(local,true)!==0x04034b50)throw Error('ZIP内部が破損しています');
      const begin=local+30+view.getUint16(local+26,true)+view.getUint16(local+28,true);
      if(begin+packedSize>buf.byteLength)throw Error('ZIPデータが不足しています');
      const packed=bytes.slice(begin,begin+packedSize);
      let result=packed;
      if(method===8){
        if(typeof DecompressionStream!=='function')throw Error('このブラウザはZIP展開に対応していません。diary.csv／watched.csvを読み込んでください');
        try{
          const stream=new Blob([packed]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
          result=new Uint8Array(await new Response(stream).arrayBuffer());
        }catch(_){throw Error('ZIPを解凍できません。ZIP内のdiary.csvとwatched.csvを直接選択してください');}
      }else if(method!==0)throw Error('未対応のZIP圧縮方式です');
      out[basename]=names.decode(result);
    }
    at+=46+nameLen+extraLen+commentLen;
  }
  return out;
}
function importDiaryCsv83(diaryText,watchedText,source){
  const diary=csv83(diaryText),watched=csv83(watchedText);
  if(!diary.length&&!watched.length)throw Error('鑑賞記録を読み取れませんでした');
  const consumed=new Set(),countPerKey=new Map();
  const archive=state.letterboxdMeta=state.letterboxdMeta||{};
  const unresolved=archive.__unmatchedHistory83=archive.__unmatchedHistory83||{diary:{},watched:{}};
  function trackUnmatched(kind,raw){
    const id=[kind,u(raw.uri),norm(raw.title),raw.year,raw.watchedDate,raw.recordDate].join('|');
    unresolved[kind][id]={title:raw.title,year:raw.year,uri:raw.uri,
      watchedDate:raw.watchedDate,recordDate:raw.recordDate,rewatch:raw.rewatch};
  }
  let entries=0,marked=0,unmatched=0,duplicates=0;
  for(const raw of diary){
    const date=validDate(raw.watchedDate);
    const f=findByRss({title:raw.title,year:raw.year,link:raw.uri});
    if(!f){unmatched++;trackUnmatched('diary',raw);continue;}
    const m=meta(f.id),arr=m.watchHistory=m.watchHistory||[];
    const dateKey=f.id+'|'+date;
    const nth=(countPerKey.get(dateKey)||0)+1;countPerKey.set(dateKey,nth);
    const itemKey='csv:diary:'+dateKey+':'+nth;
    if((m.watchHistoryDeleted||[]).includes(itemKey))continue;
    if(arr.some(x=>x.id===itemKey)){duplicates++;continue;}
    const inferredDup=arr.findIndex(x=>x.source===WATCHED_SOURCE83&&!x.manualEdited&&
      x.date===date&&x.rewatch===/^(yes|true|1)$/i.test(raw.rewatch));
    if(inferredDup>=0)arr.splice(inferredDup,1);
    // RSS may already contain the same diary event. Avoid duplicating viewings.
    const existing=arr.find(x=>x.id.startsWith('rss:')&&x.date===date&&!consumed.has(x.id));
    if(existing){consumed.add(existing.id);duplicates++;continue;}
    const reg=validDate(raw.recordDate);
    arr.push({id:itemKey,date,recordedAt:reg?reg+'T12:00:00Z':'',
      rewatch:/^(yes|true|1)$/i.test(raw.rewatch),retroactive:false,
      source:'letterboxd-export',manualEdited:false});
    entries++;
  }
  for(const raw of watched){
    const f=findByRss({title:raw.title,year:raw.year,link:raw.uri});
    if(!f){unmatched++;trackUnmatched('watched',raw);continue;}
    const m=meta(f.id),date=validDate(raw.recordDate);
    if(!m.watchedFlag){m.watchedFlag=true;marked++;}
    // The user normally marks watched when actually viewing. Keep as an inferred date.
    if(date&&(!m.watchedAddedDate||date<m.watchedAddedDate))m.watchedAddedDate=date;
  }
  const populated=materializeWatchedDates83();
  save();drawList();
  if(selectedId)drawEditor(selectedId);
  updateWatchStats83();
  return {diary:diary.length,watched:watched.length,entries,marked,
    inferred:populated.added,unmatched,duplicates,source};
}
async function readExport83(file){
  const name=String(file.name||'').toLowerCase();
  let diary='',watched='';
  if(name.endsWith('.zip')){
    const entries=await zipCsv83(file);
    diary=entries['diary.csv']||'';watched=entries['watched.csv']||'';
  }else if(name.endsWith('diary.csv'))diary=await file.text();
  else if(name.endsWith('watched.csv'))watched=await file.text();
  else throw Error('LetterboxdのZIP、diary.csv、watched.csvを指定してください');
  if(!diary&&!watched)throw Error('ZIP内にdiary.csvもwatched.csvもありません');
  return importDiaryCsv83(diary,watched,file.name);
}

const oldSync=syncLetterboxd;
syncLetterboxd=async function(...args){
  parsed=[];
  parsedLikes=[];
  const r=await oldSync.apply(this,args);
  if(r!==false&&(parsed.length||parsedLikes.length)){
    const n=mergeRss(parsed);
    const label=document.getElementById('lbStatus');
    if(label){
      label.textContent+=' · 鑑賞記録追加 '+n.added+'件';
      if(parsedLikes.some(item=>['yes','no'].includes(item.liked)))label.textContent+=' · お気に入り変更 '+n.likesChanged+'件';
    }
  }
  return r;
};
const syncButton=document.getElementById('syncLetterboxd');
if(syncButton)syncButton.onclick=()=>syncLetterboxd(false);

// The date view does not rewrite the point-ranked lists or their draggable cards.
const rankPage=document.getElementById('page-rank');
const rankRoot=document.getElementById('rankRoot');
const tools=rankPage?.querySelector('.tools');
if(tools&&!document.getElementById('watchSort83')){
  const sel=document.createElement('select');sel.id='watchSort83';sel.className='field';
  sel.setAttribute('aria-label','表示順');
  sel.innerHTML='<option value="rank">点数・順位順（従来）</option><option value="watched-new">鑑賞日：新しい順</option>'
    +'<option value="watched-old">鑑賞日：古い順</option><option value="rewatch">再鑑賞の記録が多い順</option>'
    +'<option value="logged-new">登録日：新しい順</option>';
  sel.value=sortMode;tools.appendChild(sel);
  const posterToggle=document.createElement('button');posterToggle.type='button';posterToggle.id='posterMode83';posterToggle.className='btn';
  posterToggle.onclick=()=>{posterGrid83=!posterGrid83;try{localStorage.setItem('movie30_poster_grid_v83',String(posterGrid83))}catch(_){}drawList();};
  tools.appendChild(posterToggle);
  sel.onchange=()=>{sortMode=sel.value;listLimit=80;tocYear='all';tocMonth='all';try{localStorage.setItem('movie30_watch_sort_v83',sortMode)}catch(_){}renderRank();};
}
const listRoot=document.createElement('div');listRoot.id='watchList83';
rankRoot?.insertAdjacentElement('afterend',listRoot);
const style=document.createElement('style');
style.textContent='.watch83-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:7px;margin:10px 0 30px}'
  +'.watch83-item{width:100%;text-align:left;background:#111923;border:1px solid #374151;border-radius:10px;padding:11px;color:#eef4fb}'
  +'.watch83-item strong{display:block;font-size:12px;line-height:1.5}.watch83-item small{display:block;font-size:11px;color:#9aa7b8;line-height:1.5;margin-top:4px}'
  +'.watch83-summary{font-size:11px;color:#9aa7b8;margin:12px 0}'
  +'.watch83-editor{background:#0c121a;border:1px solid #374151;border-radius:11px;padding:12px;margin:13px 0}'
  +'.watch83-editor h3{font-size:14px;margin:0 0 9px}.watch83-record{border-top:1px solid #374151;padding:9px 0}'
  +'.watch83-record>div{display:flex;flex-wrap:wrap;gap:9px;align-items:center}'
  +'.watch83-editor input[type=date]{background:#101b29;color:#eaf1fb;border:1px solid #475569;border-radius:7px;padding:6px;font-size:16px}'
  +'.watch83-editor label{display:inline-flex;gap:5px;align-items:center;font-size:12px;line-height:1.4}'
  +'.watch83-editor input[type=checkbox]{width:17px;height:17px;accent-color:#91baff}'
  +'.watch83-editor small{display:block;font-size:10px;color:#96a4b5;margin-top:5px}'
  +'.watch83-editor button{background:#192433;color:#e4efff;border:1px solid #46576e;border-radius:7px;padding:7px 9px;font-size:12px}'
  +'.watch83-editor p{font-size:11px;color:#aeb9c5;line-height:1.5}'+'.watch83-grid.poster-gallery84{grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:11px}'+'.watch83-grid.poster-gallery84 .watch83-item.movie30-watch-poster84{padding:8px;min-height:0;display:flex;flex-direction:column;gap:1px}'+'.watch83-grid.poster-gallery84 .watch83-item.movie30-watch-poster84 .movie30-poster84{order:-1;position:static;transform:none;width:100%;height:auto;aspect-ratio:2/3;margin:0 0 7px}'+'.watch83-grid.poster-gallery84 .watch83-item strong{font-size:11.5px;line-height:1.4}'+'.watch83-grid.poster-gallery84 .watch83-item small{font-size:10px}'+'.watch83-toc{position:sticky;top:54px;z-index:15;background:#0d1520;border:1px solid #354658;border-radius:11px;padding:9px;margin:10px 0 12px;box-shadow:0 5px 12px #0005}'+'.watch83-toc-head{font-size:11px;color:#c5d5e9;margin:0 0 6px;font-weight:700}'+'.watch83-toc-row{display:flex;gap:5px;overflow-x:auto;scrollbar-width:thin;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch;padding:1px 1px 4px}'+'.watch83-toc-row+ .watch83-toc-row{margin-top:6px;padding-top:7px;border-top:1px solid #2c3949}'+'.watch83-toc-chip{flex:0 0 auto;border:1px solid #435267;background:#172334;color:#d0dced;border-radius:7px;min-height:34px;padding:6px 9px;font-size:11px;white-space:nowrap}'+'.watch83-toc-chip[aria-pressed="true"]{border-color:#91baff;background:#243e62;color:#fff;font-weight:700}'+'.watch83-toc-chip small{margin-left:5px;color:#a9bad0;font-size:10px}'+'.watch83-divider{grid-column:1/-1;font-size:14px;font-weight:750;border-bottom:1px solid #364556;color:#e0eafd;padding:12px 3px 7px;margin-top:6px;scroll-margin-top:150px}'+'.watch83-toc-empty{font-size:11px;color:#9eacbd;padding:4px}';
document.head.appendChild(style);
function cmp(a,b,fn,asc=false){
  const x=fn(a),y=fn(b);
  if(!x&&!y)return 0;if(!x)return 1;if(!y)return -1;
  return asc?x.localeCompare(y):y.localeCompare(x);
}
function drawList(){
  if(!rankRoot)return;
  const posterToggle=document.getElementById('posterMode83');
  if(posterToggle){posterToggle.style.display=sortMode==='rank'?'none':'';posterToggle.textContent=posterGrid83?'一覧表示':'ポスター表示';}
  rankRoot.style.display=sortMode==='rank'?'':'none';
  listRoot.style.display=sortMode==='rank'?'none':'';
  if(sortMode==='rank')return;
  const q=document.getElementById('searchRank')?.value||'';
  const cat=document.getElementById('categoryFilterRank')?.value||'';
  const media=document.getElementById('mediaFilterRank')?.value||'';
  const origin=document.getElementById('originFilterRank')?.value||'';
  const films=allFilms().filter(f=>
    match(f,q)&&(!cat||filmCategory(f)===cat)&&
    (!media||(state.mediaTypeOverrides?.[f.id]||'movie')===media)&&
    (!origin||state.originOverrides?.[f.id]===origin)&&(!window.__movie30AdvancedFilter93||window.__movie30AdvancedFilter93.matches(f)));
  let entries=[];
  for(const f of films){
    const rows=events(f);
    if(sortMode==='rewatch'){
      entries.push({f,entry:null,sortDate:latest(f),count:rows.length});continue;
    }
    // Each Letterboxd diary entry appears independently, including rewatches.
    if(rows.length){
      for(const entry of rows){
        const value=sortMode==='logged-new'
          ?((entry.recordedAt||'').slice(0,10)||validDate(state.letterboxdMeta?.[f.id]?.watchedAddedDate))
          :validDate(entry.date);
        entries.push({f,entry,sortDate:value,count:rows.length});
      }
    }else{
      // If there is no history yet, use the watched.csv Date as a provisional view date.
      const known=sortMode==='logged-new'
        ?(state.letterboxdMeta?.[f.id]?.watchedAddedDate||''):'';
      entries.push({f,entry:null,sortDate:known,count:0});
    }
  }
  entries.sort((a,b)=>{
    if(sortMode==='rewatch'){
      const n=rewatches(b.f)-rewatches(a.f)||b.count-a.count;
      return n||displayTitle(a.f).localeCompare(displayTitle(b.f),'ja');
    }
    if(!a.sortDate&&!b.sortDate)return displayTitle(a.f).localeCompare(displayTitle(b.f),'ja');
    if(!a.sortDate)return 1;if(!b.sortDate)return -1;
    const n=sortMode==='watched-old'
      ?a.sortDate.localeCompare(b.sortDate):b.sortDate.localeCompare(a.sortDate);
    return n||displayTitle(a.f).localeCompare(displayTitle(b.f),'ja');
  });

  // The Letterboxd-style table of contents works from individual viewing dates,
  // not the film release year or the "marked watched" date.
  const showToc=['watched-new','watched-old','logged-new'].includes(sortMode);
  const counts=new Map();
  const validItems=entries.filter(e=>e.sortDate&&/^\d{4}-\d\d-\d\d/.test(e.sortDate));
  for(const item of validItems){
    const year=item.sortDate.slice(0,4);
    counts.set(year,(counts.get(year)||0)+1);
  }
  const undatedCount=entries.length-validItems.length;
  const years=[...counts.keys()].sort((a,b)=>sortMode==='watched-old'?a.localeCompare(b):b.localeCompare(a));
  if(tocYear!=='all'&&tocYear!=='unknown'&&!counts.has(tocYear)){tocYear='all';tocMonth='all';}
  if(tocYear==='unknown'&&!undatedCount){tocYear='all';tocMonth='all';}
  const yearRows=tocYear==='all'?entries:entries.filter(e=>
    tocYear==='unknown'?!e.sortDate:e.sortDate.startsWith(tocYear+'-'));
  const monthCounts=new Map();
  if(tocYear!=='all'&&tocYear!=='unknown'){
    for(const item of yearRows){
      const month=item.sortDate.slice(5,7);
      if(/^\d\d$/.test(month))monthCounts.set(month,(monthCounts.get(month)||0)+1);
    }
  }
  if(tocMonth!=='all'&&!monthCounts.has(tocMonth))tocMonth='all';
  const visibleRows=tocMonth==='all'?yearRows:yearRows.filter(e=>e.sortDate.slice(5,7)===tocMonth);
  const active=(a,b)=>a===b?'true':'false';
  const button=(key,value,label,count,pressed)=>
    '<button type="button" class="watch83-toc-chip" data-'+key+'="'+esc(value)+'" aria-pressed="'+pressed+'">'
    +esc(label)+(count!=null?'<small>'+count+'</small>':'')+'</button>';
  let toc='';
  if(showToc){
    toc='<nav class="watch83-toc" id="watchTOC83" aria-label="鑑賞年・月の目次">'
      +'<div class="watch83-toc-head">'+(sortMode==='logged-new'?'登録日':'鑑賞日')+'で移動　— 年を選択すると月も選べます</div>'
      +'<div class="watch83-toc-row" aria-label="年を選択">'
      +button('year83','all','すべて',entries.length,active(tocYear,'all'))
      +years.map(year=>button('year83',year,year+'年',counts.get(year),active(tocYear,year))).join('')
      +(undatedCount?button('year83','unknown','日付不明',undatedCount,active(tocYear,'unknown')):'')
      +'</div>';
    if(tocYear!=='all'&&tocYear!=='unknown'){
      const months=[...monthCounts.keys()].sort((a,b)=>sortMode==='watched-old'?a.localeCompare(b):b.localeCompare(a));
      toc+='<div class="watch83-toc-row" aria-label="月を選択">'
        +button('month83','all','全月',yearRows.length,active(tocMonth,'all'))
        +months.map(month=>button('month83',month,Number(month)+'月',monthCounts.get(month),active(tocMonth,month))).join('')
        +'</div>';
    }
    toc+='</nav>';
  }
  const dated=entries.filter(e=>e.sortDate).length;
  let previousMonth=null;
  const cards=visibleRows.slice(0,listLimit).map(({f,entry,count,sortDate})=>{
    const sc=effectiveScore(f),m=state.letterboxdMeta?.[f.id]||{};
    const dateLabel=entry
      ?(entry.date?'鑑賞日 '+entry.date:'鑑賞日不明')
      :(sortMode==='logged-new'&&m.watchedAddedDate?'鑑賞済みに登録 '+m.watchedAddedDate:'鑑賞日未登録');
    const group=sortDate?sortDate.slice(0,7):'unknown';
    const section=showToc&&group!==previousMonth
      ?'<div class="watch83-divider">'+(group==='unknown'?'日付不明':group.slice(0,4)+'年'+Number(group.slice(5))+'月')+'</div>':'';
    previousMonth=group;
    return section+'<button type="button" class="watch83-item" data-film="'+encodeURIComponent(f.id)+'"><strong>'
      +esc(displayTitle(f))+'</strong><small>'+esc(dateLabel)
      +(entry?.rewatch?' · 再鑑賞':'')
      +(entry?.source===WATCHED_SOURCE83?' · 追加日から推定':'')
      +(entry?.retroactive?' · 過去の鑑賞を後日登録':'')
      +(!entry&&m.historicalWatched?' · 以前から鑑賞済み':'')
      +'</small><small>'+(sc==null?'未採点':sc+'点')
      +(sortMode==='rewatch'?' · 再鑑賞'+rewatches(f)+'件':'')
      +' · 全'+count+'記録</small></button>';
  }).join('');
  listRoot.innerHTML='<p class="watch83-summary">'+entries.length+'件の鑑賞・作品記録／日付あり '+dated+'件。'
    +(sortMode==='rewatch'?'作品単位で再鑑賞数順。':'再鑑賞もそれぞれ別の記録として表示。')
    +' 点数・元の順位には影響しません。</p>'
    +toc
    +(visibleRows.length?'<div class="watch83-grid'+(posterGrid83?' poster-gallery84':'')+'">'+cards+'</div>':'<p class="watch83-toc-empty">この期間に該当する鑑賞記録はありません。</p>')
    +(visibleRows.length>listLimit?'<button type="button" class="btn" id="watchMore83">さらに'+Math.min(80,visibleRows.length-listLimit)+'件を表示</button>':'');
  listRoot.querySelectorAll('[data-film]').forEach(el=>el.onclick=()=>openSheet(decodeURIComponent(el.dataset.film)));
  const more=listRoot.querySelector('#watchMore83');if(more)more.onclick=()=>{listLimit+=80;drawList();};
  const scrollToToc=()=>{
    // Keep the year/month navigation visible when changing periods on mobile.
    const target=document.getElementById('watchTOC83');
    if(target&&typeof target.scrollIntoView==='function')target.scrollIntoView({behavior:'smooth',block:'start'});
  };
  listRoot.querySelectorAll('[data-year83]').forEach(btn=>btn.onclick=()=>{
    tocYear=btn.dataset.year83;tocMonth='all';listLimit=80;drawList();scrollToToc();
  });
  listRoot.querySelectorAll('[data-month83]').forEach(btn=>btn.onclick=()=>{
    tocMonth=btn.dataset.month83;listLimit=80;drawList();scrollToToc();
  });
  if(typeof window.__movie30PosterDecorate84==='function')window.__movie30PosterDecorate84();
}
const oldRank=renderRank;
renderRank=function(...args){
  const result=sortMode==='rank'?oldRank.apply(this,args):undefined;
  drawList();return result;
};
for(const id of ['searchRank','categoryFilterRank','mediaFilterRank','originFilterRank']){
  const el=document.getElementById(id);if(el)el.addEventListener(id==='searchRank'?'input':'change',()=>{
    if(sortMode!=='rank'){listLimit=80;tocYear='all';tocMonth='all';drawList();}
  });
}
let editor=null;
const sheet=document.querySelector('#sheetBg .sheet'),close=document.getElementById('closeSheet');
if(sheet&&close){
  editor=document.createElement('section');editor.className='watch83-editor';editor.id='watchEditor83';
  sheet.insertBefore(editor,close);
}
function commit(f){
  save();drawList();
}
function drawEditor(id){
  if(!editor)return;
  const f=filmById(id);if(!f){editor.innerHTML='';return;}
  const m=meta(f.id);
  const rows=[...events(f)].sort((a,b)=>(b.date||b.recordedAt||'').localeCompare(a.date||a.recordedAt||''));
  editor.innerHTML='<h3>鑑賞日・再鑑賞履歴</h3>'
    +(m.letterboxdLike?.liked?'<p>♥ Letterboxd お気に入り</p>':'')
    +'<p>登録されている鑑賞記録 '+rows.length+'件。Letterboxdに追加した日を原則鑑賞日として表示しています。以前に見た作品は「過去に観たものを後から登録」にチェックし、必要なら日付を修正できます。</p>'
    +'<label style="display:flex;margin:8px 0"><input type="checkbox" id="watchPast83" '+(m.historicalWatched?'checked':'')+'>この作品は追加日より前にも見ていた（推定鑑賞日を後日登録扱い）</label>'
    +'<button type="button" id="watchAdd83">＋ 鑑賞記録を追加</button>'
    +rows.map(x=>'<div class="watch83-record" data-id="'+encodeURIComponent(x.id)+'"><div>'
      +'<input aria-label="鑑賞日" type="date" data-date value="'+esc(x.date||'')+'">'
      +'<label><input type="checkbox" data-rewatch '+(x.rewatch?'checked':'')+'>再鑑賞</label>'
      +'<label><input type="checkbox" data-retro '+(x.retroactive?'checked':'')+'>過去に観たものを後から登録</label>'
      +'<button type="button" data-delete>削除</button></div><small>'
      +(x.source==='letterboxd-rss'?'Letterboxd RSS':x.source===WATCHED_SOURCE83?'Letterboxd追加日（推定）':x.source==='letterboxd-export'?'Letterboxd Diary':'手入力')+' ／ 登録日：'
      +(x.recordedAt?esc(x.recordedAt.slice(0,10)):x.source===WATCHED_SOURCE83?'追加日 '+esc(m.watchedAddedDate||'不明'):'不明')+'</small></div>').join('');
  editor.querySelector('#watchPast83').onchange=e=>{
    const checked=e.target.checked;m.historicalWatched=checked;
    for(const r of events(f))if(r.source===WATCHED_SOURCE83){r.retroactive=checked;r.manualEdited=true;}
    save();drawList();drawEditor(f.id);updateWatchStats83();
  };
  editor.querySelector('#watchAdd83').onclick=()=>{
    const m=meta(f.id);m.watchHistory=m.watchHistory||[];
    m.watchHistory.push({id:'manual:'+Date.now()+'-'+Math.random().toString(36).slice(2,6),
      date:'',recordedAt:new Date().toISOString(),rewatch:false,retroactive:false,source:'manual',manualEdited:true});
    commit(f);drawEditor(f.id);
  };
  editor.querySelectorAll('[data-id]').forEach(el=>{
    const item=decodeURIComponent(el.dataset.id);
    const edit=(name,value)=>{
      const x=events(f).find(x=>x.id===item);if(!x)return;
      x[name]=value;x.manualEdited=true;commit(f);
    };
    el.querySelector('[data-date]').onchange=e=>edit('date',validDate(e.target.value));
    el.querySelector('[data-rewatch]').onchange=e=>edit('rewatch',e.target.checked);
    el.querySelector('[data-retro]').onchange=e=>edit('retroactive',e.target.checked);
    el.querySelector('[data-delete]').onclick=()=>{
      const m=meta(f.id);m.watchHistory=events(f).filter(x=>x.id!==item);
      if(item.startsWith('rss:')){
        m.watchHistoryDeleted=m.watchHistoryDeleted||[];
        if(!m.watchHistoryDeleted.includes(item))m.watchHistoryDeleted.push(item);
      }
      commit(f);drawEditor(f.id);
    };
  });
}
const oldOpen=openSheet;
openSheet=function(...args){
  const result=oldOpen.apply(this,args);drawEditor(args[0]);return result;
};
const page=document.getElementById('page-data');
if(page&&!document.getElementById('watchImport83')){
  const panel=document.createElement('div');panel.className='panel';panel.id='watchImport83';
  panel.innerHTML='<h2>Letterboxd全履歴を読み込み</h2><p class="tip">LetterboxdのエクスポートZIPにあるdiary.csv（実際の鑑賞日・再鑑賞）とwatched.csv（鑑賞済み登録日）を区別して読み込みます。点数と順位、レビューは変更しません。過去鑑賞のチェックは後から編集できます。</p>'
    +'<div class="tools"><label class="btn active">Letterboxd ZIPを選択<input type="file" id="watchZip83" accept=".zip,.csv,application/zip,text/csv" hidden></label>'
    +'<button type="button" class="btn" id="watchSync83">保存済みRSSから追加同期</button></div>'
    +'<div class="sync-status" id="watchImportStatus83"></div>';
  page.insertBefore(panel,page.firstChild);
  panel.querySelector('#watchSync83').onclick=importSavedRss;
  panel.querySelector('#watchZip83').onchange=async e=>{
    const status=panel.querySelector('#watchImportStatus83'),file=e.target.files?.[0];
    if(!file)return;
    status.textContent='ZIPの鑑賞履歴を解析中…';
    try{
      const r=await readExport83(file);
      status.textContent='取得：Diary '+r.diary+'件、Watched '+r.watched
        +'件／鑑賞日を追加 '+(r.entries+r.inferred)+'件（登録日から '+r.inferred+'件）'
        +'／既存重複 '+r.duplicates+'件／未照合 '+r.unmatched+'件。';
    }catch(err){status.textContent='読み込みできません：'+(err?.message||err);}
    e.target.value='';
  };
}
// Backfill already-imported watched.csv data on startup. No ZIP re-upload needed.
const initialCsv83=materializeWatchedDates83();
drawList();
setTimeout(()=>{
  updateWatchStats83();
  importSavedRss();
},700);
window.__movie30WatchDiaryV83={build:BUILD,inferredAtStartup:initialCsv83.added};
const marker=document.getElementById('movie30BuildV29');if(marker)marker.textContent='app build '+BUILD;
})();
;
// Feature module 70
(() => {
'use strict';
// v84: source-aware TMDb director (films), show creator and episode director (TV).
// Stored in letterboxdMeta only; score/rank and review data are untouched.
const BUILD='20261011j';
const unique=names=>[...new Set((names||[]).map(v=>String(v||'').trim()).filter(Boolean))];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const active=new Map();
const meta=id=>(state.letterboxdMeta=state.letterboxdMeta||{},
  state.letterboxdMeta[id]=state.letterboxdMeta[id]||{});
function details(f){
  const m=state.letterboxdMeta?.[f.id]||{};
  const names=m.crew84||{};
  return {directors:m.directors84Manual||names.directors||[],creators:names.creators||[],
    stored:!!names.fetchedAt,source:names.source||'',fetchedAt:names.fetchedAt||''};
}
const crewDelay84=(ms)=>new Promise(resolve=>setTimeout(resolve,ms));
const crewMissing84=(f)=>{
  const m=state.letterboxdMeta?.[f.id]||{};
  if(m.crew84?.fetchedAt)return false;
  const fail=m.crew84Failure,age=Date.now()-Number(fail?.at||0);
  if(fail&&age<(fail.retryAfterMs||14*86400000))return false;
  return true;
};
async function crewLookupMovie84(f,m){
  const known=Number(m.poster84?.tmdbId||titleInfo(f).tmdbId||f.tmdbId)||0;
  if(known)return known;
  const t=titleInfo(f),name=t.englishTitle||f.lbTitle||t.originalTitle||t.title||'';
  if(!name)throw Error('作品名が未設定です');
  const year=Number(f.year)||0;
  let response=await tmdbFetch('/search/movie',{query:name,language:'en-US',include_adult:'false'});
  let results=response?.results||[];
  const aliases=[name,t.title,t.originalTitle,t.englishTitle,f.lbTitle]
    .map(v=>String(v||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')).filter(Boolean);
  function choose(list){
    const hits=list.filter(item=>{
      const names=[item.title,item.original_title].map(v=>String(v||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,''));
      const dateYear=Number((item.release_date||'').slice(0,4))||0;
      return names.some(v=>aliases.includes(v))&&(!year||!dateYear||Math.abs(dateYear-year)<=2);
    });
    return hits.length===1?hits[0]:null;
  }
  let hit=choose(results);
  if(!hit&&year){
    response=await tmdbFetch('/search/movie',{query:name,year,language:'en-US',include_adult:'false'});
    results=response?.results||[];
    hit=choose(results);
  }
  if(!hit?.id)throw Error('作品名・公開年に一致するTMDb映画が見つかりません');
  return Number(hit.id);
}
async function crewLookupTv84(f,m){
  const existing=Number(m.tmdbSeriesId||m.poster84?.tmdbId)||0;
  if(existing)return existing;
  const ti=titleInfo(f);
  const original=(m.englishTitle||ti.englishTitle||f.lbTitle||ti.title||'');
  const query=original.includes(':')?original.split(':')[0].trim():original.trim();
  if(!query)throw Error('ドラマのシリーズ名がありません');
  const result=await tmdbFetch('/search/tv',{query,language:'en-US'});
  const key=String(query).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
  const candidates=(result.results||[]).filter(x=>
    [x.name,x.original_name].some(n=>String(n||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')===key));
  if(candidates.length!==1||!candidates[0]?.id)throw Error('シリーズ名がTMDbで一意に照合できません');
  return Number(candidates[0].id);
}
async function retrieve(f,force=false,batchMode=false){
  if(!f||!filmById(f.id))return null;
  const m=meta(f.id);
  if(!force&&m.crew84?.fetchedAt)return m.crew84;
  if(!getTmdbCredential())throw Error('TMDbキーが未設定です');
  if(active.has(f.id))return active.get(f.id);
  const job=(async()=>{
    const kind=m.contentType||((state.mediaTypeOverrides?.[f.id]==='drama')?'tv_series':'movie');
    const people={directors:[],creators:[],source:'tmdb',fetchedAt:new Date().toISOString()};
    if(kind==='tv_episode'||kind==='tv_series'){
      const id=await crewLookupTv84(f,m);
      const tv=await tmdbFetch('/tv/'+id,{language:'en-US'});
      people.creators=unique((tv.created_by||[]).map(x=>x.name));
      if(kind==='tv_episode'&&m.seasonNumber!=null&&m.episodeNumber!=null){
        const ep=await tmdbFetch('/tv/'+id+'/season/'+m.seasonNumber+'/episode/'+m.episodeNumber,{language:'en-US'});
        people.directors=unique((ep.crew||[]).filter(x=>x.job==='Director').map(x=>x.name));
      }
    }else{
      const id=await crewLookupMovie84(f,m);
      const response=await tmdbFetch('/movie/'+id+'/credits',{language:'en-US'});
      people.directors=unique((response.crew||[]).filter(x=>x.job==='Director').map(x=>x.name));
    }
    if(filmById(f.id)){
      const target=meta(f.id);
      target.crew84=people;
      delete target.crew84Failure;
      if(!batchMode)save();
      if(selectedId===f.id)drawCrew(f.id);
      if(!batchMode)populateInWatchList();
    }
    return people;
  })().catch(err=>{
    if(filmById(f.id)){
      const message=String(err?.message||err||'取得失敗');
      const transient=/HTTP (429|500|502|503|504)|network|fetch|タイムアウト|接続|429/i.test(message);
      meta(f.id).crew84Failure={
        at:Date.now(),reason:message.slice(0,170),
        retryAfterMs:transient?60*60*1000:14*24*60*60*1000
      };
      if(!batchMode)save();
    }
    throw err;
  }).finally(()=>active.delete(f.id));
  active.set(f.id,job);return job;
}
let panel=null;
const sheet=document.querySelector('#sheetBg .sheet');
const watchSection=document.getElementById('watchEditor83');
if(sheet){
  panel=document.createElement('section');
  panel.id='directorPanel84';panel.className='watch83-editor';
  if(watchSection)sheet.insertBefore(panel,watchSection);
  else sheet.insertBefore(panel,document.getElementById('closeSheet'));
}
function drawCrew(id){
  if(!panel)return;
  const f=filmById(id);if(!f){panel.innerHTML='';return;}
  const d=details(f),m=state.letterboxdMeta?.[id]||{};
  const tv=m.contentType==='tv_episode'||m.contentType==='tv_series'||
    m.poster84?.mediaKind84==='tv';
  const directors=d.directors.join('、');
  const creators=d.creators.join('、');
  const empty=d.stored?'TMDbに該当する記載なし':'未取得';
  panel.innerHTML='<h3>監督・制作スタッフ（TMDb）</h3>'
    +'<p>'+(tv?'各話の監督：':'監督：')+'<strong>'+esc(directors||empty)+'</strong></p>'
    +(tv?'<p>シリーズの製作者：<strong>'+esc(creators||empty)+'</strong></p>':'')
    +'<button type="button" id="getDirector84">TMDbから監督・制作者を取得／更新</button>'
    +'<small id="directorStatus84">'+(d.fetchedAt?'最終取得：'+esc(d.fetchedAt.slice(0,10)):'')+'</small>';
  const b=panel.querySelector('#getDirector84');
  b.onclick=async()=>{
    b.disabled=true;
    panel.querySelector('#directorStatus84').textContent='取得中…';
    try{await retrieve(f,true)}
    catch(e){const el=panel.querySelector('#directorStatus84');if(el)el.textContent='取得できません：'+(e?.message||e);}
    finally{b.disabled=false;}
  };
}
function populateInWatchList(){
  const root=document.getElementById('watchList83');if(!root||root.style.display==='none')return;
  root.querySelectorAll('[data-film]').forEach(button=>{
    const id=decodeURIComponent(button.dataset.film),f=filmById(id);
    if(!f)return;
    const d=details(f),directors=d.directors.length?d.directors:d.creators;
    const old=button.querySelector('[data-director84]');
    if(old)old.remove();
    if(!directors.length)return;
    const small=document.createElement('small');small.dataset.director84='1';
    small.textContent='監督／製作者：'+directors.join('、');
    button.appendChild(small);
  });
}

// Lazy, non-blocking poster library. Film scores, reviews and ranks are untouched.
const POSTER_CDN84='https://image.tmdb.org/t/p/';
const posterValid84=path=>typeof path==='string'&&/^\/[a-zA-Z0-9_\-./]+\.(jpg|jpeg|png|webp)$/i.test(path)&&!path.includes('..');
const posterIdentity84=f=>{
  const t=titleInfo(f);
  return (normPoster84(t.englishTitle)||normPoster84(t.title)||normPoster84(t.originalTitle))+'|'+(Number(f.year)||0);
};
// Some short works share their English title with unrelated releases.
// Use verified TMDb IDs where the source's identity is independently known.
const posterPinnedMovie84=f=>{
  const t=titleInfo(f),year=Number(f.year)||0;
  const aliases=[t.title,t.englishTitle,t.originalTitle,f.lbTitle].map(normPoster84);
  // 1995 Studio Ghibli / Hayao Miyazaki: On Your Mark, TMDb movie 10840.
  // Distinct from unrelated works with the same English name.
  return year===1995&&aliases.includes('onyourmark')?10840:0;
};
const posterPinTrust84='pinned-ghibli-onyourmark-1995-v2';
const posterNames84=f=>{
  const t=titleInfo(f),m=state.letterboxdMeta?.[f.id]||{};
  return [...new Set([t.title,t.englishTitle,t.originalTitle,f.lbTitle,f.title,
    f.englishTitle,f.originalTitle,m.englishTitle,m.originalTitle]
    .map(normPoster84).filter(Boolean))];
};
const posterTitleMatch84=(f,item,kind='movie')=>{
  if(!item)return false;
  const aliases=posterNames84(f);
  const names=kind==='tv'?[item.name,item.original_name]:
    [item.title,item.original_title,item.name,item.original_name];
  if(kind==='tv'){
    // An imported TV episode can have an English title such as
    // "Series: Episode". Its poster belongs to the parent series.
    const m=state.letterboxdMeta?.[f.id]||{},t=titleInfo(f);
    for(const full of [m.englishTitle,t.englishTitle,f.lbTitle]){
      const prefix=String(full||'').split(':')[0].trim();
      if(prefix)aliases.push(normPoster84(prefix));
    }
  }
  return names.map(normPoster84).some(name=>name&&aliases.includes(name));
};
const posterYearMatch84=(f,item,kind='movie')=>{
  const year=Number(f.year)||0;
  const date=kind==='tv'?(item?.first_air_date||''):(item?.release_date||'');
  const matched=Number(String(date).slice(0,4))||0;
  // Series start years differ from the air year of later episodes.
  if(kind==='tv'&&state.letterboxdMeta?.[f.id]?.contentType==='tv_episode')return true;
  return !year||!matched||Math.abs(year-matched)<=2;
};
// Treat stored metadata as untrusted until it matches this exact film identity.
// A legacy incorrect match for Perfect Blue Lecture Series is deliberately hidden
// until its own TMDb entry is revalidated (the 2011 Joy Road poster is unrelated).
const posterMeta84=f=>{
  const stored=state.letterboxdMeta?.[f.id]?.poster84||null;
  const cached=posterLookup84.get(f.id);
  const p=stored&&cached?.stored===stored&&cached.poster.path===stored.path&&
    cached.poster.tmdbId===stored.tmdbId?cached.poster:stored;
  if(!p)return null;
  if(p.checkedIdentity84&&p.checkedIdentity84!==posterIdentity84(f))return null;
  const pinned=posterPinnedMovie84(f);
  if(pinned&&(Number(p.tmdbId)!==pinned||p.posterPinTrust84!==posterPinTrust84))return null;
  const title=normPoster84(titleInfo(f).title),english=normPoster84(titleInfo(f).englishTitle);
  if((title==='パーフェクトブルー講座'||english==='perfectbluelectureseries')&&
     p.checkedIdentity84!==posterIdentity84(f))return null;
  return p;
};
const posterUrl84=(path,size='w185')=>posterValid84(path)?POSTER_CDN84+size+path:'';
let posterCatalog84={};
function posterPath84(f){
  const stored=posterMeta84(f)?.path;
  if(posterValid84(stored))return stored;
  const row=posterCatalog84[f.id],tmdbId=Number(titleInfo(f).tmdbId||f.tmdbId);
  if(!posterValid84(row?.posterPath)||(tmdbId&&row.tmdbId&&tmdbId!==Number(row.tmdbId)))return '';
  if(posterPinnedMovie84(f)||[titleInfo(f).title,titleInfo(f).englishTitle].map(normPoster84)
    .some(title=>title==='パーフェクトブルー講座'||title==='perfectbluelectureseries'))return '';
  return row.posterPath;
}
const posterSource84=(f,size='w185')=>window.__movie30OfficialCover?.(f.id)||posterUrl84(posterPath84(f),size);
function normPoster84(t){return String(t||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');}
const posterTasks84=[],queuedPoster84=new Map();let fetchingPoster84=0,savePosterTimer84=0;
const posterLookup84=new Map();
const posterMiss84=new Map();
let posterIntersection84=null;
function posterCheckedRecently84(f,poster){
 const miss=posterMiss84.get(f.id);
 const recent=miss?.identity===posterIdentity84(f)?miss.time:0;
 return Date.now()-Math.max(recent,Date.parse(poster?.checkedAt)||0)<14*86400000;
}
function cachePoster84(f,poster){
  const current=filmById(f.id);
  if(!current||poster.checkedIdentity84!==posterIdentity84(current)||
     window.__movie30RecoveryBlocked||window.__movie30TabConflict)return;
  state.letterboxdMeta=state.letterboxdMeta||{};
  const m=state.letterboxdMeta[f.id]=state.letterboxdMeta[f.id]||{};
  if(m.poster84){
    const content=p=>movie30Payload({poster:movie30PosterContent(p)});
    if(content(m.poster84)===content(poster)){
      posterLookup84.set(f.id,{stored:m.poster84,poster});return;
    }
  }
  posterLookup84.delete(f.id);
  m.poster84=poster;
  if(savePosterTimer84)clearTimeout(savePosterTimer84);
  savePosterTimer84=setTimeout(()=>{
    savePosterTimer84=0;
    if(!window.__movie30RecoveryBlocked&&!window.__movie30TabConflict)save(false);
  },4000);
}
async function loadPoster84(f,force=false){
  if(!f)return null;
  const old=posterMeta84(f),identity=posterIdentity84(f);
  if(!force&&posterValid84(old?.path))return old.path;
  if(!force&&posterCheckedRecently84(f,old))return null;
  if(!getTmdbCredential())return null;
  const m=state.letterboxdMeta?.[f.id]||{};
  const tv=m.contentType==='tv_episode'||m.contentType==='tv_series';
  const stamp=new Date().toISOString();
  let path=null,matchedId=null,matchedTitle='',sourceKind=tv?'tv':'movie';
  async function verifiedDetails(kind,id){
    if(!Number.isSafeInteger(id)||id<=0)return null;
    const route='/'+kind+'/'+id;
    let details;
    try{details=await tmdbFetch(route,{language:'en-US'})}
    catch(err){
      // A Letterboxd TV id can be absent from the movie endpoint.
      if(/HTTP (404|422)/.test(String(err?.message||'')))return null;
      throw err;
    }
    if(posterTitleMatch84(f,details,kind)&&posterYearMatch84(f,details,kind))return details;
    // A localized title may match even when the English listing does not.
    const localized=await tmdbFetch(route,{language:'ja-JP'});
    if(posterTitleMatch84(f,localized,kind)&&posterYearMatch84(f,localized,kind))return localized;
    return null;
  }
  if(tv){
    const id=Number(m.tmdbSeriesId||m.poster84?.tmdbId)||0;
    let details=null;
    if(id)details=await verifiedDetails('tv',id);
    if(!details){
      const t=titleInfo(f);
      const raw=m.englishTitle||t.englishTitle||f.lbTitle||t.title||'';
      const candidate=raw.split(':')[0].trim();
      if(candidate){
        const result=await tmdbFetch('/search/tv',{query:candidate,language:'en-US'});
        const matches=(result.results||[]).filter(hit=>
          posterTitleMatch84(f,hit,'tv')&&posterYearMatch84(f,hit,'tv'));
        if(matches.length===1)details=await verifiedDetails('tv',Number(matches[0].id));
      }
    }
    if(details){path=details.poster_path||null;matchedId=Number(details.id)||null;
      matchedTitle=details.name||details.original_name||'';}
  }else{
    // A TMDb number is only meaningful together with its media type.
    // Letterboxd can supply TV ids for extras, documentary series, etc.
    const pinned=posterPinnedMovie84(f);
    const id=pinned||Number(m.poster84?.tmdbId||m.tmdbSeriesId||titleInfo(f).tmdbId||f.tmdbId)||0;
    let details=null;
    if(id)details=await verifiedDetails('movie',id);
    if(pinned){
      // Fail closed: never replace a known Ghibli short with an equally named
      // search hit from a different film, even if title and year happen to match.
      if(details&&details.id!==pinned)details=null;
      if(details&&details.runtime&&Math.abs(Number(details.runtime)-7)>7)details=null;
    }
    if(!pinned&&!details&&id){
      // Collision example: Perfect Blue Lecture Series is TMDb TV/132131,
      // while MOVIE/132131 is the entirely unrelated Joy Road.
      const series=await verifiedDetails('tv',id);
      if(series){details=series;sourceKind='tv';}
    }
    if(!details&&!pinned){
      const t=titleInfo(f);
      const queries=[t.englishTitle,f.lbTitle,t.originalTitle,t.title]
        .map(x=>String(x||'').trim()).filter((x,i,a)=>x&&a.indexOf(x)===i);
      for(const query of queries.slice(0,3)){
        const result=await tmdbFetch('/search/movie',{
          query,language:'en-US',include_adult:'false'});
        const matches=(result.results||[]).filter(hit=>
          posterTitleMatch84(f,hit,'movie')&&posterYearMatch84(f,hit,'movie'));
        if(matches.length===1){
          details=await verifiedDetails('movie',Number(matches[0].id));
          if(details){sourceKind='movie';break}
        }
      }
      if(!details){
        // Rare but valid: a Letterboxd entry classified as "other" actually
        // has a TMDb TV page (lecture series, specials, mini-series).
        for(const query of queries.slice(0,2)){
          const result=await tmdbFetch('/search/tv',{query,language:'en-US'});
          const hits=(result.results||[]).filter(hit=>
            posterTitleMatch84(f,hit,'tv')&&posterYearMatch84(f,hit,'tv'));
          if(hits.length===1){
            details=await verifiedDetails('tv',Number(hits[0].id));
            if(details){sourceKind='tv';break}
          }
        }
      }
    }
    if(details){
      path=details.poster_path||null;
      matchedId=Number(details.id)||null;
      matchedTitle=sourceKind==='tv'?(details.name||details.original_name||''):
        (details.title||details.original_title||'');
    }
  }
  const valid=posterValid84(path);
  if(!valid&&!matchedId&&!posterValid84(m.poster84?.path)){
    // A lookup without a match cannot clear an existing film ID or start a
    // library save merely to record that there is still no image.
    posterMiss84.set(f.id,{identity,time:Date.parse(stamp)});
    return null;
  }
  posterMiss84.delete(f.id);
  cachePoster84(f,{path:valid?path:null,tmdbId:matchedId,checkedAt:stamp,
    provider:'tmdb',checkedIdentity84:identity,matchedTitle84:matchedTitle,
    validated84:true,mediaKind84:sourceKind,
    posterPinTrust84:posterPinnedMovie84(f)&&matchedId===posterPinnedMovie84(f)?posterPinTrust84:null});
  return valid?path:null;
}
function setPosterSources84(id,path){
  if(!posterValid84(path))return;
  document.querySelectorAll('.movie30-poster84[data-poster-id="'+CSS.escape(id)+'"]').forEach(img=>{
    const url=window.__movie30OfficialCover?.(id)||posterUrl84(path,img.dataset.posterSize||'w185');
    if(url&&img.getAttribute('src')!==url)img.src=url;
    img.classList.add('movie30-poster-loaded84');
    img.parentElement?.classList.add('movie30-has-poster84');
  });
}
function clearPosterSources84(id){
  document.querySelectorAll('.movie30-poster84[data-poster-id="'+CSS.escape(id)+'"]').forEach(img=>{
    img.removeAttribute('src');
    img.classList.remove('movie30-poster-loaded84');
    img.parentElement?.classList.remove('movie30-has-poster84');
  });
}
function queuePoster84(f,force=false,priority=false){
  if(!f||!getTmdbCredential())return;
  const p=posterMeta84(f);
  if(!force&&(window.__movie30OfficialCover?.(f.id)||
     (!posterValid84(p?.path)&&posterPath84(f))))return;
  if(!force&&posterValid84(p?.path)){
    setPosterSources84(f.id,p.path);
    // Old posters were not checked against the original title when fetched
    // through an existing TMDb id. Verify lazily while keeping good images visible.
    if(p.checkedIdentity84===posterIdentity84(f)&&p.validated84===true)return;
    force=true;
  }
  if(!force&&posterCheckedRecently84(f,p))return;
  if(queuedPoster84.has(f.id)){
    if(priority){
      const index=posterTasks84.findIndex(item=>item.id===f.id);
      if(index>0)posterTasks84.unshift(...posterTasks84.splice(index,1));
    }
    return queuedPoster84.get(f.id);
  }
  let resolve;
  const pending=new Promise(done=>{resolve=done;});
  queuedPoster84.set(f.id,pending);
  posterTasks84[priority?'unshift':'push']({id:f.id,force,resolve});runPosterQueue84();
  return pending;
}
function runPosterQueue84(){
  while(fetchingPoster84<3&&posterTasks84.length){
    const item=posterTasks84.shift();
    const f=filmById(item.id);
    if(!f){queuedPoster84.delete(item.id);item.resolve(null);continue;}
    fetchingPoster84++;
    const identity=posterIdentity84(f);
    Promise.resolve().then(()=>loadPoster84(f,item.force)).then(path=>{
      const current=filmById(item.id);
      if(!current||posterIdentity84(current)!==identity)return null;
      if(path)setPosterSources84(item.id,path);
      else if(!posterSource84(current))clearPosterSources84(item.id);
      if(selectedId===item.id)drawPosterDetail84(item.id);
      return path;
    }).catch(e=>{
      // Abort/retry errors are intentionally not persisted as a missing poster.
      if(selectedId===item.id){
        const target=document.getElementById('posterStatus84');
        if(target)target.textContent='ポスターを取得できません：'+String(e?.message||e);
      }
    }).then(path=>item.resolve(path||null)).finally(()=>{queuedPoster84.delete(item.id);fetchingPoster84--;runPosterQueue84();});
  }
}
function observePoster84(img,f){
  const src=posterSource84(f,img.dataset.posterSize||'w185');
  if(src){
    if(img.getAttribute('src')!==src)img.src=src;
    img.classList.add('movie30-poster-loaded84');
    img.parentElement?.classList.add('movie30-has-poster84');
    return;
  }
  if(!getTmdbCredential())return;
  if(!posterIntersection84&&typeof IntersectionObserver==='function'){
    posterIntersection84=new IntersectionObserver(changes=>{
      for(const e of changes)if(e.isIntersecting){
        posterIntersection84.unobserve(e.target);
        if(!e.target.isConnected)continue;
        const film=filmById(e.target.dataset.posterId);
        if(film)queuePoster84(film);
      }
    },{rootMargin:'250px'});
  }
  if(posterIntersection84)posterIntersection84.observe(img);
  else if(document.querySelectorAll('.movie30-poster84:not([src])').length<=12)queuePoster84(f);
}
function putPoster84(el,id,mode){
  if(el.querySelector('.movie30-poster84'))return;
  const f=filmById(id);if(!f)return;
  const img=document.createElement('img');img.className='movie30-poster84';img.dataset.posterId=id;
  img.dataset.posterSize=mode==='detail'?'w342':'w185';
  img.alt=displayTitle(f)+' のポスター';img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';
  el.classList.add(mode==='rank'?'movie30-rank-poster84':'movie30-watch-poster84');
  if(mode==='rank')el.dataset.title84=displayTitle(f);
  el.appendChild(img);
  observePoster84(img,f);
}
function decoratePosters84(){
  const rank=document.getElementById('rankRoot');
  if(rank&&rank.style.display!=='none'){
    rank.querySelectorAll('.rank-card[data-id]').forEach(el=>putPoster84(el,decodeURIComponent(el.dataset.id),'rank'));
    rank.querySelectorAll('.uns-card[data-uns],.uns-card[data-v76-open]').forEach(el=>{
      const id=el.dataset.uns||el.dataset.v76Open;
      el.classList.add('movie30-pending-poster84');
      putPoster84(el,decodeURIComponent(id),'rank');
    });
  }
  const watch=document.getElementById('watchList83');
  if(watch&&watch.style.display!=='none'){
    watch.querySelectorAll('.watch83-item[data-film]').forEach(el=>
      putPoster84(el,decodeURIComponent(el.dataset.film),'watch'));
  }
}

const RANK_POSTER_VIEW84='movie30_rank_poster_only_v84';
let rankPosterOnly84=false;
try{rankPosterOnly84=localStorage.getItem(RANK_POSTER_VIEW84)==='true'}catch(_){}
const rankPosterToolbar84=document.querySelector('#page-rank .tools');
let rankPosterButton84=document.getElementById('rankPosterOnly84');
if(rankPosterToolbar84&&!rankPosterButton84){
  rankPosterButton84=document.createElement('button');
  rankPosterButton84.id='rankPosterOnly84';
  rankPosterButton84.type='button';
  rankPosterButton84.className='btn';
  rankPosterButton84.setAttribute('aria-label','点数・順位の表示を切り替える');
  rankPosterToolbar84.appendChild(rankPosterButton84);
}
function updateRankPosterMode84(){
  const rank=document.getElementById('rankRoot');
  const viewingRank=rank?.style.display!=='none';
  if(rank)rank.classList.toggle('movie30-rank-grid-only84',rankPosterOnly84&&viewingRank);
  if(rankPosterButton84){
    rankPosterButton84.textContent=rankPosterOnly84?'通常一覧':'ポスターだけ';
    rankPosterButton84.classList.toggle('active',rankPosterOnly84);
    rankPosterButton84.style.display=viewingRank?'':'none';
    rankPosterButton84.setAttribute('aria-pressed',String(rankPosterOnly84));
  }
  if(!rank)return;
  for(const card of rank.querySelectorAll('.rank-card[data-id]')){
    if(!card.dataset.posterModeHandler84){
      card.dataset.posterModeHandler84='1';
      card.addEventListener('click',e=>{
        if(!rankPosterOnly84||rank.style.display==='none')return;
        if(e.target.closest('.drag-handle'))return;
        e.preventDefault();
        const id=decodeURIComponent(card.dataset.id||'');
        if(filmById(id))openSheet(id);
      });
      card.addEventListener('keydown',e=>{
        if(rankPosterOnly84&&(e.key==='Enter'||e.key===' ')){
          e.preventDefault();openSheet(decodeURIComponent(card.dataset.id||''));
        }
      });
    }
    card.tabIndex=rankPosterOnly84?0:-1;
    card.setAttribute('role',rankPosterOnly84?'button':'group');
  }
}
if(rankPosterButton84)rankPosterButton84.onclick=()=>{
  rankPosterOnly84=!rankPosterOnly84;
  try{localStorage.setItem(RANK_POSTER_VIEW84,String(rankPosterOnly84))}catch(_){}
  updateRankPosterMode84();
  decoratePosters84();
};

window.__movie30PosterDecorate84=decoratePosters84;
const posterStyles84=document.createElement('style');
posterStyles84.textContent=
 '.uns-card.movie30-pending-poster84{position:relative;padding-left:52px!important;min-height:82px}'
 +'#rankRoot .pending-g .uns-card.movie30-pending-poster84>.movie30-poster84{left:7px!important;top:8px!important;transform:none!important;width:36px!important;height:54px!important;max-height:54px!important}'
 +'.rank-card.movie30-rank-poster84{position:relative;padding-left:43px;min-height:53px}'
 +'.movie30-rank-poster84>.movie30-poster84{position:absolute;left:5px;top:50%;transform:translateY(-50%);width:30px;height:45px;object-fit:cover;pointer-events:none}'
 +'.watch83-item.movie30-watch-poster84{position:relative;padding-left:70px;min-height:92px}'
 +'.movie30-watch-poster84>.movie30-poster84{position:absolute;top:8px;left:9px;width:50px;height:75px;object-fit:cover;pointer-events:none}'
 +'.movie30-poster84{display:block;border-radius:5px;background:linear-gradient(155deg,#21334b,#101823);border:1px solid #3f4d5f;color:transparent}'
 +'.movie30-poster-detail84{display:flex;align-items:flex-start;gap:12px;margin:9px 0 12px;font-size:12px}'
 +'.movie30-poster-detail84 img{width:88px;height:132px;object-fit:cover;background:#21334b;border-radius:7px;border:1px solid #465569}'
 +'.movie30-poster-detail84 button{font-size:12px;border:1px solid #475569;border-radius:7px;background:#192b40;color:#eef4ff;padding:8px}'
 +'.movie30-poster-detail84 small{display:block;color:#aabbd0;line-height:1.5;margin:7px 0}';

posterStyles84.textContent +=
 '.rank-card.movie30-rank-poster84{padding-left:77px;min-height:53px;overflow:hidden}'
 +'.rank-card.movie30-rank-poster84 .rank-meta{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}'
 +'.movie30-rank-poster84>.movie30-poster84{position:absolute;left:6px;top:6px;transform:none;width:62px;height:calc(100% - 12px);max-height:none;object-fit:cover;pointer-events:none;border-radius:7px}'
 +'#rankRoot.movie30-rank-grid-only84 .score-list{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(102px,1fr));gap:10px;padding:7px;align-items:start}'
 +'#rankRoot.movie30-rank-grid-only84 .rank-card.movie30-rank-poster84{display:block!important;position:relative;padding:0!important;min-width:0;min-height:0;height:auto;aspect-ratio:2/3;overflow:hidden;border-radius:8px;cursor:pointer}'
 +'#rankRoot.movie30-rank-grid-only84 .rank-card .drag-handle,#rankRoot.movie30-rank-grid-only84 .rank-card>.rank-edit{display:none!important}'
 +'#rankRoot.movie30-rank-grid-only84 .rank-card.movie30-rank-poster84>.movie30-poster84{left:0;top:0;transform:none;width:100%;height:100%;max-height:none;border:0;border-radius:6px;object-fit:cover;pointer-events:none}'
 +'#rankRoot.movie30-rank-grid-only84 .rank-card:not(.movie30-has-poster84)::after{content:attr(data-title84);position:absolute;inset:auto 5px 9px;color:#e7edf6;font-size:11px;line-height:1.35;text-align:center;overflow:hidden;max-height:5.4em;text-shadow:0 1px 2px #000}'
 +'#rankRoot.movie30-rank-grid-only84 .rank-card:focus-visible{outline:3px solid #a1c9ff;outline-offset:2px}'
 +'#rankRoot.movie30-rank-grid-only84 .score-label{position:sticky;top:55px;align-self:start}'
 +'@media(max-width:420px){#rankRoot.movie30-rank-grid-only84 .score-list{grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}}';
document.head.appendChild(posterStyles84);
let posterDetail84=null;
const posterSheet84=document.querySelector('#sheetBg .sheet');
if(posterSheet84){
  posterDetail84=document.createElement('section');
  posterDetail84.id='movie30PosterDetail84';posterDetail84.className='movie30-poster-detail84';
  const header=posterSheet84.querySelector('.sheet-title');
  if(header)header.insertAdjacentElement('afterend',posterDetail84);
}
function drawPosterDetail84(id){
  if(!posterDetail84)return;
  const f=filmById(id);if(!f)return;
  const official=window.__movie30OfficialCover?.(id),url=posterSource84(f);
  const hasCredential=!!getTmdbCredential();
  if(!posterDetail84.querySelector('img')){
    posterDetail84.innerHTML='<img class="movie30-poster84" data-poster-size="w185" alt="ポスター" decoding="async" referrerpolicy="no-referrer">'
      +'<div><button type="button" id="posterReload84">TMDbからポスター取得・更新</button>'
      +'<small id="posterStatus84"></small><small>画像提供：The Movie Database (TMDb)</small></div>';
  }
  let img=posterDetail84.querySelector('img');
  if(img.dataset.posterId!==id){
    posterIntersection84?.unobserve(img);
    // A reused image can retain its previous decoded frame during a source change.
    const replacement=img.cloneNode(false);
    for(const attr of ['src','srcset','role','tabindex','aria-label'])replacement.removeAttribute(attr);
    replacement.classList.remove('movie30-poster-loaded84');
    replacement.dataset.posterId=id;
    img.replaceWith(replacement);img=replacement;
  }
  if(url){
    posterIntersection84?.unobserve(img);
    if(img.getAttribute('src')!==url)img.src=url;
    img.classList.add('movie30-poster-loaded84');
  }else{
    if(img.hasAttribute('src'))img.removeAttribute('src');
    img.classList.remove('movie30-poster-loaded84');
    queuePoster84(f,false,true);
  }
  const status=posterDetail84.querySelector('#posterStatus84');
  const message=official?'公式ジャケットを表示中':url?'ポスター取得済み':hasCredential?'未取得：画面に表示されると自動取得します':'TMDb APIキーを設定すると取得できます';
  if(status.textContent!==message)status.textContent=message;
  const btn=posterDetail84.querySelector('#posterReload84');
  if(btn)btn.onclick=()=>{
    status.textContent=getTmdbCredential()?'更新中…':'TMDb APIキーが必要です';
    if(getTmdbCredential())queuePoster84(f,true,true);
  };
}

const openBefore=openSheet;
openSheet=function(...args){
  const result=openBefore.apply(this,args);
  drawCrew(args[0]);
  drawPosterDetail84(args[0]);
  return result;
};
const renderRankBefore=renderRank;
renderRank=function(...args){
  const result=renderRankBefore.apply(this,args);
  populateInWatchList();
  decoratePosters84();
  updateRankPosterMode84();
  return result;
};
// Credit lookup for freshly imported films and manually added TMDb films.
const addBefore=addFilm;
addFilm=function(...args){
  const f=addBefore.apply(this,args);
  if(f&&getTmdbCredential()&&f.tmdbId){
    Promise.resolve().then(()=>retrieve(f)).catch(()=>{});
  }
  return f;
};
const addLetterboxdBefore=addLbFilm;
addLbFilm=function(...args){
  const f=addLetterboxdBefore.apply(this,args);
  // TV import finishes assigning series/episode metadata before this callback.
  if(f&&getTmdbCredential()){
    Promise.resolve().then(()=>retrieve(f)).catch(()=>{});
  }
  return f;
};
// Some episode metadata is attached by the sync wrapper after creating new rows.
const syncBefore=syncLetterboxd;
syncLetterboxd=async function(...args){
  const start=new Set(allFilms().map(f=>f.id));
  const result=await syncBefore.apply(this,args);
  if(result!==false&&getTmdbCredential()){
    const fresh=allFilms().filter(f=>!start.has(f.id));
    for(const f of fresh)if(!details(f).stored)retrieve(f).catch(()=>{});
  }
  return result;
};
const lb=document.getElementById('syncLetterboxd');
if(lb)lb.onclick=()=>syncLetterboxd(false);
const data=document.getElementById('page-data');
if(data&&!document.getElementById('directorTool84')){
  const box=document.createElement('div');
  box.id='directorTool84';box.className='panel';
  box.innerHTML='<h2>監督・制作者の取得</h2>'
    +'<p class="tip">映画IDがない作品もTMDbのタイトル・公開年から慎重に照合して取得します。取得不能な作品は一定期間スキップするため、同じ15件で止まりません。ブラウザ内に設定済みのTMDbキーを使用します。</p>'
    +'<div class="tools"><button class="btn" type="button" id="batchDirector84">未取得の監督をすべて取得</button>'
    +'<button class="btn" type="button" id="retryDirector84">失敗分を再確認</button></div>'
    +'<div class="sync-status" id="directorBatchStatus84"></div>';
  data.insertBefore(box,data.firstChild);
  const button=box.querySelector('#batchDirector84'),retry=box.querySelector('#retryDirector84');
  let bulkRunning=false;
  async function bulkCrew84(retryFailed=false,autoLimit=Infinity){
    const status=box.querySelector('#directorBatchStatus84');
    if(bulkRunning)return;
    if(!getTmdbCredential()){status.textContent='TMDbキーが設定されていません';return;}
    bulkRunning=true;button.disabled=true;retry.disabled=true;
    const all=allFilms().filter(f=>!details(f).stored);
    const candidates=(retryFailed?all:all.filter(crewMissing84)).slice(0,autoLimit);
    let ok=0,ng=0,done=0;
    const summarize=()=> {
      const remaining=allFilms().filter(f=>!details(f).stored).length;
      status.textContent='監督・制作者：今回 '+done+'/'+candidates.length
        +'件処理（取得 '+ok+'／照合不可 '+ng+'）。未取得 '+remaining
        +'件。照合できない作品は次回自動的に飛ばします。';
    };
    summarize();
    try{
      // Two small workers limit TMDb API load and keep iPhone scrolling responsive.
      let next=0;
      const worker=async()=>{
        while(next<candidates.length){
          const f=candidates[next++];
          try{await retrieve(f,true,true);ok++;}
          catch(_){ng++;}
          done++;
          if(done%5===0||done===candidates.length){save();summarize();}
          await crewDelay84(220);
        }
      };
      await Promise.all([worker(),worker()]);
      if(candidates.length)save();
      summarize();
      populateInWatchList();
    }finally{
      bulkRunning=false;button.disabled=false;retry.disabled=false;
    }
  }
  button.onclick=()=>bulkCrew84(false);
  retry.onclick=()=>bulkCrew84(true);
  // Continue small unattended batches only in the browser already holding the key.
  // Keep the initial render fast; work happens after the application is visible.
  // Legacy automatic bulk fetching disabled; v85 handles explicit requests.
}
populateInWatchList();
decoratePosters84();
updateRankPosterMode84();
window.__movie30PosterBridge84={
  meta:posterMeta84,
  url:posterUrl84,
  source:posterSource84,
  setCatalog:films=>{
    posterCatalog84=films;
    if(selectedId&&document.getElementById('sheetBg')?.classList.contains('open'))drawPosterDetail84(selectedId);
  },
  queue:queuePoster84,
  loadShared:async (f,size='w185')=>{
    const source=posterSource84(f,size);
    if(source)return source;
    const path=await queuePoster84(f);
    return posterSource84(f,size)||posterUrl84(path,size);
  },
  load:loadPoster84,
  hasCredential:()=>!!getTmdbCredential()
};
window.__movie30TmdbCreditsV84={build:BUILD};
const marker=document.getElementById('movie30BuildV29');if(marker)marker.textContent='app build '+BUILD;
})();
;

