// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Mob: {
    died: 'Kamu mendengar sesuatu mati di kejauhan',
    description: 'Deskripsi asli segera hadir!',
    yell: '{name}: "{line}" ',
    exp: '{exp}EXP',
  },
  Sleeping: {
    status: '{name} ini sedang tidur',
  },
  Wandering: {
    status: '{name} ini sedang berkelana',
  },
  Hunting: {
    status: '{name} ini sedang berburu',
  },
  Fleeing: {
    status: '{name} ini sedang melarikan diri',
  },
  Passive: {
    status: '{name} ini sedang pasif',
  },
  Acidic: {
    name: 'kalajengking asam',
  },
  Albino: {
    name: 'tikus albino',
  },
  Bandit: {
    name: 'bandit gila',
  },
  Bat: {
    name: 'kelelawar vampir',
    defenseVerb: 'menghindar',
    desc: 'Makhluk cepat dan gigih ini adalah penghuni dari gua yang dapat mengalahkan musuh yang lebih besar dengan cara mengisi HP mereka setiap serangan yang berhasil.',
  },
  Brute: {
    name: 'gnoll brutal',
    desc: 'Gnoll brutal adalah gnoll yang paling besar, paling kuat, dan paling tangguh. Saat terluka parah, mereka mengamuk dan menimbulkan kerusakan lebih besar lagi pada musuh.',
    enraged: '{name} menjadi marah!',
    enragedStatus: 'marah',
  },
  Crab: {
    name: 'kepiting selokan',
    defenseVerb: 'menangkis',
    desc: 'Kepiting raksasa ini berada di puncak rantai makanan di saluran pembuangan. Mereka sangat cepat, dan cangkang tebal mereka mampu menahan pukulan berat.',
  },
  CursePersonification: {
    name: 'perwujudan kutukan',
    desc: 'Makhluk ini mirip hantu sedih, tetapi diselimuti pusaran kegelapan. Wajahnya menampakkan raut putus asa.',
  },
  DM300: {
    name: 'DM-300',
    desc: 'Mesin ini dibuat para kurcaci beberapa abad lalu. Belakangan, para kurcaci mulai mengganti mesin dengan golem, elemental, bahkan iblis. Pada akhirnya hal itu membawa peradaban mereka ke jurang kemunduran. DM-300 dan mesin serupa biasanya dipakai untuk pembangunan dan pertambangan, dan dalam keadaan tertentu untuk pertahanan kota.',
    otherName: 'DM-350',
    repairs: 'DM-300 memperbaiki dirinya sendiri!',
    missionFailed: 'Misi gagal. Mematikan diri.',
    unauthorised: 'Personel tidak berwenang terdeteksi.',
  },
  Elemental: {
    name: 'elemental api',
    desc: 'Elemental api pengembara adalah produk sampingan dari pemanggilan entitas yang lebih besar. Sifat mereka terlalu kacau untuk dikendalikan bahkan oleh ahli demonologi yang paling kuat sekalipun.',
  },
  Eye: {
    name: 'mata jahat',
    desc: 'Salah satu julukan iblis ini adalah "bola kebencian", karena saat melihat musuh ia memakai tatapan mautnya secara membabi buta, sering kali tanpa peduli pada sekutunya sehingga mereka ikut terluka.',
    deathgaze: 'Tatapan maut {name} membunuhmu...',
  },
  FetidRat: {
    name: 'tikus busuk',
    defenseVerb: 'menghindar',
    desc: 'Tikus berkantung ini jauh lebih besar daripada tikus biasa. Tubuhnya diselimuti awan berbau busuk.',
  },
  Gnoll: {
    name: 'gnoll pengintai',
    desc: 'Gnoll adalah makhluk mirip manusia yang menyerupai hiena. Mereka tinggal di saluran pembuangan dan dungeon, dan sesekali naik untuk menjarah permukaan. Gnoll pengintai adalah anggota biasa kawanannya; mereka tidak sekuat gnoll brutal dan tidak secerdas dukun.',
  },
  Golem: {
    name: 'golem',
    defenseVerb: 'menahan',
    desc: 'Para kurcaci mencoba memadukan pengetahuan mereka tentang mekanika dengan kemampuan baru mereka mengikat elemental. Mereka memakai roh bumi sebagai "jiwa" bagi tubuh mekanis golem, yang diyakini paling mudah dikendalikan. Meski begitu, kesalahan sekecil apa pun dalam ritualnya bisa menimbulkan malapetaka.',
  },
  Goo: {
    name: 'Goo',
    desc: 'Tidak banyak yang diketahui tentang Goo. Sangat mungkin ia bahkan bukan makhluk, melainkan gumpalan zat dari saluran pembuangan yang memperoleh secuil kehendak bebas.',
    spawnName: 'anak Goo',
    pumping: 'Goo memompa dirinya sendiri!',
    glurp: 'glubuk... glubuk...',
    glurpGlurp: 'GLUBUK-GLUBUK!',
  },
  King: {
    name: 'Raja Kurcaci',
    defenseVerb: 'menangkis',
    desc: 'Raja terakhir para kurcaci terkenal karena pemahamannya yang mendalam tentang proses hidup dan mati. Ia membujuk para pembesar istananya untuk ikut dalam sebuah ritual yang seharusnya memberi mereka awet muda abadi. Pada akhirnya hanya ia sendiri yang mendapatkannya - beserta bonus sepasukan mayat hidup.',
    otherName: 'Raja Kurcaci mayat hidup',
    cannotKill: 'Kau tidak bisa membunuhku, {hero}... Aku... abadi...',
    arise: 'Bangkitlah, budak-budakku!',
    howDare: 'Beraninya kau!',
  },
  Undead: {
    name: 'mayat hidup kurcaci',
    defenseVerb: 'menahan',
    desc: 'Kurcaci mayat hidup ini, yang dibangkitkan oleh kehendak Raja Kurcaci, dulunya para pembesar istananya. Mereka tampak seperti kerangka dengan jenggot dan kumis yang luar biasa lebat.',
  },
  Mimic: {
    name: 'mimik',
    desc: 'Mimik adalah makhluk gaib yang bisa mengambil bentuk apa saja. Di dungeon mereka hampir selalu menyamar sebagai peti harta, karena tahu cara memancing petualang.',
  },
  Monk: {
    name: 'biksu kurcaci',
    defenseVerb: 'menangkis',
    desc: 'Para biksu ini adalah orang fanatik yang mengabdikan diri untuk menjaga rahasia kota mereka dari semua orang asing. Mereka tidak memakai zirah atau senjata, hanya mengandalkan seni bertarung tangan kosong.',
    disarm: '{name} telah menjatuhkan {weapon} dari tanganmu!',
  },
  Piranha: {
    name: 'piranha raksasa',
    desc: 'Ikan pemakan daging ini bukan penghuni asli kolam bawah tanah. Mereka sengaja dibiakkan untuk menjaga ruang harta yang terendam.',
  },
  Rat: {
    name: 'tikus marsupial',
    desc: 'Tikus marsupial adalah penghuni saluran pembuangan yang agresif tetapi cukup lemah. Mereka hanya berbahaya jika berjumlah banyak.',
  },
  Scorpio: {
    name: 'kalajengking',
    desc: 'Makhluk iblis raksasa mirip laba-laba ini sebisa mungkin menghindari pertarungan jarak dekat, dan menembakkan duri bergerigi yang membuat pincang dari jarak jauh.',
  },
  Senior: {
    name: 'biksu senior',
  },
  Shaman: {
    name: 'dukun gnoll',
    desc: 'Gnoll yang paling cerdas mampu menguasai sihir perdukunan. Dukun gnoll lebih suka mantra tempur untuk menutupi kurangnya tenaga, dan tidak ragu memakainya pada siapa pun yang mempertanyakan kedudukan mereka di suku.',
    lightning: 'Sambaran petir {name} membunuhmu...',
  },
  Shielded: {
    name: 'gnoll brutal berperisai',
    defenseVerb: 'menahan',
  },
  Skeleton: {
    name: 'kerangka',
    defenseVerb: 'menahan',
    desc: 'Kerangka tersusun dari tulang-belulang petualang dan penghuni dungeon yang malang, digerakkan oleh pancaran sihir jahat dari kedalaman. Setelah cukup rusak, mereka hancur dalam ledakan tulang.',
    explosion: 'Kamu terbunuh oleh ledakan tulang...',
  },
  Spinner: {
    name: 'laba-laba gua',
    desc: 'Laba-laba gua berbulu kehijauan ini berusaha menghindari pertarungan langsung. Ia lebih suka menunggu dari kejauhan sementara korbannya, yang terlilit jaring keluarannya, mati perlahan karena gigitan beracunnya.',
  },
  Statue: {
    name: 'patung tersihir',
    desc: 'Kamu mungkin mengira ini hanyalah patung jelek lain di dungeon ini, tetapi mata merahnya yang menyala membongkar kedoknya. Walaupun patungnya terbuat dari batu, _{weapon}_ yang dipegangnya tampak asli.',
  },
  Succubus: {
    name: 'succubus',
    desc: 'Succubus adalah iblis yang tampak seperti gadis-gadis menggoda (dengan gaya agak gotik). Dengan sihirnya, succubus bisa memesona sang pahlawan sehingga tidak bisa menyerang apa pun sampai pesonanya hilang.',
  },
  Swarm: {
    name: 'gerombolan lalat',
    defenseVerb: 'menghindar',
    desc: 'Kawanan lalat yang mematikan ini berdengung dengan ganas. Setiap serangan non-sihir akan memecahnya menjadi dua kawanan yang lebih kecil tetapi sama berbahayanya.',
  },
  Tengu: {
    name: 'Tengu',
    desc: 'Tengu adalah anggota klan pembunuh kuno yang juga bernama Tengu. Para pembunuh ini terkenal sering memakai shuriken dan jebakan.',
    otherName: 'kenangan Tengu',
    freeAtLast: 'Akhirnya bebas...',
    gotcha: 'Dapat kau, {hero}!',
  },
  Thief: {
    name: 'pencuri gila',
    desc: 'Lantai-lantai dungeon yang lebih dalam selalu menjadi tempat persembunyian berbagai penjahat. Tidak semuanya mampu tetap waras selama begitu lama jauh dari cahaya matahari. Sudah lama para pencuri dan bandit gila ini lupa siapa diri mereka dan mengapa mereka mencuri.',
    stole: '{name} mencuri {item} darimu!',
    carries: '\n\n{name} sedang membawa _{item}_. Dicuri pastinya.',
  },
  Warlock: {
    name: 'penyihir kurcaci',
    desc: 'Ketika minat para kurcaci beralih dari rekayasa ke ilmu gaib, para penyihir naik ke tampuk kekuasaan di kota. Mereka memulai dengan sihir elemental, tetapi segera beralih ke demonologi dan nekromansi.',
    shadowBolt: 'Sambaran kegelapan {name} membunuhmu...',
  },
  Wraith: {
    name: 'hantu',
    defenseVerb: 'menghindar',
    desc: 'Hantu adalah roh pendosa pendendam yang kubur atau makamnya telah diusik. Karena berupa makhluk halus, ia sangat sulit dipukul dengan senjata biasa.',
  },
  Yog: {
    name: 'Yog-Dzewa',
    otherName: 'gema Yog-Dzewa',
    desc: 'Yog-Dzewa adalah Dewa Tua, makhluk perkasa dari alam kekacauan. Seabad lalu, para kurcaci kuno hanya dengan susah payah memenangkan perang melawan pasukan iblisnya, tetapi mereka tidak mampu membunuh sang dewa. Sebagai gantinya, mereka memenjarakannya di aula di bawah kota mereka, karena mengira ia sudah terlalu lemah untuk bangkit lagi.',
    hope: 'Harapan adalah ilusi...',
  },
  RottingFist: {
    name: 'tinju busuk',
  },
  BurningFist: {
    name: 'tinju api',
  },
  Larva: {
    name: 'larva dewa',
  },
} satisfies Translation<typeof en, 'id'>;
