// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Boomerang.name': ['shattered', 'items.weapon.missiles.boomerang.name'],
  'Boomerang.info': {
    own: '自译，未经母语者审校',
  },
  'CurareDart.name': {
    own: '自译，未经母语者审校',
  },
  'CurareDart.info': {
    own: '自译，未经母语者审校',
  },
  'Dart.name': ['shattered', 'items.weapon.missiles.darts.dart.name'],
  'Dart.info': {
    own: '自译，未经母语者审校',
  },
  'IncendiaryDart.name': {
    own: '自译，未经母语者审校',
  },
  'IncendiaryDart.info': {
    own: '自译，未经母语者审校',
  },
  'Javelin.name': ['shattered', 'items.weapon.missiles.javelin.name'],
  'Javelin.info': {
    own: '自译，未经母语者审校',
  },
  'MissileWeapon.title': {
    own: '自译，未经母语者审校',
  },
  'MissileWeapon.yes': {
    own: '自译，未经母语者审校',
  },
  'MissileWeapon.no': {
    own: '自译，未经母语者审校',
  },
  'MissileWeapon.sure': {
    from: ['remixed', 'MissileWeapon_Sure'],
    edits: [
      ['Czy aby na ', 'Na '],
      ['chcesz tego ', ''],
      ['ć ', 'ć tego '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'MissileWeapon.average': {
    own: '自译，未经母语者审校',
  },
  'MissileWeapon.encumbered': {
    own: '自译，未经母语者审校',
  },
  'MissileWeapon.strong': {
    own: '自译，未经母语者审校',
  },
  'MissileWeapon.held': {
    own: '自译，未经母语者审校',
  },
  'Shuriken.name': ['shattered', 'items.weapon.missiles.shuriken.name'],
  'Shuriken.info': {
    own: '自译，未经母语者审校',
  },
  'Tamahawk.name': ['shattered', 'items.weapon.missiles.tomahawk.name'],
  'Tamahawk.info': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
