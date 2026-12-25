import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  weapon: 'Senjata',
  meleeTitle: 'Senjata jarak dekat',
  strengthTitle: 'Keperluan kekuatan',
  upgradeTitle: 'Naik taraf',
  wearTitle: 'Ketahanan',
  foundTitle: 'Temuan rawak',
  changeTitle: 'Mengubah senjata',
  thrownTitle: 'Senjata lontar',
  classTitle: 'Zirah kelas',
  missing: 'Kekurangan kekuatan',
  accuracy: 'Ketepatan',
  attackTime: 'Giliran setiap serangan',
  timeFactor: 'Masa serangan',
  dodge: 'Pengelakan',
  moveSpeed: 'Kelajuan pergerakan',
  spare: 'Lebihan kekuatan',
  extraDamage: 'Kecederaan tambahan setiap pukulan',
  upTo: 'paling banyak {n}',
  strengthNeed: 'Keperluan kekuatan',
  hits: 'Pukulan sebelum rosak',
  blocks: 'Kecederaan diserap setiap pukulan',
  blocksGlyph: 'Dengan glif',
  quantity: 'Jumlah setiap longgokan',
  each: 'Harga jual seunit',
  throwTime: 'Giliran setiap lontaran',
  onHit: 'Apabila mengena',
  getTitle: 'Cara mendapatkannya',
  sold: 'Kedai aras {depth}: {price} emas',
  randomFind: 'Boleh muncul sebagai senjata rawak di kurungan bawah tanah.',
  randomArmor: 'Boleh muncul sebagai zirah rawak di kurungan bawah tanah.',
  rooms: 'Bilik',
  source: 'Diperbuat daripada',
  madeCell: 'perlu {str}, serap {blocks}',
  weaponShort:
    'Senjata yang memerlukan lebih banyak kekuatan daripada yang anda ada lebih jarang mengena dan menyerang lebih perlahan.',
  weaponSpare:
    'Lebihan kekuatan menambah kecederaan rawak pada pukulan jarak dekat. Pemburu pula mendapatnya pada lontaran yang mengena, bukan pada pukulan jarak dekat.',
  thrownNeed:
    'Semasa melontar, satria memerlukan {warrior} mata kekuatan lebih daripada yang tertera untuk ketepatan penuh. Pemburu memerlukan {huntress} mata kurang untuk ketepatan dan {speed} mata kurang untuk kelajuan.',
  adjacent: 'Lontaran kepada musuh bersebelahan hanya mempunyai {factor} daripada ketepatan biasa.',
  thrownLoss:
    'Senjata lontar yang mengena habis digunakan. Yang tersasar jatuh ke lantai dan boleh diambil. Boomerang kembali dalam kedua-dua keadaan.',
  upgradeWeapon:
    'Setiap naik taraf senjata jarak dekat menurunkan keperluan kekuatannya sebanyak satu dan menaikkan kecederaannya. Senjata yang merosot memerlukan lebih banyak kekuatan dan memberikan kurang kecederaan.',
  upgradeArmorText:
    'Setiap naik taraf zirah menurunkan keperluan kekuatannya sebanyak satu dan membolehkannya menyerap lebih banyak.',
  wear: 'Hanya kelengkapan yang sudah dinaik taraf boleh haus. Item pada tahap sifar atau lebih rendah tidak pernah rosak. Setiap pukulan anda yang mengena dengan senjata yang dinaik taraf, dan setiap pukulan yang anda terima semasa memakai zirah yang dinaik taraf, menggunakan ketahanannya sekali. Sebaik sahaja anda tahu tahap sesuatu item, anda diberi amaran apabila ia hampir rosak dan apabila ia rosak; item yang tahapnya tidak diketahui tidak memberikan amaran langsung.',
  brokenEffect:
    'Item yang rosak berlawan seperti item tahap sifar. Keperluan kekuatannya kekal seperti sebelumnya, dan harga jualnya separuh.',
  identifyWeapon:
    'Tahap senjata yang belum dikenal pasti diketahui selepas {hits} pukulan yang mengena.',
  identifyArmor:
    'Tahap zirah yang belum dikenal pasti diketahui selepas anda dipukul {hits} kali semasa memakainya.',
  cursed:
    'Item yang disumpah tidak boleh ditanggalkan, dan harga jualnya separuh sebaik sahaja anda tahu ia disumpah.',
  enchantedPrice:
    'Harga jual senjata yang disihir atau zirah berglif ialah {factor} daripada harga yang tertera.',
  shopRule:
    'Harga jual ialah untuk item yang tidak disumpah. Semakin dalam kedainya, semakin mahal harga kedai.',
  stone:
    '{stone} mengimbangkan senjata ke salah satu arah: untuk kelajuan, serangan mengambil {time} daripada masa biasa; untuk ketepatan, ketepatannya menjadi {accuracy}.',
  rogueSpare:
    'Bagi pengembara, setiap mata lebihan kekuatan membantu pengelakan sebanyak {levels} kali peningkatan tahap.',
  armorShort:
    'Zirah yang memerlukan lebih banyak kekuatan daripada yang anda ada membuat anda lebih sukar mengelak dan bergerak lebih perlahan.',
  classMade:
    'Zirah kelas dibuat dengan menggunakan {kit}, yang dijatuhkan oleh {king}, pada mana-mana zirah. Ia mengekalkan keperluan kekuatan, penyerapan kecederaan dan glif zirah itu seperti keadaannya pada saat tersebut.',
  classFixed:
    'Selepas itu ia tidak boleh dinaik taraf, tidak pernah haus dan tidak mempunyai harga jual. Hanya kelas yang sepadan boleh memakainya.',
  incendiaryFire: 'Menyalakan api jika petak itu boleh terbakar.',
  bleedingFromDamage: 'Nilai pendarahan sama dengan kecederaan pukulan itu.',
  thrownHeld:
    'Hanya pemburu dan pengembara boleh memakai senjata lontar sebagai senjata di tangan. Jika digunakan dari jarak dekat, setiap pukulan yang mengena menghabiskan satu, kecuali boomerang.',
  foundWeapon:
    'Senjata jarak dekat yang dijana secara rawak mungkin sudah dinaik taraf atau merosot; yang merosot disumpah. Kira-kira {special} daripadanya disihir. Daripada dua calon rawak, permainan menyimpan yang keperluan kekuatannya lebih hampir dengan kekuatan yang sepatutnya anda miliki pada masa itu.',
  foundArmor:
    'Zirah yang dijana secara rawak mungkin sudah dinaik taraf atau merosot; yang merosot disumpah. Sebanyak {special} mempunyai glif. Daripada dua calon rawak, permainan menyimpan yang keperluan kekuatannya lebih hampir dengan kekuatan yang sepatutnya anda miliki pada masa itu.',
  ratKing:
    'Pengecualian: peti milik {king} membuat senjata dan zirah merosot lebih jauh tanpa menambah sumpahan. Tahapnya boleh serendah {lowest} dan tidak semestinya disumpah. Senjata lontar di situ diberi satu demi satu.',
  statueWeapon:
    'Senjata yang dijatuhkan oleh {statue} sentiasa disihir, tidak pernah disumpah dan tidak pernah merosot.',
  equipSpeed:
    'Menukar zirah mengambil masa lebih lama apabila pergerakan anda diperlahankan, contohnya oleh zirah yang terlalu berat.',
  equipTime:
    'Giliran yang diperlukan untuk memakai satu: {one}. Untuk menggantikan yang sedang dipakai dengannya: {swap}.',
  beforePick:
    'Peluang setiap tahap bagi satu calon rawak. Menyimpan satu daripada dua calon mengubah sedikit peluang sebenar.',
  repair:
    'Sebarang naik taraf memulihkan ketahanan sepenuhnya. Pada item yang rosak, {upgrade} hanya membaiki dan tidak menambah tahap.',
  repairEnchant:
    '{enchant} turut membaiki, tetapi menggantikan sihir atau glif itu dengan yang lain.',
  repairStone:
    '{stone} turut membaiki senjata, tetapi anda mesti memilih imbangan yang belum ada pada senjata itu.',
  repairTempering: '{tempering} memulihkan satu kali penggunaan pada setiap pukulan yang mengena.',
  repairAuto:
    '{autoRepair} memulihkan satu kali penggunaan setiap kali anda dipukul, dengan bayaran {gold} emas, semakin berat zirahnya semakin mahal. Jika emas tidak cukup, tiada apa-apa dibaiki.',
  beyondHits:
    'Di atas {top}, setiap tahap mengurangkan lagi {step} pukulan, sehingga menjadi {floor} mulai tahap {level}.',
  reforge:
    '{sword} tahap satu atau lebih tinggi boleh ditempa semula: ia habis digunakan dan senjata jarak dekat lain naik satu tahap, dengan sihir senjata itu dikekalkan.',
  smith:
    'Selepas anda menyelesaikan misi {smith}, dia boleh menggabungkan dua item yang sama jenis, sekali sahaja. Kedua-duanya mesti sudah dikenal pasti, tidak disumpah dan tidak merosot. Yang lebih tinggi tahapnya naik satu tahap dan yang satu lagi lenyap. Seperti mana-mana naik taraf, sihir atau glifnya mungkin hilang.',
  classWorn:
    'Keupayaan ini hanya berfungsi semasa zirah itu dipakai. Kecederaan yang diserapnya sudah ditetapkan ketika ia dibuat.',
  classNpc:
    'Keupayaan zirah turut mengenai makhluk yang bukan musuh. {shopkeeper} yang terkena melarikan diri, dan semua barang jualan lenyap.',
  healthCost:
    'Menggunakan keupayaan ini memakan satu pertiga daripada hayat semasa anda dan memerlukan sekurang-kurangnya {minimum} mata hayat.',
  warriorArmor:
    'Lompatan adiwira: melompat ke petak pilihan. Semua makhluk di sebelah tempat mendarat mendapat kesan {paralysis} selama {turns} giliran. {berserker} yang hayatnya tinggal {share}% atau kurang mendapat kesan {fury}.',
  mageArmor:
    'Tanah lebur: semua makhluk dalam pandangan mendapat kesan {burning}, serta kesan {roots} selama {turns} giliran.',
  rogueArmor:
    'Bom asap: melompat ke petak kosong dalam pandangan. Semua makhluk yang tadinya boleh anda lihat mendapat kesan {blindness} selama {turns} giliran, dan musuh kehilangan jejak anda.',
  huntressArmor:
    'Bilah spektrum: menyerang semua makhluk dalam pandangan dengan senjata di tangan anda, dalam masa satu serangan.',
  onEmptyCell: 'Dilontar ke petak kosong',
  lasts: 'Kesan {status}: {turns} giliran',
  bleeds: 'Kesan {status}, bermula sebesar kecederaan yang diberikan',
  furyCondition: 'Berserker sahaja, apabila hayat cukup rendah selepas lompatan.',
  starts: 'Item permulaan bagi',
  labelled: '{label}: {value}',
  rulesTitle: 'Peraturan umum',
  seeNotes: '{line} (lihat Peraturan umum)',
  soldSometimes: 'Kedai aras {depth}: {price} emas, ada dijual dengan peluang {chance}',
  beyondTable:
    'Jadual berhenti pada {top}. Setiap tahap di atasnya berubah sebanyak perbezaan antara dua baris terakhir.',
  losesEnchantment:
    'Menaik taraf senjata yang disihir boleh menghilangkan sihirnya; semakin tinggi tahapnya, semakin besar kemungkinannya. Peluangnya: {page}.',
  losesGlyph:
    'Menaik taraf zirah berglif boleh menghilangkan glifnya; semakin tinggi tahapnya, semakin besar kemungkinannya. Peluangnya: {page}.',
} satisfies WikiTranslation<typeof en>;
