<!-- en: 861ac6730dc1 -->

## Cara kelaparan meningkat {#growth}

Setiap adiwira mempunyai nilai lapar. Nilai itu bermula pada sifar, naik sebanyak {gain} setiap {interval} giliran dan turun apabila adiwira makan.

| Peringkat | Nilai | Pada giliran | {rogue} |
|---|---|---|---|
| Lapar | {hungry} | {hungryAfter} | {rogue.hungry} |
| Kebuluran | {starving} | {starvingAfter} | {rogue.starving} |

Bagi {rogue}, nilai itu naik hanya setiap {rogue.interval} giliran. Jadual menunjukkan giliran apabila adiwira baharu mencapai setiap peringkat. Kenaikan pertama berlaku pada giliran sifar; kiraan semula selepas makan sehingga sifar mengambil masa paling lama satu selang lebih panjang. Semasa anda mendapat kesan {shadows} (berdiri dalam cahaya {garden} tanpa musuh dalam pandangan), selangnya {shadows.interval} giliran, bukan {interval} ({rogue}: {shadows.rogue}).

## Kesan setiap peringkat {#stages}

**Lapar**: satu mesej dan satu ikon, tiada kesan lain.

**Kebuluran**:

- Setiap {interval} giliran ({rogue}: {rogue.interval}) ada peluang {starve.chance} untuk anda kehilangan {starve.damage} mata hayat, yang juga mengganggu apa yang sedang anda lakukan. Anda boleh mati kebuluran. Satu-satunya pengecualian: hayat tidak berkurang semasa anda mendapat kesan {paralysis} dan hayat tinggal satu mata sahaja. Secara purata, anda kehilangan satu mata hayat dalam kira-kira {starve.average} giliran (lebih perlahan bagi {rogue}).
- Hayat tidak lagi pulih, dan berehat sehingga sihat berhenti.
- Bonus pengelakan dan kelajuan {freerunner} hilang.

## Pemulihan semula jadi {#regeneration}

Semasa tidak kebuluran dan hayat belum penuh, anda memulihkan satu mata hayat setiap {regen.interval} giliran. {ringMending} memendekkan selang itu; cincin dengan tahap negatif memanjangkannya:

| Tahap cincin | Giliran bagi setiap mata hayat |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |
| {mending.3.level} | {mending.3.interval} |
| {mending.4.level} | {mending.4.interval} |
| {mending.5.level} | {mending.5.interval} |
| {mending.6.level} | {mending.6.interval} |
| {mending.7.level} | {mending.7.interval} |

## Berapa banyak setiap makanan mengenyangkan {#food}

Makan mengambil {eat.turns} giliran. Jadual menunjukkan berapa banyak nilai lapar turun. Nilai itu tidak boleh di bawah sifar; lebihannya terbuang. Contohnya, makan {ration.name} pada nilai {meal.before} meninggalkan {meal.after}.

| Makanan | Lapar yang dikurangkan |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name}: peluang {mystery.side} untuk sesuatu yang buruk (kesan {burning}, {roots}, {poison} atau {slowName}). Memasak atau membekukan daging itu menghapuskan risiko ini.
- {carpaccio.name}: peluang {carpaccio.side} untuk sesuatu yang baik (kesan {invisibility}, {barkskin}, penawar atau penyembuhan).
- {warrior} memulihkan paling banyak {warrior.heal} mata hayat pada setiap kali makan. {mage} mengecas semula tongkat sakti dengan makan.

## Perkara lain yang mengubah nilai lapar {#other-changes}

- Minum daripada perigi kesihatan: nilai lapar turun kepada sifar.
- Hidup semula dengan {ankh}: nilai lapar bermula semula daripada sifar, tanpa mengira apa yang membunuh anda.
- {warlock} yang mendapat pengalaman (daripada membunuh atau posyen pengalaman): nilai lapar turun sebanyak {warlock.energy} dan hayat dipulihkan (paling banyak {warlock.heal} mata hayat di aras {warlock.depth}, lebih banyak di aras yang lebih dalam).
- Menaiki atau menuruni tangga: nilai lapar naik sebanyak {stairs}.
- Melombong bijih emas gelap dengan {pickaxe}: naik sebanyak {pickaxeCost}.
- {metabolism} menyembuhkan anda melalui glif: naik sebanyak {metabolismCost}.

Tiga perkara terakhir tidak menambah apa-apa apabila anda sudah kebuluran, dan glif itu tidak menyembuhkan pada masa itu.

## {ringSatiety} {#ring-of-satiety}

Setiap kenaikan ialah {gain} tolak tahap cincin, dan dua cincin dijumlahkan. Contohnya cincin +{satiety.example} menjadikan setiap kenaikan {satiety.exampleGain}. Cincin dengan tahap negatif membuat anda lebih cepat lapar. Tahap yang lebih tinggi mengikut peraturan yang sama. Jadual ini untuk adiwira selain {rogue}.

| Tahap cincin | Kenaikan setiap kali | Lapar pada giliran | Kebuluran pada giliran |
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

- Setiap adiwira bermula dengan satu {ration.name}.
- Setiap aras mendapat satu makanan apabila aras itu dijana ({floor.ration} {ration.name}, {floor.pasty} {pasty.name}), kecuali aras-aras ini: {floors.none}.
- Bilik stor dan bilik lubang mungkin menyimpan makanan tambahan.
- Kedai di aras {shops.all} menjual {overpriced.name}, {shops.rations} setiap satu kedai; semua barang jualan ada di [halaman aras](page:floors). {shopFloor21}
- Sesetengah raksasa menjatuhkan makanan: lihat [halaman raksasa](page:monsters).
- Dengan cabaran “{noFood}”, makanan yang sepatutnya ada di atas lantai bertukar menjadi emas.
