<!-- en: 8a37b421b978 -->
## Urutan satu serangan {#attack-order}

Serangan jarak dekat dan lemparan sama-sama berjalan seperti ini:

- Penentuan kena atau tidak. Jika meleset, serangan selesai.
- Zirah sasaran diundi: berapa yang diserapnya kali ini.
- Kerusakan dari penyerang diundi, lalu dikurangi jumlah yang diserap, paling rendah nol.
- Tambahan dari penyerang: enchantment senjata, kerusakan kombo {gladiator}, muatan tongkat {battlemageName}, dan sebagainya.
- Efek pada sasaran: kerusakan tambahan {assassinName} terhadap monster yang belum menyadarinya; saat pahlawan dipukul, {ringThorns}, {earthroot}, dan glyph zirah.
- Ketahanan atau kekebalan terhadap sumber ini mengurangi kerusakan, lalu HP berkurang.

Tongkat tidak memakai penentuan kena, dan zirah tidak mengurangi kerusakannya.

## Kena atau meleset {#hit-chance}

Masing-masing pihak mengambil angka acak antara nol dan akurasi (atau penghindaran) miliknya. Serangan kena jika angka penyerang tidak lebih rendah daripada angka yang bertahan.

| Penghindaran dibanding akurasi | Serangan biasa | Serangan sihir |
|---|---|---|
| {hit.0.ratio} | {hit.0.normal} | {hit.0.magic} |
| {hit.1.ratio} | {hit.1.normal} | {hit.1.magic} |
| {hit.2.ratio} | {hit.2.normal} | {hit.2.magic} |
| {hit.3.ratio} | {hit.3.normal} | {hit.3.magic} |
| {hit.4.ratio} | {hit.4.normal} | {hit.4.magic} |

Rumusnya, dengan akurasi A dan penghindaran D:

- Jika A setidaknya sama dengan D, peluang kena adalah 1 − D ÷ (2 × A). Misalnya, akurasi {ex.hit.attack} melawan penghindaran {ex.hit.defense} kena dengan peluang {ex.hit.chance}.
- Jika A di bawah D, peluang kena adalah A ÷ (2 × D). Misalnya, akurasi {ex.hit.attack} melawan penghindaran {ex.miss.defense} menghasilkan {ex.miss.chance}; sebagai serangan sihir, {ex.miss.magic}.

Pada serangan sihir monster, angka penyerang menjadi {magicFactor}: tatapan {eye} (juga saat di petak sebelah), serta petir {shaman}, sambaran kegelapan {warlock}, dan serangan {burningFist} dari jauh (tiga yang terakhir ini menyerang biasa saat di petak sebelah). Zirah tidak mengurangi kerusakan serangan sihir, dan {ringThorns}, {earthroot}, serta glyph zirah tidak bekerja terhadapnya.

Peluang mengenai dan terkena untuk setiap monster ada di [halaman monster](page:monsters).

## Serangan mendadak {#surprise}

Jika monster belum menyadarimu pada giliran terakhirnya, penghindarannya dihitung nol dan seranganmu selalu kena. Ini berlaku untuk monster yang tidur, monster yang tidak bisa melihatmu karena pintu atau sudut, dan serangan yang dilakukan saat kamu mendapat efek {invisibility}. Terkena pukulan tidak membuatnya langsung menyadarimu: ia harus mendapat gilirannya dulu. Monster yang terkena efek {paralysis} atau {frost} juga memiliki penghindaran nol. {mimic} dan {wraith} menyadarimu begitu muncul.

Subkelas {assassinName} menimbulkan kerusakan tambahan pada monster yang belum menyadarinya. Kerusakan yang dimaksud di sini adalah yang tersisa setelah zirah dan tambahan dari penyerang. Tambahannya berupa angka dari satu hingga kerusakan itu dikurangi satu, misalnya {assassin.extra} pada kerusakan {assassin.damage}. Pada kerusakan yang sangat kecil tambahannya {assassin.small}, juga saat zirah menyerap semuanya. Yang tidak terkena tambahan ini: {exempt}.

{yog} sendiri selalu dianggap belum menyadarimu: setiap serangan terhadapnya kena.

## Akurasi dan penghindaranmu {#accuracy-evasion}

Pahlawan level satu memiliki akurasi {hero.accuracy} dan penghindaran {hero.evasion}, lalu mendapat {level.accuracy} akurasi dan {level.evasion} penghindaran setiap naik level. Misalnya, akurasi pada level {ex.level} adalah {ex.levelAccuracy}.

