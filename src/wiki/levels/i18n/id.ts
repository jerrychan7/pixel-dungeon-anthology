import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  statsNote:
    'Angka untuk ruangan dan seluruh permainan berasal dari {runs} permainan yang dibuat oleh program; peluang di satu lantai berarti peluang ada setidaknya satu. Yang dihitung adalah barang di ruangan, di tanah, dan di toko, tidak termasuk jatuhan monster, temuan di rumput tinggi, atau senjata yang dipegang patung tersihir.',
  region: {
    '5': 'Saluran pembuangan',
    '10': 'Penjara',
    '15': 'Gua',
    '20': 'Metropolis Kurcaci',
    '26': 'Aula Iblis',
  },
  bossFloor: 'Lantai bos: {boss}',
  shopFloor: 'Ada toko di lantai ini.',
  lastFloor: 'Lantai terakhir. Tidak ada monster.',
  monsters: 'Monster',
  startCount: 'Jumlah monster',
  variant: 'Monster pengganti berubah menjadi varian langkanya dengan peluang {chance}.',
  always: 'Selalu ada di lantai ini:',
  maybe: 'Dibagikan menurut aturan pembuatan lantai. Jatuhan acak dan toko tidak dihitung.',
  food: 'Setiap lantai biasa mendapat satu jatah makanan atau pastel (diganti emas dalam Tantangan “Sedang diet”); lantai bos tidak.',
  people: 'Karakter:',
  feeling: {
    CHASM: 'Lantai jurang',
    WATER: 'Lantai tergenang',
    GRASS: 'Lantai rimbun',
  },
  feelings:
    'Kecuali di lantai pertama dan lantai bos, tiap lantai punya peluang {chance} untuk masing-masing tata letak khusus berikut (tata letak jurang tidak pernah muncul tepat sebelum lantai bos; di lantai {depth} hanya tata letak jurang yang berpengaruh):',
  view: 'Jarak pandang',
  viewCells: '{n} petak',
  sale: 'Dijual',
  item: 'Barang',
  saleRandom:
    'Ada juga ramuan acak ×{potions} dan gulungan acak ×{scrolls}. Jika belum diidentifikasi: ramuan {potion}, gulungan {scroll}. Setelah diidentifikasi, harganya bergantung pada jenisnya: ramuan {potionKnown}, gulungan {scrollKnown}.',
  traps: 'Jebakan dan medan',
  trapsIntro:
    'Sebagian besar jebakan awalnya tersembunyi. Jebakan hanya bekerja sekali. Makhluk yang melayang tidak memicu jebakan, dan monster tidak memicu jebakan yang masih tersembunyi. Barang yang dilempar ke jebakan akan memicunya.',
  trap: {
    ToxicTrap:
      'Mengeluarkan gas beracun yang menyebar dan setiap giliran melukai semua makhluk tidak kebal yang berada di dalamnya. Kerusakannya bertambah sesuai HP maksimum dan lantai. Pintu tertutup menahan gas ini.',
    FireTrap: 'Menyalakan api. Siapa pun di dalamnya terbakar paling lama {turns} giliran.',
    ParalyticTrap:
      'Mengeluarkan gas pelumpuh. Makhluk tidak kebal yang berada di dalamnya menjadi lumpuh; setiap giliran di dalam gas memperbarui durasinya menjadi {turns} giliran.',
    PoisonTrap: 'Meracuni siapa pun yang menginjaknya.',
    AlarmTrap:
      'Membangunkan monster di lantai ini dan menarik mereka ke jebakan. Patung tersihir tetap diam.',
    LightningTrap:
      'Mengurangi {share} dari HP-mu saat ini. Setiap tongkatmu yang belum penuh mendapat satu muatan.',
    GrippingTrap:
      'Menimbulkan efek Berdarah, serta efek Pincang selama {turns} giliran. Zirah mengurangi perdarahannya.',
    SummoningTrap:
      'Memanggil monster di sekitar jebakan: {counts}. Tidak berpengaruh di lantai bos.',
  },
  gasNote:
    'Menurut lantai: kerusakan gas beracun per giliran (untuk Pejuang yang levelnya sama dengan nomor lantai), lama keracunan dalam giliran, dan kekuatan perdarahan tanpa zirah.',
  chasm:
    'Pahlawan yang jatuh mendarat di lantai berikutnya, kehilangan {share} dari HP maksimum, dan menjadi pincang. Monster yang jatuh hilang begitu saja.',
  highGrass:
    'Berubah menjadi rumput saat ada yang berjalan di atasnya atau ada barang yang jatuh di atasnya. Peluang muncul benih: {seed}; tetesan embun: {dew}. {ring} menaikkan keduanya. Jika level cincinnya negatif, keduanya tidak muncul, begitu juga dalam Tantangan “Tanah gersang”. Penjaga juga mendapat efek Kulit kayu di sini.',
  roomsNote:
    'Ini ruangan-ruangan khusus. Satu lantai bisa punya beberapa; tiap jenis muncul paling banyak sekali di satu lantai.',
  room: {
    SHOP: 'Penjaga toko menjual barang yang digelar di tanah dan membeli barang-barangmu.',
    BLACKSMITH:
      'Bengkel pandai besi yang dikelilingi jebakan api, dengan senjata atau zirah tergeletak di sekitarnya.',
    TREASURY:
      'Emas di sekeliling patung. Dengan peluang {chest}, emas di ruang harta ada di dalam peti, dan saat itu salah satu petinya pasti mimik.',
    ARMORY: 'Berisi senjata, zirah, atau bom.',
    LIBRARY: 'Berisi rak buku, patung, dan gulungan.',
    LABORATORY: 'Berisi panci peracik dan ramuan.',
    VAULT:
      'Berisi tongkat atau cincin. Bisa di atas alas, di dalam peti terkunci, atau berupa pilihan satu dari dua peti kristal: masing-masing {each}.',
    TRAPS:
      'Di antara kamu dan hadiahnya ada jebakan gas beracun ({toxic}), jebakan gas pelumpuh ({paralytic}), atau jurang ({chasm}); di lantai sebelum bos, jurang diganti jebakan pemanggil. Hadiahnya ada di dalam peti dengan peluang {chest}.',
    STORAGE: 'Berisi berbagai perbekalan.',
    MAGIC_WELL: 'Sumur berisi salah satu dari tiga air ajaib. Hanya bekerja sekali.',
    GARDEN:
      'Rumput tinggi. Dengan peluang {jar}, taman berisi {honeypot}; taman lainnya ditanami {sungrass}.',
    CRYPT: 'Kuburan berisi zirah. Membukanya melepaskan satu {wraith} atau beberapa.',
    STATUE:
      'Deretan patung dan satu patung tersihir yang menjaga senjatanya. Bunuh patung itu untuk mendapatkan senjatanya.',
    POOL: 'Ruangan tergenang air dengan piranha, serta hadiah di atas alas di ujung seberang. Hadiahnya ada di dalam peti dengan peluang {chest}.',
    RAT_KING: 'Timbunan peti milik raja tikus. Salah satunya mimik.',
    WEAK_FLOOR:
      'Kira-kira setengahnya jurang. Melompat atau jatuh di sini biasanya membawamu ke dasar lubang di lantai berikutnya.',
    PIT: 'Tempatmu mendarat setelah jatuh menembus lantai rapuh. Kerangka mayat di sini menyimpan kunci dan beberapa barang jarahan; jika ada yang terkutuk di antaranya, satu hantu keluar.',
    ALTAR:
      'Api persembahan di atas panggung yang dikelilingi jurang (rumput tinggi di lantai sebelum bos). Makhluk yang melangkah ke dalam api akan ditandai; mati saat masih ditandai dihitung sebagai persembahan. Jika persembahannya cukup, ada hadiah.',
  },
  door: {
    LOCKED: 'Pintu terkunci.',
    BARRICADE: 'Pintu terhalang barikade atau rak buku.',
    HIDDEN: 'Pintu tersembunyi; pakai Cari untuk menemukannya.',
    PLAIN: 'Pintu biasa, mungkin tersembunyi.',
    OPEN: 'Pintu biasa, tidak pernah tersembunyi.',
    ALTAR:
      'Ada pintu hanya jika di sebelahnya ada ruangan biasa ({chance}); pintunya mungkin tersembunyi.',
    PIT: 'Terkunci dari luar. {key} ada di kerangka mayat di dalam, agar orang yang jatuh ke sini bisa keluar.',
  },
  provided: 'Lantai ini juga punya {item}.',
  vaultKey: 'Untuk membuka petinya kamu juga butuh {key}, yang ada di lantai ini.',
  floorsSeen:
    'Lantai {floors}, masing-masing {chance}; muncul setidaknya sekali dalam satu permainan: {game}.',
  contents: 'Isi',
  kindColumn: 'Jenis',
  inRoom: 'Peluang ada di ruangan',
  kind: {
    weapons: 'Senjata',
    armor: 'Zirah',
    potions: 'Ramuan',
    scrolls: 'Gulungan',
    wands: 'Tongkat',
    rings: 'Cincin',
    food: 'Makanan',
  },
  piles: 'Tumpukan barang: {count}.',
  creatures: 'Penghuni:',
  count: 'Jumlah: {count}.',
  containers: 'Wadah:',
  heap: {
    CHEST: 'Peti',
    MIMIC: 'Mimik',
    TOMB: 'Kuburan',
    SKELETON: 'Kerangka mayat',
    LOCKED_CHEST: 'Peti terkunci',
    CRYSTAL_CHEST: 'Peti kristal',
  },
  water: {
    health:
      'Jika diminum: HP penuh; efek Keracunan, Pincang, Melemah, dan Berdarah berakhir; kutukan pada barang yang dipakai dihapus; dan rasa lapar hilang. {vial} yang dimasukkan ke sumur akan terisi penuh.',
    awareness:
      'Jika diminum: senjata, zirah, dan cincin yang kamu pakai diidentifikasi, kamu jadi tahu barang bawaan mana yang terkutuk, rahasia di lantai ini terungkap, dan kamu bisa merasakan keberadaan barang selama {turns} giliran. Barang yang dimasukkan ke sumur akan diidentifikasi.',
    transmutation:
      'Jika diminum: pahlawanmu tersamar selama {turns} giliran. Barang yang dimasukkan ke sumur berubah menjadi barang lain yang sejenis: senjata, gulungan, ramuan, cincin, tongkat, atau benih. Peningkatannya tetap ada (tongkat tidak membawa level negatif).',
  },
  swapColumn: 'Dimasukkan',
  resultColumn: 'Didapat',
  swapNote:
    '{sword} dan senjata lempar tidak berubah. {upgrade} dan {enchant} saling bertukar; {strength} berubah menjadi {might}.',
  altarNeed: 'Pengalaman yang harus dipersembahkan',
  altarWorth:
    'Setiap monster yang dipersembahkan dihitung {times} kali pengalamannya. Jika levelmu sudah terlalu tinggi untuk mendapat pengalaman darinya, monster itu tidak dihitung. Tanda berlangsung {turns} giliran dan terus diperbarui selama yang ditandai berada di dalam api. Selama ada yang berdiri di dalam api, monster lain akan mendatanginya. Kematian pahlawan juga dihitung.',
  altarReward: 'Hadiah: {item}.',
  altarMark:
    'Kamu mendapat tanda dengan berdiri di dalam api. Pahlawan yang ditandai meneruskan tanda itu kepada apa pun yang ia kenai dengan serangan jarak dekat (termasuk tangan kosong) atau senjata lempar, tetapi tidak dengan menembakkan tongkat. Lihat {mark}.',
  altarAfter:
    'Setelah hadiah diberikan, api padam dan tidak menandai apa pun lagi. Tanda yang masih berjalan tetap berlaku: setiap monster bertanda yang mati dan masih memberimu pengalaman menghasilkan satu lagi {item}. Jika kamu memuat game tersimpan atau meninggalkan lantai ini setelah hadiah diberikan, gulungan berikutnya tidak lagi jatuh di sini, dan biasanya tidak bisa dijangkau.',
  respawnTitle: 'Monster baru dan malam',
  respawn:
    'Setiap {day} giliran dungeon memeriksa lantai: jika jumlah monsternya kurang dari batas, satu monster muncul lagi di ruangan biasa, di luar pandanganmu, lalu berkeliaran. Batasnya dipilih ulang pada setiap pemeriksaan dari rentang yang sama dengan jumlah monster lantai itu. Monster di ruangan khusus dan para karakter ikut dihitung.',
  respawnNone: 'Tidak ada monster baru yang muncul di lantai {floors}.',
  night:
    'Malam atau tidaknya ditentukan setiap kali kamu memasuki lantai, termasuk saat melanjutkan game tersimpan: dianggap malam jika jam perangkatmu belum pukul {hour} pagi, dan tetap begitu selama kamu di lantai itu. Di malam hari pemeriksaan terjadi setiap {night} giliran, kamu diperingatkan saat memasuki lantai tanpa bos, monster yang kamu bunuh juga dihitung untuk salah satu lencana, dan permukaan tempat kamu kembali ditampilkan dalam suasana malam.',
  respawnAmulet:
    'Setelah kamu memegang {amulet}, selang waktu malam berlaku pada jam berapa pun, dan monster baru menuju ke tempatmu.',
  torch: 'Obor yang menyala menaikkan jarak pandangmu menjadi setidaknya {cells} petak.',
  usualView:
    'Tanpa Tantangan “{challenge}”, jarak pandang di sebagian besar lantai adalah {cells} petak; lantai yang lebih pendek jarak pandangnya diberi keterangan.',
  questSure: '{npc} muncul di salah satu lantai {floors}, sekali dalam satu permainan.',
  questMostly:
    '{npc} muncul paling banyak di satu dari lantai {floors}; peluang ia ada dalam satu permainan {chance}.',
  noSpawn:
    'Lantai ini tidak menaruh makanan dan barang lain yang biasanya diberikan kepada lantai biasa. Jatah barang yang seharusnya muncul di sini hilang.',
  floorsMostly: 'Jauh lebih sering di lantai {floors}: {chance}.',
  goods: 'Barang dan harganya tercantum di bawah tiap lantai toko: {floors}.',
  dewVial: '{item}: tepat satu per permainan, di salah satu lantai {floors}.',
  bossExit: 'Pintu keluarnya terkunci; bos menjatuhkan {key} yang membukanya.',
  priceHead: 'Harga (belum / sudah diidentifikasi)',
  mustHave:
    'Gudang, dasar lubang, ruang jebakan, dan kolam mungkin berisi barang yang wajib ditaruh di lantai itu (kunci, makanan, Ramuan Kekuatan, Gulungan Peningkatan, dan sebagainya); perpustakaan hanya gulungannya, laboratorium hanya ramuannya.',
  shopPeople: 'Penghuni: {keeper}; di lantai {depth}, {imp}.',
  gardenShadows:
    'Saat tidak ada musuh yang terlihat, berdiri di dalam cahaya memberimu efek {shadows}.',
  rulesTitle: 'Aturan yang berlaku untuk semuanya',
  floorsColumn: 'Lantai',
  regionColumn: 'Wilayah',
  totalsNote:
    'Rata-rata jumlah Gulungan Enchantment yang dibuat di tiap wilayah, dari permainan sampel.',
  startNote:
    'Jumlah monster adalah banyaknya monster saat kamu tiba, tidak termasuk yang ada di ruangan khusus. Monster yang terbunuh lambat laun digantikan.',
  variantNames: 'Varian langka: {names}',
  trapFloors: 'Lantai: {floors}.',
  summonOne: '{count} ({chance})',
  rule: {
    locked: 'Pintu terkunci dibuka dengan {key} yang ada di lantai yang sama.',
    door: 'Peluang pintu tersembunyi: tidak ada di lantai {first}, {early} naik sampai {last} di lantai {rising}, dan {later} mulai lantai {fixed}. Toko di lantai {depth} tidak pernah berpintu tersembunyi.',
    barricade: 'Barikade dan rak buku bisa dibakar: {item} ditaruh di lantai yang sama.',
  },
  usualFloors:
    'Kecuali disebutkan lain pada ruangannya, ruangan khusus bisa muncul di lantai {floors}.',
  floorsUsual:
    'Peluang per lantai {chance}; muncul setidaknya sekali dalam satu permainan: {game}.',
  quantity: 'Jumlah',
  from: {
    fireTrap: 'Jebakan api',
    paralyticTrap: 'Jebakan gas pelumpuh',
    fire: 'Api',
    paralyticGas: 'Gas pelumpuh',
    confusionGas: 'Gas pembingung',
    freezing: 'Pembekuan',
    web: 'Sarang laba-laba',
    regrowth: 'Tumbuhan yang tumbuh kembali',
    foliage: 'Cahaya taman',
    sacrificialFire: 'Api persembahan',
    poisonTrap: 'Jebakan anak panah beracun',
    grippingTrap: 'Jebakan pengait',
    chasm: 'Jatuh ke jurang',
    highGrass: 'Menginjak rumput tinggi',
    wardenOnly: 'Hanya Penjaga',
    transmutationWell: 'Sumur Transmutasi',
  },
} satisfies WikiTranslation<typeof en>;
