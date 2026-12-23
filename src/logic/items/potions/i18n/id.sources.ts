// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Potion.harmfulTitle': ['shattered', 'items.potions.potion.harmful'],
  'Potion.beneficialTitle': ['shattered', 'items.potions.potion.beneficial'],
  'Potion.yes': ['shattered', 'items.potions.potion.yes'],
  'Potion.no': ['shattered', 'items.potions.potion.no'],
  'Potion.sureDrink': {
    from: ['shattered', 'items.potions.potion.sure_drink'],
    edits: [
      [
        'Kau yakin ingin meminumnya? Kau mungkin seharusnya melempar ramuan seperti ini kepada',
        'Yakin mau meminumnya? Biasanya ramuan seperti ini sebaiknya dilemparkan ke',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Potion.sureThrow': {
    from: ['shattered', 'items.potions.potion.sure_throw'],
    edits: [
      [
        'Kau yakin ingin melemparnya? Lebih masuk akal jika ramuan itu',
        'Yakin mau melemparnya? Biasanya lebih masuk akal jika',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Potion.shatter': {
    from: ['remixed', 'Potion_Shatter'],
    edits: [
      [
        'Botolnya pecah dan cairan %s terpercik dengan tidak',
        'Labunya pecah dan cairan {color} terpercik tanpa',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Potion.unknownName': { own: '自译，未经母语者审校' },
  'Potion.unknownInfo': {
    from: ['remixed', 'Potion_Info'],
    edits: [
      [
        'Botol ini terisi dengan cairan %s yang berputar-putar. Siapa yang tahu apa yang akan terjadi saat',
        'Labu ini berisi cairan {color} yang berpusar. Siapa tahu apa jadinya jika',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Potion.colors.turquoise': ['remixed', 'Potion_Colors_0'],
  'Potion.colors.crimson': { own: '自译，未经母语者审校' },
  'Potion.colors.azure': { own: '自译，未经母语者审校' },
  'Potion.colors.jade': ['remixed', 'Potion_Colors_3'],
  'Potion.colors.golden': ['remixed', 'Potion_Colors_4'],
  'Potion.colors.magenta': ['remixed', 'Potion_Colors_5'],
  'Potion.colors.charcoal': { own: '自译，未经母语者审校' },
  'Potion.colors.ivory': { own: '自译，未经母语者审校' },
  'Potion.colors.amber': {
    from: ['remixed', 'Potion_Colors_8'],
    edits: [['amber', 'ambar']],
    reason: '对照英文订正并统一术语',
  },
  'Potion.colors.bistre': { own: '自译，未经母语者审校' },
  'Potion.colors.indigo': ['remixed', 'Potion_Colors_10'],
  'Potion.colors.silver': ['remixed', 'Potion_Colors_11'],
  'PotionOfExperience.name': {
    from: ['shattered', 'items.potions.potionofexperience.name'],
    edits: [['ramuan pengalaman', 'Ramuan Pengalaman']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfExperience.desc': {
    from: ['shattered', 'items.potions.potionofexperience.desc'],
    edits: [
      [
        'yang tersimpan dalam bentuk cair, meminum ini akan langsung menaikkan pengalaman levelmu.',
        'dari begitu banyak pertempuran yang disarikan menjadi cairan; tegukan ini langsung menaikkan level pengalamanmu.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfFrost.name': {
    from: ['shattered', 'items.potions.potionoffrost.name'],
    edits: [['ramuan es', 'Ramuan Beku']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfFrost.desc': {
    from: ['remixed', 'PotionOfFrost_Info'],
    edits: [
      [
        'Saat terkena dengan udara luar, ramuan ini akan menguap menjadi awan dingin, menyebabkan semua makhluk yang menyentuhnya menjadi beku di tempat, dan tidak dapat melakukan sesuatu dan',
        'Begitu terkena udara terbuka, zat ini menguap menjadi awan beku yang membuat makhluk apa pun yang menyentuhnya membeku di tempat, tidak bisa bertindak maupun',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfHealing.name': {
    from: ['shattered', 'items.potions.potionofhealing.name'],
    edits: [['ramuan penyembuhan', 'Ramuan Penyembuhan']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfHealing.desc': {
    from: ['remixed', 'PotionOfHealing_Info'],
    edits: [
      [
        'Ramuan yang secara instan akan mengembalikan semua nyawa Anda',
        'Eliksir yang langsung memulihkan HP-mu sampai penuh',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfHealing.apply': {
    from: ['remixed', 'PotionOfHealing_Apply'],
    edits: [['Luka Anda', 'Lukamu']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfInvisibility.name': { own: '自译，未经母语者审校' },
  'PotionOfInvisibility.desc': {
    from: ['remixed', 'PotionOfInvisibility_Info'],
    edits: [
      [
        'akan membuat Anda tidak terlihat sementara. Selama tidak terlihat, musuh tidak dapat melihat Anda. Menyerang musuh, dan juga mengunakan tongkat atau gulungan di hadapan',
        'membuatmu tak terlihat untuk sementara. Selama tak terlihat, musuh tidak bisa melihatmu. Menyerang musuh, atau memakai tongkat maupun gulungan di depan',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfInvisibility.apply': {
    from: ['shattered', 'items.potions.potionofinvisibility.invisible'],
    edits: [
      ['Kau melihat tanganmu jadi tembus pandang!', 'Kamu melihat tanganmu menjadi tak terlihat!'],
    ],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfLevitation.name': {
    from: ['shattered', 'items.potions.potionoflevitation.name'],
    edits: [['ramuan melayang', 'Ramuan Melayang']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfLevitation.desc': {
    from: ['remixed', 'PotionOfLevitation_Info'],
    edits: [
      [
        'akan membuat Anda melayang-layang di udara, mampu melayang dengan mudah di atas perangkap. Api dan gas mengisi udara, bagaimanapun, dan tidak dapat dilewati saat mengudara.',
        'membuatmu melayang di udara, sehingga bisa dengan mudah melintas di atas jebakan. Namun api dan gas memenuhi udara dan tidak bisa dihindari saat melayang.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfLevitation.apply': {
    from: ['shattered', 'items.potions.potionoflevitation.float'],
    edits: [['Kau melayang di', 'Kamu melayang ke']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfLiquidFlame.name': {
    from: ['shattered', 'items.potions.potionofliquidflame.name'],
    edits: [['ramuan api cair', 'Ramuan Api Cair']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfLiquidFlame.desc': {
    from: ['shattered', 'items.potions.potionofliquidflame.desc'],
    edits: [
      [
        'Ramuan ini mengandung bahan tidak stabil yang akan terbakar saat bersentuhan dengan udara luar.',
        'Labu ini berisi senyawa tidak stabil yang akan menyambar menjadi api begitu terkena udara terbuka.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfMight.name': {
    from: ['remixed', 'PotionOfMight_Name'],
    edits: [['Kehebatan', 'Keperkasaan']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfMight.apply': {
    from: ['remixed', 'PotionOfMight_Apply'],
    edits: [['yang baru ditemukan mengalir di tubuh Anda.', 'baru mengalir deras di tubuhmu.']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfMight.desc': { own: '自译，未经母语者审校' },
  'PotionOfMight.status': { own: '自译，未经母语者审校' },
  'PotionOfMindVision.name': {
    from: ['shattered', 'items.potions.potionofmindvision.name'],
    edits: [['ramuan melihat pikiran', 'Ramuan Penglihatan Batin']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfMindVision.desc': {
    from: ['shattered', 'items.potions.potionofmindvision.desc'],
    edits: [
      [
        'meminum ini, pikiranmu akan menyelaraskan ciri fisik makhluk di kejauhan, membuatmu dapat merasakan tanda-tanda makhluk hidup di balik dinding. Juga, ramuan ini akan membiarkanmu melihat menembus tembok dan pintu terdekat.',
        'meminumnya, pikiranmu selaras dengan jejak batin makhluk di kejauhan, sehingga kamu bisa merasakan kehadiran makhluk hidup di balik dinding. Ramuan ini juga membuatmu bisa melihat menembus dinding dan pintu di dekatmu.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfMindVision.others': {
    from: ['shattered', 'items.potions.potionofmindvision.see_mobs'],
    edits: [
      [
        'kau dapat merasakan pikiran makhluk lain.',
        'kamu bisa merasakan kehadiran pikiran makhluk lain!',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfMindVision.alone': { own: '自译，未经母语者审校' },
  'PotionOfParalyticGas.name': {
    from: ['shattered', 'items.potions.potionofparalyticgas.name'],
    edits: [['ramuan gas pelumpuh', 'Ramuan Gas Pelumpuh']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfParalyticGas.desc': {
    from: ['shattered', 'items.potions.potionofparalyticgas.desc'],
    edits: [
      [
        'Ketika bereaksi dengan udara luar, cairan di ramuan ini akan menguap menjadi awan-awan kuning. Siapa pun yang menghirup awan itu akan langsung lumpuh, tidak dapat bergerak untuk sesaat sampai awannya menghilang. Item ini dapat dilempar dari jauh pada musuh untuk menjebak mereka.',
        'Begitu terkena udara terbuka, cairan di labu ini menguap menjadi kabut kuning yang membuat mati rasa. Siapa pun yang menghirupnya langsung lumpuh dan tetap tidak bisa bergerak beberapa saat setelah awannya hilang. Ramuan ini bisa dilempar ke musuh yang jauh agar mereka terkena gasnya.',
      ],
    ],
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
  'PotionOfPurity.freshness': {
    from: ['shattered', 'items.potions.potionofpurity.freshness'],
    edits: [['Kau merasakan kesegaran', 'Kamu merasakan kesegaran yang']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfPurity.noSmell': { own: '自译，未经母语者审校' },
  'PotionOfStrength.name': {
    from: ['shattered', 'items.potions.potionofstrength.name'],
    edits: [['ramuan kekuatan', 'Ramuan Kekuatan']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfStrength.desc': {
    from: ['shattered', 'items.potions.potionofstrength.desc'],
    edits: [
      [
        'yang kuat ini mengalir di ototmu, secara permanen menambah kekuatanmu satu poin.',
        'dahsyat ini mengalir ke otot-ototmu, menambah Kekuatan satu poin secara permanen.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfStrength.apply': {
    from: ['remixed', 'PotionOfStrength_Apply'],
    edits: [['yang baru ditemukan mengalir di tubuh Anda.', 'baru mengalir deras di tubuhmu.']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfStrength.status': { own: '自译，未经母语者审校' },
  'PotionOfToxicGas.name': {
    from: ['shattered', 'items.potions.potionoftoxicgas.name'],
    edits: [['ramuan gas beracun', 'Ramuan Gas Beracun']],
    reason: '对照英文订正并统一术语',
  },
  'PotionOfToxicGas.desc': {
    from: ['shattered', 'items.potions.potionoftoxicgas.desc'],
    edits: [
      [
        'Jika kau membuka atau memecahkan ramuan ini, maka ramuan ini akan meledak menjadi awan racun kehijauan yang mematikan. Mungkin kau seharusnya melempar ramuan ini ke musuh yang jauh daripada membukanya langsung di tempat.',
        'Membuka atau memecahkan kaca bertekanan ini akan membuat isinya meledak menjadi awan gas beracun hijau yang mematikan. Kamu mungkin lebih memilih melemparkannya ke musuh yang jauh daripada membukanya dengan tangan.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
} satisfies TranslationSources<typeof en>;
