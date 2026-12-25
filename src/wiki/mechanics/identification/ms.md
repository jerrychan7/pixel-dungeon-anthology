<!-- en: fc420acaa43c -->

## Apa yang belum diketahui pada mulanya {#unknown}

Di halaman ini, mengenal pasti posyen atau skrol bermaksud mengetahui jenisnya. Tongkat sakti, cincin, senjata atau zirah hanya dikira dikenal pasti apabila tahap dan sumpahannya turut diketahui.

Setiap permainan baharu merombak rupa item: warna posyen, rune skrol, kayu tongkat sakti dan permata cincin. Sebelum anda mengenal pasti sesuatu jenis, anda hanya melihat rupanya. Sebaik sahaja anda mengetahui jenis satu item, anda mengenali jenis itu di mana-mana.

- Posyen dan skrol: jenis item itu.
- Tongkat sakti dan cincin: jenisnya, serta tahap, sumpahan dan (bagi tongkat sakti) cas item yang satu itu.
- Senjata dan zirah: tahap dan sumpahan item yang satu itu. Sihir pada senjata atau glif kelihatan pada nama sejak awal.
- Sentiasa diketahui: senjata lontar termasuk {boomerang}, makanan, benih dan kunci. {magicMissile} sentiasa dikenali sebagai tongkat sakti jenis itu.

{table.start}

Jenis terakhir yang belum diketahui akan dikenal pasti dengan sendirinya: selepas {potions.after} daripada {potions.kinds} posyen, {scrolls.after} daripada {scrolls.kinds} skrol, {wands.after} daripada {wands.kinds} tongkat sakti atau {rings.after} daripada {rings.kinds} cincin.

## Posyen {#potions}

Meminum mana-mana posyen mengenal pastinya. Melontarnya hanya mengenal pasti sesetengah posyen:

{table.throwing}

## Skrol {#scrolls}

Membaca skrol mengenal pastinya, kecuali {mirrorImage} apabila tiada ruang untuk sebarang imej. Skrol yang meminta anda memilih item dikenal pasti sebaik sahaja anda membacanya. Jika bacaan inilah yang mengenal pastinya dan anda tidak memilih apa-apa, anda diminta mengesahkan: sama ada skrol itu digunakan habis, atau anda kembali dan memilih. Jika anda sudah mengetahui jenisnya, membatalkan akan memulangkan skrol ke beg galas.

## Tongkat sakti {#wands}

- Tembakan pertama menunjukkan jenisnya.
- Menembakkan tongkat sakti yang tiada baki cas juga menunjukkan tahapnya.
- Selepas {wand.uses} tembakan yang menggunakan cas, semua maklumat tentang tongkat sakti itu diketahui.

## Cincin {#rings}

- Memakai cincin menunjukkan sama ada cincin itu disumpah.
- Pengembara mengetahui jenisnya serta-merta.
- Selepas dipakai selama {ring.turns} giliran, semua maklumat tentang cincin itu diketahui.

## Senjata dan zirah {#weapons-armor}

- Memakainya menunjukkan sama ada item itu disumpah.
- Senjata menunjukkan tahapnya selepas {weapon.hits} pukulan yang mengena.
- Zirah menunjukkan tahapnya selepas {armor.hits} pukulan fizikal mengena anda.

Kiraan itu milik item tersebut dan disimpan apabila anda menanggalkannya.

## Cara lain {#other-ways}

- {identifyScroll} mendedahkan semua maklumat tentang satu item.
- {wellOfAwareness} hanya berfungsi sekali. Minum daripadanya mengenal pasti semua yang anda pakai, dan hanya menunjukkan sumpahan pada item yang anda bawa. Melontar item ke dalamnya sebaliknya mengenal pasti item itu.
- {upgradeScroll} menunjukkan bahawa item itu tidak disumpah, tetapi tidak menunjukkan tahapnya. Pada item yang rosak, skrol itu hanya membaikinya dan membatalkan sumpahan.
- Sudah dikenal pasti: senjata dan zirah yang dijual di kedai, ganjaran misi daripada {ghost}, {wandmaker} dan {imp}, serta senjata yang dijatuhkan {statue}.

