// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Boomerang.name': ['shattered', 'items.weapon.missiles.boomerang.name'],
  'Boomerang.info': {
    from: ['shattered', 'items.weapon.missiles.boomerang.desc'],
    edits: [['вернется', 'вернётся']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'CurareDart.name': ['remixed', 'CurareDart_Name'],
  'CurareDart.info': ['remixed', 'CurareDart_Info'],
  'Dart.name': ['shattered', 'items.weapon.missiles.darts.dart.name'],
  'Dart.info': { own: '自译，未经母语者审校' },
  'IncendiaryDart.name': ['shattered', 'items.weapon.missiles.darts.incendiarydart.name'],
  'IncendiaryDart.info': ['remixed', 'IncendiaryDart_Info'],
  'Javelin.name': ['shattered', 'items.weapon.missiles.javelin.name'],
  'Javelin.info': {
    from: ['remixed', 'Javelin_Info'],
    edits: [['цель,', 'цель']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'MissileWeapon.title': ['remixed', 'MissileWeapon_Missiles'],
  'MissileWeapon.yes': {
    from: ['remixed', 'MissileWeapon_Yes'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'MissileWeapon.no': {
    from: ['remixed', 'MissileWeapon_No'],
    edits: [['я передумал', 'не стоит']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'MissileWeapon.sure': {
    from: ['remixed', 'MissileWeapon_Sure'],
    edits: [
      ['Ты уверен, что', 'Точно'],
      ['использовать', 'надеть'],
      ['в качестве оружия', 'как оружие'],
    ],
    reason: '按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'MissileWeapon.average': {
    from: ['remixed', 'MissileWeapon_Info1'],
    reason: '把 MissileWeapon_Info1 几段拼成整句',
  },
  'MissileWeapon.encumbered': { own: '自译，未经母语者审校' },
  'MissileWeapon.strong': {
    from: ['remixed', 'MissileWeapon_Info3'],
    edits: [
      [
        'более чем достаточной силы, количество урона от оружия %s увеличено.',
        'избытка силы урон этим оружием (%s) повышен.',
      ],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'MissileWeapon.held': ['remixed', 'MissileWeapon_Info4'],
  'Shuriken.name': ['shattered', 'items.weapon.missiles.shuriken.name'],
  'Shuriken.info': {
    from: ['remixed', 'Shuriken_Info'],
    edits: [['с большой скоростью.', 'очень часто, один за другим.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Tamahawk.name': ['remixed', 'Tamahawk_Name'],
  'Tamahawk.info': ['remixed', 'Tamahawk_Info'],
} satisfies TranslationSources<typeof en>;
