import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoiler:
    'Halaman ini menunjukkan cara bertarung setiap bos, angkanya, dan apa yang dijatuhkannya.',
  generalRules: 'Aturan umum',
  resistNote:
    'Tahan: kerusakan dari sumber itu acak, antara nol dan nilai penuh. Kebal: tidak berefek sama sekali.',
  bossHitNote:
    'Peluang kena di halaman ini dihitung untuk pejuang yang levelnya sama dengan nomor lantai, tanpa perlengkapan apa pun.',
  wipeNote: 'Gulungan Pemusnahan tidak membunuh kelima bos dan kedua tinju.',
  resists: 'Tahan terhadap',
  immune: 'Kebal terhadap',
  toxicGas: 'gas beracun',
  sleep: 'tidur karena sihir',
  special: 'Perilaku',
  quest: 'Misi',
  reward: 'Hadiah',
  oneOf: 'Salah satu dari',
  army: 'Kurcaci mayat hidup',
  fistsAlive: 'Tinju yang masih hidup',
  damageTaken: 'Kerusakan yang diterimanya',
  lifeDamage: 'Lantai tempat pot dipecahkan',
  onHit: 'saat serangannya kena',
  rockCondition: 'setiap kali ia bergerak, jika kamu berdiri di sebelahnya',
  tomeCondition:
    'Tidak dijatuhkan jika kelas ini sudah punya lencana penguasaan dan kamu belum memilih subkelas: saat itu kamu memulai permainan dengan buku ini.',
  thornsCondition: 'selalu +{level}',
  ghostWeaponCondition: 'jika kamu memilih senjata',
  ghostArmorCondition: 'jika kamu memilih zirah',
  wandCondition: 'salah satu dari dua tongkat yang ditawarkan; kamu mengambil satu',
  pickaxeCondition: 'dipinjamkan untuk misi dan diambil kembali',
  gooArena: 'Begitu ia bergerak, tangga naik terendam air sampai ia mati.',
  gooWater: 'Saat berada di air, ia memulihkan {healing} HP setiap giliran.',
  gooOoze: 'Pukulannya berpeluang {chance} menimbulkan efek {effect} padamu.',
  gooPump:
    'Saat bisa menyerang, ada peluang {chance} ia tidak menyerang, tetapi memompa diri selama {turns} giliran.',
  gooBlow:
    'Serangan setelah memompa diri menimbulkan {damage} poin kerusakan. Jika ia di sebelahmu, peluang kenanya {adjacent}; dari satu petak lebih jauh ia melompat menyerang, dengan peluang kena {leap}.',
  gooCancel: 'Jika kamu keluar dari jangkauannya, pompaannya hilang.',
  tenguArena: 'Ia muncul saat kamu memasuki biliknya; pintu tetap terkunci sampai ia mati.',
  tenguRange: 'Ia melempar dari jarak berapa pun selama garisnya tidak terhalang.',
  tenguJump:
    'Saat bisa melihat sasarannya tetapi tidak bisa menyerangnya, ia berteleportasi, bukan berjalan. Mulai dari serangan ke-{n}, jika kamu di sebelahnya, ia berteleportasi menjauh, bukan menyerang, lalu mulai menghitung lagi.',
  tenguTraps:
    'Setiap teleportasi bisa mengubah beberapa jebakan yang tidak aktif menjadi jebakan anak panah beracun yang terlihat. Lingkaran petak di sepanjang tembok tidak pernah berubah.',
  dmArena:
    'Ia muncul saat kamu meninggalkan ruangan awal, dan jalan kembali tertutup sampai ia mati.',
  dmGas: 'Ia melepaskan gas beracun di tempatnya berdiri, dan kebal terhadapnya.',
  dmRocks:
    'Setiap langkahnya merontokkan batu ke salah satu petak di sekitarnya. Satu petak tertentu terkena dengan peluang {chance}; siapa pun di sana lumpuh selama {turns} giliran.',
  dmStay: 'Selama ia di sebelahmu, ia tidak berjalan.',
  dmRepair:
    'Saat menginjak jebakan yang tidak aktif, ia memperbaiki diri dengan jumlah acak, kurang dari HP yang hilang.',
  kingArena: 'Ia muncul saat kamu meninggalkan bilik awal; pintu tetap terkunci sampai ia mati.',
  kingSummon:
    'Selama kurcaci mayat hidupnya kurang dari jumlah yang diizinkan, ia berjalan ke alas dan memanggil, bukan menyerang. Ia bergantian memakai dua alas.',
  kingBlock:
    'Ia tidak bisa memanggil saat makhluk lain berdiri di alas yang ditujunya. Tetapi jika ia menyerang lawan yang berdiri di atasnya, ia beralih ke alas yang lain, dan bisa memanggil di sana jika alas itu kosong.',
  kingArmy: 'Makin sedikit HP-nya, makin banyak kurcaci mayat hidup yang dipertahankannya:',
  kingAfter: 'Anak buahnya tetap ada setelah ia mati.',
  undeadStun: 'Pukulannya berpeluang {chance} melumpuhkanmu selama {turns} giliran.',
  yogArena:
    'Ia muncul bersama kedua tinjunya begitu kamu turun dari tangga; tangga naik hilang sampai ia mati.',
  yogStill:
    'Ia tidak bergerak atau menyerang. Saat ia terluka, tinju-tinjunya mendatanginya. Membunuhnya juga membunuh tinju-tinjunya.',
  yogShare: 'Kedua tinju melindunginya:',
  yogReload:
    'Bug dari versi asli yang dipertahankan: jumlah tinju tidak dikosongkan saat game dimuat. Jika kamu keluar ke layar judul di tengah pertarungan lalu memuat lagi tanpa memulai ulang game, Yog menerima {reloaded} dari kerusakan; setelah kedua tinju mati ia masih menerima {after}, sampai game dimulai ulang.',
  yogAssassin:
    'Kerusakan tambahan {assassin} pada serangan mendadak berlaku padanya (lihat {page}).',
  yogLarva:
    'Setiap serangan jarak dekat atau lemparan yang kena padanya memunculkan {larva} di sebelahnya, jika ada tempat.',
  fistWater:
    'Saat berada di air, ia memulihkan {healing} HP setiap giliran, bahkan melebihi HP maksimumnya.',
  fistFire: 'Ia membuat petak di sekitarnya terus terbakar.',
  fistRanged:
    'Ia juga menyerang dari jauh jika garisnya tidak terhalang, dengan peluang kena {chance}. Serangan itu memakan waktu dua kali lebih lama.',
  larvaBorn: 'Lahir dari {yog} saat serangan jarak dekat atau lemparan mengenainya.',
  noArmorReduce: 'Zirah tidak mengurangi kerusakan serangan jarak jauh ini.',
  floorsOnce:
    'Paling banyak sekali per permainan, di salah satu lantai ini (masing-masing {chance}): ',
  ghostKinds:
    'Salah satu dari tiga permintaan, masing-masing {chance}. Hanya pembunuhan di lantai tempat hantu sedih berada yang dihitung.',
  ghostRose:
    '{item}: bunuh tikus, gnoll, atau kepiting sampai salah satunya menjatuhkannya. Pembunuhan pertama berpeluang {chance}, dan paling banyak perlu {max} pembunuhan.',
  ghostRat:
    '{item}: setelah kamu menerima, pembunuhan serupa berikutnya memunculkan {rat} yang membawanya.',
  ghostCurse:
    'Atau hantu sedih meminta dibebaskan: jika kamu setuju, ia berubah menjadi {curse}. Kalahkan, lalu bicaralah dengan hantu sedih.',
  ghostReward:
    'Pilih senjata atau zirah. Keduanya ditentukan saat hantu sedih muncul, dan diberikan sudah teridentifikasi.',
  ghostEnchant:
    'Senjatanya ber-enchantment dengan peluang sekitar {weapon}, zirahnya ber-glyph dengan peluang {armor}.',
  ghostNoArmor:
    'Dengan Tantangan “{challenge}”, zirah yang ditawarkan adalah zirah kain yang mutunya menurun.',
  ghostLevels: 'Level peningkatan, peluangnya sama untuk senjata dan zirah:',
  ghostOdds:
    'Barang mana yang muncul tergantung pada jumlah {potion} yang sudah dibuat game saat itu: makin banyak, makin besar peluang muncul perlengkapan dengan syarat Kekuatan lebih tinggi. Proporsi dari {runs} permainan simulasi:',
  wmKinds: 'Salah satu dari tiga permintaan. Pada undian pertama, peluang masing-masing {chance}:',
  wmBerry: '{item}: tanamannya tumbuh di suatu tempat di lantai itu.',
  wmDust: '{item}: ada di tumpukan tulang di lantai itu.',
  wmFish:
    '{item}: tersembunyi di air. Jika lantai itu punya lebih dari {limit} petak air, permintaan ini diganti dengan salah satu dari dua permintaan lain.',
  wmShares: 'Dalam simulasi permainan utuh, proporsi permintaan yang keluar:',
  wmReward:
    'Bawa barangnya kembali dan pilih satu dari dua tongkat: tongkat serang atau tongkat bantu. Kamu tidak tahu tongkat yang mana sebelum memilih. Tongkat itu sudah teridentifikasi.',
  wandLevels: 'Level peningkatan tongkat:',
  wmBattle: 'Tongkat serang, salah satu dari',
  wmOther: 'Tongkat bantu, salah satu dari',
  bsKinds:
    'Salah satu dari dua tugas, masing-masing {chance}. Ia meminjamimu {pickaxe} dan mengambilnya kembali sesudahnya.',
  bsGold:
    'Bawa {item} sebanyak {n}, yang ditambang dengan beliung dari urat bijih di lantai gua. Ia mengambil semua bijih yang kamu bawa.',
  bsMine:
    'Menambang satu urat bijih memakan {turns} giliran (termasuk memungut bijihnya) dan menambah rasa lapar sebesar {hunger}, kecuali jika kamu sudah kelaparan (lihat {page}).',
  bsBlood:
    'Atau lumuri beliung dengan darah: pakai beliung itu dan berikan pukulan pembunuh pada {bat}.',
  bsReward:
    'Setelah tugas selesai, satu kali saja: tempa ulang dua barang sejenis, yang memakan {turns} giliran. Barang dengan level peningkatan lebih tinggi (yang pertama jika sama) naik satu level dan yang lain hancur. Keduanya harus sudah teridentifikasi, tidak terkutuk, mutunya tidak menurun, dan bisa ditingkatkan.',
  impKinds:
    'Salah satu dari dua tugas, masing-masing {chance}. Token hanya jatuh setelah kamu menerima.',
  impGolems: 'Melawan golem: bawa {item} sebanyak {n}. Setiap golem menjatuhkan satu.',
  impMonks: 'Melawan biksu: bawa {item} sebanyak {n}. Setiap biksu menjatuhkan satu.',
  impTake:
    'Ia hanya mengambil {n} token. Sisanya tetap di tas punggungmu, dengan harga jual {price} emas per buah.',
  impReward:
    'Cincin terkutuk yang sudah teridentifikasi. Salah satu dari ini, masing-masing {chance}:',
  ringLevels: 'Level peningkatan cincin:',
  impShop: 'Barang dagangannya dicantumkan di {shop}.',
  shopLink: 'halaman lantainya',
  shopFloors:
    'Barang yang dijual beserta harganya dicantumkan di halaman tiap lantai. Toko ada di lantai: ',
  shopBuy:
    'Sebagian harga tergantung pada apakah kamu sudah mengenali ramuan atau gulungan itu. Memakai {ring} memotong harga toko jadi setengah.',
  shopChallenge:
    'Saat Tantangan tertentu aktif, barang-barang ini diubah menjadi tumpukan emas di rak. Harganya {price}, jadi kamu bisa langsung mengambilnya:',
  shopSell:
    'Kamu bisa menjual kepada penjaga toko mana pun. Harga jual tidak berubah menurut lantai. Barang tanpa nilai tidak bisa dijual.',
  shopFlee:
    'Menyerangnya atau memberinya efek apa pun membuatnya pergi, dan semua barang dagangan lenyap.',
  shopWipe: '{scroll} menyingkirkannya dan barang dagangannya bisa diambil gratis.',
  ratWhere:
    'Tidur di ruangan tersembunyi di lantai {floor}, di sebelah ruangan yang ada pintu keluarnya. Ruangan itu muncul pada {chance} dari {runs} permainan simulasi.',
  ratTalk: 'Mengajaknya bicara akan membangunkannya. Ia tidak bisa dilukai.',
  ratChests:
    'Ruangan itu berisi peti: tiap peti berisi emas ({min}–{max}) dengan peluang {gold}, senjata dengan peluang {weapon}, zirah dengan peluang {armor}. Salah satu peti adalah {mimic}.',
  beeFrom: 'Keluar dari {pot} yang dipecahkan.',
  beeAct:
    'Ia menyerang monster yang bisa dilihatnya sendiri (jarak pandangnya {view} petak, apa pun yang kamu lihat), dan monster yang dipukulnya berbalik melawannya. Ia kehilangan {n} HP setiap kali bertindak.',
  swap: 'Berjalan ke arahnya membuat kalian bertukar tempat.',
  beeStats:
    'Kekuatannya ditentukan oleh lantai tempat pot dipecahkan: setiap lantai lebih dalam menambah {step} HP, dan kerusakannya naik seiring HP-nya.',
  mirrorFrom: 'Dibuat oleh {scroll} (hingga {n}, jika ada tempat) atau {glyph}.',
  mirrorCopy:
    'Akurasi dan kerusakannya disalin darimu saat ia muncul; setiap serangan menimbulkan kerusakan yang sama.',
  mirrorFrail:
    'HP-nya {health}, setiap serangan terhadapnya pasti kena, dan ia menghilang setelah satu pukulannya kena.',
  bsRoom:
    'Ia butuh ruangan biasa yang cukup besar; jika suatu lantai tidak punya, ia masih bisa muncul di lantai berikutnya dalam daftar ini.',
  beeImmune: 'Kebal terhadap efek {poison}.',
  mirrorImmune: 'Kebal terhadap gas beracun dan efek {burning}.',
  charactersWipe: '{scroll} menghilangkan semua karakter ini yang ada di lantaimu.',
} satisfies WikiTranslation<typeof en>;
