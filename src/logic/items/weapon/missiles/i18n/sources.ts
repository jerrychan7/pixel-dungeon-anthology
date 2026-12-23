// 每个英文词条出自原版哪里，测试按它逐条核对。新写的。

import type { JavaSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'Boomerang.name': ['items/weapon/missiles/Boomerang', 'name'],
  'Boomerang.info': ['items/weapon/missiles/Boomerang', 'desc()'],
  'CurareDart.name': ['items/weapon/missiles/CurareDart', 'name'],
  'CurareDart.info': ['items/weapon/missiles/CurareDart', 'desc()'],
  'Dart.name': ['items/weapon/missiles/Dart', 'name'],
  'Dart.info': ['items/weapon/missiles/Dart', 'desc()'],
  'IncendiaryDart.name': ['items/weapon/missiles/IncendiaryDart', 'name'],
  'IncendiaryDart.info': ['items/weapon/missiles/IncendiaryDart', 'desc()'],
  'Javelin.name': ['items/weapon/missiles/Javelin', 'name'],
  'Javelin.info': ['items/weapon/missiles/Javelin', 'desc()'],
  'MissileWeapon.title': ['items/weapon/missiles/MissileWeapon', 'TXT_MISSILES'],
  'MissileWeapon.yes': ['items/weapon/missiles/MissileWeapon', 'TXT_YES'],
  'MissileWeapon.no': ['items/weapon/missiles/MissileWeapon', 'TXT_NO'],
  'MissileWeapon.sure': ['items/weapon/missiles/MissileWeapon', 'TXT_R_U_SURE'],
  'MissileWeapon.average': { own: '原版是几段拼起来的句子，这里写成整句' },
  'MissileWeapon.encumbered': ['items/weapon/missiles/MissileWeapon', 'info()', 2],
  'MissileWeapon.strong': ['items/weapon/missiles/MissileWeapon', 'info()', 3],
  'MissileWeapon.held': ['items/weapon/missiles/MissileWeapon', 'info()', 4],
  'Shuriken.name': ['items/weapon/missiles/Shuriken', 'name'],
  'Shuriken.info': ['items/weapon/missiles/Shuriken', 'desc()'],
  'Tamahawk.name': ['items/weapon/missiles/Tamahawk', 'name'],
  'Tamahawk.info': ['items/weapon/missiles/Tamahawk', 'desc()'],
} satisfies JavaSources<typeof en>;
