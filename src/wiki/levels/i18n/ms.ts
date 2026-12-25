import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  statsNote:
    'Angka bilik dan angka keseluruhan permainan diperoleh daripada {runs} permainan yang dijana; peluang di sesuatu aras ialah peluang ada sekurang-kurangnya satu di situ. Angka ini mengira item di dalam bilik, di lantai dan di kedai, bukan barang jatuhan raksasa, jumpaan dalam lalang atau senjata yang dipegang patung hidup.',
  region: {
    '5': 'Pembetungan',
    '10': 'Penjara',
    '15': 'Gua',
    '20': 'Metropolis Orang Kerdil',
    '26': 'Balai Setan',
  },
  bossFloor: 'Aras bos: {boss}',
  shopFloor: 'Ada kedai di aras ini.',
  lastFloor: 'Aras terakhir. Tiada raksasa.',
  monsters: 'Raksasa',
  startCount: 'Bilangan raksasa',
  variant: 'Raksasa pengganti bertukar menjadi varian nadirnya dengan peluang {chance}.',
  always: 'Sentiasa ada di aras ini:',
  maybe: 'Diperuntukkan mengikut peraturan penjanaan. Jatuhan rawak dan kedai tidak dikira.',
  food: 'Setiap aras biasa diberi satu bekalan makanan atau pai (emas sebagai ganti dalam cabaran “Sedang berdiet”); aras bos tidak.',
  people: 'Watak:',
  feeling: {
    CHASM: 'Aras jurang',
    WATER: 'Aras dibanjiri air',
    GRASS: 'Aras dipenuhi rumput',
  },
  feelings:
    'Kecuali di aras pertama dan aras bos, sesebuah aras mempunyai peluang {chance} untuk setiap susun atur khas (susun atur jurang tidak sekali-kali muncul tepat sebelum bos; di aras {depth} hanya susun atur jurang yang memberi kesan):',
  view: 'Jarak penglihatan',
  viewCells: '{n} petak',
  sale: 'Barang jualan',
  item: 'Item',
  saleRandom:
    'Turut dijual: posyen rawak ×{potions} dan skrol rawak ×{scrolls}. Belum dikenal pasti: posyen {potion}, skrol {scroll}. Setelah dikenal pasti, harga bergantung pada jenisnya: posyen {potionKnown}, skrol {scrollKnown}.',
  traps: 'Perangkap dan rupa bumi',
  trapsIntro:
    'Kebanyakan perangkap tersembunyi pada mulanya. Sesuatu perangkap hanya berfungsi sekali. Makhluk terbang tidak mencetuskan perangkap, dan raksasa tidak mencetuskan perangkap tersembunyi. Item yang dilontar ke atas perangkap mencetuskannya.',
  trap: {
    ToxicTrap:
      'Melepaskan gas toksik yang merebak dan, pada setiap giliran, mencederakan semua yang berada di dalamnya dan tidak kebal. Kecederaan bertambah mengikut hayat maksimum dan kedalaman aras. Pintu tertutup menghalang gas itu.',
    FireTrap: 'Menyalakan api. Sesiapa di dalamnya terbakar paling lama {turns} giliran.',
    ParalyticTrap:
      'Melepaskan gas kelumpuhan. Sesiapa di dalamnya yang tidak kebal menjadi lumpuh; setiap giliran di dalam gas memperbaharui tempohnya kepada {turns} giliran.',
    PoisonTrap: 'Meracuni sesiapa yang memijaknya.',
    AlarmTrap:
      'Membangunkan raksasa di aras ini dan menarik semuanya ke perangkap. Patung hidup tidak bergerak.',
    LightningTrap:
      'Mengambil {share} daripada hayat semasa anda. Setiap tongkat sakti anda yang belum penuh mendapat satu cas.',
    GrippingTrap:
      'Menyebabkan pendarahan dan kesan tempang selama {turns} giliran. Zirah mengurangkan pendarahan.',
    SummoningTrap:
      'Menyeru raksasa di sekeliling perangkap: {counts}. Tidak berfungsi di aras bos.',
  },
  gasNote:
    'Mengikut aras: kecederaan gas toksik setiap giliran (untuk satria yang tahapnya sama dengan nombor aras), tempoh racun dalam giliran, dan kekuatan pendarahan tanpa zirah.',
  chasm:
    'Adiwira yang jatuh mendarat di aras berikutnya, kehilangan {share} daripada hayat maksimum dan menjadi tempang. Raksasa yang jatuh terus lenyap.',
  highGrass:
    'Menjadi rumput apabila dipijak atau apabila item jatuh ke atasnya. Peluang mendapat benih: {seed}; titisan embun: {dew}. {ring} meningkatkan kedua-dua peluang itu; cincin bertahap negatif menghentikan kedua-duanya, begitu juga cabaran “Tanah tandus”. Pelindung juga mendapat kesan kulit kayu di sini.',
  roomsNote:
    'Ini ialah bilik-bilik khas. Sesuatu aras boleh mempunyai beberapa bilik khas; setiap jenis muncul paling banyak sekali di satu aras.',
  room: {
    SHOP: 'Pekedai menjual barang jualan yang disusun di lantai dan membeli item anda.',
    BLACKSMITH:
      'Bengkel tukang besi, dikelilingi perangkap api, dengan senjata atau zirah bertaburan.',
    TREASURY:
      'Emas di sekeliling patung. Dalam {chest} daripada bilik harta, emas itu berada di dalam peti, dan salah satu peti itu pasti mimik.',
    ARMORY: 'Senjata, zirah atau bom.',
    LIBRARY: 'Rak buku, patung dan skrol.',
    LABORATORY: 'Periuk alkimia dan posyen.',
    VAULT:
      'Tongkat sakti atau cincin. Di atas kekaki, di dalam peti berkunci, atau pilihan salah satu daripada dua peti kristal; peluang setiap susunan ini {each}.',
    TRAPS:
      'Di antara anda dengan hadiah: perangkap gas toksik ({toxic}), perangkap gas kelumpuhan ({paralytic}) atau jurang ({chasm}); di aras sebelum bos, jurang diganti dengan perangkap penyeruan. Peluang hadiah itu berada di dalam peti ialah {chest}.',
    STORAGE: 'Pelbagai bekalan.',
    MAGIC_WELL:
      'Perigi yang berisi salah satu daripada tiga jenis air ajaib. Ia hanya berfungsi sekali.',
    GARDEN: 'Lalang. {jar} daripada taman mempunyai {honeypot}, yang lain ditanami {sungrass}.',
    CRYPT: 'Makam yang menyimpan zirah. Membukanya melepaskan satu atau beberapa {wraith}.',
    STATUE:
      'Sebaris patung dan sebuah patung hidup yang menjaga senjatanya. Bunuh patung hidup itu untuk mendapat senjata tersebut.',
    POOL: 'Bilik dipenuhi air dengan pirana dan hadiah di atas kekaki di hujung sana. Peluang hadiah itu berada di dalam peti ialah {chest}.',
    RAT_KING: 'Timbunan peti milik raja tikus. Salah satu peti itu mimik.',
    WEAK_FLOOR:
      'Lebih kurang separuh bilik ini jurang. Melompat atau terjatuh di sini biasanya membawa anda ke bilik lubang di aras berikutnya.',
    PIT: 'Tempat anda mendarat selepas jatuh melalui lantai rapuh. Tulang manusia di situ menyimpan kunci dan sedikit barang; jika ada antara barang itu yang disumpah, hantu keluar.',
    ALTAR:
      'Api korban di atas pelantar yang dikelilingi jurang (lalang di aras sebelum bos). Makhluk yang melangkah ke dalam api ditanda; kematian semasa ditanda dikira sebagai korban. Jika korban sudah cukup, ganjaran diberikan.',
  },
  door: {
    LOCKED: 'Pintu terkunci.',
    BARRICADE: 'Pintu yang dihalang sekatan atau rak buku.',
    HIDDEN: 'Pintu tersembunyi; gunakan Cari untuk menemuinya.',
    PLAIN: 'Pintu biasa, mungkin tersembunyi.',
    OPEN: 'Pintu biasa, tidak pernah tersembunyi.',
    ALTAR:
      'Ada pintu hanya apabila bilik biasa bersebelahan dengannya ({chance}); pintu itu mungkin tersembunyi.',
    PIT: 'Berkunci dari luar. {key} ada pada tulang manusia di dalam bilik, supaya orang yang jatuh ke situ boleh keluar.',
  },
  provided: 'Aras ini juga mempunyai {item}.',
  vaultKey: 'Untuk peti itu anda juga memerlukan {key}, yang boleh ditemui di aras ini.',
  floorsSeen:
    'Aras {floors}, peluang di setiap aras {chance}; peluang muncul sekurang-kurangnya sekali dalam satu permainan: {game}.',
  contents: 'Kandungan',
  kindColumn: 'Jenis',
  inRoom: 'Peluang dalam bilik',
  kind: {
    weapons: 'Senjata',
    armor: 'Zirah',
    potions: 'Posyen',
    scrolls: 'Skrol',
    wands: 'Tongkat sakti',
    rings: 'Cincin',
    food: 'Makanan',
  },
  piles: 'Longgokan item: {count}.',
  creatures: 'Di dalam:',
  count: 'Bilangan: {count}.',
  containers: 'Bekas:',
  heap: {
    CHEST: 'Peti',
    MIMIC: 'Mimik',
    TOMB: 'Makam',
    SKELETON: 'Tulang manusia',
    LOCKED_CHEST: 'Peti berkunci',
    CRYSTAL_CHEST: 'Peti kristal',
  },
  water: {
    health:
      'Minum: hayat pulih sepenuhnya, kesan keracunan, tempang, lemah dan berdarah tamat, sumpahan pada item yang dipakai dibatalkan dan lapar hilang. {vial} yang dimasukkan diisi penuh.',
    awareness:
      'Minum: senjata, zirah dan cincin yang anda pakai dikenal pasti, anda mengetahui item mana dalam beg galas yang disumpah, rahsia di aras ini didedahkan dan anda mengesan item selama {turns} giliran. Item yang dimasukkan dikenal pasti.',
    transmutation:
      'Minum: adiwira anda menyamar selama {turns} giliran. Item yang dimasukkan bertukar menjadi item lain daripada jenis yang sama: senjata, skrol, posyen, cincin, tongkat sakti atau benih. Naik taraf dikekalkan (tahap negatif tongkat sakti tidak dikekalkan).',
  },
  swapColumn: 'Masukkan',
  resultColumn: 'Dapat',
  swapNote:
    '{sword} dan senjata lontar tidak berubah. {upgrade} dan {enchant} bertukar antara satu sama lain; {strength} bertukar menjadi {might}.',
  altarNeed: 'Pengalaman yang diperlukan',
  altarWorth:
    'Setiap raksasa yang dikorbankan dikira sebanyak {times} kali pengalamannya. Apabila tahap anda terlalu tinggi untuk mendapat pengalaman daripadanya, ia tidak dikira. Tanda korban kekal selama {turns} giliran dan diperbaharui selagi yang ditanda berada dalam api, dan selagi ada sesuatu di dalam api, raksasa lain datang ke situ. Kematian adiwira semasa ditanda turut dikira.',
  altarReward: 'Ganjaran: {item}.',
  altarMark:
    'Anda mendapat tanda korban dengan berdiri dalam api, dan adiwira yang ditanda memindahkannya kepada sesiapa yang dipukulnya dengan serangan jarak dekat (termasuk dengan tangan kosong) atau senjata lontar, tetapi bukan dengan menembakkan tongkat sakti. Lihat {mark}.',
  altarAfter:
    'Selepas ganjaran diberikan, api padam dan tidak menanda apa-apa yang baharu. Tanda yang belum tamat tetap berkesan: setiap raksasa bertanda yang mati dan masih memberi anda pengalaman menghasilkan satu lagi {item}. Jika anda memuatkan permainan tersimpan atau meninggalkan aras itu selepas ganjaran, skrol yang berikutnya tidak lagi jatuh di sini, dan biasanya tidak dapat dicapai.',
  respawnTitle: 'Raksasa baharu dan waktu malam',
  respawn:
    'Setiap {day} giliran, kurungan bawah tanah memeriksa aras itu: jika raksasanya kurang daripada had, satu lagi muncul di bilik biasa, di luar pandangan anda, lalu merayau. Had dipilih semula pada setiap pemeriksaan daripada julat yang sama dengan bilangan raksasa aras itu. Raksasa di bilik khas dan watak turut dikira dalam had.',
  respawnNone: 'Tiada raksasa baharu muncul di aras {floors}.',
  night:
    'Sama ada waktu itu malam ditentukan setiap kali anda memasuki aras, termasuk apabila menyambung permainan tersimpan: waktu malam jika jam peranti anda belum mencapai pukul {hour} pagi, dan kekal begitu selagi anda berada di aras itu. Pada waktu malam, pemeriksaan dibuat setiap {night} giliran, anda diberi amaran semasa memasuki aras tanpa bos, pembunuhan juga dikira untuk salah satu lencana, dan apabila anda kembali ke permukaan, pemandangan di situ ialah pemandangan malam.',
  respawnAmulet:
    'Setelah anda memegang {amulet}, selang waktu malam digunakan pada bila-bila masa, dan raksasa baharu menuju ke tempat anda berada.',
  torch:
    'Obor yang menyala meningkatkan jarak penglihatan anda kepada sekurang-kurangnya {cells} petak.',
  usualView:
    'Tanpa cabaran “{challenge}”, jarak penglihatan ialah {cells} petak di kebanyakan aras; jarak yang lebih pendek dinyatakan pada aras yang berkenaan.',
  questSure: '{npc} muncul di salah satu daripada aras {floors}, sekali dalam satu permainan.',
  questMostly:
    '{npc} muncul di paling banyak satu daripada aras {floors}; peluang kemunculan dalam satu permainan ialah {chance}.',
  noSpawn:
    'Aras ini tidak meletakkan makanan dan item lain yang diperuntukkan untuk aras biasa. Apa-apa daripadanya yang sepatutnya ada di aras ini hilang.',
  floorsMostly: 'Jauh lebih kerap di aras {floors}: {chance}.',
  goods:
    'Barang jualan dan harganya disenaraikan di bawah setiap aras yang mempunyai kedai: {floors}.',
  dewVial: '{item}: tepat satu dalam setiap permainan, di salah satu daripada aras {floors}.',
  bossExit: 'Pintu keluar berkunci; bos menjatuhkan {key} yang membukanya.',
  priceHead: 'Harga (belum / sudah dikenal pasti)',
  mustHave:
    'Bilik stor, bilik lubang, bilik perangkap dan kolam mungkin menyimpan benda yang mesti diletakkan di aras itu (kunci, makanan, Posyen Kekuatan, Skrol Naik Taraf dan sebagainya); perpustakaan hanya menyimpan skrolnya, makmal hanya posyennya.',
  shopPeople: 'Di dalam: {keeper}; di aras {depth}, {imp}.',
  gardenShadows:
    'Selagi tiada musuh dalam pandangan, berdiri dalam cahaya memberi anda kesan {shadows}.',
  rulesTitle: 'Peraturan untuk semuanya',
  floorsColumn: 'Aras',
  regionColumn: 'Wilayah',
  totalsNote:
    'Purata bilangan Skrol Sihir yang dijana di setiap wilayah, daripada permainan yang disampel.',
  startNote:
    'Bilangan raksasa ialah jumlah yang ada apabila anda tiba, tidak termasuk yang di bilik khas. Yang dibunuh diganti sedikit demi sedikit.',
  variantNames: 'Varian nadir: {names}',
  trapFloors: 'Aras: {floors}.',
  summonOne: '{count} ({chance})',
  rule: {
    locked: 'Pintu terkunci dibuka dengan {key} yang ditemui di aras yang sama.',
    door: 'Peluang pintu tersembunyi: tiada di aras {first}, meningkat daripada {early} kepada {last} di aras {rising}, {later} mulai aras {fixed}. Kedai di aras {depth} tidak pernah mempunyai pintu tersembunyi.',
    barricade: 'Sekatan dan rak buku boleh dibakar: {item} diletakkan di aras yang sama.',
  },
  usualFloors:
    'Kecuali jika sesuatu bilik menyatakan sebaliknya, ia boleh muncul di aras {floors}.',
  floorsUsual:
    'Peluang di setiap aras {chance}; peluang muncul sekurang-kurangnya sekali dalam satu permainan: {game}.',
  quantity: 'Bilangan',
  from: {
    fireTrap: 'Perangkap api',
    paralyticTrap: 'Perangkap gas kelumpuhan',
    fire: 'Api',
    paralyticGas: 'Gas kelumpuhan',
    confusionGas: 'Gas kekeliruan',
    freezing: 'Pembekuan',
    web: 'Sawang',
    regrowth: 'Tumbuhan yang tumbuh semula',
    foliage: 'Cahaya taman',
    sacrificialFire: 'Api korban',
    poisonTrap: 'Perangkap damak beracun',
    grippingTrap: 'Perangkap sepit',
    chasm: 'Jatuh ke dalam jurang',
    highGrass: 'Memijak lalang',
    wardenOnly: 'Pelindung sahaja',
    transmutationWell: 'Perigi Transmutasi',
  },
} satisfies WikiTranslation<typeof en>;
