<!-- en: 8a37b421b978 -->

## Urutan satu serangan {#attack-order}

Serangan jarak dekat dan lontaran sama-sama berjalan seperti ini:

- Tentukan sama ada serangan mengena. Jika tersasar, serangan tamat.
- Tentukan zirah sasaran: berapa banyak yang diserap kali ini.
- Tentukan kecederaan penyerang dan tolak jumlah yang diserap, paling rendah sifar.
- Tambahan penyerang: sihir pada senjata, kecederaan kombo {gladiator}, cas tongkat sakti {battlemageName} dan sebagainya.
- Kesan pada sasaran: kecederaan tambahan {assassinName} terhadap raksasa yang belum menyedarinya; apabila adiwira dipukul, {ringThorns}, {earthroot} dan glif zirah.
- Daya tahan atau kekebalan terhadap sumber ini mengurangkan kecederaan, kemudian hayat berkurang.

Tongkat sakti tidak perlu melepasi ujian mengena, dan zirah tidak mengurangkan kecederaan daripada tongkat sakti.

## Sama ada serangan mengena {#hit-chance}

Setiap pihak memilih satu nombor rawak antara sifar dengan ketepatan (atau pengelakan) masing-masing. Serangan mengena jika nombor penyerang tidak lebih rendah daripada nombor pihak bertahan.

| Pengelakan berbanding ketepatan | Serangan biasa | Serangan sihir |
|---|---|---|
| {hit.0.ratio} | {hit.0.normal} | {hit.0.magic} |
| {hit.1.ratio} | {hit.1.normal} | {hit.1.magic} |
| {hit.2.ratio} | {hit.2.normal} | {hit.2.magic} |
| {hit.3.ratio} | {hit.3.normal} | {hit.3.magic} |
| {hit.4.ratio} | {hit.4.normal} | {hit.4.magic} |

Formulanya, dengan ketepatan A dan pengelakan D:

- Apabila A sekurang-kurangnya sama dengan D, peluang mengena ialah 1 − D ÷ (2 × A). Contohnya, ketepatan {ex.hit.attack} melawan pengelakan {ex.hit.defense} mengena dengan peluang {ex.hit.chance}.
- Apabila A di bawah D, peluang mengena ialah A ÷ (2 × D). Contohnya, ketepatan {ex.hit.attack} melawan pengelakan {ex.miss.defense} memberikan {ex.miss.chance}; sebagai serangan sihir, {ex.miss.magic}.

Dalam serangan sihir raksasa, nombor penyerang didarab {magicFactor}: renungan {eye} (juga apabila bersebelahan), serta kilat {shaman}, panahan bayang {warlock} dan serangan {burningFist} dari jauh (tiga yang terakhir ini menyerang secara biasa apabila bersebelahan). Zirah tidak mengurangkan kecederaan serangan sihir, dan {ringThorns}, {earthroot} serta glif zirah tidak bertindak terhadapnya.

Peluang mengena dan dikena bagi setiap raksasa ada di [halaman raksasa](page:monsters).

## Serangan mengejut {#surprise}

Jika raksasa belum menyedari kehadiran anda pada giliran terakhirnya, pengelakannya dikira sifar dan serangan anda pasti mengena. Ini termasuk raksasa yang sedang tidur, raksasa yang tidak dapat melihat anda di sebalik pintu atau selekoh, dan serangan yang dibuat semasa anda mendapat kesan {invisibility}. Dipukul tidak membuatnya menyedari anda serta-merta: ia perlu mendapat gilirannya dahulu. Raksasa yang mendapat kesan {paralysis} atau {frost} juga mempunyai pengelakan sifar. {mimic} dan {wraith} menyedari anda sebaik sahaja muncul.

Jika anda {assassinName}, anda memberikan kecederaan tambahan kepada raksasa yang belum menyedari kehadiran anda. Kecederaan di sini bermaksud baki selepas zirah dan tambahan penyerang. Tambahan itu ialah nombor dari satu hingga kurang satu daripada kecederaan tersebut, contohnya {assassin.extra} bagi {assassin.damage} mata kecederaan; bagi kecederaan yang sangat kecil, tambahannya {assassin.small}, juga apabila zirah menyerap semuanya. Yang berikut tidak menerima tambahan ini: {exempt}.

{yog} sendiri sentiasa dikira belum menyedari anda: setiap serangan ke atasnya mengena.

## Ketepatan dan pengelakan anda {#accuracy-evasion}

Adiwira tahap satu mempunyai ketepatan {hero.accuracy} dan pengelakan {hero.evasion}, dan mendapat {level.accuracy} dan {level.evasion} pada setiap tahap. Contohnya, ketepatan pada tahap {ex.level} ialah {ex.levelAccuracy}.

