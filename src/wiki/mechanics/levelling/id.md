<!-- en: 845a82434625 -->
## Pengalaman dan level pahlawan {#hero-levels}

Naik dari level L ke level berikutnya butuh {xp.base} + {xp.step} × L pengalaman: {xp.first} di awal. Pengalaman berlebih terbawa ke level berikutnya. {experiencePotion} memberikan tepat sebanyak yang masih kurang untuk level berikutnya. Jika kamu dibangkitkan oleh {ankh}, pengalaman yang sudah terkumpul menuju level berikutnya hilang. Tabel hanya memuat sebagian level; sisanya mengikuti rumus.

{table.xp}

Setiap level memberi +{gain.health} HP maksimum (dan memulihkan HP sebanyak itu), +{gain.attack} akurasi, dan +{gain.defense} penghindaran. Pahlawan memulai dengan akurasi {start.attack} dan penghindaran {start.defense}. Level tidak menambah Kekuatan.

HP awal bergantung pada kelas: lihat [pahlawan](page:heroes#compare).

## Menyadari hal tersembunyi {#noticing}

Saat berjalan, pahlawan mungkin menyadari pintu tersembunyi atau jebakan di dekatnya. Peluang untuk setiap petak tersembunyi naik sampai level {awareness.last}, lalu tetap. Mencari dengan sengaja selalu menemukan apa yang tersembunyi di sebelahmu.

Memuat game tersimpan menghitung peluang ini seolah-olah pahlawan berada di level {awareness.first}. Peluang itu hanya diperbaiki oleh kenaikan level sesudahnya ke level {awareness.last} atau lebih rendah, jadi mulai level {awareness.last} nilainya tetap seperti nilai awal.

{table.awareness}

## Pengalaman dari monster {#monster-experience}

Monster memberi pengalaman hanya selama level pahlawan tidak melebihi batas monster itu. Kamu mendapatkannya baik monster itu dibunuh olehmu maupun oleh hal lain. Jatuhan acak tetap ada selama pahlawan tidak lebih dari {loot.margin} level di atas batas itu, dan berhenti jika lebih dari itu; level yang dibandingkan adalah level setelah menerima pengalaman dari monster ini.

{table.mobs}

{mimic} makin kuat di lantai yang lebih dalam dan memberi lebih banyak pengalaman:

{table.mimic}

Tidak memberi pengalaman: {none}.

## Subkelas {#subclasses}

Membaca {tomeItem} memberikan subkelas; {tengu} di lantai {tome.depth} menjatuhkannya. Cara mendapatkan buku ini dan kemampuan masing-masing dari delapan subkelas: lihat [pahlawan](page:heroes#subclasses).

## Meningkatkan barang {#upgrading}

{upgradeScroll} bekerja pada senjata, zirah, tongkat, dan cincin. Yang tidak bisa ditingkatkan: {notUpgradable}, serta senjata lempar selain bumerang. Peningkatan juga menghapus kutukan, memulihkan daya tahan, dan menunjukkan bahwa barang itu tidak terkutuk. Level barang yang belum teridentifikasi tidak terungkap. Pada barang yang rusak, gulungan ini hanya memperbaikinya dan menghapus kutukan, tanpa menambah level.

{table.upgrade}

Cara lain menambah level:

- Setelah misinya selesai, {blacksmith} menempa ulang satu kali: serahkan dua barang sejenis, keduanya teridentifikasi, tidak terkutuk, dan tidak di bawah level nol. Yang levelnya lebih tinggi ditingkatkan dan yang lain dihancurkan.
- {shortSword} yang sudah ditingkatkan bisa dikorbankan untuk menempa ulang: pedang itu habis terpakai dan senjata jarak dekat lain (bukan {boomerang}) ditingkatkan. Ini memakan waktu {reforge.turns} giliran.
- Tongkat bisa digabungkan jika kamu membawa lebih dari satu dari jenis yang sama. Tidak perlu misi atau identifikasi. Tongkat asal penggabungan lenyap; tongkat yang kamu pilih tetap ada, satu level di atas yang lebih tinggi di antara keduanya. Ini memakan waktu {merge.turns} giliran. Level hasilnya hanya ditampilkan jika kedua level sudah diketahui.
- {magicMissile} yang sudah ditingkatkan bisa dilucuti sihirnya: ia lenyap dan tongkat lain pilihanmu ditingkatkan. Ini memakan waktu {disenchant.turns} giliran.

## Kehilangan enchantment {#enchantment-loss}

Meningkatkan senjata ber-enchantment atau zirah ber-glyph bisa menghilangkan enchantment atau glyph-nya. Untuk level L sebelum peningkatan, peluangnya (L − {loss.one}) / L. Ini tidak pernah terjadi pada level {loss.one} atau lebih rendah. Level di atas isi tabel mengikuti aturan yang sama. Menempa ulang dengan {shortSword} selalu mempertahankan enchantment; penempaan ulang oleh {blacksmith} bisa menghilangkannya seperti peningkatan lain. {enchantScroll} hanya bekerja pada senjata jarak dekat, {boomerang}, dan zirah: ia memberi enchantment atau glyph baru tanpa mengubah level.

{table.loss}

## Daya tahan {#durability}

Hanya barang yang ditingkatkan yang menjadi aus. Senjata berkurang satu pemakaian per pukulan yang kena, zirah per pukulan yang diterima, tongkat per tembakan, dan cincin per giliran dipakai. Setelah level suatu barang kamu ketahui, kamu diperingatkan saat barang itu hampir rusak dan saat rusak; barang yang levelnya belum diketahui tidak memberi peringatan sama sekali. Sampai diperbaiki, senjata, zirah, atau tongkat yang rusak berefek seperti barang tanpa peningkatan, tetapi syarat Kekuatan dan muatan maksimum tongkat tetap seperti setelah ditingkatkan; cincin yang rusak bekerja seperti cincin level satu. {upgradeScroll} memperbaiki semuanya. {enchantScroll} memperbaiki senjata jarak dekat, {boomerang}, dan zirah. {weightstone} memperbaiki senjata jarak dekat atau {boomerang}, dan kamu harus memilih keseimbangan yang berbeda dari yang sekarang. Setiap level tambahan membuat barang rusak lebih cepat sebanyak jumlah pemakaian yang sama, sampai mencapai batas terendah pada level +{durability.floor}. Jumlah pemakaian sampai rusak:

{table.durability}

## Kutukan: cara melepas perlengkapan terkutuk {#curses}

Senjata, zirah, atau cincin yang terkutuk tidak bisa dilepas setelah dipakai. Cara menghapus kutukannya:

- Baca {removeCurse}. Gulungan ini bekerja pada semua yang kamu pakai dan barang di tas punggungmu, tetapi tidak pada barang di dalam tas lain.
- Tingkatkan barangnya. Setiap peningkatan menghapus kutukannya: {upgradeScroll}, penempaan ulang {shortSword}, penggabungan, atau melucuti sihir {magicMissile}.
- Pakai {enchantScroll} pada senjata jarak dekat, {boomerang}, atau zirah.
- Minum dari {wellOfHealth}, atau dibangkitkan oleh {ankh}: keduanya membebaskan semua yang kamu pakai.
