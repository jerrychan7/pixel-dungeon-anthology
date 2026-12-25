import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoiler: 'Halaman ini menunjukkan cara setiap bos bertarung, angkanya dan barang jatuhannya.',
  generalRules: 'Peraturan am',
  resistNote:
    'Tahan: kecederaan daripada sumber itu ialah jumlah rawak antara sifar dengan nilai penuh. Kebal: tiada kesan langsung.',
  bossHitNote:
    'Peluang mengena di halaman ini dikira dengan satria yang tahapnya sama dengan nombor aras, tanpa memakai apa-apa.',
  wipeNote: 'Skrol Pemusnahan tidak membunuh kelima-lima bos atau kedua-dua tinju.',
  resists: 'Tahan terhadap',
  immune: 'Kebal terhadap',
  toxicGas: 'gas toksik',
  sleep: 'tidur ajaib',
  special: 'Kelakuan',
  quest: 'Misi',
  reward: 'Ganjaran',
  oneOf: 'Salah satu daripada',
  army: 'Orang kerdil hidup semula',
  fistsAlive: 'Tinju yang hidup',
  damageTaken: 'Kecederaan diterima',
  lifeDamage: 'Aras tempat pot pecah',
  onHit: 'apabila serangannya mengena',
  rockCondition: 'setiap kali ia bergerak, jika anda berdiri di sebelahnya',
  tomeCondition:
    'Tidak dijatuhkan jika kelas ini sudah mempunyai lencana kepakaran dan anda belum memilih subkelas: dalam keadaan itu anda memulakan permainan dengan buku ini.',
  thornsCondition: 'sentiasa +{level}',
  ghostWeaponCondition: 'jika anda memilih senjata',
  ghostArmorCondition: 'jika anda memilih zirah',
  wandCondition: 'salah satu daripada dua tongkat sakti yang ditawarkan; anda ambil satu',
  pickaxeCondition: 'dipinjamkan untuk misi dan diambil semula',
  gooArena: 'Sebaik sahaja ia bergerak, tangga naik dibanjiri air sehingga ia mati.',
  gooWater: 'Semasa berdiri di dalam air, ia memulihkan {healing} mata hayat setiap giliran.',
  gooOoze: 'Pukulannya mempunyai peluang {chance} untuk mengenakan kesan {effect} pada anda.',
  gooPump:
    'Ketika ia boleh menyerang, ada peluang {chance} untuk ia mengepam dirinya selama {turns} giliran, bukannya menyerang.',
  gooBlow:
    'Serangan selepas mengepam diri memberikan {damage} mata kecederaan. Jika anda di sebelahnya, peluang mengena ialah {adjacent}; jika anda satu petak lebih jauh, ia melompat ke arah anda dengan peluang mengena {leap}.',
  gooCancel: 'Jika anda keluar daripada jangkauannya, pengepaman diri itu terbatal.',
  tenguArena: 'Ia muncul apabila anda masuk ke biliknya; pintu kekal terkunci sehingga ia mati.',
  tenguRange: 'Ia boleh melontar dari sebarang jarak jika garisannya tidak terhalang.',
  tenguJump:
    'Apabila ia nampak sasarannya tetapi tidak dapat menyerangnya, ia berteleportasi, bukannya berjalan. Mulai serangan ke-{n}, jika anda di sebelahnya, ia berteleportasi pergi, bukannya menyerang, lalu mula mengira semula.',
  tenguTraps:
    'Setiap teleportasi boleh mengubah beberapa perangkap tidak aktif menjadi perangkap damak beracun yang kelihatan. Lingkaran petak di sepanjang dinding tidak pernah berubah.',
  dmArena:
    'Ia muncul apabila anda meninggalkan bilik permulaan, dan jalan balik ditutup sehingga ia mati.',
  dmGas: 'Ia melepaskan gas toksik di tempat ia berdiri, dan kebal terhadap gas itu.',
  dmRocks:
    'Setiap kali melangkah, ia menggegarkan batu sehingga jatuh ke salah satu petak di sekelilingnya. Sesuatu petak terkena dengan peluang {chance}; sesiapa di situ lumpuh selama {turns} giliran.',
  dmStay: 'Semasa ia berada di sebelah anda, ia tidak berjalan.',
  dmRepair:
    'Apabila memijak perangkap tidak aktif, ia membaiki dirinya sebanyak jumlah rawak, kurang daripada hayat yang hilang.',
  kingArena:
    'Dia muncul apabila anda meninggalkan bilik permulaan; pintu kekal terkunci sehingga dia mati.',
  kingSummon:
    'Selagi orang kerdil hidup semulanya kurang daripada had, dia berjalan ke kekaki dan menyeru mereka, bukannya menyerang. Dia bertukar-tukar antara dua kekaki itu.',
  kingBlock:
    'Dia tidak boleh menyeru semasa sesiapa lain berdiri di atas kekaki yang mahu ditujunya. Tetapi jika dia menyerang lawan yang berdiri di atasnya, dia beralih ke kekaki yang satu lagi, dan boleh menyeru di situ jika kekaki itu kosong.',
  kingArmy: 'Semakin rendah hayatnya, semakin ramai orang kerdil hidup semula yang dikekalkannya:',
  kingAfter: 'Pengikutnya kekal selepas dia mati.',
  undeadStun:
    'Pukulannya mempunyai peluang {chance} untuk melumpuhkan anda selama {turns} giliran.',
  yogArena:
    'Ia muncul bersama dua tinjunya apabila anda melangkah keluar dari tangga; tangga naik lenyap sehingga ia mati.',
  yogStill:
    'Ia tidak bergerak atau menyerang. Apabila ia cedera, tinju datang kepadanya. Membunuhnya turut membunuh tinju itu.',
  yogShare: 'Tinju melindunginya:',
  yogReload:
    'Pepijat yang dikekalkan daripada versi asal: bilangan tinju tidak dikosongkan apabila permainan dimuatkan. Jika anda keluar ke menu utama di tengah pertarungan lalu memuatkan permainan semula tanpa menutup dan membuka semula permainan, Yog menerima {reloaded} daripada kecederaan; selepas kedua-dua tinju mati, ia masih menerima {after}, sehingga permainan ditutup dan dibuka semula.',
  yogAssassin:
    'Kecederaan tambahan {assassin} pada serangan mengejut berkesan terhadapnya (lihat {page}).',
  yogLarva:
    'Setiap pukulan jarak dekat atau lontaran yang mengenainya memunculkan {larva} di sebelahnya, jika ada ruang.',
  fistWater:
    'Semasa berdiri di dalam air, ia memulihkan {healing} mata hayat setiap giliran, walaupun melebihi hayat maksimumnya.',
  fistFire: 'Ia membuat petak di sekelilingnya sentiasa terbakar.',
  fistRanged:
    'Ia juga menyerang dari jauh jika garisannya tidak terhalang, dengan peluang mengena {chance}. Serangan itu mengambil masa dua kali ganda.',
  larvaBorn: 'Lahir daripada {yog} apabila serangan jarak dekat atau lontaran mengenainya.',
  noArmorReduce: 'Zirah tidak mengurangkan kecederaan serangan jarak jauh itu.',
  floorsOnce:
    'Paling banyak sekali setiap permainan, di salah satu aras ini ({chance} setiap satu): ',
  ghostKinds:
    'Salah satu daripada tiga permintaan, {chance} setiap satu. Hanya bunuhan di aras hantu sedih dikira.',
  ghostRose:
    '{item}: bunuh tikus, gnoll atau ketam sehingga salah satu menjatuhkannya. Bunuhan pertama mempunyai peluang {chance}, dan paling banyak {max} bunuhan diperlukan.',
  ghostRat:
    '{item}: selepas anda menerima, bunuhan seperti itu yang seterusnya memunculkan {rat} yang membawanya.',
  ghostCurse:
    'Atau hantu sedih meminta dibebaskan: jika anda bersetuju, ia bertukar menjadi {curse}. Kalahkannya, kemudian bercakap dengan hantu sedih.',
  ghostReward:
    'Pilih senjata atau zirah. Kedua-duanya ditetapkan apabila hantu sedih muncul, dan diberikan dalam keadaan sudah dikenal pasti.',
  ghostEnchant:
    'Senjata itu disihir dengan peluang kira-kira {weapon}, zirah itu berglif dengan peluang {armor}.',
  ghostNoArmor:
    'Dengan cabaran “{challenge}”, zirah yang ditawarkan ialah zirah kain yang merosot.',
  ghostLevels: 'Tahap naik taraf, peluang yang sama untuk senjata dan zirah:',
  ghostOdds:
    'Item yang ditawarkan bergantung pada bilangan {potion} yang sudah dijana dalam permainan ketika itu: semakin banyak, semakin besar peluang kelengkapan yang memerlukan lebih banyak kekuatan. Peratusan daripada {runs} permainan yang dijana:',
  wmKinds:
    'Salah satu daripada tiga permintaan. Setiap satu mula-mula dicabut dengan peluang {chance}:',
  wmBerry: '{item}: tumbuhannya tumbuh di suatu tempat di aras itu.',
  wmDust: '{item}: dalam longgokan tulang di aras itu.',
  wmFish:
    '{item}: tersembunyi di dalam air. Jika aras itu mempunyai lebih daripada {limit} petak air, permintaan ini diganti dengan salah satu daripada dua yang lain.',
  wmShares: 'Dalam permainan yang dijana sepenuhnya, permintaan yang keluar ialah:',
  wmReward:
    'Bawa balik barang itu dan pilih salah satu daripada dua tongkat sakti: satu untuk menyerang atau satu untuk kegunaan lain. Anda tidak tahu yang mana sehingga anda memilih. Tongkat sakti itu sudah dikenal pasti.',
  wandLevels: 'Tahap naik taraf tongkat sakti:',
  wmBattle: 'Tongkat sakti serangan, salah satu daripada',
  wmOther: 'Tongkat sakti kegunaan lain, salah satu daripada',
  bsKinds:
    'Salah satu daripada dua kerja, {chance} setiap satu. Dia meminjamkan {pickaxe} kepada anda dan mengambilnya semula selepas itu.',
  bsGold:
    'Bawa {n} {item}, yang dilombong dengan beliung daripada urat emas di aras gua. Dia mengambil semua bijih yang anda bawa.',
  bsMine:
    'Melombong satu urat mengambil {turns} giliran (termasuk mengutip) dan menambah {hunger} pada kelaparan, kecuali jika anda sudah kebuluran (lihat {page}).',
  bsBlood:
    'Atau lumurkan darah pada beliung: pakai beliung itu dan berikan pukulan maut kepada {bat}.',
  bsReward:
    'Selepas kerja siap, sekali sahaja: tempa semula dua item daripada jenis yang sama, yang mengambil {turns} giliran. Item yang tahap naik tarafnya lebih tinggi (yang pertama, jika sama) naik satu tahap dan yang satu lagi dimusnahkan. Kedua-duanya mesti sudah dikenal pasti, tidak disumpah, tidak merosot dan boleh dinaik taraf.',
  impKinds:
    'Salah satu daripada dua kerja, {chance} setiap satu. Token hanya dijatuhkan selepas anda menerima kerja itu.',
  impGolems: 'Lawan golem: bawa {n} {item}. Setiap golem menjatuhkan satu.',
  impMonks: 'Lawan sami: bawa {n} {item}. Setiap sami menjatuhkan satu.',
  impTake:
    'Dia hanya mengambil {n} token. Selebihnya kekal dalam beg galas anda dan boleh dijual dengan harga {price} emas setiap satu.',
  impReward:
    'Cincin yang disumpah, sudah dikenal pasti. Salah satu daripada ini, {chance} setiap satu:',
  ringLevels: 'Tahap naik taraf cincin:',
  impShop: 'Barang jualannya disenaraikan di {shop}.',
  shopLink: 'halaman aras',
  shopFloors:
    'Barang yang dijual dan harganya disenaraikan di halaman setiap aras. Kedai terdapat di aras: ',
  shopBuy:
    'Sesetengah harga bergantung pada sama ada anda sudah mengenali posyen atau skrol itu. Memakai {ring} mengurangkan harga kedai menjadi separuh.',
  shopChallenge:
    'Apabila cabaran tertentu dihidupkan, barang ini bertukar menjadi longgokan emas di rak. Harganya {price} emas, jadi anda boleh mengambilnya sahaja:',
  shopSell:
    'Anda boleh menjual kepada mana-mana pekedai. Bayaran yang diterima tidak berubah mengikut kedalaman. Barang yang tiada nilai tidak boleh dijual.',
  shopFlee:
    'Menyerangnya atau mengenakan apa-apa kesan padanya membuatnya pergi, dan semua barang jualan lenyap.',
  shopWipe: '{scroll} menyingkirkannya dan barang jualannya boleh diambil percuma.',
  ratWhere:
    'Tidur di bilik tersembunyi di aras {floor}, di sebelah bilik yang ada pintu keluar. Dia ada di situ dalam {chance} daripada {runs} permainan yang dijana.',
  ratTalk: 'Bercakap dengannya akan membangunkannya. Dia tidak boleh dicederakan.',
  ratChests:
    'Bilik itu mempunyai beberapa peti: setiap peti berisi emas ({min} hingga {max}) dengan peluang {gold}, senjata dengan peluang {weapon}, zirah dengan peluang {armor}. Salah satu peti itu ialah {mimic}.',
  beeFrom: 'Keluar daripada {pot} yang dipecahkan.',
  beeAct:
    'Ia menyerang raksasa yang dapat dilihatnya sendiri (ia melihat sejauh {view} petak, tidak kira apa yang anda lihat), dan raksasa yang terkena serangannya akan menyerangnya pula. Ia kehilangan {n} mata hayat setiap kali bertindak.',
  swap: 'Jika anda berjalan ke arahnya, anda bertukar tempat dengannya.',
  beeStats:
    'Keupayaannya ditentukan oleh aras tempat pot dipecahkan: setiap aras lebih dalam menambah {step} mata hayat, dan kecederaannya bertambah mengikut hayat.',
  mirrorFrom: 'Dihasilkan oleh {scroll} (paling banyak {n}, jika ada ruang) atau {glyph}.',
  mirrorCopy:
    'Ketepatan dan kecederaannya disalin daripada anda ketika ia muncul; setiap serangan memberikan kecederaan yang sama itu.',
  mirrorFrail:
    'Hayatnya {health} mata, setiap serangan ke atasnya mengena, dan ia lenyap selepas satu pukulannya mengena.',
  bsRoom:
    'Dia memerlukan bilik biasa yang cukup besar; jika sesuatu aras tidak mempunyai bilik begitu, dia masih boleh muncul di aras yang kemudian dalam senarai ini.',
  beeImmune: 'Kebal terhadap kesan {poison}.',
  mirrorImmune: 'Kebal terhadap gas toksik dan kesan {burning}.',
  charactersWipe: '{scroll} menyingkirkan setiap watak ini yang berada di aras anda.',
} satisfies WikiTranslation<typeof en>;
