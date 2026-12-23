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
  'MissileWeapon.title': {
    from: ['remixed', 'MissileWeapon_Missiles'],
    edits: [['飛び道具', '投擲武器']],
    reason: '按术语表统一称呼和写法',
  },
  'MissileWeapon.yes': {
    from: ['remixed', 'MissileWeapon_Yes'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'MissileWeapon.no': {
    from: ['remixed', 'MissileWeapon_No'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'MissileWeapon.sure': ['remixed', 'MissileWeapon_Sure'],
  'MissileWeapon.average': {
    from: ['remixed', 'MissileWeapon_Info1'],
    reason: '把 MissileWeapon_Info1 几段拼成整句',
  },
  'MissileWeapon.encumbered': ['remixed', 'MissileWeapon_Info2'],
  'MissileWeapon.strong': {
    from: ['remixed', 'MissileWeapon_Info3'],
    edits: [
      [
        'あなたの力が十分なので、この %s のダメージが増加する。',
        'あなたの力が有り余っているため、この {name} のダメージが増加する。',
      ],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'MissileWeapon.held': { from: ['remixed', 'MissileWeapon_Info4'], reason: '只差引号和空白' },
  'Shuriken.name': ['shattered', 'items.weapon.missiles.shuriken.name'],
  'Tamahawk.name': ['remixed', 'Tamahawk_Name'],
  'CurareDart.info': ['remixed', 'CurareDart_Info'],
  'Dart.info': { own: '自译，未经母语者审校' },
  'Javelin.info': { own: '自译，未经母语者审校' },
  'Shuriken.info': ['remixed', 'Shuriken_Info'],
  'Tamahawk.info': ['remixed', 'Tamahawk_Info'],
} satisfies TranslationSources<typeof en>;
