// 每条Türkçe出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Boomerang.name': ['shattered', 'items.weapon.missiles.boomerang.name'],
  'Boomerang.info': {
    from: ['shattered', 'items.weapon.missiles.boomerang.desc'],
    edits: [
      [
        'fırlatılan bu düz, tahta, kıvrık menzilli silah fırlatıcısı',
        'atılan bu yassı, eğri tahta silah, ata',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'CurareDart.name': {
    from: ['remixed', 'CurareDart_Name'],
    edits: [['zehirli', 'küraralı']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'CurareDart.info': { own: '自译，未经母语者审校' },
  'Dart.name': { own: '自译，未经母语者审校' },
  'Dart.info': { own: '自译，未经母语者审校' },
  'IncendiaryDart.name': {
    from: ['shattered', 'items.weapon.missiles.darts.incendiarydart.name'],
    edits: [['nıcı dart', 'kıcı ok']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'IncendiaryDart.info': {
    from: ['remixed', 'IncendiaryDart_Info'],
    edits: [
      [
        'dartların her birinin üzerindeki sivri uç, uzunluğuna bağlı dengesiz bileşikler parlak alevlere dönüşürken onu hedefine sabitlemek için tasarlanmıştı',
        'okların her birindeki sivri uç onu hedefe saplamak için tasarlanmış; gövdesine bağlı kararsız bileşikler ise parlak alevlerle patla',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Javelin.name': ['shattered', 'items.weapon.missiles.javelin.name'],
  'Javelin.info': { own: '自译，未经母语者审校' },
  'MissileWeapon.title': ['remixed', 'MissileWeapon_Missiles'],
  'MissileWeapon.yes': ['shattered', 'items.artifacts.chaliceofblood.yes'],
  'MissileWeapon.no': ['shattered', 'items.artifacts.chaliceofblood.no'],
  'MissileWeapon.sure': {
    from: ['remixed', 'MissileWeapon_Sure'],
    edits: [
      [
        'Saldırı silahı olarak kullanmak istediğine emin misi',
        'Bunu gerçekten yakın dövüş silahı olarak kuşanmak istiyor musu',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'MissileWeapon.average': {
    from: ['remixed', 'MissileWeapon_Info1'],
    edits: [['saldırı gücü %d', 'hasarı vuruş başına {damage}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'MissileWeapon.encumbered': {
    from: ['remixed', 'MissileWeapon_Info2'],
    edits: [
      [
        '%s için yetersiz olduğu için saldırı hızın ve isabetin düşük',
        'yetersiz olduğu için bu silahla ({name}) saldırı isabetin ve hızın düşüyor',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'MissileWeapon.strong': {
    from: ['remixed', 'MissileWeapon_Info3'],
    edits: [
      [
        'Gücün çok fazla olduğu için ,%s ile yaptığın atakların hızı ve isabeti',
        'Fazla gücün sayesinde bu silahla ({name}) verdiğin hasar',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'MissileWeapon.held': {
    from: ['remixed', 'MissileWeapon_Info4'],
    edits: [['%1$s saldırı sırasında kullanmak için', '{name} elinde']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Shuriken.name': ['shattered', 'items.weapon.missiles.shuriken.name'],
  'Shuriken.info': { own: '自译，未经母语者审校' },
  'Tamahawk.name': {
    from: ['remixed', 'Tamahawk_Name'],
    edits: [['Kızılderili baltas', 'savaş baltacığ']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Tamahawk.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