Tambah dahulu: {rogue} yang memakai zirah dengan lebihan kekuatan mendapat {rogueEvasion} pengelakan bagi setiap mata lebihan. Kemudian darab dengan yang berikut dan bundarkan ke bawah:

- Setiap tahap {ringAccuracy}: ketepatan {ring.accuracy}. Setiap tahap {ringEvasion}: pengelakan {ring.evasion}. Pengganda setiap tahap didarab sesama sendiri, contohnya cincin ketepatan +{ex.ringLevel} ialah {ex.ringTwice}.
- Ketepatan setiap senjata ada di [halaman senjata](page:weapons). Bagi senjata yang diimbangkan untuk ketepatan dengan {weightstone}, ketepatan didarab sekali lagi: {imbue.accuracy}.
- Melontar ke arah musuh yang bersebelahan: ketepatan {adjacentThrow}.
- Apabila {warrior} melontar, keperluan kekuatan dikira {warrior.throw} lebih tinggi untuk ketepatan. Apabila {huntress} melontar, keperluan itu dikira {huntress.throw} lebih rendah untuk ketepatan dan kelajuan.
- Semasa anda mendapat kesan {paralysis}: pengelakan {paralysed}.
- Bagi {freerunnerName} yang tidak kebuluran, cukup kuat untuk zirah yang dipakai dan sedang melakukan sesuatu tindakan seperti bergerak: pengelakan {freerunner.evasion}.

Contoh pengiraan:

- Adiwira tahap {ex.level} dengan cincin ketepatan +{ex.ringLevel} mempunyai ketepatan {ex.ringAccuracy}.
- {rogue} tahap satu dengan {ex.rogueSpare} mata lebihan kekuatan pada zirah dan cincin pengelakan tahap satu mempunyai pengelakan {ex.rogueEvasion}.

## Zirah {#armor}

Setiap kali anda dipukul, zirah menyerap satu nombor bulat dari sifar hingga nilai zirah, semuanya sama kemungkinannya. Nilai zirah = peringkat × ({armor.tier} + tahap naik taraf, ditambah {armor.glyph} jika ada glif). Contohnya {plate} +{ex.plate.level} dengan glif, peringkat {ex.plate.tier}, mempunyai nilai zirah {ex.plate.value}. Zirah yang rosak dikira belum dinaik taraf. Kesan {barkskin} menambah nilai zirah.

Zirah raksasa ditentukan dengan cara yang sama. Serangan lontar {sniper} mengabaikan zirah sasaran.

Zirah tidak menyerap kecederaan yang bukan daripada pukulan: gas, kebakaran, keracunan, kelaparan dan seumpamanya. Tiga pengecualian turut menggunakan nilai zirah:

- Perangkap sepit: kekuatan pendarahan dikurangkan sebanyak satu nombor dari sifar hingga separuh nilai zirah.
- Letupan {bomb}: kecederaan dikurangkan sebanyak satu nombor dari sifar hingga, tetapi tidak termasuk, nilai zirah.
- Letupan {skeleton} yang mati: kecederaan dikurangkan sebanyak satu nombor dari sifar hingga separuh nilai zirah.

## Kecederaan anda {#damage}

- Tanpa senjata: sentiasa {unarmed.weak} selagi kekuatan paling banyak {unarmed.threshold}; pada kekuatan {unarmed.strength}, kecederaannya {unarmed.strong}.
- Dengan senjata: antara minimum dengan maksimum senjata, nilai tengah lebih kerap daripada nilai hujung. Lihat [halaman senjata](page:weapons).
- Jika kekuatan melebihi keperluan senjata, tambah satu nombor dari sifar hingga lebihan kekuatan. {huntress} hanya mendapatnya apabila melontar, kelas lain hanya dalam serangan jarak dekat.
- Di bawah kesan {fury}, kecederaan yang terpilih menjadi {fury.factor} (dibundarkan ke bawah), dan zirah ditolak selepas itu. Contohnya, {ex.rolled} melawan {ex.blocked} mata yang diserap memberikan {ex.plain} mata kecederaan biasanya dan {ex.furious} di bawah kesan itu. Bagi {berserkerName}, kesan ini bermula apabila anda kehilangan hayat atas apa-apa sebab dan tinggal {fury.health} daripada hayat maksimum atau kurang; kesan itu tamat apabila hayat kembali melebihi paras tersebut.
- {battlemageName} yang memukul dengan tongkat sakti menambah cas semasa tongkat itu. Apabila pukulan memberikan kecederaan dan tongkat belum penuh, satu cas dipulihkan dahulu; tongkat yang penuh sebaliknya kehilangan ketahanan tambahan. Contohnya {missileWand} yang penuh dengan {mage.charges} cas menambah {mage.extra}.
- {gladiator} yang memukul berulang kali dengan senjata jarak dekat memberikan kecederaan tambahan: lihat jadual kombo di bawah.

