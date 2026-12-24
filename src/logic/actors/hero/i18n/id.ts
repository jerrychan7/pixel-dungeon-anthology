// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Hero: {
    name: 'kamu',
    levelUp: 'naik level!',
    catchFire: 'Kamu terbakar!',
    paralysed: 'Kamu lumpuh!',
    poisoned: 'Kamu keracunan!',
    ooze: 'Cairan kaustik menggerogoti dagingmu. Cucilah!',
    cantMove: 'Kamu tak bisa bergerak!',
    weakened: 'Kamu merasa lemah!',
    blinded: 'Kamu dibutakan!',
    furious: 'Kamu menjadi sangat marah!',
    furiousStatus: 'sangat marah',
    charmed: 'Kamu terpesona!',
    crippled: 'Kamu pincang!',
    bleeding: 'Kamu berdarah!',
    spinning: 'Semuanya berputar di sekelilingmu!',
    leave: 'Orang tidak bisa begitu saja meninggalkan Pixel Dungeon.',
    somethingElse: 'Ada sesuatu yang lain di sini',
    lockedChest: 'Peti ini terkunci dan kamu tidak punya kunci yang cocok',
    lockedDoor: 'Kamu tidak punya kunci yang cocok',
    noticed: 'Kamu menyadari sesuatu',
    search: 'cari',
    newLevel:
      'Selamat datang di level {level}! Sekarang kamu lebih sehat dan lebih fokus. Kamu lebih mudah mengenai musuh dan menghindari serangan mereka.',
    youNowHave: 'Sekarang kamu punya {item}',
  },
  WndResurrect: {
    message:
      'Kamu mati, tetapi diberi kesempatan sekali lagi untuk menaklukkan dungeon ini. Mau mengambilnya?',
    yes: 'Ya, aku akan bertarung!',
    no: 'Tidak, aku menyerah',
  },
  HeroClass: {
    warrior: 'pejuang',
    warriorPerk1: 'Pejuang memulai dengan 11 poin Kekuatan.',
    warriorPerk2:
      'Pejuang memulai dengan pedang pendek unik. Pedang ini nantinya bisa "ditempa ulang" untuk meningkatkan senjata jarak dekat lain.',
    warriorPerk3: 'Pejuang kurang mahir memakai senjata lempar.',
    warriorPerk4: 'Makanan apa pun memulihkan sedikit HP saat dimakan.',
    warriorPerk5: 'Ramuan Kekuatan sudah teridentifikasi sejak awal.',
    mage: 'penyihir',
    magePerk1:
      'Penyihir memulai dengan Tongkat Misil Sihir yang unik. Tongkat ini nantinya bisa "dilucuti sihirnya" untuk meningkatkan tongkat lain.',
    magePerk2: 'Penyihir mengisi ulang tongkat lebih cepat.',
    magePerk3: 'Saat dimakan, makanan apa pun mengembalikan 1 muatan ke semua tongkat di tas.',
    magePerk4: 'Penyihir bisa memakai tongkat sebagai senjata jarak dekat.',
    magePerk5: 'Gulungan Identifikasi sudah teridentifikasi sejak awal.',
    rogue: 'pengembara',
    roguePerk1: 'Pengembara memulai dengan Cincin Bayangan+1.',
    roguePerk2: 'Pengembara mengenali jenis cincin saat memakainya.',
    roguePerk3:
      'Pengembara mahir memakai zirah ringan dan lebih gesit menghindar saat mengenakannya.',
    roguePerk4: 'Pengembara mahir menemukan pintu dan jebakan tersembunyi.',
    roguePerk5: 'Pengembara bisa bertahan lebih lama tanpa makan.',
    roguePerk6: 'Gulungan Pemetaan Sihir sudah teridentifikasi sejak awal.',
    huntress: 'pemburu',
    huntressPerk1: 'Pemburu memulai dengan 15 poin HP.',
    huntressPerk2: 'Pemburu memulai dengan bumerang unik yang bisa ditingkatkan.',
    huntressPerk3:
      'Pemburu mahir memakai senjata lempar dan mendapat bonus kerusakan dari kelebihan Kekuatan saat memakainya.',
    huntressPerk4: 'Pemburu mendapat lebih banyak HP dari tetesan embun.',
    huntressPerk5:
      'Pemburu bisa merasakan monster di sekitarnya walaupun mereka tersembunyi di balik rintangan.',
  },
  HeroSubClass: {
    gladiator: 'gladiator',
    gladiatorDesc:
      'Serangan yang berhasil dengan senjata jarak dekat membuat _Gladiator_ bisa memulai kombo; setiap pukulan berikutnya yang kena menimbulkan kerusakan lebih besar.',
    berserker: 'berserker',
    berserkerDesc:
      'Semakin banyak musuh yang mengepung _Berserker_, semakin cepat ia menyerang. Saat terluka parah, _Berserker_ memasuki keadaan murka liar yang sangat menaikkan kerusakan serangannya.',
    warlock: 'dukun',
    warlockDesc:
      'Setelah membunuh musuh, _Dukun_ menyerap jiwanya. Jiwa itu menyembuhkan lukanya dan menghilangkan rasa laparnya.',
    battlemage: 'penyihir tarung',
    battlemageDesc:
      'Saat bertarung dengan tongkat di tangan, _Penyihir Tarung_ menimbulkan kerusakan tambahan sesuai jumlah muatan yang tersisa. Setiap pukulan yang kena mengembalikan 1 muatan ke tongkat itu.',
    assassin: 'pembunuh',
    assassinDesc:
      'Saat melakukan serangan mendadak, _Pembunuh_ menimbulkan kerusakan tambahan pada sasarannya.',
    freerunner: 'pelari bebas',
    freerunnerDesc:
      '_Pelari Bebas_ bisa bergerak hampir dua kali lebih cepat daripada kebanyakan monster. Saat berlari, Pelari Bebas jauh lebih sulit dipukul. Syaratnya, ia tidak boleh terbebani dan tidak boleh kelaparan.',
    sniper: 'penembak jitu',
    sniperDesc:
      '_Penembak Jitu_ mampu menemukan titik lemah pada zirah musuh, sehingga zirah itu diabaikan saat mereka memakai senjata lempar.',
    warden: 'penjaga',
    wardenDesc:
      'Ikatan kuat dengan kekuatan alam membuat _Penjaga_ mampu mengumpulkan tetesan embun dan benih dari tanaman. Selain itu, menginjak rumput tinggi memberi mereka buff zirah sementara.',
  },
  Backpack: {
    name: 'tas punggung',
  },
} satisfies Translation<typeof en, 'id'>;
