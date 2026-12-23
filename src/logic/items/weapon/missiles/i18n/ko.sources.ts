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
  'MissileWeapon.yes': {
    own: '取自 remixed:MissileWeapon_Yes；更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'MissileWeapon.no': {
    own: '取自 remixed:MissileWeapon_No；更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'MissileWeapon.sure': ['remixed', 'MissileWeapon_Sure'],
  'MissileWeapon.average': { own: '由 remixed 的 MissileWeapon_Info1 拼成整句；句末补一个空格' },
  'MissileWeapon.encumbered': { own: '由 remixed 的 MissileWeapon_Info2 拼成整句' },
  'MissileWeapon.strong': { own: '由 remixed 的 MissileWeapon_Info3 拼成整句' },
  'MissileWeapon.held': {
    own: '取自 remixed:MissileWeapon_Info4，按安卓字符串的规则处理了引号、空白或占位',
  },
  'Shuriken.name': ['shattered', 'items.weapon.missiles.shuriken.name'],
  'Tamahawk.name': {
    own: '取自 remixed:Tamahawk_Name；更高次序仓库里同一句英文用在别的东西上，不套用',
  },
} satisfies TranslationSources<typeof en>;
