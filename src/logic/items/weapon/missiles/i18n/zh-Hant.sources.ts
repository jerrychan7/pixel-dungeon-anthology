// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Boomerang.name': ['shattered', 'items.weapon.missiles.boomerang.name'],
  'Boomerang.info': ['shattered', 'items.weapon.missiles.boomerang.desc'],
  'CurareDart.name': ['remixed', 'CurareDart_Name'],
  'Dart.name': ['shattered', 'items.weapon.missiles.darts.dart.name'],
  'IncendiaryDart.name': ['shattered', 'items.weapon.missiles.darts.incendiarydart.name'],
  'IncendiaryDart.info': ['remixed', 'IncendiaryDart_Info'],
  'Javelin.name': ['shattered', 'items.weapon.missiles.javelin.name'],
  'MissileWeapon.title': ['remixed', 'MissileWeapon_Missiles'],
  'MissileWeapon.yes': ['remixed', 'MissileWeapon_Yes'],
  'MissileWeapon.no': ['remixed', 'MissileWeapon_No'],
  'MissileWeapon.sure': {
    from: ['remixed', 'MissileWeapon_Sure'],
    edits: [['您確定要將其用作近戰武器？', '你確定要把它當作近戰武器裝備嗎？']],
    reason: '按术语表统一称呼和写法',
  },
  'MissileWeapon.average': {
    from: ['remixed', 'MissileWeapon_Info1'],
    reason: '把 MissileWeapon_Info1 几段拼成整句',
  },
  'MissileWeapon.encumbered': ['remixed', 'MissileWeapon_Info2'],
  'MissileWeapon.strong': ['remixed', 'MissileWeapon_Info3'],
  'MissileWeapon.held': { from: ['remixed', 'MissileWeapon_Info4'], reason: '只差引号和空白' },
  'Shuriken.name': ['shattered', 'items.weapon.missiles.shuriken.name'],
  'Tamahawk.name': {
    from: ['remixed', 'Tamahawk_Name'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'CurareDart.info': { own: '自译，未经母语者审校' },
  'Dart.info': { own: '自译，未经母语者审校' },
  'Javelin.info': { own: '自译，未经母语者审校' },
  'Shuriken.info': { own: '自译，未经母语者审校' },
  'Tamahawk.info': ['remixed', 'Tamahawk_Info'],
} satisfies TranslationSources<typeof en>;
