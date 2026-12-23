// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Mob: {
    died: 'Anda terdengar sesuatu mati di kejauhan',
    description: 'Keterangan sebenar akan muncul sebentar lagi!',
    yell: '{name}: "{line}" ',
    exp: '{exp}EXP',
  },
  Sleeping: {
    status: 'Sedang tidur: {name}',
  },
  Wandering: {
    status: 'Sedang merayau: {name}',
  },
  Hunting: {
    status: 'Sedang memburu: {name}',
  },
  Fleeing: {
    status: 'Lari ketakutan: {name}',
  },
  Passive: {
    status: 'Kelihatan lembap dan tidak bermaya: {name}',
  },
  Acidic: {
    name: 'jengking berasid',
  },
  Albino: {
    name: 'tikus balar',
  },
  Bandit: {
    name: 'perompak gila',
  },
  Bat: {
    name: 'kelawar pontianak',
    defenseVerb: 'mengelak',
    desc: 'Penghuni kubah gua yang cergas dan gigih ini boleh menewaskan lawan yang jauh lebih besar dengan memulihkan hayatnya setiap kali serangannya kena.',
  },
  Brute: {
    name: 'gnoll ganas',
    desc: 'Gnoll ganas ialah gnoll yang paling besar, paling kuat dan paling lasak. Apabila cedera parah, mereka mengamuk dan memberikan kecederaan yang lebih teruk kepada musuh.',
    enraged: '{name} menjadi berang!',
    enragedStatus: 'berang',
  },
  Crab: {
    name: 'ketam pembentung',
    defenseVerb: 'menepis',
    desc: 'Ketam besar ini berada di puncak rantaian makanan dalam pembetungan. Ia sangat pantas dan kulit luarnya yang tebal mampu menahan pukulan kuat.',
  },
  CursePersonification: {
    name: 'jelmaan sumpahan',
    desc: 'Makhluk ini mirip hantu sedih, tetapi diselubungi kegelapan yang berpusar. Wajahnya membayangkan keputusasaan.',
  },
  DM300: {
    name: 'DM-300',
    desc: 'Mesin ini dicipta oleh orang kerdil beberapa abad yang lalu. Kemudian, orang kerdil mula menggantikan mesin dengan golem, elemental dan juga setan. Akhirnya hal itu membawa tamadun mereka ke arah kemerosotan. DM-300 dan mesin yang serupa biasanya digunakan untuk pembinaan dan perlombongan, dan dalam sesetengah keadaan untuk pertahanan bandar.',
    otherName: 'DM-350',
    repairs: 'DM-300 membaiki dirinya sendiri!',
    missionFailed: 'Misi gagal. Mematikan diri sendiri.',
    unauthorised: 'Kakitangan tanpa kebenaran dikesan.',
  },
  Elemental: {
    name: 'elemental api',
    desc: 'Elemental api yang merayau ialah hasil sampingan daripada penyeruan entiti yang lebih hebat. Sifatnya terlalu huru-hara untuk dikawal walaupun oleh ahli ilmu setan yang paling berkuasa.',
  },
  Eye: {
    name: 'mata jahat',
    desc: 'Salah satu nama lain setan ini ialah "bebola kebencian", kerana apabila ternampak musuh, ia menggunakan renungan mautnya secara membabi buta, sering kali tanpa mempedulikan sekutunya sehingga mereka turut tercedera.',
    deathgaze: 'Renungan maut {name} telah membunuh anda...',
  },
  FetidRat: {
    name: 'tikus kohong',
    defenseVerb: 'mengelak',
    desc: 'Tikus marsupial ini jauh lebih besar daripada tikus biasa. Ia diselubungi awan yang busuk.',
  },
  Gnoll: {
    name: 'peninjau gnoll',
    desc: 'Gnoll ialah makhluk separa manusia yang menyerupai dubuk. Mereka menetap di pembetungan dan kurungan bawah tanah, dan sesekali naik ke permukaan untuk merompak. Peninjau gnoll ialah ahli biasa dalam kumpulan mereka; mereka tidak sekuat gnoll ganas dan tidak sebijak pawang.',
  },
  Golem: {
    name: 'golem',
    defenseVerb: 'menahan',
    desc: 'Orang kerdil cuba menggabungkan pengetahuan mekanikal mereka dengan kuasa baharu yang ditemui, iaitu pengikatan elemental. Mereka menggunakan roh tanah sebagai "jiwa" bagi jasad mekanikal golem, yang dipercayai paling mudah dikawal. Namun begitu, kesilapan yang paling kecil dalam upacara itu boleh menyebabkan bencana.',
  },
  Goo: {
    name: 'Goo',
    desc: 'Tidak banyak yang diketahui tentang Goo. Besar kemungkinan ia bukan makhluk pun, tetapi gumpalan bahan daripada pembetungan yang telah memperoleh sedikit kehendak sendiri.',
    spawnName: 'anak Goo',
    pumping: 'Goo mengepam dirinya sendiri!',
    glurp: 'glurp... glurp...',
    glurpGlurp: 'GLURP-GLURP!',
  },
  King: {
    name: 'Raja Orang Kerdil',
    defenseVerb: 'menepis',
    desc: 'Raja terakhir orang kerdil terkenal dengan pemahamannya yang mendalam tentang proses hidup dan mati. Dia memujuk ahli istananya menyertai satu upacara yang sepatutnya memberi mereka keremajaan abadi. Akhirnya hanya dia seorang yang memperolehnya - berserta bonus sepasukan mayat hidup.',
    otherName: 'Raja Orang Kerdil mayat hidup',
    cannotKill: 'Kamu tidak boleh membunuh aku, {hero}... Aku... abadi...',
    arise: 'Bangun, hamba!',
    howDare: 'Berani kau!',
  },
  Undead: {
    name: 'orang kerdil hidup semula',
    defenseVerb: 'menahan',
    desc: 'Orang kerdil hidup semula ini, yang dibangkitkan atas kehendak Raja Orang Kerdil, dahulunya ahli istananya. Mereka kelihatan seperti rangka dengan janggut dan misai yang amat lebat.',
  },
  Mimic: {
    name: 'mimik',
    desc: 'Mimik ialah makhluk ajaib yang boleh menyerupai apa sahaja rupa yang dikehendakinya. Dalam kurungan bawah tanah ia hampir selalu memilih rupa peti harta karun, kerana ia tahu cara mengumpan pengembara.',
  },
  Monk: {
    name: 'sami orang kerdil',
    defenseVerb: 'menepis',
    desc: 'Sami ini merupakan si fanatik, yang tegar melindungi rahsia bandar mereka dari semua makhluk lain. Mereka tidak memakai zirah atau menggunakan senjata, hanya bersandarkan seni pertempuran tanpa senjata.',
    disarm: '{name} telah menepis jatuh {weapon} daripada tangan anda!',
  },
  Piranha: {
    name: 'pirana gergasi',
    desc: 'Ikan pemakan daging ini bukan penghuni asli kolam bawah tanah. Ia dibiak khusus untuk melindungi bilik harta yang dibanjiri air.',
  },
  Rat: {
    name: 'tikus marsupial',
    desc: 'Tikus marsupial ialah penghuni pembetungan yang agresif tetapi agak lemah. Ia hanya berbahaya jika dalam kumpulan yang besar.',
  },
  Scorpio: {
    name: 'jengking',
    desc: 'Makhluk setan bersaiz besar yang mirip labah-labah ini sedaya upaya mengelakkan pertempuran jarak dekat, dan menembak duri bergerigi yang melumpuhkan kaki dari jarak jauh.',
  },
  Senior: {
    name: 'sami kanan',
  },
  Shaman: {
    name: 'pawang gnoll',
    desc: 'Gnoll yang paling bijak dapat menguasai sihir pawang. Pawang gnoll lebih utamakan mantera pertempuran berbanding kekuatan fizikal, tidak teragak-agak menggunakannya jika ada sesiapa yang cuba mempertikaikan kedudukan mereka di dalam kumpulan.',
    lightning: 'Panahan kilat {name} telah membunuh anda...',
  },
  Shielded: {
    name: 'gnoll ganas berperisai',
    defenseVerb: 'menahan',
  },
  Skeleton: {
    name: 'rangka',
    defenseVerb: 'menahan',
    desc: 'Rangka terdiri daripada tulang-temulang pengembara malang dan penghuni kurungan bawah tanah, digerakkan oleh pancaran sihir jahat dari kedalaman. Setelah cukup teruk dicederakan, ia berkecai dalam letupan tulang.',
    explosion: 'Anda terbunuh oleh letupan tulang-tulang...',
  },
  Spinner: {
    name: 'pemintal gua',
    desc: 'Labah-labah gua berbulu kehijauan ini cuba mengelakkan pertempuran secara berdepan. Ia lebih suka menunggu dari jauh sementara mangsanya, yang terjerat dalam sawang yang dikeluarkannya, mati perlahan-lahan akibat gigitannya yang berbisa.',
  },
  Statue: {
    name: 'patung hidup',
    desc: 'Anda mungkin sangka ia cuma satu lagi patung hodoh dalam kurungan bawah tanah ini, tetapi matanya yang merah menyala membocorkan rahsianya. Walaupun patung itu diperbuat daripada batu, _{weapon}_ yang dipegangnya kelihatan asli.',
  },
  Succubus: {
    name: 'succubus',
    desc: 'Succubus ialah setan yang kelihatan seperti gadis penggoda (dengan gaya yang agak gotik). Dengan sihirnya, succubus boleh memukau adiwira sehingga dia tidak dapat menyerang apa-apa sehingga pukauan itu hilang.',
  },
  Swarm: {
    name: 'kawanan lalat',
    defenseVerb: 'mengelak',
    desc: 'Kawanan lalat yang membawa maut ini berdengung dengan marah. Setiap serangan bukan sihir akan membelahnya menjadi dua kawanan yang lebih kecil tetapi sama berbahaya.',
  },
  Tengu: {
    name: 'Tengu',
    desc: 'Tengu ialah ahli puak pembunuh purba yang turut dikenali sebagai Tengu. Pembunuh ini terkenal kerana banyak menggunakan shuriken dan perangkap.',
    otherName: 'kenangan Tengu',
    freeAtLast: 'Bebas akhirnya...',
    gotcha: 'Dah jumpa, {hero}!',
  },
  Thief: {
    name: 'pencuri gila',
    desc: 'Aras-aras yang lebih dalam sentiasa menjadi tempat persembunyian segala jenis penjenayah. Bukan semua mampu kekal waras apabila terlalu lama jauh daripada cahaya matahari. Sudah lama pencuri dan perompak gila ini lupa siapa diri mereka dan mengapa mereka mencuri.',
    stole: '{name} telah mencuri {item} daripada anda!',
    carries: '\n\n{name} membawa _{item}_. Hasil curi.',
  },
  Warlock: {
    name: 'dukun orang kerdil',
    desc: 'Apabila minat orang kerdil beralih daripada kejuruteraan kepada ilmu ghaib, para dukun naik berkuasa di bandar. Mereka bermula dengan sihir elemental, tetapi tidak lama kemudian beralih kepada ilmu setan dan nekromansi.',
    shadowBolt: 'Panahan bayang {name} telah membunuh anda...',
  },
  Wraith: {
    name: 'hantu',
    defenseVerb: 'mengelak',
    desc: 'Hantu merupakan roh berdendam seseorang yang berdosa, yang mana kuburnya telah diganggu. Merupakan entiti alam ghaib, ia sangat sukar diserang dengan senjata biasa.',
  },
  Yog: {
    name: 'Yog-Dzewa',
    otherName: 'gema Yog-Dzewa',
    desc: 'Yog-Dzewa ialah Dewa Purba, entiti berkuasa dari alam huru-hara. Seabad lalu, orang kerdil purba hanya menang tipis dalam peperangan menentang bala tentera setannya, tetapi mereka tidak mampu membunuh dewa itu sendiri. Sebaliknya, mereka memenjarakannya di balai di bawah bandar mereka, kerana percaya ia sudah terlalu lemah untuk bangkit lagi.',
    hope: 'Harapan adalah sebuah ilusi...',
  },
  RottingFist: {
    name: 'tinju reput',
  },
  BurningFist: {
    name: 'tinju api',
  },
  Larva: {
    name: 'larva dewa',
  },
} satisfies Translation<typeof en, 'ms'>;
