// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Boomerang.name': {
    own: '自译，未经母语者审校',
  },
  'Boomerang.info': {
    own: '自译，未经母语者审校',
  },
  'CurareDart.name': ['remixed', 'CurareDart_Name'],
  'CurareDart.info': {
    own: '自译，未经母语者审校',
  },
  'Dart.name': {
    own: '自译，未经母语者审校',
  },
  'Dart.info': {
    own: '自译，未经母语者审校',
  },
  'IncendiaryDart.name': {
    own: '自译，未经母语者审校',
  },
  'IncendiaryDart.info': {
    own: '自译，未经母语者审校',
  },
  'Javelin.name': {
    own: '自译，未经母语者审校',
  },
  'Javelin.info': {
    own: '自译，未经母语者审校',
  },
  'MissileWeapon.title': {
    own: '自译，未经母语者审校',
  },
  'MissileWeapon.yes': {
    from: ['shattered', 'items.artifacts.chaliceofblood.yes'],
    edits: [
      ['розумію, ', 'знаю, '],
      ['о я ', 'о '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'MissileWeapon.no': {
    own: '自译，未经母语者审校',
  },
  'MissileWeapon.sure': {
    own: '自译，未经母语者审校',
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
  'Tamahawk.name': ['remixed', 'Tamahawk_Name'],
  'Tamahawk.info': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
