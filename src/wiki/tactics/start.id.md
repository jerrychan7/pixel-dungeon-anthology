<!-- en: f7bc77697729 -->
## Serangan mendadak dan pintu {#surprise}

{rules}

- Monster yang belum menyadarimu tidak menghindar: seranganmu selalu kena ([serangan mendadak](page:mechanics/combat#surprise)). Begitu juga monster yang tidur.
- Pintu tertutup menghalangi pandangan.

{advice}

- Saat monster mengikutimu, tunggu tepat di sebelah pintu tertutup: saat ia melewatinya, ia belum melihatmu, jadi pukulanmu [tidak bisa meleset](page:mechanics/combat#surprise). Monster yang cepat ({actors.mobs.Crab}, {actors.mobs.Bat}) mungkin melihatmu lebih dulu.
- Lempar sesuatu ke monster yang tidur dari jauh: [monster yang tidak sadar tidak menghindar](page:mechanics/combat#surprise). Kecuali jika kamu memakai {items.rings.RingOfShadows}, sedang melayang, atau tak terlihat, mendekatinya pasti membangunkannya; bangun memakan satu gilirannya, jadi kamu tetap menyerang lebih dulu, tetapi ia bisa menghindar.

## Mencari {#searching}

{rules}

- Pintu tersembunyi dan jebakan tersembunyi tidak terlihat sampai ditemukan. Mencari selalu menemukan yang ada di sebelahmu; sekadar berjalan lewat bergantung pada keberuntungan ([menyadari hal tersembunyi](page:mechanics/levelling#noticing)).

{advice}

- Di jalan buntu atau di sepanjang tembok yang panjang, carilah: [pintu tersembunyi di sebelahmu selalu ditemukan](page:mechanics/levelling#noticing).

## Istirahat {#resting}

{rules}

- Kamu memulihkan satu HP setiap {regen} giliran, [tetapi tidak saat kelaparan](page:mechanics/hunger#regeneration).
- Istirahat berlangsung sampai HP penuh; musuh baru, kerusakan, atau kelaparan menghentikannya.
- Monster yang terbunuh [perlahan digantikan](page:floors).

{advice}

- Seusai bertarung, jika kamu tidak kelaparan, beristirahatlah sebelum membuka pintu berikutnya: [HP pulih seiring waktu](page:mechanics/hunger#regeneration).
- Jangan beristirahat lebih lama daripada perlu: waktu berjalan, [lapar bertambah](page:mechanics/hunger#growth), dan makanan terbatas.
- Satu {items.food.Food} cukup untuk sekitar {food.turns} giliran, hanya cukup untuk [memulihkan](page:mechanics/hunger#regeneration) {food.heal} HP: untuk kehilangan yang besar, pakai penyembuh.

## Makanan {#food}

{rules}

- {items.food.Food} mengurangi lapar sebanyak {food.energy}. Pada {hungry} kamu lapar; pada {starving} kamu kelaparan dan kehilangan HP ([tahap](page:mechanics/hunger#stages)).
- Lantai bos, lantai toko terakhir, dan lantai terbawah tidak mendapat makanan; setiap lantai lain mendapat satu ([sumber makanan](page:mechanics/hunger#food-sources)).

{advice}

- Makanlah setelah kamu lapar, jangan sebelumnya: [nilai lapar tidak bisa di bawah nol](page:mechanics/hunger#food), jadi makan terlalu awal membuang sebagian.
- Makanlah sebelum kelaparan: pahlawan yang kelaparan [tidak pulih dan kehilangan HP](page:mechanics/hunger#stages).
- Jangan bolak-balik antarlantai: [setiap kali lewat tangga, lapar bertambah](page:mechanics/hunger#other-changes).

## Mencoba ramuan tak dikenal {#testing-potions}

{rules}

- {items.potions.PotionOfToxicGas}, {items.potions.PotionOfLiquidFlame}, dan {items.potions.PotionOfParalyticGas} melukai atau menahan peminumnya. Setelah dikenali, game bertanya dulu sebelum kamu meminumnya.
- Sebagian teridentifikasi dengan dilempar ([cara ramuan diidentifikasi](page:mechanics/identification#potions)).
- Gas beracun menimbulkan [kerusakan lebih besar di lantai yang lebih dalam](page:floors).

{advice}

- Baca dulu gulungan yang ingin kamu baca sebelum mencoba ramuan: {items.potions.PotionOfLiquidFlame} [mungkin membakar gulungan di tas punggungmu](entry:actors.buffs.Burning).
- Minumlah tanpa monster di sekitar, sambil berdiri di air atau tepat di sebelahnya: [air memadamkan api](entry:actors.buffs.Burning).
- Pintu di dekatmu juga membantu: jika ternyata gas beracun, keluarlah; pintu tertutup [menahan gas](page:floors). Jika tidak bisa mendapat keduanya, pilih air.
- Selagi lumpuh kamu tidak bisa bergerak dan [lebih sulit menghindar](page:mechanics/combat#accuracy-evasion).
- Jangan mencoba ramuan atau gulungan di depan {actors.mobs.npcs.Shopkeeper}: [ia pergi membawa barang dagangannya](entry:actors.mobs.npcs.Shopkeeper).
- Minum {items.potions.PotionOfStrength} begitu kamu mengenalinya: [tambahan Kekuatannya permanen](entry:items.potions.PotionOfStrength).
- Coba ramuan sejak awal: [gas beracun lebih menyakitkan di lantai yang lebih dalam](page:floors).
- Melempar lebih aman, tetapi [hanya sebagian jenis yang teridentifikasi dengan cara itu](page:mechanics/identification#potions), dan {items.potions.PotionOfStrength} yang dilempar hilang.

## Membaca gulungan tak dikenal {#testing-scrolls}

{rules}

- Membaca gulungan mengidentifikasinya. Gulungan yang bekerja pada barang memintamu memilih satu yang kamu pakai atau bawa ([cara gulungan diidentifikasi](page:mechanics/identification#scrolls)).
- {items.scrolls.ScrollOfChallenge} menarik semua monster di lantai itu kepadamu; {items.scrolls.ScrollOfTeleportation} memindahkanmu ke tempat lain di lantai itu.
- Kamu tidak bisa membaca saat terkena [kebutaan](entry:actors.buffs.Blindness).

{advice}

- Bawa perlengkapan yang belum teridentifikasi, atau yang ingin kamu tingkatkan, saat membaca: [gulungan yang meminta barang](page:mechanics/identification#scrolls) hanya berguna jika ada barangnya.
- Bersihkan monster di dekatmu dulu: {items.scrolls.ScrollOfChallenge} [memanggil seisi lantai](entry:items.scrolls.ScrollOfChallenge).

## Perlengkapan terkutuk {#curses}

{rules}

- Senjata, zirah, dan cincin terkutuk [tidak bisa dilepas](page:mechanics/identification#cursed). Sebagian perlengkapan yang dibuat secara acak terkutuk ([level barang temuan](page:mechanics/identification#found-levels)).

{advice}

- Jika tidak mendesak, jangan pakai perlengkapan yang belum teridentifikasi: [kutukan yang ketahuan karena dipakai membuatnya tetap menempel](page:mechanics/identification#cursed).
- Jika terjebak dengan barang terkutuk, pakai {items.scrolls.ScrollOfRemoveCurse} dulu. {items.scrolls.ScrollOfUpgrade} [juga membebaskannya](page:mechanics/identification#cursed), tetapi jumlahnya sedikit: hanya layak untuk perlengkapan yang ingin kamu simpan.

## Kunci dan ruangan khusus {#rooms}

{rules}

- {items.keys.IronKey} untuk ruangan terkunci dibuat di lantai yang sama.
- Lantai yang memiliki salah satu ruangan ini, {rooms.STORAGE}, {rooms.TRAPS}, atau {rooms.POOL}, juga mendapat ramuan yang sesuai: {items.potions.PotionOfLiquidFlame}, {items.potions.PotionOfLevitation}, atau {items.potions.PotionOfInvisibility}.

{advice}

- Di depan pintu terkunci, carilah kuncinya di lantai ini: [kuncinya ada di sini](entry:items.keys.IronKey).
- Di lantai yang memiliki salah satu dari tiga ruangan itu, jangan buang atau asal teguk ramuan tak dikenal yang ditemukan di sana: [ramuan yang kamu butuhkan untuk ruangan itu ada di antaranya](entry:items.potions.PotionOfLiquidFlame).
- Jangan lawan {actors.mobs.Piranha} dari ambang pintu: petak pertama di dalam adalah air dan ia bisa menggigitmu di sana. Jatuhkan sesuatu di ambang pintu agar pintunya tetap terbuka, mundur satu petak, lalu lempar: [ia tidak bisa keluar dari air](entry:actors.mobs.Piranha).

## Pemakaian Gulungan Peningkatan {#upgrading}

{rules}

- Jumlah {items.scrolls.ScrollOfUpgrade} yang diberikan wilayah pertama tidak tetap ([berapa yang muncul](entry:items.scrolls.ScrollOfUpgrade)).
- Peningkatan menurunkan syarat Kekuatan senjata atau zirah; makin tinggi tingkat senjata, makin banyak kerusakan maksimum yang ditambahkan tiap level ([meningkatkan barang](page:mechanics/levelling#upgrading)).
- Perlengkapan yang ditingkatkan [menjadi aus](page:mechanics/levelling#durability); peningkatan lagi memperbaikinya.
- Mulai +{enchant.lose}, meningkatkan senjata ber-enchantment atau zirah ber-glyph [mungkin menghilangkan sihirnya](page:mechanics/levelling#enchantment-loss).

{advice}

- Masukkan gulungan ke perlengkapan tingkat tinggi yang ingin kamu simpan: [tiap level memberinya lebih banyak](page:mechanics/levelling#upgrading). Harganya: [makin tinggi levelnya, makin cepat aus](page:mechanics/levelling#durability).
- Perlengkapan yang belum kuat kamu pakai bisa dibantu dengan peningkatan: [tiap level menurunkan syaratnya](page:mechanics/levelling#upgrading).
- Jika kamu menyimpan satu gulungan, pakai sebelum perlengkapannya rusak: [peningkatan memulihkan daya tahan](page:mechanics/levelling#durability), tetapi pada perlengkapan rusak ia hanya memperbaiki dan [tidak menambah level](entry:items.scrolls.ScrollOfUpgrade).
- Cara lain: menempa ulang dengan {items.weapon.melee.ShortSword} yang sudah ditingkatkan, menggabungkan [tongkat](page:wands), dan [tempa ulang](entry:actors.mobs.npcs.Blacksmith) oleh {actors.mobs.npcs.Blacksmith} (simpan dua barang sejenis).

## Kuburan, kerangka mayat, peti, dan patung {#dangers}

{rules}

- Membuka kuburan memanggil {actors.mobs.Wraith} di setiap petak kosong di atas, bawah, dan sampingmu; sebagian peti adalah {actors.mobs.Mimic}.

{advice}

- Biarkan kuburan tertutup sampai tongkatmu punya satu muatan untuk tiap {actors.mobs.Wraith}, dan bukalah di tempat yang sedikit petak kosong di sekitarmu: [tongkat tidak memakai penentuan kena](page:mechanics/combat#attack-order), sedangkan serangan jarak dekat jarang mengenai mereka.
- Sebelum menggeledah kerangka mayat, ingat pintu terdekat: barang terkutuk di dalamnya [memanggil](page:mechanics/identification#cursed) {actors.mobs.Wraith}. Keluarlah, tunggu tepat di sebelah pintu, dan pukulanmu saat ia masuk [tidak bisa meleset](page:mechanics/combat#surprise).
- Saat terluka, biarkan peti tertutup: [salah satunya mungkin mimik](entry:actors.mobs.Mimic).
- Biarkan {actors.mobs.Statue} sampai kamu siap: [ia diam sampai menerima kerusakan](entry:actors.mobs.Statue), tetapi membaca {items.scrolls.ScrollOfTerror} atau {items.scrolls.ScrollOfLullaby} saat ia terlihat juga membuatnya bergerak.
- Saat terluka, jauhi api {rooms.ALTAR}: [api itu menarik monster](entry:rooms.ALTAR).

## Botol embun dan naik lantai {#dew-vial}

{rules}

- Hanya {items.DewVial} yang penuh yang diminum otomatis saat HP-mu habis. Makin penuh isinya, makin banyak HP yang dipulihkan tiap bagiannya.
- Saat HP penuh, {items.Dewdrop} yang kamu lewati masuk ke botol.
- Lantai yang kamu tinggalkan disimpan apa adanya, beserta semua yang ada di tanah.

{advice}

- Kumpulkan embun saat HP penuh, dan simpan botol yang hampir penuh: [hanya botol penuh yang menyelamatkan nyawamu](entry:items.DewVial).
- Tinggalkan yang belum bisa kamu bawa atau pakai dan ambil nanti: lantai tetap seperti saat kamu tinggalkan, tetapi tangga [menambah lapar](page:mechanics/hunger#other-changes).
