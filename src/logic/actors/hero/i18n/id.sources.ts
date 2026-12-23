// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Hero.name': ['shattered', 'actors.hero.hero.name'],
  'Hero.levelUp': { own: '自译，未经母语者审校' },
  'Hero.catchFire': ['shattered', 'actors.buffs.burning.heromsg'],
  'Hero.paralysed': ['shattered', 'actors.buffs.paralysis.heromsg'],
  'Hero.poisoned': ['shattered', 'actors.buffs.poison.heromsg'],
  'Hero.ooze': { own: '自译，未经母语者审校' },
  'Hero.cantMove': ['shattered', 'actors.buffs.roots.heromsg'],
  'Hero.weakened': ['shattered', 'actors.buffs.weakness.heromsg'],
  'Hero.blinded': ['shattered', 'actors.buffs.blindness.heromsg'],
  'Hero.furious': ['shattered', 'actors.buffs.fury.heromsg'],
  'Hero.furiousStatus': { own: '自译，未经母语者审校' },
  'Hero.charmed': ['shattered', 'actors.buffs.charm.heromsg'],
  'Hero.crippled': ['shattered', 'actors.buffs.cripple.heromsg'],
  'Hero.bleeding': ['shattered', 'actors.buffs.bleeding.heromsg'],
  'Hero.spinning': {
    from: ['remixed', 'Hero_StaVertigo'],
    edits: [['sekeliling Anda!', 'sekelilingmu!']],
    reason: '对照英文订正并统一术语',
  },
  'Hero.leave': {
    from: ['remixed', 'Hero_Leave'],
    edits: [
      [
        'Seseorang tidak begitu saja meninggalkan Remixed',
        'Orang tidak bisa begitu saja meninggalkan Pixel',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Hero.somethingElse': {
    from: ['remixed', 'Hero_SomethingElse'],
    edits: [['lagi', 'yang lain']],
    reason: '对照英文订正并统一术语',
  },
  'Hero.lockedChest': {
    from: ['remixed', 'Hero_LockedChest'],
    edits: [['anda', 'kamu']],
    reason: '对照英文订正并统一术语',
  },
  'Hero.lockedDoor': {
    from: ['shattered', 'actors.hero.hero.locked_door'],
    edits: [['memiliki kunci yang cocok.', 'punya kunci yang cocok']],
    reason: '对照英文订正并统一术语',
  },
  'Hero.noticed': {
    from: ['shattered', 'actors.hero.hero.noticed_smth'],
    edits: [['melihat sesuatu.', 'menyadari sesuatu']],
    reason: '对照英文订正并统一术语',
  },
  'Hero.search': {
    from: ['shattered', 'actors.hero.hero.search'],
    edits: [['mencari', 'cari']],
    reason: '对照英文订正并统一术语',
  },
  'Hero.newLevel': {
    from: ['remixed', 'Hero_NewLevel'],
    edits: [
      [
        '%d! Sekarang anda lebih segar dan fokus. Lebih mudah untuk anda',
        '{level}! Sekarang kamu lebih sehat dan lebih fokus. Kamu lebih mudah',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Hero.youNowHave': {
    from: ['remixed', 'Hero_YouNowHave'],
    edits: [['Anda punya %s', 'kamu punya {item}']],
    reason: '对照英文订正并统一术语',
  },
  'WndResurrect.message': {
    from: ['remixed', 'WndResurrect_Message'],
    edits: [
      [
        'Anda telah mati, tapi Anda diberikan kesempatan lain untuk mengalahkan dungeon ini. Apakah Anda akan',
        'Kamu mati, tetapi diberi kesempatan sekali lagi untuk menaklukkan dungeon ini. Mau',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'WndResurrect.yes': {
    from: ['remixed', 'WndResurrect_Yes'],
    edits: [['saya akan berjuang!', 'aku akan bertarung!']],
    reason: '对照英文订正并统一术语',
  },
  'WndResurrect.no': {
    from: ['remixed', 'WndResurrect_No'],
    edits: [['saya', 'aku']],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.warrior': { own: '自译，未经母语者审校' },
  'HeroClass.warriorPerk1': {
    from: ['remixed', 'HeroClass_WarPerks_0'],
    edits: [['mulai', 'memulai']],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.warriorPerk2': {
    from: ['remixed', 'HeroClass_WarPerks_1'],
    edits: [
      [
        'mulai dengan pedang pendek unik. Pedang ini dapat "dilebur" nanti untuk memperbaharui senjata jarak pendek lain .',
        'memulai dengan pedang pendek unik. Pedang ini nantinya bisa "ditempa ulang" untuk meningkatkan senjata jarak dekat lain.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.warriorPerk3': {
    from: ['remixed', 'HeroClass_WarPerks_2'],
    edits: [['pandai menggunakan senjata jarak jauh .', 'mahir memakai senjata lempar.']],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.warriorPerk4': {
    from: ['remixed', 'HeroClass_WarPerks_3'],
    edits: [['Jenis makanan apapun memulihkan nyawa', 'Makanan apa pun memulihkan sedikit HP']],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.warriorPerk5': {
    from: ['remixed', 'HeroClass_WarPerks_4'],
    edits: [['diketahui dari', 'teridentifikasi sejak']],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.mage': ['shattered', 'actors.hero.heroclass.mage'],
  'HeroClass.magePerk1': {
    from: ['remixed', 'HeroClass_MagPerks_0'],
    edits: [
      [
        'mulai dengan Rudal Tongkat Sihir yang unik. Tongkat ini nantinya bisa "digunakan" untuk mengupgrade',
        'memulai dengan Tongkat Misil Sihir yang unik. Tongkat ini nantinya bisa "dilucuti sihirnya" untuk meningkatkan',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.magePerk2': {
    from: ['remixed', 'HeroClass_MagPerks_1'],
    edits: [['mereka lebih', 'lebih']],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.magePerk3': {
    from: ['remixed', 'HeroClass_MagPerks_2'],
    edits: [
      [
        'setiap makanan mengembalikan 1 cas untuk semua tongkat di inventaris.',
        'makanan apa pun mengembalikan 1 muatan ke semua tongkat di tas.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.magePerk4': {
    from: ['remixed', 'HeroClass_MagPerks_3'],
    edits: [['dapat menggunakan tongkat sihir', 'bisa memakai tongkat']],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.magePerk5': {
    from: ['remixed', 'HeroClass_MagPerks_5'],
    edits: [['diidentifikasi dari', 'sudah teridentifikasi sejak']],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.rogue': { own: '自译，未经母语者审校' },
  'HeroClass.roguePerk1': {
    from: ['remixed', 'HeroClass_RogPerks_0'],
    edits: [['mulai dengan cincin kegelapan+1.', 'memulai dengan Cincin Bayangan+1.']],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.roguePerk2': {
    from: ['remixed', 'HeroClass_RogPerks_1'],
    edits: [['dapat mengetahui cincin secara langsung', 'mengenali jenis cincin']],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.roguePerk3': {
    from: ['remixed', 'HeroClass_RogPerks_2'],
    edits: [
      [
        'handal saat menggunakan zirah ringan, menghindari lebih baik saat memakainya.',
        'mahir memakai zirah ringan dan lebih gesit menghindar saat mengenakannya.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.roguePerk4': {
    from: ['remixed', 'HeroClass_RogPerks_3'],
    edits: [['handal dalam mendeteksi', 'mahir menemukan']],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.roguePerk5': {
    from: ['remixed', 'HeroClass_RogPerks_4'],
    edits: [['dapat menahan lapar lebih lama.', 'bisa bertahan lebih lama tanpa makan.']],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.roguePerk6': {
    from: ['remixed', 'HeroClass_RogPerks_5'],
    edits: [['diketahui dari', 'teridentifikasi sejak']],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.huntress': ['shattered', 'actors.hero.heroclass.huntress'],
  'HeroClass.huntressPerk1': {
    from: ['remixed', 'HeroClass_HunPerks_0'],
    edits: [['mulai dengan 15 poin Nyawa.', 'memulai dengan 15 poin HP.']],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.huntressPerk2': {
    from: ['remixed', 'HeroClass_HunPerks_1'],
    edits: [['mulai dengan bumerang unik yang dapat', 'memulai dengan bumerang unik yang bisa']],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.huntressPerk3': {
    from: ['remixed', 'HeroClass_HunPerks_2'],
    edits: [
      [
        'handal menggunakan senjata jarak jauh dan mendapat bonus serangan untuk kekuatan yang berlebihan saat menggunakannya.',
        'mahir memakai senjata lempar dan mendapat bonus kerusakan dari kelebihan Kekuatan saat memakainya.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.huntressPerk4': {
    from: ['remixed', 'HeroClass_HunPerks_3'],
    edits: [['nyawa dari tetesan air.', 'HP dari tetesan embun.']],
    reason: '对照英文订正并统一术语',
  },
  'HeroClass.huntressPerk5': {
    from: ['remixed', 'HeroClass_HunPerks_4'],
    edits: [
      [
        'dapat merasakan monster di sekitar walaupun mereka ada di belakang ringtangan.',
        'bisa merasakan monster di sekitarnya walaupun mereka tersembunyi di balik rintangan.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroSubClass.gladiator': ['shattered', 'actors.hero.herosubclass.gladiator'],
  'HeroSubClass.gladiatorDesc': {
    from: ['remixed', 'HeroSubClass_DescGlad'],
    edits: [
      [
        'berhasil dengan senjata jarak dekat memperbolehkan _Gladiator_ untuk memulai sebuah kombo, dengan setiap serangan berhasil mengakibatkan serangan lebih kuat.',
        'yang berhasil dengan senjata jarak dekat membuat _Gladiator_ bisa memulai kombo; setiap pukulan berikutnya yang kena menimbulkan kerusakan lebih besar.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroSubClass.berserker': {
    from: ['remixed', 'HeroSubClass_NameBers'],
    edits: [],
    reason: '次序更高的译文不能用：和英文相同；次序更高的仓库里同一句英文用在别的东西上，不套用',
  },
  'HeroSubClass.berserkerDesc': {
    from: ['remixed', 'HeroSubClass_DescBers'],
    edits: [
      [
        'akan masuk ke status sangat marah yang akan meningkatkan',
        'memasuki keadaan murka liar yang sangat menaikkan kerusakan',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroSubClass.warlock': { own: '自译，未经母语者审校' },
  'HeroSubClass.warlockDesc': {
    from: ['remixed', 'HeroSubClass_DescWarL'],
    edits: [
      [
        'musuh _Dukun_ akan mengambil roh musuh tersebut. Roh itu akan menyembuhkan luka dukun dan memuaskan kelaparannya.',
        'musuh, _Warlock_ menyerap jiwanya. Jiwa itu menyembuhkan lukanya dan menghilangkan rasa laparnya.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroSubClass.battlemage': {
    from: ['shattered', 'actors.hero.herosubclass.battlemage'],
    edits: [['tarung', 'tempur']],
    reason: '对照英文订正并统一术语',
  },
  'HeroSubClass.battlemageDesc': {
    from: ['remixed', 'HeroSubClass_DescBatM'],
    edits: [
      [
        'tangannya, _Ahli sihir_ akan mengakibatkan serangan tambahan tergantung pada sisa energi tongkat. Setiap serangan yang berhasil mengecas 1 poin energi',
        'tangan, _Penyihir Tempur_ menimbulkan kerusakan tambahan sesuai jumlah muatan yang tersisa. Setiap pukulan yang kena mengembalikan 1 muatan',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroSubClass.assassin': ['shattered', 'actors.hero.herosubclass.assassin'],
  'HeroSubClass.assassinDesc': {
    from: ['remixed', 'HeroSubClass_DescAssa'],
    edits: [
      [
        'tiba-tiba, _Pembunuh_ akan mengakibatkan serangan lebih besar ke targetnya.',
        'mendadak, _Pembunuh_ menimbulkan kerusakan tambahan pada sasarannya.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroSubClass.freerunner': ['shattered', 'actors.hero.herosubclass.freerunner'],
  'HeroSubClass.freerunnerDesc': {
    from: ['remixed', 'HeroSubClass_DescFreR'],
    edits: [
      [
        '_Pelari_ dapat bergerak hampir dua kali lipat lebih cepat daripada kebanyakan monster. Saat dia berlari, Pelari jadi lebih susah untuk dipukul. Untuk melakukan itu dia tidak boleh keberatan dan',
        '_Pelari Bebas_ bisa bergerak hampir dua kali lebih cepat daripada kebanyakan monster. Saat berlari, Pelari Bebas jauh lebih sulit dipukul. Syaratnya, ia tidak boleh terbebani dan tidak boleh',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroSubClass.sniper': ['shattered', 'actors.hero.herosubclass.sniper'],
  'HeroSubClass.sniperDesc': {
    from: ['remixed', 'HeroSubClass_DescSnip'],
    edits: [
      [
        'jitu_ dapat mendeteksi titik kelemahan di zirah musuh, sangat efektif mengabaikan zirah musuh itu dengan senjata jarak jauh.',
        'Jitu_ mampu menemukan titik lemah pada zirah musuh, sehingga zirah itu diabaikan saat mereka memakai senjata lempar.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'HeroSubClass.warden': ['shattered', 'actors.hero.herosubclass.warden'],
  'HeroSubClass.wardenDesc': {
    from: ['remixed', 'HeroSubClass_DescWard'],
    edits: [
      [
        'Memiliki hubungan kuat dengan kekuatan alam memberikan _Sipir_ keahlian untuk mengumpulkan tetesan air dan biji dari tanaman. Juga saat menginjak rumput tinggi memberikan mereka tambahan',
        'Ikatan kuat dengan kekuatan alam membuat _Penjaga_ mampu mengumpulkan tetesan embun dan benih dari tanaman. Selain itu, menginjak rumput tinggi memberi mereka buff',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Backpack.name': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
