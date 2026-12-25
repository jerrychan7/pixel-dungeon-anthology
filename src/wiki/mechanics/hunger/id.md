<!-- en: 861ac6730dc1 -->
## Bertambahnya lapar {#growth}

Setiap pahlawan memiliki nilai lapar. Nilai ini mulai dari nol, naik {gain} setiap {interval} giliran, dan turun saat pahlawan makan.

| Tahap | Nilai | Pada giliran | {rogue} |
|---|---|---|---|
| Lapar | {hungry} | {hungryAfter} | {rogue.hungry} |
| Kelaparan | {starving} | {starvingAfter} | {rogue.starving} |

Bagi {rogue}, nilainya hanya naik setiap {rogue.interval} giliran. Tabel menunjukkan giliran saat pahlawan baru mencapai setiap tahap. Kenaikan pertama terjadi pada giliran nol; setelah makan sampai nilainya nol, hitungan ulang memakan waktu paling lama satu selang lebih lama. Saat kamu mendapat efek {shadows} (berdiri dalam cahaya {garden} tanpa musuh yang terlihat), selangnya menjadi {shadows.interval} giliran, bukan {interval} ({rogue}: {shadows.rogue}).

## Pengaruh tiap tahap {#stages}

**Lapar**: hanya pesan dan ikon, tidak ada yang lain.

**Kelaparan**:

- Setiap {interval} giliran ({rogue}: {rogue.interval}) ada peluang {starve.chance} untuk kehilangan {starve.damage} HP, yang juga menghentikan apa yang sedang kamu lakukan. Kamu bisa mati kelaparan. Satu-satunya pengecualian: tidak ada HP yang hilang saat kamu terkena efek {paralysis} dan HP-mu tinggal satu. Rata-rata hilang satu HP dalam sekitar {starve.average} giliran (lebih lambat bagi {rogue}).
- HP tidak lagi pulih, dan istirahat sampai sehat terhenti.
- Bonus penghindaran dan kecepatan {freerunner} hilang.

## Regenerasi {#regeneration}

Selama tidak kelaparan dan HP belum penuh, kamu memulihkan satu HP setiap {regen.interval} giliran. {ringMending} memperpendek selang ini; cincin berlevel negatif memperpanjangnya:

| Level cincin | Giliran per HP |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |
| {mending.3.level} | {mending.3.interval} |
| {mending.4.level} | {mending.4.interval} |
| {mending.5.level} | {mending.5.interval} |
| {mending.6.level} | {mending.6.interval} |
| {mending.7.level} | {mending.7.interval} |

## Makanan dan khasiatnya {#food}

Makan memakan waktu {eat.turns} giliran. Tabel menunjukkan berapa nilai lapar berkurang. Nilainya tidak bisa di bawah nol; selebihnya terbuang. Misalnya, makan {ration.name} pada nilai {meal.before} menyisakan {meal.after}.

| Makanan | Lapar berkurang |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name}: peluang {mystery.side} terjadi sesuatu yang buruk (efek {burning}, {roots}, {poison}, atau {slowName}). Memasak atau membekukannya menghilangkan risiko itu.
- {carpaccio.name}: peluang {carpaccio.side} terjadi sesuatu yang baik (efek {invisibility} atau {barkskin}, penyembuhan efek buruk, atau pemulihan HP).
- Setiap kali makan, {warrior} memulihkan hingga {warrior.heal} HP. Bagi {mage}, makan mengisi ulang tongkat.

## Hal lain yang mengubah lapar {#other-changes}

- Minum dari sumur kesehatan: nilai lapar turun menjadi nol.
- Bangkit kembali dengan {ankh}: nilai lapar mulai lagi dari nol, apa pun penyebab kematianmu.
- Saat {warlock} mendapat pengalaman (dari membunuh atau ramuan pengalaman): nilai lapar turun {warlock.energy} dan HP pulih (hingga {warlock.heal} di lantai {warlock.depth}, lebih banyak di lantai yang lebih dalam).
- Naik atau turun tangga: nilai lapar naik {stairs}.
- Menambang emas gelap dengan {pickaxe}: naik {pickaxeCost}.
- {metabolism} memulihkan HP-mu lewat glyph-nya: naik {metabolismCost}.

Tiga hal terakhir tidak menambah apa pun jika kamu sudah kelaparan, dan glyph itu tidak memulihkan HP saat itu.

## {ringSatiety} {#ring-of-satiety}

Setiap kenaikan adalah {gain} dikurangi level cincin, dan dua cincin dijumlahkan. Misalnya, cincin +{satiety.example} membuat setiap kenaikan menjadi {satiety.exampleGain}. Cincin berlevel negatif membuatmu lebih cepat lapar. Level yang lebih tinggi mengikuti aturan yang sama. Tabel ini untuk pahlawan selain {rogue}.

| Level cincin | Kenaikan tiap kali | Lapar pada giliran | Kelaparan pada giliran |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |
| {satiety.4.level} | {satiety.4.gain} | {satiety.4.hungry} | {satiety.4.starving} |
| {satiety.5.level} | {satiety.5.gain} | {satiety.5.hungry} | {satiety.5.starving} |
| {satiety.6.level} | {satiety.6.gain} | {satiety.6.hungry} | {satiety.6.starving} |
| {satiety.7.level} | {satiety.7.gain} | {satiety.7.hungry} | {satiety.7.starving} |

## Sumber makanan {#food-sources}

- Setiap pahlawan memulai dengan satu {ration.name}.
- Setiap lantai mendapat satu makanan saat dibuat ({floor.ration} {ration.name}, {floor.pasty} {pasty.name}), kecuali lantai ini: {floors.none}.
- Gudang dan ruang dasar lubang mungkin berisi makanan lagi.
- Toko di lantai {shops.all} menjual {overpriced.name}, masing-masing {shops.rations} buah; semua barang dagangannya ada di [halaman lantai](page:floors). {shopFloor21}
- Sebagian monster menjatuhkan makanan: lihat [halaman monster](page:monsters).
- Dengan tantangan “{noFood}”, makanan yang seharusnya ada di tanah berubah menjadi emas.
