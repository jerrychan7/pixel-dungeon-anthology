// 每条Nederlands出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Boomerang.name': ['shattered', 'items.weapon.missiles.boomerang.name'],
  'Boomerang.info': ['shattered', 'items.weapon.missiles.boomerang.desc'],
  'CurareDart.name': {
    from: ['remixed', 'CurareDart_Name'],
    edits: [['curare pijl', 'curarepijl']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'CurareDart.info': { own: '自译，未经母语者审校' },
  'Dart.name': ['shattered', 'items.weapon.missiles.darts.dart.name'],
  'Dart.info': { own: '自译，未经母语者审校' },
  'IncendiaryDart.name': ['shattered', 'items.weapon.missiles.darts.incendiarydart.name'],
  'IncendiaryDart.info': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Javelin.name': ['shattered', 'items.weapon.missiles.javelin.name'],
  'Javelin.info': { own: '自译，未经母语者审校' },
  'MissileWeapon.title': { own: '原译文不能直接用；自译，未经母语者审校' },
  'MissileWeapon.yes': ['shattered', 'items.artifacts.chaliceofblood.yes'],
  'MissileWeapon.no': ['shattered', 'items.artifacts.chaliceofblood.no'],
  'MissileWeapon.sure': { own: '原译文不能直接用；自译，未经母语者审校' },
  'MissileWeapon.average': {
    from: ['remixed', 'MissileWeapon_Info1'],
    edits: [],
    reason: '首尾空白照英文',
  },
  'MissileWeapon.encumbered': { own: '原译文不能直接用；自译，未经母语者审校' },
  'MissileWeapon.strong': { own: '原译文不能直接用；自译，未经母语者审校' },
  'MissileWeapon.held': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Shuriken.name': ['shattered', 'items.weapon.missiles.shuriken.name'],
  'Shuriken.info': { own: '自译，未经母语者审校' },
  'Tamahawk.name': ['shattered', 'items.weapon.missiles.tomahawk.name'],
  'Tamahawk.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