Jumlahkan dulu: {rogue} yang memakai zirah dengan kelebihan Kekuatan mendapat {rogueEvasion} penghindaran untuk setiap poin lebihnya. Lalu kalikan dengan yang berikut dan bulatkan ke bawah:

- Setiap level {ringAccuracy}: akurasi {ring.accuracy}. Setiap level {ringEvasion}: penghindaran {ring.evasion}. Pengali setiap level saling dikalikan, misalnya cincin akurasi +{ex.ringLevel} bernilai {ex.ringTwice}.
- Akurasi bawaan setiap senjata ada di [halaman senjata](page:weapons). Pada senjata yang diseimbangkan ke akurasi dengan {weightstone}, akurasi dikalikan sekali lagi: {imbue.accuracy}.
- Melempar ke musuh di petak sebelah: akurasi {adjacentThrow}.
- Saat {warrior} melempar, syarat Kekuatan dianggap lebih tinggi {warrior.throw} untuk akurasi. Saat {huntress} melempar, syaratnya dianggap lebih rendah {huntress.throw} untuk akurasi dan kecepatan.
- Saat kamu terkena efek {paralysis}: penghindaran {paralysed}.
- Jika {freerunnerName} tidak kelaparan, cukup kuat untuk zirah yang dipakai, dan sedang di tengah tindakan seperti bergerak: penghindaran {freerunner.evasion}.

Contoh perhitungan:

- Pahlawan level {ex.level} dengan cincin akurasi +{ex.ringLevel} memiliki akurasi {ex.ringAccuracy}.
- Jika {rogue} level satu punya kelebihan Kekuatan {ex.rogueSpare} pada zirah dan memakai cincin penghindaran level satu, penghindarannya {ex.rogueEvasion}.

## Zirah {#armor}

Setiap kali kamu dipukul, zirah menyerap bilangan bulat dari nol sampai nilai zirahnya, semuanya sama mungkin. Nilai zirah = tingkat × ({armor.tier} + level peningkatan, ditambah {armor.glyph} jika ber-glyph). Misalnya {plate} +{ex.plate.level} yang ber-glyph, tingkat {ex.plate.tier}, memiliki nilai zirah {ex.plate.value}. Zirah yang rusak dihitung seperti belum ditingkatkan. {barkskin} menambah nilai zirah.

Zirah monster diundi dengan cara yang sama. Serangan lempar {sniper} mengabaikan zirah sasaran.

Zirah tidak menyerap kerusakan yang bukan berasal dari pukulan: gas, terbakar, racun, lapar, dan semacamnya. Tiga pengecualian ini juga memakai nilai zirah:

- Jebakan pengait: kekuatan pendarahannya dikurangi angka dari nol sampai setengah nilai zirah.
- Ledakan {bomb}: kerusakan dikurangi angka dari nol sampai di bawah nilai zirah, tidak termasuk nilai zirah itu sendiri.
- Ledakan {skeleton} yang mati: kerusakan dikurangi angka dari nol sampai setengah nilai zirah.

## Kerusakanmu {#damage}

- Tangan kosong: selalu {unarmed.weak} selama Kekuatan paling tinggi {unarmed.threshold}; pada Kekuatan {unarmed.strength} menjadi {unarmed.strong}.
- Dengan senjata: antara kerusakan minimum dan maksimum senjata, angka tengah lebih sering muncul daripada angka ujung. Lihat [halaman senjata](page:weapons).
- Jika Kekuatanmu melebihi syarat senjata, tambahkan angka dari nol sampai jumlah poin kelebihan Kekuatan. Bagi {huntress}, tambahan ini hanya berlaku saat melempar; kelas lain hanya mendapatnya pada serangan jarak dekat.
- Saat terkena efek {fury}, kerusakan hasil undian {fury.factor} (dibulatkan ke bawah), dan zirah dikurangkan sesudahnya. Misalnya, undian {ex.rolled} dengan {ex.blocked} yang diserap menimbulkan {ex.plain} poin kerusakan dalam keadaan biasa dan {ex.furious} saat efek itu aktif. Subkelas {berserkerName} masuk ke keadaan ini setelah kehilangan HP karena sebab apa pun dan HP yang tersisa {fury.health} dari HP maksimum atau kurang; efeknya berakhir saat HP kembali di atas batas itu.
- Pukulan {battlemageName} dengan tongkat ditambah jumlah muatan tongkat saat itu. Jika pukulannya menimbulkan kerusakan dan tongkat belum penuh, satu muatan dipulihkan lebih dulu; tongkat yang penuh malah kehilangan daya tahan tambahan. Misalnya, {missileWand} yang penuh dengan {mage.charges} muatan menambah {mage.extra}.
- Jika {gladiator} memukul berulang kali dengan senjata jarak dekat, ada kerusakan tambahan: lihat tabel kombo di bawah.

