import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  potionLooks: 'Kemungkinan tampilan',
  scrollLooks: 'Kemungkinan rune',
  drinking: 'Diminum',
  throwing: 'Dilempar',
  reading: 'Dibaca',
  where: 'Cara mendapatkan',
  potionShare: 'Proporsi di antara ramuan acak',
  scrollShare: 'Proporsi di antara gulungan acak',
  notRandom: 'tidak pernah muncul secara acak',
  notSold: 'tidak dijual',
  startKnown: 'Sudah teridentifikasi sejak awal untuk: {classes}',
  region: 'Lantai',
  count: 'Jumlah',
  average: 'Rata-rata',
  quota: 'Disisihkan untuk tiap wilayah, dihitung sepanjang permainan:',
  lost: 'Lantai {depth} tidak pernah meletakkan barang yang disisihkan untuknya, jadi jatah itu hilang.',
  inShop: 'Setiap toko menjual setidaknya {n} buah.',
  inRoom: 'Lantai yang punya ruangan ini juga berisi satu ramuan ini: {room}',
  brew: '{pot}: {n} benih ini menghasilkan ramuan ini dengan peluang {chance}: {seed}',
  brewOne:
    '{pot}: satu benih ini ditambah {others} benih lain menghasilkan ramuan ini dengan peluang {chance}: {seed}',
  fromWell: 'Didapat dengan melemparkan barang lain ke {well}, yaitu: {from}',
  fromAltar: 'Hadiah karena mempersembahkan cukup banyak makhluk di ruangan ini: {room}',
  noHealing: 'Dengan Tantangan “{challenge}”, ramuan ini diganti emas.',
  potionRandom:
    'Warna tiap jenis ramuan diacak setiap permainan. Sebelum dikenali, ramuan disebut menurut warnanya.',
  potionUnknownPrice: 'Semua ramuan yang belum dikenali harganya sama:',
  potionThrowRule:
    'Ramuan yang dilempar pecah di tempat jatuhnya. Ramuan tidak pecah di dalam sumur atau jurang. Melemparnya ke kakimu sendiri sama dengan meminumnya.',
  potionAsk:
    'Jika ramuannya sudah dikenali, game bertanya dulu sebelum kamu meminum {harmful}, atau melempar {helpful}.',
  potionWell:
    'Ramuan yang dilempar ke {well} keluar sebagai ramuan lain. Pengecualian: {strength} dan {might} sama-sama keluar sebagai {might}.',
  healDrink: 'Memulihkan seluruh HP dan menghilangkan: {effects}',
  expDrink: 'Levelmu naik {n}.',
  strengthDrink: 'Kekuatan +{n} secara permanen.',
  mightDrink: 'Kekuatan +{str} dan HP maksimum +{hp} secara permanen.',
  buffDrink: 'Kamu mendapat efek {effect} selama {turns} giliran.',
  invisibilityEnds:
    'Saat ada musuh yang terlihat, efek ini berakhir jika kamu menyerang jarak dekat, memakai tongkat, membaca gulungan, atau melompat dengan zirah pejuang. Senjata lempar tidak mengakhirinya.',
  noEffectThrown:
    'Jika dilempar ke mana pun selain kakimu sendiri, ramuan berikut hanya pecah, tidak berpengaruh pada siapa pun, dan tetap belum dikenali: {list}',
  breaksInSight: 'Melihat salah satu ramuan ini pecah membuatmu mengenalinya: {list}',
  asDrunk: 'Meminum salah satu ramuan ini sama dengan memecahkannya di kakimu sendiri: {list}',
  gasSpread:
    'Melepaskan awan yang menyebar. Di tempat terbuka, awan ini menutupi hingga {tiles} petak dan hilang setelah sekitar {turns} giliran; tembok mengubah keduanya.',
  toxicHurts:
    'Makhluk di dalam awan, termasuk kamu, menerima kerusakan setiap giliran kecuali jika kebal. Kerusakannya naik seiring HP maksimum dan lantai:',
  maxHealth: 'HP maksimum {n}',
  paralyses:
    'Makhluk di dalam awan, termasuk kamu, terkena efek {effect} kecuali jika kebal. Efek ini masih berlangsung {turns} giliran setelah keluar dari awan. Menerima kerusakan bisa mengakhirinya lebih cepat.',
  gasesCancel:
    'Di tempat keduanya bertemu, gas dari {toxic} menghilangkan gas dari {paralytic} yang lebih tipis, dan tidak ikut menipis.',
  flameBreaks:
    'Membakar petak itu; jika tidak ada yang bisa dibakar, apinya bertahan {turns} giliran. Api menjalar ke benda mudah terbakar di sebelahnya, seperti rumput dan pintu.',
  burningDoes:
    'Makhluk di dalam api terkena efek {effect} kecuali jika kebal: {damage} poin kerusakan per giliran, paling lama {turns} giliran. Air memadamkannya, kecuali jika kamu sedang melayang. Selama kamu terbakar, gulungan yang ada langsung di tas punggungmu bisa hangus.',
  frostBreaks:
    'Membekukan petak dalam jarak hingga {reach} langkah, tidak menembus tembok, dan memadamkan api di sana.',
  frozenDoes:
    'Makhluk di sana, termasuk kamu, terkena efek {effect} selama {turns} giliran kecuali jika kebal, dan tidak bisa bertindak. Kerusakan apa pun mengakhirinya. Efek ini juga memadamkan api di tubuh.',
  purityClears:
    'Menghilangkan gas dari {toxic} dan {paralytic} dalam jarak hingga {reach} langkah. Ramuan ini hanya teridentifikasi jika ada gas yang dihilangkan atau kamu berada dalam jarak itu.',
  scrollRandom: 'Rune tiap jenis gulungan diacak setiap permainan. {wipe} selalu tampak sama.',
  scrollUnknownPrice: 'Semua gulungan yang belum dikenali harganya sama:',
  scrollRule:
    'Membaca gulungan memakan satu giliran dan mengidentifikasinya ({mirror} hanya jika setidaknya satu {image} muncul). Kamu tidak bisa membaca saat buta.',
  scrollBurns:
    'Gulungan yang tergeletak di tanah hangus terkena api, kecuali {wipe}. Gulungan di dalam {holder} aman saat kamu terbakar.',
  scrollChallenge:
    'Dengan Tantangan “{challenge}”, gulungan diganti emas, kecuali {upgrade} dan {wipe}.',
  identifyRead: 'Pilih satu barang untuk diidentifikasi.',
  mappingRead: 'Mengungkap seluruh lantai, termasuk pintu tersembunyi dan jebakan.',
  rechargeRead: 'Mengisi penuh muatan semua tongkat yang kamu bawa.',
  uncurseRead:
    'Menghapus kutukan dari barang yang kamu pakai dan yang ada langsung di tas punggungmu (tidak termasuk isi tas di dalamnya), serta mengakhiri efek {effect}.',
  teleportRead: 'Memindahkanmu ke tempat acak di lantai ini.',
  teleportFails: 'Di lantai berikut kamu tidak berpindah, dan gulungannya tetap habis: {floors}',
  challengeRead:
    'Monster di lantai ini mengetahui posisimu lalu mendatangimu, dan setiap {mimic} menampakkan diri. Monster yang terlihat juga terkena efek {effect}, dengan jumlah giliran sebanyak jarak langkahnya darimu.',
  terrorRead:
    'Monster yang terlihat terkena efek {effect} dan lari darimu selama {turns} giliran. Kerusakan yang diterima setelah giliran pertama mengakhiri efek ini.',
  lullabyRead: 'Monster yang terlihat tertidur sampai ada yang membangunkan mereka.',
  psionicRead:
    'Monster yang terlihat menerima kerusakan dan terkena efek {effect} selama {target} giliran. Kamu juga terkena efek itu, selama {hero} giliran.',
  psionicDamage: 'Kerusakan bergantung pada HP maksimum monster:',
  mirrorRead:
    'Menciptakan hingga {images} {image} dirimu di petak kosong di sebelahmu. Mereka meluncur keluar dari tubuhmu satu per satu dan melawan monster yang bisa mereka lihat sendiri.',
  mirrorImage:
    'Masing-masing punya {health} HP dan menghilang setelah satu pukulannya sendiri kena. Akurasinya sama dengan akurasimu, dan kerusakannya diundi satu kali saat ia muncul. Gas dari {toxic} dan efek {burning} tidak melukainya.',
  upgradeRead:
    'Pilih satu barang: levelnya naik {n} dan kutukannya dihapus. Barang yang rusak hanya diperbaiki, levelnya tidak naik.',
  enchantRead:
    'Pilih senjata atau zirah: barang itu mendapat enchantment atau glyph acak, kutukannya dihapus, dan diperbaiki.',
  wipeRead:
    'Membunuh semua makhluk lain di lantai ini, kecuali bos. Pemberi misi dan penjaga toko juga mati. Pengalaman dan jatuhan mengikuti aturan biasa.',
  wipeShop: 'Barang dagangan menjadi gratis, dan setiap peti {mimic} menjadi tumpukan biasa.',
  wipeBurns:
    'Saat kamu terbakar dan gulungan ini ada langsung di tas punggungmu: jika api memilih gulungan ini, ia hangus dengan peluang {chance}.',
  wipeBag:
    'Gulungan ini bisa masuk ke {holder} seperti gulungan lain, dan di sana tidak terjangkau api saat kamu terbakar.',
  shopkeeper:
    'Membaca salah satu gulungan ini saat {shopkeeper} terlihat membuatnya pergi, dan dagangannya lenyap: {list}',
  unaffected: 'Tidak berpengaruh pada: {list}',
  resisted: 'Kerusakannya mungkin berkurang pada: {list}',
  whenDrunk: 'saat diminum',
  inFrost: 'di area pembekuan',
  rageCondition: 'monster yang terlihat; jumlah giliran sama dengan jarak dalam langkah',
  onEnemies: 'monster yang terlihat',
  onYou: 'pembaca gulungan',
  shopOnFloors: 'Harga toko (lantai {floors})',
  immunityBlocks:
    'Selama kamu kebal, gas dari {gas} tidak melukaimu, dan kamu tidak terkena: {list}',
  images: '{image} milikmu yang terlihat juga terkena pengaruh gulungan berikut: {list}',
  deaf: 'Yang berikut tidak datang: {list}',
  wipeSkeleton: '{skeleton} tetap meledak saat mati dan bisa melukaimu.',
  noneChance: 'Tidak ada sama sekali',
  shopRandomPotions: 'Setiap toko juga menjual {n} ramuan acak.',
  shopRandomScrolls: 'Setiap toko juga menjual gulungan acak: {n}',
  laboratory:
    'Ramuan yang tergeletak di {room}: {n}. Sebagian mungkin ramuan yang disisihkan untuk lantai itu.',
  library:
    'Gulungan yang tergeletak di {room}: {n}. Sebagian mungkin gulungan yang disisihkan untuk lantai itu.',
  brewQuest:
    '{seed} diminta dalam salah satu misi {wandmaker}: jika kamu meraciknya, misi itu tidak bisa diselesaikan.',
  brewMore:
    'Jika setumpuk berisi lebih dari {n} benih dimasukkan sekaligus ke {pot}, semuanya habis untuk satu ramuan saja. Peluang ramuan acak adalah satu dibagi jumlah benih, jadi makin banyak benih, makin besar peluang mendapat ramuan yang sesuai.',
  foundNone: 'Tidak ada di lantai {depth}.',
  frozenElemental: '{elemental} juga menerima {damage} poin kerusakan pada saat membeku.',
  pickRule:
    'Gulungan berikut memintamu memilih barang: {list}. Jika gulungannya belum dikenali lalu kamu batal memilih dan mengonfirmasinya, gulungan itu habis terpakai dan giliranmu ikut terpakai. Gulungan yang sudah dikenali kembali ke tas punggungmu dan tidak memakan giliran.',
  mindVisionRule:
    'Selama kamu mendapat efek {effect}, semua monster di lantai ini, juga {shopkeeper}, dianggap terlihat oleh gulungan berikut: {list}',
  rageMeans:
    'Efek {effect} tidak membuat mereka berhenti melihat: satu-satunya akibatnya, mereka tidak lagi menghindari jebakan dan petak berbahaya lain saat bergerak.',
  labFloors: 'Lantai {floors} sering punya {room}.',
  foundSplit:
    'sekitar {lab} di lantai biasa yang sering punya laboratorium, sekitar {other} di lantai biasa lainnya',
  foundEven: 'lantai biasa, sekitar {chance}',
  quotaFloorTitle: 'Peluang sebuah lantai mendapat salah satu barang yang disisihkan:',
  upgradeMayStrip:
    'Meningkatkan barang ber-enchantment atau ber-glyph bisa menghilangkannya. Peluangnya: {page}',
  potionRulesTitle: 'Aturan untuk semua ramuan',
  scrollRulesTitle: 'Aturan untuk semua gulungan',
  potionRiskTitle: 'Meminum ramuan yang belum dikenali',
  scrollRiskTitle: 'Membaca gulungan yang belum dikenali',
  riskWhat: 'Yang terjadi',
  riskShare: 'Proporsi',
  potionRiskNote:
    'Proporsi dihitung di antara ramuan yang dibuat secara acak; ramuan yang disisihkan seperti {strength} tidak dihitung. Jenis yang sudah kamu kenali tidak mungkin menjadi ramuan tak dikenal itu, jadi proporsinya bergeser.',
  scrollRiskNote:
    'Proporsi dihitung di antara gulungan yang dibuat secara acak; gulungan yang disisihkan seperti {upgrade} tidak dihitung. Antarbaris bisa tumpang tindih. Jenis yang sudah kamu kenali tidak mungkin menjadi gulungan tak dikenal itu, jadi proporsinya bergeser.',
  riskToxic: 'Gas beracun di kakimu: {potion}',
  riskParalytic: 'Gas pelumpuh di kakimu: {potion}',
  riskFlame: 'Kamu terbakar: {potion}',
  riskFrost: 'Kamu membeku: {potion}',
  riskSafe: 'Tidak ada yang berbahaya',
  riskChallenge: 'Monster di lantai ini mendatangimu: {scroll}',
  riskBlind: 'Kamu menjadi buta (monster yang terlihat terluka): {scroll}',
  riskTeleport: 'Kamu dipindahkan ke tempat lain di lantai ini: {scroll}',
  riskPick: 'Kamu harus memilih barang; batal lalu konfirmasi membuatnya terbuang: {scroll}',
  riskShop: 'Penjaga toko yang terlihat pergi dan dagangannya lenyap: {scroll}',
  inGas: 'di dalam gasnya',
  inFire: 'di api yang ditimbulkannya',
  ordinaryFloors: 'Lantai biasa adalah lantai yang bukan lantai bos dan tidak punya toko.',
  potionShopkeeper:
    'Memecahkan salah satu ramuan ini pada {shopkeeper} membuatnya pergi, dan dagangannya lenyap: {list}',
} satisfies WikiTranslation<typeof en>;
