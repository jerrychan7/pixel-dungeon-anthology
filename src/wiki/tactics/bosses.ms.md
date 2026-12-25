<!-- en: 32f80fce0698 -->

## Apa yang berkesan terhadap bos {#what-works}

Jadual hanya membandingkan kelumpuhan, ketakutan, dodoi, keracunan, api dan gas toksik; apa yang tidak disebut dalam sesuatu baris tetap berkesan.

{table.works}

Ketakutan menghalang {actors.mobs.Goo}, {actors.mobs.Tengu} dan {actors.mobs.King} daripada menyerang untuk seketika: peluang untuk minum posyen. Dodoi kurang membantu: apabila anda di sebelah, mereka segera terjaga.

## {actors.mobs.Goo} {#goo}

{table.goo}

{rules}

- Sebaik sahaja ia bergerak, tangga naik dibanjiri sehingga ia mati. Di dalam air, ia memulihkan {goo.heal} mata hayat setiap giliran.
- Fasa: sebelum menyerang, ia mungkin mengepam dirinya selama {goo.pumpTurns} giliran (“!!!”); serangan selepas mengepam diri mencapai {goo.reach} petak.
- Pukulannya mungkin menyelaputi anda dengan [lendir](entry:actors.buffs.Ooze).

{advice}

- Semasa ia tidur, lontar dahulu dari jauh: [ia tidak boleh mengelak sebelum menyedari anda](page:mechanics/combat#surprise). Kecuali jika anda memakai {items.rings.RingOfShadows}, terapung atau halimunan, menghampirinya sentiasa membuatnya terjaga.
- Apabila muncul “!!!”, jauhkan diri sehingga jarak anda daripadanya sekurang-kurangnya {goo.away} petak: [sebaik sahaja ia terpaksa melangkah, pengepaman itu hilang](entry:actors.mobs.Goo). Jika anda tidak dapat pergi sejauh itu, kekal dan teruskan memukul.
- Umpan ia ke tanah kering: [air menyembuhkannya](entry:actors.mobs.Goo).
- Lendir tidak hilang sendiri: pijak air untuk [membasuhnya](entry:actors.buffs.Ooze), kemudian bawa ia menjauhi air semula.
- {items.potions.PotionOfLiquidFlame} berkesan: [ia tidak kebal terhadap api](entry:actors.mobs.Goo), tetapi [air memadamkan api](entry:actors.buffs.Burning).

## {actors.mobs.Tengu} {#tengu}

{table.tengu}

{rules}

- Ia mengena dari sebarang jarak sepanjang garis lurus yang tidak terhalang; apabila ia melihat anda tetapi tidak dapat mengena, ia teleport.
- Fasa: mulai serangan ke-{tengu.attacks}, jika bersebelahan ia teleport pergi dan bukannya menyerang, kemudian mula mengira semula. Setiap teleport mungkin mengubah lantai di arena menjadi perangkap damak beracun yang kelihatan. Petak di sepanjang dinding tidak pernah berubah.
- Pintu arena berkunci; {items.keys.IronKey} ada di dalam peti di bilik luar.

{advice}

- Ambil kunci dahulu: [peti kunci itu ada di bilik luar](entry:items.keys.IronKey).
- Jangan melencong kerana perangkap: [yang baharu kelihatan](entry:actors.mobs.Tengu) dan apabila anda mengetik petak yang jauh, adiwira berjalan mengelak perangkap itu; setiap langkah tambahan bermakna satu lagi pukulan ke atas anda.
- Jika hanya ada serangan jarak dekat, rapati sahaja: [jarak tidak menghalangnya daripada memukul anda](entry:actors.mobs.Tengu).

## {actors.mobs.DM300} {#dm300}

{table.dm300}

{rules}

- Ia melepaskan gas toksik di tempat ia berdiri setiap giliran.
- Fasa: hanya apabila ia berjalan, batu jatuh (batu itu mungkin melumpuhkan sesiapa di sebelahnya), dan apabila memijak perangkap yang tidak aktif, ia membaiki dirinya.
- Pintu masuk tertutup di belakang anda sehingga ia mati.

{advice}

- Kekal di sebelahnya dan jangan berundur: [apabila bersebelahan ia tidak berjalan](entry:actors.mobs.DM300); jika anda menjauh, ia mengikut sambil menjatuhkan batu dan membaiki diri.
- Bawa penyembuhan dan minum di situ juga, bukannya berundur untuk pulih: [ia melepaskan lebih banyak gas setiap giliran](entry:actors.mobs.DM300).
- Gunakan serangan jarak jauh semasa ia menghampiri, kemudian lawan dari jarak dekat. [Kelumpuhan berkesan](page:tactics/bosses#what-works): lontar {items.potions.PotionOfParalyticGas} dari jauh, gunakan serangan jarak jauh semasa ia lumpuh, dan jangan masuk ke dalam gas.
- Jangan gunakan ketakutan terhadapnya: ia akan berjalan pergi, dan di atas perangkap yang tidak aktif ia [membaiki dirinya](entry:actors.mobs.DM300).
- Meminum {items.potions.PotionOfPurity} [melindungi anda daripada gas toksik dan kelumpuhan](entry:actors.buffs.GasesImmunity) selama {purity.turns} giliran, sesuai untuk pertarungan akhir dari jarak dekat.

## {actors.mobs.King} {#king}

{table.king}

{rules}

- Zirahnya tebal. Apabila kekurangan pengikut, dia berjalan ke kekaki untuk menyeru {actors.mobs.King.Undead} dan bukannya menyerang; dua kekaki itu digunakan berselang-seli.
- Fasa: semakin rendah hayatnya, semakin banyak pengikut yang boleh wujud serentak ([jadual](entry:actors.mobs.King)).

{advice}

- Semasa dia berjalan ke kekaki, dia tidak menyerang, jadi ikut dan pukul dia: [apabila kekurangan pengikut, dia pergi menyeru](entry:actors.mobs.King).
- Jangan hapuskan pengikut dahulu: [dia hanya akan menyeru lagi](entry:actors.mobs.King).
- Gunakan tongkat sakti jika ada: [tongkat sakti tidak perlu melepasi ujian mengena dan zirah tidak mengurangkan kecederaannya](page:mechanics/combat#attack-order).
- Jangan biarkan pengikut mengepung anda: pukulan mereka boleh [melumpuhkan](entry:actors.mobs.King.Undead).
- Pengikut terus hidup selepas dia mati dan terus menyerang: anda boleh pergi sahaja, kerana membunuh mereka [tidak memberikan pengalaman](entry:actors.mobs.King.Undead).

## {actors.mobs.Yog} {#yog}

{table.yog}

{rules}

- Apabila anda meninggalkan tangga, ia muncul bersama dua penumbuk dan tangga itu lenyap. Ia tidak bergerak dan tidak menyerang.
- Fasa: selagi penumbuk masih hidup, ia menerima jauh lebih sedikit kecederaan ([bahagian](entry:actors.mobs.Yog)). Membunuhnya turut membunuh penumbuk.
- Pukulan jarak dekat atau senjata lontar ke atasnya menghasilkan {actors.mobs.Yog.Larva} di sebelahnya.
- {actors.mobs.Yog.RottingFist} pulih di dalam air; {actors.mobs.Yog.BurningFist} menyerang dari jauh dan membakar sekelilingnya.

{advice}

- Bunuh penumbuk sebelum badan: [memukul badan semasa penumbuk masih hidup kebanyakannya sia-sia](entry:actors.mobs.Yog).
- Gunakan tongkat sakti pada badan: [hanya pukulan jarak dekat dan lontaran menghasilkan larva](entry:actors.mobs.Yog.Larva).
- Tarik {actors.mobs.Yog.RottingFist} ke tanah kering: [air menyembuhkannya](entry:actors.mobs.Yog.RottingFist).
- Jika ada tongkat sakti atau senjata lontar, lawan {actors.mobs.Yog.BurningFist} dari jauh: [serangan jarak jauhnya mengambil masa dua kali lebih lama](entry:actors.mobs.Yog.BurningFist). Merapatinya hanya berbaloi dengan zirah yang sangat tebal.
- Air tidak membantu semasa anda berdiri di sisi penumbuk itu, kerana penumbuk itu menyalakan semula lantai setiap giliran: jauhkan diri, kemudian [pijak air](entry:actors.buffs.Burning).
- Jangan keluar ke skrin tajuk di tengah pertarungan dan memuatkan semula: [pepijat yang dikekalkan daripada permainan asal menjadikan badan itu lebih tahan lasak](entry:actors.mobs.Yog). Jika anda mesti berhenti, tutup seluruh halaman dan buka semula.
