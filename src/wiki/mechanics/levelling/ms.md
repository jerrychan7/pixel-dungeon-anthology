<!-- en: 845a82434625 -->

## Pengalaman dan tahap adiwira {#hero-levels}

Naik dari tahap L ke tahap berikutnya memerlukan {xp.base} + {xp.step} × L pengalaman: {xp.first} pada permulaan. Lebihan pengalaman dibawa ke hadapan. {experiencePotion} memberikan tepat jumlah yang masih kurang untuk tahap seterusnya. Dihidupkan semula oleh {ankh} membuang pengalaman yang telah dikumpulkan ke arah tahap seterusnya. Jadual hanya menyenaraikan beberapa tahap; formula itu meliputi selebihnya.

{table.xp}

Setiap tahap memberikan +{gain.health} hayat maksimum (dan memulihkan sebanyak itu), ketepatan +{gain.attack} dan pengelakan +{gain.defense}. Adiwira bermula dengan ketepatan {start.attack} dan pengelakan {start.defense}. Tahap tidak memberikan kekuatan.

Hayat permulaan bergantung pada kelas: lihat [adiwira](page:heroes#compare).

## Menyedari benda tersembunyi {#noticing}

Semasa berjalan, adiwira mungkin menyedari pintu tersembunyi atau perangkap berdekatan. Peluang bagi setiap petak tersembunyi meningkat sehingga tahap {awareness.last} dan kemudian kekal. Mencari dengan sengaja sentiasa menemukan apa yang tersembunyi di sebelah anda.

Memuatkan permainan tersimpan mengira peluang ini seolah-olah adiwira berada pada tahap {awareness.first}. Nilai itu hanya dibetulkan oleh peningkatan tahap kemudian ke tahap {awareness.last} atau lebih rendah, jadi mulai tahap {awareness.last} nilai itu kekal pada nilai permulaan.

{table.awareness}

## Pengalaman daripada raksasa {#monster-experience}

Raksasa hanya memberikan pengalaman selagi tahap adiwira tidak melebihi hadnya. Anda mendapatnya sama ada anda yang membunuh raksasa itu atau sesuatu yang lain. Barang jatuhan rawak diteruskan selagi adiwira tidak lebih daripada {loot.margin} tahap di atas had itu, dan berhenti selepas itu; tahap yang dibandingkan ialah tahap selepas menerima pengalaman daripada raksasa ini.

{table.mobs}

{mimic} menjadi lebih kuat mengikut kedalaman dan memberikan lebih banyak pengalaman:

{table.mimic}

Tiada pengalaman: {none}.

## Subkelas {#subclasses}

Membaca {tomeItem} memberikan subkelas; {tengu} di aras {tome.depth} menjatuhkannya. Cara mendapatkan buku itu dan fungsi setiap daripada lapan subkelas: lihat [adiwira](page:heroes#subclasses).

## Menaik taraf item {#upgrading}

{upgradeScroll} berfungsi pada senjata, zirah, tongkat sakti dan cincin. Yang berikut tidak boleh dinaik taraf: {notUpgradable}, serta senjata lontar selain boomerang. Naik taraf juga membatalkan sumpahan, memulihkan ketahanan dan menunjukkan bahawa item itu tidak disumpah. Naik taraf tidak mendedahkan tahap item yang belum dikenal pasti. Pada item yang rosak, skrol itu hanya membaikinya dan membatalkan sumpahan, tanpa menambah tahap.

{table.upgrade}

Cara lain untuk menambah tahap:

- Selepas misi, {blacksmith} menempa semula sekali: berikan dua item daripada jenis yang sama, kedua-duanya dikenal pasti, tidak disumpah dan tidak di bawah tahap sifar. Item yang tahapnya lebih tinggi dinaik taraf dan yang satu lagi dimusnahkan.
- {shortSword} yang telah dinaik taraf boleh ditempa semula: pedang itu habis digunakan dan satu senjata jarak dekat lain (bukan {boomerang}) dinaik taraf. Ini mengambil {reforge.turns} giliran.
- Tongkat sakti boleh digabungkan apabila anda membawa lebih daripada satu jenis yang sama. Tiada misi atau pengecaman diperlukan. Tongkat sakti yang anda gabungkan hilang; yang anda pilih kekal, satu tahap lebih tinggi daripada tahap tertinggi antara kedua-duanya. Ini mengambil {merge.turns} giliran. Tahap hasilnya hanya ditunjukkan jika kedua-dua tahap sudah diketahui.
- {magicMissile} yang telah dinaik taraf boleh dinyahsihir: tongkat itu hilang dan satu tongkat sakti lain yang anda pilih dinaik taraf. Ini mengambil {disenchant.turns} giliran.

## Kehilangan sihir {#enchantment-loss}

Menaik taraf senjata yang disihir atau zirah berglif boleh menghilangkan sihir atau glif itu. Bagi tahap L sebelum naik taraf, peluangnya ialah (L − {loss.one}) / L. Ini tidak pernah berlaku pada tahap {loss.one} atau lebih rendah. Tahap di atas jadual mengikut peraturan yang sama. Tempa semula dengan {shortSword} sentiasa mengekalkan sihir; tempa semula oleh {blacksmith} boleh menghilangkannya seperti naik taraf lain. {enchantScroll} hanya berfungsi pada senjata jarak dekat, {boomerang} dan zirah: skrol itu memberikan sihir atau glif baharu tanpa mengubah tahap.

{table.loss}

## Ketahanan {#durability}

Hanya item yang dinaik taraf akan haus. Senjata kehilangan satu penggunaan bagi setiap pukulan, zirah bagi setiap pukulan yang diterima, tongkat sakti bagi setiap tembakan dan cincin bagi setiap giliran dipakai. Sebaik sahaja anda mengetahui tahap sesuatu item, anda diberi amaran apabila item itu hampir rosak dan apabila rosak; item yang tahapnya tidak diketahui tidak memberikan sebarang amaran. Sehingga dibaiki, senjata, zirah atau tongkat sakti yang rosak mempunyai kesan seperti yang tidak dinaik taraf, walaupun keperluan kekuatan dan cas maksimum tongkat sakti kekal seperti selepas dinaik taraf; cincin yang rosak berfungsi seperti cincin tahap satu. {upgradeScroll} membaiki mana-mana daripadanya. {enchantScroll} membaiki senjata jarak dekat, {boomerang} dan zirah. {weightstone} membaiki senjata jarak dekat atau {boomerang}, dan anda mesti memilih imbangan yang berbeza daripada yang sekarang. Setiap tahap tambahan mengurangkan bilangan penggunaan sebelum rosak sebanyak jumlah yang sama, sehingga ke minimum yang dicapai pada tahap +{durability.floor}. Bilangan penggunaan sebelum rosak:

{table.durability}

## Sumpahan: cara menanggalkan kelengkapan yang disumpah {#curses}

Senjata, zirah atau cincin yang disumpah tidak boleh ditanggalkan setelah dipakai. Cara membatalkan sumpahan:

- Baca {removeCurse}. Skrol ini berfungsi pada semua yang anda pakai dan item dalam beg galas, tetapi tidak pada item di dalam beg lain.
- Naik taraf item itu. Setiap naik taraf membatalkan sumpahan item berkenaan: {upgradeScroll}, tempa semula {shortSword}, gabungan, atau menyahsihir {magicMissile}.
- Gunakan {enchantScroll} pada senjata jarak dekat, {boomerang} atau zirah.
- Minum daripada {wellOfHealth}, atau dihidupkan semula oleh {ankh}: kedua-duanya membebaskan semua yang anda pakai.