### Tabel kombo {#combo}

Jika {gladiator} memukul berulang kali dengan senjata jarak dekat, ada kerusakan tambahan mulai pukulan ke-{combo.from}. Jika jeda ke pukulan berikutnya melebihi jumlah giliran di tabel, hitungan mulai dari awal.

| Pukulan ke- | Tambahan | Jeda maks. (giliran) |
|---|---|---|
| {combo.early} | {combo.none} | {combo.window1} |
| {combo.hit.2} | {combo.bonus.2} | {combo.window.2} |
| {combo.hit.3} | {combo.bonus.3} | {combo.window.3} |
| {combo.hit.4} | {combo.bonus.4} | {combo.window.4} |
| {combo.hit.5} | {combo.bonus.5} | {combo.window.5} |

Setiap pukulan sesudahnya menambah {combo.step} lagi dan jedanya berkurang {combo.shrink} giliran. Misalnya, kerusakan {ex.combo.damage} pada pukulan ke-{combo.last} mendapat tambahan {ex.combo.extra}. Dengan satu pukulan per giliran, rantainya berakhir pada pukulan ke-{combo.last}; senjata yang butuh lebih dari {combo.window1} giliran per pukulan tidak bisa membuat rantai.

## Kekuatan yang kurang {#low-strength}

Hitung berapa poin syarat Kekuatan suatu barang di atas Kekuatanmu; pengali setiap poin saling dikalikan. Senjata dan zirah dihitung terpisah.

| Poin kurang | Senjata: sisa akurasi | Senjata: waktu serangan |
|---|---|---|
| {short.0.points} | {short.0.accuracy} | {short.0.delay} |
| {short.1.points} | {short.1.accuracy} | {short.1.delay} |
| {short.2.points} | {short.2.accuracy} | {short.2.delay} |
| {short.3.points} | {short.3.accuracy} | {short.3.delay} |

| Poin kurang | Zirah: sisa penghindaran | Zirah: waktu berjalan |
|---|---|---|
| {short.0.points} | {short.0.evasion} | {short.0.step} |
| {short.1.points} | {short.1.evasion} | {short.1.step} |
| {short.2.points} | {short.2.evasion} | {short.2.step} |
| {short.3.points} | {short.3.evasion} | {short.3.step} |

Misalnya, pahlawan level satu yang kurang dua poin memiliki akurasi {ex.shortAccuracy}. Kekuatan yang kurang tidak menurunkan kerusakan senjata atau nilai zirah.

## Kecepatan serangan {#attack-speed}

Satu serangan memakan waktu bawaan senjata (satu giliran dengan tangan kosong, lihat [halaman senjata](page:weapons)), dikalikan dengan:

- Hukuman Kekuatan di atas.
- Senjata yang diseimbangkan ke kecepatan: {imbue.speed}.
- Bagi {berserkerName} dengan setidaknya {berserker.from} makhluk di delapan petak sekitarnya, tiap makhluk itu mengurangi waktu serangan jarak dekat sebesar {berserker.share}, kawan maupun lawan. Dengan dua makhluk waktunya {berserker.two}, dengan kedelapan petak terisi {berserker.eight}.
- Setiap level {ringHaste} membuat semua yang kamu lakukan {ring.haste} lebih cepat.
- Saat kamu terkena efek {slowName}, waktunya dikalikan (1 + sisa giliran ÷ {slow.divisor}): {slow.factor} dengan sisa {slow.turns} giliran, {slow.halfFactor} dengan sisa {slow.half}.
- Lemparan yang kena dari {sniper} atau {battlemageName} menandai sasaran; lemparan berikutnya ke sasaran itu memakan waktu {sniperMark}. Tandanya hanya bertahan {markLasts} waktu serangan biasa senjata itu, jadi segera lempar lagi.

Misalnya, {spear} butuh {ex.spear.fit} giliran per pukulan jika Kekuatan cukup dan {ex.spear.short} jika kurang satu poin.

Efek {crippleName} hanya memengaruhi berjalan (waktu {cripple}), bukan menyerang. Jika {freerunnerName} tidak kelaparan dan cukup kuat untuk zirah yang dipakai, kecepatan larinya {freerunner.speed}.
