// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Potion.harmfulTitle': ['shattered', 'items.potions.potion.harmful'],
  'Potion.beneficialTitle': ['shattered', 'items.potions.potion.beneficial'],
  'Potion.yes': ['shattered', 'items.artifacts.chaliceofblood.yes'],
  'Potion.no': ['shattered', 'items.artifacts.chaliceofblood.no'],
  'Potion.sureDrink': {
    from: ['shattered', 'items.potions.potion.sure_drink'],
    edits: [
      [
        'Kau yakin ingin meminumnya? Kau mungkin seharusnya melempar ramuan seperti ini kepada',
        'Yakin mau meminumnya? Biasanya ramuan seperti ini sebaiknya dilemparkan ke',
      ],
    ],
    reason: '称呼统一成 kamu',
  },
  'Potion.sureThrow': {
    from: ['shattered', 'items.potions.potion.sure_throw'],
    edits: [
      [
        'Kau yakin ingin melemparnya? Lebih masuk akal jika ramuan itu',
        'Yakin mau melemparnya? Biasanya lebih masuk akal jika',
      ],
    ],
    reason: '称呼统一成 kamu',
  },
  'Potion.shatter': {
    from: ['remixed', 'Potion_Shatter'],
    edits: [
      [
        'Botolnya pecah dan cairan %s terpercik dengan tidak',
        'Labunya pecah dan cairan {color} terpercik tanpa',
      ],
    ],
    reason: '药水说明直译不通',
  },
  'Potion.unknownName': {
    from: ['remixed', 'Potion_Name'],
    edits: [['Ramuan %s', 'ramuan {color}']],
    reason: '大小写、标点照英文',
  },
  'Potion.unknownInfo': {
    from: ['remixed', 'Potion_Info'],
    edits: [
      [
        'Botol ini terisi dengan cairan %s yang berputar-putar. Siapa yang tahu apa yang akan terjadi saat',
        'Labu ini berisi cairan {color} yang berpusar. Siapa tahu apa jadinya jika',
      ],
    ],
    reason: '药水说明直译不通',
  },
  'Potion.colors.turquoise': ['remixed', 'Potion_Colors_0'],
  'Potion.colors.crimson': {
    from: ['remixed', 'Potion_Colors_1'],
    edits: [['crimson', 'merah tua']],
    reason: '颜色名来源没有翻译',
  },
  'Potion.colors.azure': {
    from: ['remixed', 'Potion_Colors_2'],
    edits: [['azure', 'biru langit']],
    reason: '颜色名来源没有翻译',
  },
  'Potion.colors.jade': ['remixed', 'Potion_Colors_3'],
  'Potion.colors.golden': ['remixed', 'Potion_Colors_4'],
  'Potion.colors.magenta': ['remixed', 'Potion_Colors_5'],
  'Potion.colors.charcoal': {
    from: ['remixed', 'Potion_Colors_6'],
    edits: [['charcoal', 'arang']],
    reason: '颜色名来源没有翻译',
  },
  'Potion.colors.ivory': {
    from: ['remixed', 'Potion_Colors_7'],
    edits: [['ivory', 'gading']],
    reason: '颜色名来源没有翻译',
  },
  'Potion.colors.amber': {
    from: ['remixed', 'Potion_Colors_8'],
    edits: [['amber', 'ambar']],
    reason: '颜色名来源没有翻译',
  },
  'Potion.colors.bistre': {
    from: ['remixed', 'Potion_Colors_9'],
    edits: [['bistre', 'cokelat tua']],
    reason: '颜色名来源没有翻译',
  },
  'Potion.colors.indigo': ['remixed', 'Potion_Colors_10'],
  'Potion.colors.silver': ['remixed', 'Potion_Colors_11'],
  'PotionOfExperience.name': {
    from: ['remixed', 'PotionOfExperience_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'PotionOfExperience.desc': {
    from: ['shattered', 'items.potions.potionofexperience.desc'],
    edits: [
      [
        'yang tersimpan dalam bentuk cair, meminum ini akan langsung menaikkan pengalaman levelmu.',
        'dari begitu banyak pertempuran yang disarikan menjadi cairan; tegukan ini langsung menaikkan level pengalamanmu.',
      ],
    ],
    reason: '药水说明直译不通',
  },
  'PotionOfFrost.name': {
    from: ['remixed', 'PotionOfFrost_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'PotionOfFrost.desc': {
    from: ['remixed', 'PotionOfFrost_Info'],
    edits: [
      [
        'Saat terkena dengan udara luar, ramuan ini akan menguap menjadi awan dingin, menyebabkan semua makhluk yang menyentuhnya menjadi beku di tempat, dan tidak dapat melakukan sesuatu dan',
        'Begitu terkena udara terbuka, zat ini menguap menjadi awan beku yang membuat makhluk apa pun yang menyentuhnya membeku di tempat, tidak bisa bertindak maupun',
      ],
    ],
    reason: '药水说明直译不通',
  },
  'PotionOfHealing.name': {
    from: ['remixed', 'PotionOfHealing_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'PotionOfHealing.desc': {
    from: ['remixed', 'PotionOfHealing_Info'],
    edits: [
      [
        'Ramuan yang secara instan akan mengembalikan semua nyawa Anda',
        'Eliksir yang langsung memulihkan HP-mu sampai penuh',
      ],
    ],
    reason: '称呼统一成 kamu、aku；生命值全书统一写 HP',
  },
  'PotionOfHealing.apply': {
    from: ['remixed', 'PotionOfHealing_Apply'],
    edits: [['Luka Anda', 'Lukamu']],
    reason: '称呼统一成 kamu、aku',
  },
  'PotionOfInvisibility.name': {
    from: ['remixed', 'PotionOfInvisibility_Name'],
    edits: [['Tidak', 'Tak']],
    reason: '和状态名 Tak terlihat 统一',
  },
  'PotionOfInvisibility.desc': {
    from: ['remixed', 'PotionOfInvisibility_Info'],
    edits: [
      [
        'akan membuat Anda tidak terlihat sementara. Selama tidak terlihat, musuh tidak dapat melihat Anda. Menyerang musuh, dan juga mengunakan tongkat atau gulungan di hadapan',
        'membuatmu tak terlihat untuk sementara. Selama kamu tak terlihat, musuh tidak bisa melihatmu. Menyerang musuh, atau memakai tongkat maupun gulungan di depan',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'PotionOfInvisibility.apply': {
    from: ['remixed', 'FrozenCarpaccio_Info1'],
    edits: [['Anda melihat tangan anda menjadi tidak', 'Kamu melihat tanganmu menjadi tak']],
    reason: '称呼统一成 kamu、aku',
  },
  'PotionOfLevitation.name': {
    from: ['shattered', 'items.potions.potionoflevitation.name'],
    edits: [['ramuan melayang', 'Ramuan Melayang']],
    reason: '大小写、标点照英文',
  },
  'PotionOfLevitation.desc': {
    from: ['remixed', 'PotionOfLevitation_Info'],
    edits: [
      [
        'akan membuat Anda melayang-layang di udara, mampu melayang dengan mudah di atas perangkap. Api dan gas mengisi udara, bagaimanapun, dan tidak dapat dilewati saat mengudara.',
        'membuatmu melayang di udara, sehingga bisa dengan mudah melintas di atas jebakan. Namun api dan gas memenuhi udara dan tidak bisa dihindari saat melayang.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'PotionOfLevitation.apply': {
    from: ['shattered', 'items.potions.potionoflevitation.float'],
    edits: [['Kau melayang di', 'Kamu melayang ke']],
    reason: '称呼统一成 kamu',
  },
  'PotionOfLiquidFlame.name': {
    from: ['remixed', 'PotionOfLiquidFlame_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'PotionOfLiquidFlame.desc': {
    from: ['remixed', 'PotionOfLiquidFlame_Info'],
    edits: [
      [
        'Botol ini berisi campuran yang tidak stabil yang akan terbakar saat bersentuhan dengan udara luar.',
        'Labu ini berisi senyawa tidak stabil yang akan menyambar menjadi api begitu terkena udara terbuka.',
      ],
    ],
    reason: '药水说明直译不通',
  },
  'PotionOfMight.name': ['remixed', 'PotionOfMight_Name'],
  'PotionOfMight.apply': {
    from: ['remixed', 'PotionOfMight_Apply'],
    edits: [['yang baru ditemukan mengalir di tubuh Anda.', 'baru mengalir deras di tubuhmu.']],
    reason: '称呼统一成 kamu、aku',
  },
  'PotionOfMight.desc': {
    from: ['remixed', 'PotionOfMight_Info'],
    edits: [
      [
        'Ramuan kuat ini akan bergerak melalui otot Anda, secara permanen meningkatkan kekuatan Anda sebanyak satu poin dan nyawa sebanyak lima poin.',
        'Cairan dahsyat ini mengalir ke otot-ototmu, menambah Kekuatan satu poin dan HP lima poin secara permanen.',
      ],
    ],
    reason: '来源句子不通顺、重复或漏了意思，用自己的译文',
  },
  'PotionOfMight.status': {
    from: ['remixed', 'PotionOfMight_StaApply'],
    edits: [['kekuatan, +5 nyawa', 'Kekuatan, +5 HP']],
    reason: '生命值全书统一写 HP',
  },
  'PotionOfMindVision.name': {
    from: ['shattered', 'items.potions.potionofmindvision.name'],
    edits: [['ramuan melihat pikiran', 'Ramuan Penglihatan Pikiran']],
    reason: '和状态名 Penglihatan pikiran 统一',
  },
  'PotionOfMindVision.desc': {
    from: ['shattered', 'items.potions.potionofmindvision.desc'],
    edits: [
      [
        'meminum ini, pikiranmu akan menyelaraskan ciri fisik makhluk di kejauhan, membuatmu dapat merasakan tanda-tanda makhluk hidup di balik dinding. Juga, ramuan ini akan membiarkanmu melihat menembus tembok dan pintu terdekat.',
        'meminumnya, pikiranmu selaras dengan jejak batin makhluk di kejauhan, sehingga kamu bisa merasakan kehadiran makhluk hidup di balik dinding. Ramuan ini juga membuatmu bisa melihat menembus dinding dan pintu di dekatmu.',
      ],
    ],
    reason: '和状态名 Penglihatan pikiran 统一',
  },
  'PotionOfMindVision.others': {
    from: ['shattered', 'items.potions.potionofmindvision.see_mobs'],
    edits: [
      [
        'kau dapat merasakan pikiran makhluk lain.',
        'kamu bisa merasakan kehadiran pikiran makhluk lain!',
      ],
    ],
    reason: '称呼统一成 kamu',
  },
  'PotionOfMindVision.alone': {
    from: ['shattered', 'items.potions.potionofmindvision.see_none'],
    edits: [
      [
        'Kau dapat merasakan bahwa kau sendirian di level ini sekarang.',
        'Entah bagaimana kamu tahu bahwa saat ini kamu sendirian di lantai ini.',
      ],
    ],
    reason: '来源句子不通顺、重复或漏了意思，用自己的译文',
  },
  'PotionOfParalyticGas.name': {
    from: ['remixed', 'PotionOfParalyticGas_Name'],
    edits: [['Melumpuhkan', 'Pelumpuh']],
    reason: '说明直译不通，按英文改写',
  },
  'PotionOfParalyticGas.desc': {
    from: ['shattered', 'items.potions.potionofparalyticgas.desc'],
    edits: [
      [
        'Ketika bereaksi dengan udara luar, cairan di ramuan ini akan menguap menjadi awan-awan kuning. Siapa pun yang menghirup awan itu akan langsung lumpuh, tidak dapat bergerak untuk sesaat sampai awannya menghilang. Item ini dapat dilempar dari jauh pada musuh untuk menjebak mereka.',
        'Begitu terkena udara terbuka, cairan di labu ini menguap menjadi kabut kuning yang membuat mati rasa. Siapa pun yang menghirupnya langsung lumpuh dan tetap tidak bisa bergerak beberapa saat setelah awannya hilang. Ramuan ini bisa dilempar ke musuh yang jauh agar mereka terkena gasnya.',
      ],
    ],
    reason: '药水说明直译不通',
  },
  'PotionOfPurity.name': ['remixed', 'PotionOfPurity_Name'],
  'PotionOfPurity.desc': {
    from: ['remixed', 'PotionOfPurity_Info'],
    edits: [
      [
        'Bahan ini akan langsung menghilangkan semua gas mematikan di suatu area. Meminum ini akan memberikan Anda kekebalan sementara dari gas seperti',
        'Reagen ini dengan cepat menetralkan semua gas berbahaya di area efeknya. Meminumnya memberimu kekebalan sementara terhadap gas semacam',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'PotionOfPurity.freshness': {
    from: ['shattered', 'items.potions.potionofpurity.freshness'],
    edits: [['Kau merasakan kesegaran', 'Kamu merasakan kesegaran yang']],
    reason: '称呼统一成 kamu',
  },
  'PotionOfPurity.noSmell': {
    from: ['remixed', 'PotionOfPurity_NoSmell'],
    edits: [
      ['Anda telah berhenti merasakan bau apapun!', 'Kamu telah berhenti mencium bau apa pun!'],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'PotionOfStrength.name': {
    from: ['remixed', 'PotionOfStrength_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'PotionOfStrength.desc': {
    from: ['shattered', 'items.potions.potionofstrength.desc'],
    edits: [
      [
        'yang kuat ini mengalir di ototmu, secara permanen menambah kekuatanmu satu poin.',
        'dahsyat ini mengalir ke otot-ototmu, menambah Kekuatan satu poin secara permanen.',
      ],
    ],
    reason: '说明直译不通，按英文改写',
  },
  'PotionOfStrength.apply': {
    from: ['remixed', 'PotionOfMight_Apply'],
    edits: [['yang baru ditemukan mengalir di tubuh Anda.', 'baru mengalir deras di tubuhmu.']],
    reason: '称呼统一成 kamu、aku',
  },
  'PotionOfStrength.status': {
    from: ['remixed', 'PotionOfStrength_StaApply'],
    edits: [['kekuatan', 'Kekuatan']],
    reason: '大小写、标点照英文',
  },
  'PotionOfToxicGas.name': {
    from: ['remixed', 'PotionOfToxicGas_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'PotionOfToxicGas.desc': {
    from: ['remixed', 'PotionOfToxicGas_Info'],
    edits: [
      [
        'botol bertekanan ini akan menyebabkan isinya meledak menjadi asap hijau beracun yang mematikan. Anda dapat memilih untuk melemparkan ramuan ini ke musuh terdekat daripada membuka ramuan ini',
        'kaca bertekanan ini akan membuat isinya meledak menjadi awan gas beracun hijau yang mematikan. Kamu mungkin lebih memilih melemparkannya ke musuh yang jauh daripada membukanya',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
} satisfies TranslationSources<typeof en>;
