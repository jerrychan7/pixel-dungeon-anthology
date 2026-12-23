// 每条Ελληνικά出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Boomerang.name': ['shattered', 'items.weapon.missiles.boomerang.name'],
  'Boomerang.info': ['shattered', 'items.weapon.missiles.boomerang.desc'],
  'CurareDart.name': ['remixed', 'CurareDart_Name'],
  'CurareDart.info': { own: '自译，未经母语者审校' },
  'Dart.name': {
    from: ['shattered', 'items.weapon.missiles.darts.dart.name'],
    edits: [['έλος', 'ελάκι']],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'Dart.info': { own: '自译，未经母语者审校' },
  'IncendiaryDart.name': {
    from: ['shattered', 'items.weapon.missiles.darts.incendiarydart.name'],
    edits: [['έλος', 'ελάκι']],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'IncendiaryDart.info': {
    from: ['remixed', 'IncendiaryDart_Info'],
    edits: [
      [
        'Η αιχμές σε αυτά τα βελάκια τα κάνουν να καρφώνονται στον στόχο, και οι ασταθείς χημικές τους ουσίες ξεσπάνε',
        'Οι αιχμές σε αυτά τα βελάκια τα κάνουν να καρφώνονται στον στόχο, ενώ οι ασταθείς χημικές ουσίες που είναι δεμένες πάνω τους ξεσπούν',
      ],
    ],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'Javelin.name': ['shattered', 'items.weapon.missiles.javelin.name'],
  'Javelin.info': { own: '自译，未经母语者审校' },
  'MissileWeapon.title': ['remixed', 'MissileWeapon_Missiles'],
  'MissileWeapon.yes': ['shattered', 'items.artifacts.chaliceofblood.yes'],
  'MissileWeapon.no': ['shattered', 'items.artifacts.chaliceofblood.no'],
  'MissileWeapon.sure': ['remixed', 'MissileWeapon_Sure'],
  'MissileWeapon.average': {
    from: ['remixed', 'MissileWeapon_Info1'],
    edits: [],
    reason: '首尾空白照英文',
  },
  'MissileWeapon.encumbered': {
    from: ['remixed', 'MissileWeapon_Info2'],
    edits: [
      [
        ' αιτίας της ανεπαρκούς σου δύναμης, η ακρίβεια και η ταχύτητα επίθεσης με αυτό το όπλο (%s',
        'αιτίας της ανεπαρκούς σου δύναμης, η ακρίβεια και η ταχύτητα επίθεσης με αυτό το όπλο ({name}',
      ],
    ],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'MissileWeapon.strong': ['remixed', 'MissileWeapon_Info3'],
  'MissileWeapon.held': ['remixed', 'MissileWeapon_Info4'],
  'Shuriken.name': ['shattered', 'items.weapon.missiles.shuriken.name'],
  'Shuriken.info': { own: '自译，未经母语者审校' },
  'Tamahawk.name': {
    from: ['remixed', 'Tamahawk_Name'],
    edits: [],
    reason: '次序更高的仓库里同一句英文用在别的东西上，不套用',
  },
  'Tamahawk.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
