// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Boomerang.name': ['shattered', 'items.weapon.missiles.boomerang.name'],
  'Boomerang.info': ['shattered', 'items.weapon.missiles.boomerang.desc'],
  'CurareDart.name': ['espd', 'items.weapon.missiles.curaredart.name'],
  'CurareDart.info': ['espd', 'items.weapon.missiles.curaredart.desc'],
  'Dart.name': ['shattered', 'items.weapon.missiles.darts.dart.name'],
  'Dart.info': ['espd', 'items.weapon.missiles.dart.desc'],
  'IncendiaryDart.name': ['shattered', 'items.weapon.missiles.darts.incendiarydart.name'],
  'IncendiaryDart.info': ['espd', 'items.weapon.missiles.incendiarydart.desc'],
  'Javelin.name': ['shattered', 'items.weapon.missiles.javelin.name'],
  'Javelin.info': ['espd', 'items.weapon.missiles.javelin.desc'],
  'MissileWeapon.title': ['espd', 'items.weapon.missiles.missileweapon.missiles'],
  'MissileWeapon.yes': ['espd', 'items.weapon.missiles.missileweapon.yes'],
  'MissileWeapon.no': ['espd', 'items.weapon.missiles.missileweapon.no'],
  'MissileWeapon.sure': ['espd', 'items.weapon.missiles.missileweapon.sure'],
  'MissileWeapon.average': { own: '自译：三家没有这句英文的现成译文' },
  'MissileWeapon.encumbered': {
    from: ['remixed', 'MissileWeapon_Info2'],
    reason: '把 MissileWeapon_Info2 几段拼成整句',
  },
  'MissileWeapon.strong': {
    from: ['remixed', 'MissileWeapon_Info3'],
    reason: '把 MissileWeapon_Info3 几段拼成整句',
  },
  'MissileWeapon.held': { from: ['remixed', 'MissileWeapon_Info4'], reason: '只差引号和空白' },
  'Shuriken.name': ['shattered', 'items.weapon.missiles.shuriken.name'],
  'Shuriken.info': ['espd', 'items.weapon.missiles.shuriken.desc'],
  'Tamahawk.name': ['espd', 'items.weapon.missiles.tamahawk.name'],
  'Tamahawk.info': ['espd', 'items.weapon.missiles.tamahawk.desc'],
} satisfies TranslationSources<typeof en>;