## Tahap item yang ditemui {#found-levels}

Item yang dijana secara rawak boleh berada di atas atau di bawah tahap biasa. Bagi senjata, zirah dan cincin, tahap di bawah sifar daripada undian ini datang bersama sumpahan. Tongkat sakti tidak pernah di bawah sifar. Senjata dan zirah yang terletak di dalam bilik {ratKing} boleh berada di bawah sifar tanpa sumpahan. Senjata dan zirah yang dijatuhkan secara rawak dibuat berpasangan dan yang keperluan kekuatannya lebih sesuai disimpan; jadual memberikan peluang bagi satu item. {haggler} dan {thorns} tidak pernah dijana secara rawak: {thief}, {bandit} dan {dm300} menjatuhkannya, dan tulang manusia milik adiwira terdahulu juga boleh menyimpan cincin yang pernah dipakai adiwira itu, yang disumpah. Cincin ini sentiasa +{ring.fixed} dan dikenal pasti sepenuhnya apabila dikutip.

{table.found}

## Item yang disumpah: cara menanggalkannya {#cursed}

Senjata, zirah atau cincin yang disumpah tidak boleh ditanggalkan. Untuk melepaskan diri daripadanya:

- Baca {removeCurse}. Skrol ini berfungsi pada semua yang anda pakai dan item dalam beg galas, tetapi tidak pada item di dalam beg lain.
- Naik taraf item itu: {upgradeScroll}, senjata yang dipilih dalam tempa semula {shortSword}, tongkat sakti yang tinggal selepas gabungan, atau tongkat sakti yang dipilih semasa menyahsihir {magicMissile}.
- Gunakan {enchantScroll} pada senjata jarak dekat, {boomerang} atau zirah.
- Minum daripada {wellOfHealth}, atau dihidupkan semula oleh {ankh}: kedua-duanya membebaskan apa yang anda pakai.

Tentang item yang disumpah:

- Anda mengetahui sumpahan apabila memakai item itu, atau lebih awal melalui pengecaman.
- Sebaik sahaja anda tahu item itu disumpah, harga jualannya separuh sahaja. Item itu tidak boleh dijual semasa dipakai. {blacksmith} menolaknya.
- Kelengkapan yang tertinggal dalam tulang manusia milik adiwira terdahulu disumpah, kecuali senjata lontar yang dipegang di tangan; {boomerang} juga disumpah. Tahapnya tidak diketahui dan paling banyak (aras − {bones.plus}) × {bones.times} ÷ {bones.per}, dibundarkan ke bawah, ditambah {bones.plus}. Membuka tulang manusia yang menyimpan item disumpah memanggil {wraith} ke petak itu; jika petak itu diduduki (contohnya anda berdiri di atasnya), sebaliknya anda kehilangan separuh hayat semasa, dibundarkan ke bawah.
- {imp} memberikan cincin yang dinaik taraf dan disumpah serentak.

## Tahap negatif {#negative-level}

Sumpahan dan tahap negatif ialah dua perkara berasingan: item boleh mempunyai salah satu tanpa yang lain. Setiap tahap di bawah sifar membatalkan satu naik taraf.

- Senjata peringkat {weapon.tier}: kecederaan minimum −{weapon.min}, maksimum −{weapon.max}, keperluan kekuatan +{weapon.str}.
- Zirah peringkat {armor.tier}: kecederaan maksimum yang diserap −{armor.block}, tidak pernah kurang daripada tiada penyerapan, keperluan kekuatan +{armor.str}.
- Cincin: kesannya terbalik. {accuracyRing} yang dua tahap di bawah sifar meninggalkan {ring.accuracy} daripada ketepatan anda.
- Hanya item yang dinaik taraf akan haus, jadi item bertahap negatif tidak pernah rosak.
