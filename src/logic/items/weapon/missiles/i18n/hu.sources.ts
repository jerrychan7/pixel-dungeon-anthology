// 每条匈牙利语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Boomerang.name': ['shattered', 'items.weapon.missiles.boomerang.name'],
  'Boomerang.info': ['shattered', 'items.weapon.missiles.boomerang.desc'],
  'CurareDart.name': {
    from: ['remixed', 'CurareDart_Name'],
    edits: [['kuráre dart', 'kurárés dárda']],
    reason: '对照英文改正，未经母语者审校',
  },
  'CurareDart.info': { own: '自译，未经母语者审校' },
  'Dart.name': ['shattered', 'items.weapon.missiles.darts.dart.name'],
  'Dart.info': { own: '自译，未经母语者审校' },
  'IncendiaryDart.name': ['shattered', 'items.weapon.missiles.darts.incendiarydart.name'],
  'IncendiaryDart.info': {
    from: ['remixed', 'IncendiaryDart_Info'],
    edits: [
      [
        'Ezeknek a dartoknak a hegye arra lett tervezve, hogy belefúródjon a célba, viszont a rákötött instabil összetevők szép kis tüzet okoznak becsapódáskor.',
        'E dárdák tüskéje arra való, hogy a célpontba fúródjon, miközben a szárukra szíjazott instabil vegyületek ragyogó lángra lobbannak.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Javelin.name': ['shattered', 'items.weapon.missiles.javelin.name'],
  'Javelin.info': { own: '自译，未经母语者审校' },
  'MissileWeapon.title': {
    from: ['remixed', 'MissileWeapon_Missiles'],
    edits: [['Rakétafegyver', 'Hajítófegyver']],
    reason: '对照英文改正，未经母语者审校',
  },
  'MissileWeapon.yes': ['shattered', 'items.artifacts.chaliceofblood.yes'],
  'MissileWeapon.no': { own: '自译，未经母语者审校' },
  'MissileWeapon.sure': {
    from: ['remixed', 'MissileWeapon_Sure'],
    edits: [
      [
        'Ezt tényleg kézifegyverként akarod hordani?',
        'Tényleg közelharci fegyverként akarod a kezedbe venni?',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'MissileWeapon.average': {
    from: ['remixed', 'MissileWeapon_Info1'],
    edits: [
      [
        'Általánosan ez a fegyver %d pont sebzést okoz',
        '\n\nEnnek a fegyvernek az átlagos sebzése {damage} pont ütésenként. ',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'MissileWeapon.encumbered': {
    from: ['remixed', 'MissileWeapon_Info2'],
    edits: [
      [
        'A gyenge erőnléted miatt a pontossága és a gyorsasága minden támadásodnak ezzel a/az %s csökken.',
        'A kevés erőd miatt ezzel a fegyverrel ({name}) pontatlanabbul és lassabban támadsz.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'MissileWeapon.strong': {
    from: ['remixed', 'MissileWeapon_Info3'],
    edits: [
      [
        'A rendkívüli erőnléted miatt a pontossága és a gyorsasága minden támadásodnak ezzel a/az %s nő.',
        'A fölös erődnek köszönhetően ezzel a fegyverrel ({name}) nagyobbat sebzel.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'MissileWeapon.held': {
    from: ['remixed', 'MissileWeapon_Info4'],
    edits: [['Már a kezedbe van a %s', '\n\nKészenlétben tartod ezt a fegyvert: {name}.']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Shuriken.name': {
    from: ['remixed', 'Shuriken_Name'],
    edits: [['Dobócsillag', 'shuriken']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Shuriken.info': { own: '自译，未经母语者审校' },
  'Tamahawk.name': {
    from: ['remixed', 'Tamahawk_Name'],
    edits: [['Csatabárd', 'tomahawk']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Tamahawk.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
