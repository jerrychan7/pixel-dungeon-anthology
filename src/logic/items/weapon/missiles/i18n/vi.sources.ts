// 每条越南语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Boomerang.name': { own: '自译，未经母语者审校' },
  'Boomerang.info': {
    from: ['shattered', 'items.weapon.missiles.boomerang.desc'],
    edits: [
      [
        'Khi được ném vào kẻ địch, vật ném phẳng hình cong này sẽ quay về tay của người ném nó.',
        'Ném vào kẻ địch, món vũ khí bằng gỗ dẹt và cong này sẽ quay về tay người ném.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'CurareDart.name': {
    from: ['remixed', 'CurareDart_Name'],
    edits: [['tiêm curare', 'phi tiêu tẩm curare']],
    reason: '对照英文改正，未经母语者审校',
  },
  'CurareDart.info': { own: '自译，未经母语者审校' },
  'Dart.name': ['shattered', 'items.weapon.missiles.darts.dart.name'],
  'Dart.info': { own: '自译，未经母语者审校' },
  'IncendiaryDart.name': ['shattered', 'items.weapon.missiles.darts.incendiarydart.name'],
  'IncendiaryDart.info': ['remixed', 'IncendiaryDart_Info'],
  'Javelin.name': ['shattered', 'items.weapon.missiles.javelin.name'],
  'Javelin.info': { own: '自译，未经母语者审校' },
  'MissileWeapon.title': {
    from: ['remixed', 'MissileWeapon_Missiles'],
    edits: [['Vũ khí phóng xạ', 'Vũ khí ném']],
    reason: '对照英文改正，未经母语者审校',
  },
  'MissileWeapon.yes': { own: '自译，未经母语者审校' },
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
        'Vì thể lực không đủ, độ chính xác và tốc độ tấn công của bạn với %1$s này bị giảm.',
        'Do không đủ sức mạnh, độ chính xác và tốc độ tấn công của bạn với {name} bị giảm.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'MissileWeapon.strong': {
    from: ['remixed', 'MissileWeapon_Info3'],
    edits: [
      [
        'Do sức mạnh thừa của bạn, sát thương của đòn tấn công với %s này bị tăng lên.',
        'Nhờ sức mạnh dư thừa, sát thương đòn đánh của bạn với {name} được tăng lên.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'MissileWeapon.held': ['remixed', 'MissileWeapon_Info4'],
  'Shuriken.name': { own: '自译，未经母语者审校' },
  'Shuriken.info': { own: '自译，未经母语者审校' },
  'Tamahawk.name': {
    from: ['remixed', 'Tamahawk_Name'],
    edits: [],
    reason: '次序更高的仓库里同一句英文用在别的东西上，不套用',
  },
  'Tamahawk.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
