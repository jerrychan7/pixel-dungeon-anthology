import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  respawnPointer:
    'Monster yang kamu bunuh perlahan digantikan, lebih cepat di malam hari. Lihat {page}.',
  introHit:
    'Peluang kena dihitung dengan pejuang tanpa perlengkapan yang levelnya sama dengan nomor lantai yang disebut. Monster yang belum menyadarimu tidak bisa menghindar.',
  introResist:
    'Sumber yang ditahan menimbulkan kerusakan acak, dari nol hingga kerusakan penuhnya. Monster yang kebal tidak menerima kerusakan dari sumber itu dan juga tidak terkena efek statusnya.',
  introLevel:
    'Level yang ditulis setelah pengalaman adalah level pahlawan tertinggi yang masih mendapatkannya. Saat level pahlawan lebih dari {n} level di atas itu, jatuhan biasa juga tidak muncul lagi.',
  monster: 'Monster',
  variantTag: 'Varian langka',
  rangedTag: 'Jarak jauh',
  byWeapon: 'Tergantung senjata',
  notSpawned:
    'Tidak termasuk monster yang biasa muncul di lantai. Setiap entri menjelaskan cara menemuinya.',
  hitAgainst:
    'Peluang kena dihitung dengan pejuang tanpa perlengkapan yang levelnya sama dengan lantai tempat monster itu mulai sering muncul. Setiap entri menyebut lantainya.',
  meleeDamage: 'Kerusakan jarak dekat',
  attackTime: 'Giliran per serangan',
  speed: 'Kecepatan gerak',
  speedValue: '{n}× pahlawan',
  flying: 'Terbang',
  yes: 'Ya',
  resists: 'Tahan terhadap',
  immune: 'Kebal terhadap',
  experienceValue: '{n}, hingga level pahlawan {level}',
  none: 'Tidak ada',
  byDepth: 'Per lantai',
  weapon: 'Senjata',
  accuracy: 'Akurasi',
  anyScroll: 'Gulungan acak',
  anyPotion: 'Ramuan acak',
  anyWeapon: 'Senjata acak',
  gold: '{n} emas',
  variant:
    'Varian langka dari {base}. Ia hanya muncul di antara monster yang datang setelah lantai dimasuki: setiap {base} yang akan datang berpeluang {chance} digantikan olehnya.',
  hasVariant: 'Varian langka: {variant}.',
  bleed:
    'Setiap pukulan yang kena berpeluang {chance} menimbulkan efek {effect}, sekuat kerusakan pukulan itu.',
  steal:
    'Selama ia tidak membawa apa-apa, pukulannya mencuri barang yang tidak sedang kamu pakai, lalu ia kabur. Seluruh tumpukan diambil, atau satu tas beserta semua isinya. Barang curian dijatuhkan saat ia dibunuh.',
  fleeGold: 'Saat kabur, ia menjatuhkan {n} emas setiap kali terkena serangan senjata.',
  blind: 'Pencurian yang berhasil juga menimbulkan efek {effect} padamu selama {turns} giliran.',
  batHeal: 'Ia memulihkan HP sebanyak kerusakan yang ditimbulkannya, hingga HP-nya penuh.',
  enraged:
    'Saat HP-nya turun di bawah {health}, ia menjadi marah dan kerusakannya menjadi {damage}. Menjadi marah memakan satu gilirannya.',
  poison:
    'Setiap pukulan yang kena berpeluang {chance} menimbulkan efek {effect} selama {turns} giliran. Setelah itu ia mundur sambil meninggalkan sarang laba-laba di belakangnya, sampai efeknya berakhir atau ia terpojok.',
  burn: 'Setiap pukulan yang kena berpeluang {chance} menimbulkan efek {effect} paling lama {burn} giliran. Api bisa padam lebih cepat, makin sedikit HP-mu makin besar kemungkinannya, dan air memadamkannya.',
  frost: 'Jika dibekukan, ia menerima {damage} poin kerusakan.',
  disarm:
    'Setiap pukulan yang kena berpeluang {chance} menjatuhkan senjatamu ke tanah di kakimu. {knuckles} dan senjata terkutuk tetap di tanganmu.',
  paralyse:
    'Setiap pukulan yang kena berpeluang {chance} menimbulkan efek {effect} selama {turns} giliran.',
  charm:
    'Setiap pukulan yang kena berpeluang {chance} menimbulkan efek {effect} selama {turns} giliran. Sampai efek itu berakhir, kamu tidak bisa menyerang monster ini dari jarak dekat; senjata lempar dan tongkat tetap bisa dipakai.',
  blink:
    'Saat ia bisa melihat tujuannya dan jaraknya lebih dari {n} petak, ia berteleportasi ke sana, bukan berjalan. Ini tidak memakan waktu, jadi ia bisa langsung menyerang. Setelah itu ia harus berjalan {steps} langkah sebelum bisa berteleportasi lagi.',
  keepAway:
    'Ia tidak bisa menyerang petak di sebelahnya: ia menembak dari jauh dan mundur menjauhimu.',
  cripple:
    'Setiap pukulan yang kena berpeluang {chance} menimbulkan efek {effect} selama {turns} giliran.',
  splash:
    'Memukulnya dengan senjata memercikkan asam balik kepadamu, dengan kerusakan antara nol dan kerusakan penuh pukulanmu.',
  gas: 'Setiap pukulan senjata yang kena membuatnya mengeluarkan gas pelumpuh.',
  explosion:
    'Saat mati ia meledak dan menimbulkan {damage} poin kerusakan pada semua makhluk di sebelahnya, termasuk kamu. Zirah menyerap sebagian kerusakan itu.',
  split:
    'Pukulan senjata yang tidak membunuhnya dan tidak membuatnya hampir mati akan membelahnya menjadi dua, dengan sisa HP dibagi, jika ada petak kosong di sebelahnya. Efek {burning} dan {poison} ikut terbawa.',
  shamanZap:
    'Dari jauh ia menembakkan petir dengan {damage} poin kerusakan ({wet} jika kamu berada di air) yang tidak diserap zirah, {time} giliran per tembakan, peluang kena {hit}. Di sebelahmu ia tidak menembakkan petir dan hanya menyerang jarak dekat.',
  warlockZap:
    'Dari jauh ia menembakkan sambaran kegelapan dengan {damage} poin kerusakan yang tidak diserap zirah, {time} giliran per tembakan, peluang kena {hit}. Di sebelahmu ia hanya menyerang jarak dekat.',
  weaken:
    'Sambaran kegelapan yang kena berpeluang {chance} menimbulkan efek {effect} selama {turns} giliran.',
  gaze: 'Tatapan maut adalah satu-satunya serangannya: {damage} poin kerusakan yang tidak diserap zirah, {time} giliran per pemakaian, peluang kena {hit}. Sinarnya bisa mengenai semua makhluk di sepanjang garisnya, termasuk monster dan karakter lain.',
  curse:
    'Ia memulihkan {n} HP setiap kali bertindak: setiap giliran saat menyerang atau diam, tetapi hanya setiap {turns} giliran saat berjalan. Pukulannya mendorongmu mundur satu petak jika petak itu kosong. Saat ia mati, {ghost} muncul kembali di tempatnya.',
  mimicGold: 'Setiap pukulan yang kena berpeluang {chance} menjatuhkan {share} emasmu ke tanah.',
  statueHit:
    'Ia diam di tempat sampai menerima kerusakan, terkena efek {terror} atau {amok}, atau ditidurkan dengan {lullaby}. Kerusakan, kecepatan, dan akurasinya berasal dari senjata yang dipegangnya, yang ber-enchantment.',
  whereStatue: 'Berdiri di {room}.',
  wherePiranha: 'Hidup di air {room}, dan mati jika keluar dari air.',
  whereWraith:
    'Saat kamu membuka kuburan, satu muncul di setiap petak kosong di atas, di bawah, dan di samping kamu. Kerangka mayat yang menyimpan barang terkutuk memunculkan satu di tempatnya.',
  whereMimic:
    'Sebagian peti adalah mimik: peti biasa mulai lantai {from}, sebagian peti di {treasury} (bahkan di lantai {first}), dan satu peti di {ratKing} di lantai {king}. Ia menjatuhkan isi peti itu.',
  whereFetid:
    'Setelah kamu menerima misi dari {ghost} untuk mengambil {skull}, ia muncul saat kamu berikutnya membunuh {rat}, {gnoll}, atau {crab} di lantai itu.',
  whereCurse: 'Menggantikan {ghost} saat kamu setuju membantunya mengatasi kutukannya.',
  ifLevel: 'hingga level pahlawan {level}',
  ifSkeletonWeapon: 'hingga level pahlawan {level}',
  ifStatueWeapon: 'senjata yang dipegangnya',
  ifRose:
    'hanya selama misi {ghost} untuk mengambil {rose}; ini peluang pada pembunuhan pertama, yang terus naik sampai pasti',
  ifImp: 'hanya saat menjalankan misi dari {imp} untuk jenis monster ini',
  onHit: 'saat pukulan kena',
  source: {
    Electricity: 'petir (dari {wand}, {shock}, {potential}, dan {trap})',
    ToxicGas: 'gas beracun',
    Sleep: 'tidur karena sihir',
  },
  aboutFigures: 'Tentang angka-angka ini',
  introDuration: 'Durasi ditulis tanpa memperhitungkan {ring}, yang memperpendek sebagian durasi.',
  statueDrop: 'Ia menjatuhkan senjata yang dipegangnya (peluangnya ada di tabel di atas).',
  ifSkull: 'hanya selama misi {ghost} untuk mengambil {skull}, satu-satunya saat ia muncul',
  statueTable:
    'Tabel ini menunjukkan senjata tanpa peningkatan; dengan peluang {chance}, patung memegang senjata yang sudah ditingkatkan dan kerusakannya lebih besar. Angka dihitung dengan anggapan {count} {potion} sudah muncul sejauh ini.',
  betweenRows:
    'Hanya sebagian lantai yang dicantumkan; lantai lain mirip dengan baris di dekatnya. ',
  healthStep: 'HP bertambah {n} setiap lantai lebih dalam.',
  pieces: '{n} buah',
  enchantEffect: 'efek enchantment pada {name}',
  hitRow: 'Peluang kena',
  hitValue: 'lantai {depth}: peluangnya mengenaimu {hitsYou}; peluangmu mengenainya {youHit}',
  floors: 'Lantai',
  sameAsBase: 'Semua yang tidak dicantumkan di sini sama dengan {base}.',
  sameDrops: 'Jatuhannya sama dengan {base}.',
  skeletonWeapon:
    'Dari beberapa undian, yang diambil adalah senjata dengan peningkatan paling rendah, lebih sering yang syarat Kekuatannya mendekati Kekuatanmu. Angka dihitung dengan anggapan {count} {potion} sudah muncul sejauh ini.',
  splitChance: 'Peluang {potion} dari gerombolan yang sudah membelah {times} kali: {list}.',
} satisfies WikiTranslation<typeof en>;
