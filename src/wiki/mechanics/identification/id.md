<!-- en: fc420acaa43c -->
## Yang belum diketahui di awal {#unknown}

Di halaman ini, mengidentifikasi ramuan atau gulungan berarti mengetahui jenisnya. Tongkat, cincin, senjata, atau zirah baru dianggap teridentifikasi jika level dan kutukannya juga sudah diketahui.

Setiap permainan baru mengacak penampilan: warna ramuan, rune gulungan, kayu tongkat, dan batu permata cincin. Sampai suatu jenis teridentifikasi, kamu hanya melihat penampilannya. Begitu kamu tahu jenis satu barang, kamu mengenali jenis itu di mana pun.

- Ramuan dan gulungan: jenisnya.
- Tongkat dan cincin: jenisnya, ditambah level, kutukan, dan (untuk tongkat) muatan barang yang satu itu.
- Senjata dan zirah: level dan kutukan barang yang satu itu. Enchantment atau glyph terlihat pada namanya sejak awal.
- Selalu diketahui: senjata lempar termasuk {boomerang}, makanan, benih, dan kunci. {magicMissile} selalu dikenali sebagai tongkat jenis itu.

{table.start}

Jenis terakhir yang belum dikenal teridentifikasi sendiri: setelah {potions.after} dari {potions.kinds} ramuan, {scrolls.after} dari {scrolls.kinds} gulungan, {wands.after} dari {wands.kinds} tongkat, atau {rings.after} dari {rings.kinds} cincin dikenali.

## Ramuan {#potions}

Meminum ramuan apa pun mengidentifikasinya. Melemparnya hanya mengidentifikasi sebagian:

{table.throwing}

## Gulungan {#scrolls}

Membaca gulungan mengidentifikasinya, kecuali {mirrorImage} saat tidak ada tempat untuk satu bayangan pun. Gulungan yang memintamu memilih barang teridentifikasi begitu dibaca. Jika pembacaan inilah yang mengidentifikasinya dan kamu tidak memilih apa pun, kamu diminta mengonfirmasi: gulungan itu lalu habis terpakai, atau kamu kembali dan memilih. Jika jenisnya sudah kamu ketahui, membatalkan akan mengembalikan gulungan ke tas punggungmu.

## Tongkat {#wands}

- Tembakan pertama menunjukkan jenisnya.
- Menembakkan tongkat yang muatannya habis juga menunjukkan levelnya.
- Setelah {wand.uses} tembakan yang memakai muatan, semua hal tentang tongkat itu diketahui.

## Cincin {#rings}

- Memakai cincin menunjukkan apakah ia terkutuk.
- Pengembara langsung mengetahui jenisnya.
- Setelah dipakai selama {ring.turns} giliran, semua hal tentang cincin itu diketahui.

## Senjata dan zirah {#weapons-armor}

- Memakainya menunjukkan apakah ia terkutuk.
- Senjata menunjukkan levelnya setelah {weapon.hits} pukulan yang kena.
- Zirah menunjukkan levelnya setelah kamu terkena {armor.hits} pukulan fisik.

Hitungan itu melekat pada barang dan tetap tersimpan saat kamu melepasnya.

## Cara lain {#other-ways}

- {identifyScroll} membuat semua hal tentang satu barang diketahui.
- {wellOfAwareness} hanya berfungsi sekali. Minum darinya mengidentifikasi semua yang kamu pakai, dan hanya menunjukkan kutukan pada barang yang kamu bawa. Jika sebuah barang dilempar ke dalamnya, barang itulah yang diidentifikasi.
- {upgradeScroll} menunjukkan bahwa barang itu tidak terkutuk, tetapi tidak menunjukkan levelnya. Pada barang yang rusak, ia hanya memperbaikinya dan menghapus kutukan.
- Sudah teridentifikasi: senjata dan zirah yang dijual di toko, hadiah misi dari {ghost}, {wandmaker}, dan {imp}, serta senjata yang dijatuhkan {statue}.

## Level barang temuan {#found-levels}

Barang yang dibuat secara acak bisa di atas atau di bawah level normal. Untuk senjata, zirah, dan cincin, level di bawah nol dari undian ini disertai kutukan. Tongkat tidak pernah di bawah nol. Senjata dan zirah yang tergeletak di ruangan {ratKing} bisa di bawah nol tanpa kutukan. Senjata dan zirah yang jatuh secara acak dibuat berpasangan, lalu yang syarat Kekuatannya lebih cocok disimpan; tabel memberikan peluang untuk satu barang. {haggler} dan {thorns} tidak pernah dibuat secara acak: {thief}, {bandit}, dan {dm300} menjatuhkannya, dan kerangka mayat pahlawan sebelumnya juga bisa berisi cincin seperti itu yang pernah dipakainya, yang terkutuk. Kedua cincin ini selalu +{ring.fixed} dan teridentifikasi sepenuhnya saat dipungut.

{table.found}

## Barang terkutuk: cara melepasnya {#cursed}

Senjata, zirah, atau cincin yang terkutuk tidak bisa dilepas. Untuk lepas darinya:

- Baca {removeCurse}. Gulungan ini bekerja pada semua yang kamu pakai dan barang di tas punggungmu, tetapi tidak pada barang di dalam tas lain.
- Tingkatkan barangnya: {upgradeScroll}, senjata yang dipilih dalam penempaan ulang {shortSword}, tongkat yang tersisa setelah penggabungan, atau tongkat yang dipilih saat melucuti sihir {magicMissile}.
- Pakai {enchantScroll} pada senjata jarak dekat, {boomerang}, atau zirah.
- Minum dari {wellOfHealth}, atau dibangkitkan oleh {ankh}: keduanya membebaskan apa yang kamu pakai.

Tentang barang terkutuk:

- Kamu mengetahui kutukan saat memakai barangnya, atau lebih awal lewat identifikasi.
- Setelah kamu tahu barang itu terkutuk, harga jualnya setengah. Barang itu tidak bisa dijual selagi dipakai. {blacksmith} menolaknya.
- Perlengkapan yang tertinggal di kerangka mayat pahlawan sebelumnya terkutuk, kecuali senjata lempar yang dipegang; {boomerang} juga terkutuk. Levelnya tidak diketahui dan paling tinggi (lantai − {bones.plus}) × {bones.times} ÷ {bones.per}, dibulatkan ke bawah, ditambah {bones.plus}. Membuka kerangka mayat berisi barang terkutuk memanggil {wraith} di petak itu; jika petaknya terisi (misalnya kamu berdiri di atasnya), kamu malah kehilangan setengah HP-mu saat ini, dibulatkan ke bawah.
- {imp} memberikan cincin yang sudah ditingkatkan sekaligus terkutuk.

## Level negatif {#negative-level}

Kutukan dan level negatif adalah dua hal terpisah: sebuah barang bisa memiliki salah satunya tanpa yang lain. Setiap level di bawah nol membatalkan satu peningkatan.

- Senjata tingkat {weapon.tier}: kerusakan minimum −{weapon.min}, maksimum −{weapon.max}, syarat Kekuatan +{weapon.str}.
- Zirah tingkat {armor.tier}: kerusakan maksimum yang diserap −{armor.block}, tidak pernah di bawah nol, syarat Kekuatan +{armor.str}.
- Cincin: efeknya terbalik. {accuracyRing} dua level di bawah nol menyisakan {ring.accuracy} dari akurasimu.
- Hanya barang yang ditingkatkan yang menjadi aus, jadi barang seperti ini tidak pernah rusak.