### Jadual kombo {#combo}

Jika anda {gladiator} dan memukul berulang kali dengan senjata jarak dekat, anda mendapat kecederaan tambahan mulai pukulan ke-{combo.from}. Jika masa hingga pukulan seterusnya melebihi giliran dalam jadual, kiraan bermula semula.

| Pukulan | Tambahan | Giliran maksimum hingga seterusnya |
|---|---|---|
| {combo.early} | {combo.none} | {combo.window1} |
| {combo.hit.2} | {combo.bonus.2} | {combo.window.2} |
| {combo.hit.3} | {combo.bonus.3} | {combo.window.3} |
| {combo.hit.4} | {combo.bonus.4} | {combo.window.4} |
| {combo.hit.5} | {combo.bonus.5} | {combo.window.5} |

Setiap pukulan selepas itu menambah {combo.step} lagi dan membenarkan {combo.shrink} giliran kurang. Contohnya, {ex.combo.damage} mata kecederaan pada pukulan ke-{combo.last} menambah {ex.combo.extra}. Dengan satu pukulan setiap giliran, rantaian berakhir pada pukulan ke-{combo.last}; senjata yang mengambil lebih daripada {combo.window1} giliran setiap pukulan tidak boleh membuat rantaian.

## Kekuatan tidak mencukupi {#low-strength}

Kira berapa mata keperluan sesuatu item melebihi kekuatan anda; pengganda setiap mata didarab sesama sendiri. Senjata dan zirah dikira berasingan.

| Mata yang kurang | Senjata: baki ketepatan | Senjata: masa serangan |
|---|---|---|
| {short.0.points} | {short.0.accuracy} | {short.0.delay} |
| {short.1.points} | {short.1.accuracy} | {short.1.delay} |
| {short.2.points} | {short.2.accuracy} | {short.2.delay} |
| {short.3.points} | {short.3.accuracy} | {short.3.delay} |

| Mata yang kurang | Zirah: baki pengelakan | Zirah: masa berjalan |
|---|---|---|
| {short.0.points} | {short.0.evasion} | {short.0.step} |
| {short.1.points} | {short.1.evasion} | {short.1.step} |
| {short.2.points} | {short.2.evasion} | {short.2.step} |
| {short.3.points} | {short.3.evasion} | {short.3.step} |

Contohnya, adiwira tahap satu yang kurang dua mata mempunyai ketepatan {ex.shortAccuracy}. Kekuatan yang tidak mencukupi tidak mengurangkan kecederaan senjata atau nilai zirah.

## Kelajuan serangan {#attack-speed}

Satu serangan mengambil masa senjata itu sendiri (satu giliran tanpa senjata, lihat [halaman senjata](page:weapons)), didarab dengan:

- Penalti kekuatan di atas.
- Senjata yang diimbangkan untuk kelajuan: {imbue.speed}.
- Bagi {berserkerName} dengan sekurang-kurangnya {berserker.from} makhluk dalam lapan petak di sekeliling, setiap satu mengurangkan {berserker.share} daripada masa serangan jarak dekat, sama ada kawan atau lawan. Dengan dua makhluk, masanya {berserker.two}; dengan kesemua lapan petak berisi, {berserker.eight}.
- Setiap tahap {ringHaste} menjadikan kelajuan semua perbuatan anda {ring.haste}.
- Semasa anda mendapat kesan {slowName}, masa didarab dengan (1 + baki giliran ÷ {slow.divisor}): {slow.factor} dengan baki {slow.turns} giliran, {slow.halfFactor} dengan baki {slow.half}.
- Lontaran yang mengena oleh {sniper} atau {battlemageName} menandakan sasaran; lontaran seterusnya ke arahnya mengambil masa {sniperMark}. Tanda itu hanya bertahan {markLasts} masa serangan biasa senjata tersebut, jadi lontar lagi dengan segera.

Contohnya {spear} mengambil {ex.spear.fit} giliran setiap pukulan jika kekuatan mencukupi dan {ex.spear.short} jika kurang satu mata.

Kesan {crippleName} hanya menjejaskan berjalan (masa {cripple}), bukan menyerang. {freerunnerName} yang tidak kebuluran dan cukup kuat untuk zirah yang dipakai berlari pada kelajuan {freerunner.speed}.
