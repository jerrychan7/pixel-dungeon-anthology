<!-- en: 32f80fce0698 -->
## Yang ampuh melawan bos {#what-works}

Tabel hanya membandingkan kelumpuhan, teror, nina bobo, racun, api, dan gas beracun; yang tidak disebut dalam satu baris tetap berpengaruh.

{table.works}

Teror membuat {actors.mobs.Goo}, {actors.mobs.Tengu}, dan {actors.mobs.King} tidak menyerang untuk sementara: itu kesempatan untuk minum ramuan. Nina bobo tidak banyak membantu: jika kamu di sebelahnya, mereka segera bangun.

## {actors.mobs.Goo} {#goo}

{table.goo}

{rules}

- Begitu ia bergerak, tangga naik tergenang sampai ia mati. Di air ia memulihkan {goo.heal} HP per giliran.
- Fase: sebelum menyerang, ia mungkin memompa diri selama {goo.pumpTurns} giliran (“!!!”); serangan setelah memompa diri menjangkau {goo.reach} petak.
- Pukulannya mungkin membuatmu berlumur [lendir](entry:actors.buffs.Ooze).

{advice}

- Selagi ia tidur, lempar dulu dari jauh: [ia tidak bisa menghindar sebelum menyadarimu](page:mechanics/combat#surprise). Kecuali jika kamu memakai {items.rings.RingOfShadows}, sedang melayang, atau tak terlihat, mendekatinya selalu membangunkannya.
- Saat muncul “!!!”, menjauhlah sampai jarakmu darinya setidaknya {goo.away} petak: [begitu ia harus melangkah, pompaannya batal](entry:actors.mobs.Goo). Jika tidak bisa sejauh itu, tetap di tempat dan terus pukul.
- Pancing ia ke tanah kering: [air memulihkannya](entry:actors.mobs.Goo).
- Lendir tidak hilang sendiri: masuk ke air untuk [membasuhnya](entry:actors.buffs.Ooze), lalu pancing ia menjauh dari air lagi.
- {items.potions.PotionOfLiquidFlame} berguna: [ia tidak kebal terhadap api](entry:actors.mobs.Goo), tetapi [air memadamkan api](entry:actors.buffs.Burning).

## {actors.mobs.Tengu} {#tengu}

{table.tengu}

{rules}

- Ia bisa mengenai dari jarak berapa pun lewat garis lurus yang tidak terhalang; saat melihatmu tetapi tidak bisa mengenai, ia berteleportasi.
- Fase: mulai serangan ke-{tengu.attacks}, jika berada di petak sebelah, ia berteleportasi pergi alih-alih menyerang, lalu menghitung dari awal lagi. Setiap teleportasi mungkin mengubah lantai arena menjadi jebakan anak panah beracun yang terlihat. Petak di sepanjang tembok tidak pernah berubah.
- Pintu arena terkunci; {items.keys.IronKey} ada di dalam peti di ruangan luar.

{advice}

- Ambil kuncinya dulu: [petinya ada di ruangan luar](entry:items.keys.IronKey).
- Jangan memutar demi menghindari jebakan: [jebakan baru terlihat](entry:actors.mobs.Tengu) dan saat kamu mengetuk petak yang jauh, pahlawan berjalan mengitari jebakan itu; setiap langkah tambahan berarti satu pukulan lagi untukmu.
- Jika hanya punya serangan jarak dekat, langsung dekati saja: [jarak tidak menghalanginya mengenaimu](entry:actors.mobs.Tengu).

## {actors.mobs.DM300} {#dm300}

{table.dm300}

{rules}

- Ia melepaskan gas beracun di tempatnya berdiri setiap giliran.
- Fase: batu hanya berjatuhan saat ia berjalan (batu itu mungkin melumpuhkan siapa pun di sebelahnya), dan jika menginjak jebakan yang tidak aktif, ia memperbaiki diri.
- Jalan masuk tertutup di belakangmu sampai ia mati.

{advice}

- Tetap di sebelahnya dan jangan mundur: [saat berdekatan ia tidak berjalan](entry:actors.mobs.DM300); jika kamu menjauh, ia mengikuti, menjatuhkan batu, dan memperbaiki diri.
- Bawa penyembuh dan minum di tempat, jangan pergi menjauh untuk memulihkan diri: [ia melepaskan gas lagi setiap giliran](entry:actors.mobs.DM300).
- Pakai serangan jarak jauh selagi ia mendekat, lalu bertarung jarak dekat. [Kelumpuhan berpengaruh](page:tactics/bosses#what-works): lempar {items.potions.PotionOfParalyticGas} dari jauh, pakai serangan jarak jauh selagi ia tertahan, dan jangan masuk ke gasnya.
- Jangan pakai teror padanya: ia akan berjalan pergi, dan di jebakan yang tidak aktif ia [memperbaiki diri](entry:actors.mobs.DM300).
- Meminum {items.potions.PotionOfPurity} [melindungimu dari gas beracun dan kelumpuhan](entry:actors.buffs.GasesImmunity) selama {purity.turns} giliran, cocok untuk penuntasan jarak dekat.

## {actors.mobs.King} {#king}

{table.king}

{rules}

- Zirahnya tebal. Saat anak buahnya kurang, ia berjalan ke alas untuk memanggil {actors.mobs.King.Undead}, bukan menyerang; kedua alas dipakai bergantian.
- Fase: makin rendah HP-nya, makin banyak anak buah yang bisa ada sekaligus ([tabel](entry:actors.mobs.King)).

{advice}

- Selagi ia berjalan ke alas ia tidak menyerang, jadi ikuti dan pukul ia: [saat anak buahnya kurang, ia pergi memanggil](entry:actors.mobs.King).
- Jangan habisi anak buahnya dulu: [ia hanya akan memanggil lagi](entry:actors.mobs.King).
- Pakai tongkat jika punya: [tongkat tidak memakai penentuan kena dan zirah tidak mengurangi kerusakannya](page:mechanics/combat#attack-order).
- Jangan sampai anak buahnya mengepungmu: pukulan mereka bisa [melumpuhkan](entry:actors.mobs.King.Undead).
- Anak buahnya tetap hidup setelah ia mati dan terus menyerang: kamu boleh langsung pergi, karena membunuh mereka [tidak memberi pengalaman](entry:actors.mobs.King.Undead).

## {actors.mobs.Yog} {#yog}

{table.yog}

{rules}

- Saat kamu meninggalkan tangga, ia muncul bersama dua tinju dan tangga itu lenyap. Ia tidak bergerak dan tidak menyerang.
- Fase: selagi tinjunya hidup, kerusakan yang diterimanya jauh lebih kecil ([porsinya](entry:actors.mobs.Yog)). Membunuhnya juga membunuh tinjunya.
- Pukulan jarak dekat atau lemparan yang mengenainya memunculkan {actors.mobs.Yog.Larva} di sebelahnya.
- {actors.mobs.Yog.RottingFist} pulih di air; {actors.mobs.Yog.BurningFist} menyerang dari jauh dan membakar sekelilingnya.

{advice}

- Bunuh tinjunya sebelum tubuhnya: [memukul tubuhnya selagi tinju hidup sebagian besar sia-sia](entry:actors.mobs.Yog).
- Pakai tongkat pada tubuhnya: [hanya pukulan jarak dekat dan lemparan yang memunculkan larva](entry:actors.mobs.Yog.Larva).
- Pancing {actors.mobs.Yog.RottingFist} ke tanah kering: [air memulihkannya](entry:actors.mobs.Yog.RottingFist).
- Jika punya tongkat atau lemparan, lawan {actors.mobs.Yog.BurningFist} dari jauh: [serangan jarak jauhnya memakan waktu dua kali lebih lama](entry:actors.mobs.Yog.BurningFist). Mendekat hanya menguntungkan jika zirahmu sangat tebal.
- Air tidak membantu selagi kamu berdiri di dekat tinju itu, karena tinju itu menyalakan lagi lantai setiap giliran: menjauhlah, lalu [masuk ke air](entry:actors.buffs.Burning).
- Jangan keluar ke layar judul di tengah pertarungan lalu memuat ulang: [bug yang dipertahankan dari versi asli membuat tubuhnya lebih tangguh](entry:actors.mobs.Yog). Jika harus berhenti, tutup seluruh halaman lalu buka lagi.
