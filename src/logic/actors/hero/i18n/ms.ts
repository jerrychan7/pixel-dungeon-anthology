// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Hero: {
    name: 'anda',
    levelUp: 'tahap meningkat!',
    catchFire: 'Anda disambar api!',
    paralysed: 'Anda menjadi kaku!',
    poisoned: 'Anda terkena racun!',
    ooze: 'Lendir kaustik menghakis daging anda. Basuhlah!',
    cantMove: 'Anda tidak dapat bergerak!',
    weakened: 'Anda berasa lemah!',
    blinded: 'Mata anda menjadi buta!',
    furious: 'Anda menjadi berang!',
    furiousStatus: 'marah',
    charmed: 'Anda telah dipukau!',
    crippled: 'Anda menjadi tempang!',
    bleeding: 'Anda berdarah!',
    spinning: 'Semuanya berpusing di sekeliling anda!',
    leave: 'Orang tidak boleh meninggalkan Pixel Dungeon begitu sahaja.',
    somethingElse: 'Ada sesuatu yang lain di sini',
    lockedChest: 'Peti ini dikunci dan anda tidak mempunyai kunci yang sesuai',
    lockedDoor: 'Anda tidak mempunyai kunci yang sesuai',
    noticed: 'Anda terasa ada sesuatu',
    search: 'cari',
    newLevel:
      'Selamat datang ke tahap {level}! Kini anda lebih sihat dan lebih fokus. Lebih mudah untuk anda memukul musuh dan mengelak serangan mereka.',
    youNowHave: 'Anda kini mempunyai {item}',
  },
  WndResurrect: {
    message:
      'Anda telah mati, tetapi anda diberi satu lagi peluang untuk menakluki kurungan bawah tanah ini. Mahu mengambilnya?',
    yes: 'Ya, saya akan terus berlawan!',
    no: 'Tidak, saya menarik diri',
  },
  HeroClass: {
    warrior: 'satria',
    warriorPerk1: 'Satria bermula dengan 11 mata Kekuatan.',
    warriorPerk2:
      'Satria bermula dengan pedang pendek yang unik. Pedang ini kemudiannya boleh "ditempa semula" untuk menaik taraf senjata jarak dekat yang lain.',
    warriorPerk3: 'Satria kurang cekap menggunakan senjata lontar.',
    warriorPerk4: 'Apa jua makanan memulihkan sedikit hayat apabila dimakan.',
    warriorPerk5: 'Posyen Kekuatan sudah dikenal pasti sejak awal.',
    mage: 'ahli sihir',
    magePerk1:
      'Ahli sihir bermula dengan Tongkat Sakti Misil Magik yang unik. Tongkat sakti ini kemudiannya boleh "dinyahsihir" untuk menaik taraf tongkat sakti yang lain.',
    magePerk2: 'Ahli sihir dapat mengecas semula tongkat sakti mereka lebih pantas.',
    magePerk3:
      'Apabila dimakan, apa jua makanan memulihkan 1 cas untuk semua tongkat sakti dalam beg.',
    magePerk4: 'Ahli sihir boleh menggunakan tongkat sakti sebagai senjata jarak dekat.',
    magePerk5: 'Skrol Pengecaman sudah dikenal pasti sejak awal.',
    rogue: 'pengembara',
    roguePerk1: 'Pengembara bermula dengan Cincin Bayang+1.',
    roguePerk2: 'Pengembara mengenal pasti jenis cincin sebaik memakainya.',
    roguePerk3:
      'Pengembara mahir memakai zirah ringan, dan lebih tangkas mengelak semasa memakainya.',
    roguePerk4: 'Pengembara mahir mengesan pintu dan perangkap tersembunyi.',
    roguePerk5: 'Pengembara boleh bertahan lebih lama tanpa makanan.',
    roguePerk6: 'Skrol Pemetaan Ajaib sudah dikenal pasti sejak awal.',
    huntress: 'pemburu',
    huntressPerk1: 'Pemburu bermula dengan 15 mata Hayat.',
    huntressPerk2: 'Pemburu bermula dengan boomerang unik yang boleh dinaik taraf.',
    huntressPerk3:
      'Pemburu mahir menggunakan senjata lontar dan mendapat bonus kecederaan daripada lebihan Kekuatan apabila menggunakannya.',
    huntressPerk4: 'Pemburu memperoleh lebih banyak hayat daripada titisan embun.',
    huntressPerk5:
      'Pemburu dapat merasakan raksasa berhampiran walaupun ia tersembunyi di sebalik halangan.',
  },
  HeroSubClass: {
    gladiator: 'gladiator',
    gladiatorDesc:
      'Serangan berjaya dengan senjata jarak dekat membolehkan _Gladiator_ memulakan kombo, di mana setiap pukulan berjaya yang seterusnya memberikan lebih banyak kecederaan.',
    berserker: 'berserker',
    berserkerDesc:
      'Semakin ramai musuh yang mengepung _Berserker_, semakin pantas dia menyerang. Apabila cedera parah, _Berserker_ memasuki keadaan berang yang meningkatkan kecederaan serangannya dengan ketara.',
    warlock: 'dukun',
    warlockDesc:
      'Selepas membunuh musuh, _Dukun_ memakan rohnya. Ia menyembuhkan lukanya dan menghilangkan rasa laparnya.',
    battlemage: 'ahli sihir perang',
    battlemageDesc:
      'Apabila berlawan dengan tongkat sakti di tangan, _Ahli Sihir Perang_ memberikan kecederaan tambahan bergantung pada bilangan cas semasa. Setiap pukulan yang kena memulihkan 1 cas pada tongkat sakti itu.',
    assassin: 'pembunuh',
    assassinDesc:
      'Ketika melakukan serangan mengejut, _Pembunuh_ memberikan kecederaan tambahan kepada sasarannya.',
    freerunner: 'pelari bebas',
    freerunnerDesc:
      '_Pelari Bebas_ boleh bergerak hampir dua kali lebih pantas daripada kebanyakan raksasa. Ketika berlari, Pelari Bebas jauh lebih sukar dipukul. Syaratnya, dia tidak boleh terlebih beban dan tidak kebuluran.',
    sniper: 'penembak hendap',
    sniperDesc:
      '_Penembak Hendap_ dapat mengesan titik lemah pada zirah musuh, lalu mengabaikan zirah itu apabila menggunakan senjata lontar.',
    warden: 'pelindung',
    wardenDesc:
      'Hubungan erat dengan kuasa alam memberi _Pelindung_ keupayaan mengumpul titisan embun dan benih daripada tumbuhan. Memijak lalang juga memberi mereka zirah sementara.',
  },
  Backpack: {
    name: 'beg galas',
  },
} satisfies Translation<typeof en, 'ms'>;
