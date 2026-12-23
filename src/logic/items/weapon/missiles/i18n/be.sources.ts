// 每条Беларуская出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Boomerang.name': ['shattered', 'items.weapon.missiles.boomerang.name'],
  'Boomerang.info': ['shattered', 'items.weapon.missiles.boomerang.desc'],
  'CurareDart.name': { own: '自译，未经母语者审校' },
  'CurareDart.info': { own: '自译，未经母语者审校' },
  'Dart.name': { own: '自译，未经母语者审校；旧译文不用：«дзід» — не «dart»' },
  'Dart.info': { own: '自译，未经母语者审校' },
  'IncendiaryDart.name': ['shattered', 'items.weapon.missiles.darts.incendiarydart.name'],
  'IncendiaryDart.info': { own: '自译，未经母语者审校' },
  'Javelin.name': ['shattered', 'items.weapon.missiles.javelin.name'],
  'Javelin.info': { own: '自译，未经母语者审校' },
  'MissileWeapon.title': { own: '自译，未经母语者审校' },
  'MissileWeapon.yes': ['shattered', 'items.artifacts.chaliceofblood.yes'],
  'MissileWeapon.no': {
    own: '自译，未经母语者审校；旧译文不用：мужчынскі род, героем можа быць жанчына',
  },
  'MissileWeapon.sure': { own: '自译，未经母语者审校' },
  'MissileWeapon.average': { own: '自译，未经母语者审校' },
  'MissileWeapon.encumbered': { own: '自译，未经母语者审校' },
  'MissileWeapon.strong': { own: '自译，未经母语者审校' },
  'MissileWeapon.held': { own: '自译，未经母语者审校' },
  'Shuriken.name': ['shattered', 'items.weapon.missiles.shuriken.name'],
  'Shuriken.info': { own: '自译，未经母语者审校' },
  'Tamahawk.name': ['shattered', 'items.weapon.missiles.tomahawk.name'],
  'Tamahawk.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
