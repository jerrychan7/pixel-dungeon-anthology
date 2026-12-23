// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Boomerang.name': ['shattered', 'items.weapon.missiles.boomerang.name'],
  'Boomerang.info': ['shattered', 'items.weapon.missiles.boomerang.desc'],
  'CurareDart.name': ['remixed', 'CurareDart_Name'],
  'CurareDart.info': {
    from: ['remixed', 'CurareDart_Info'],
    edits: [['não fazer muito dano', 'não causam muito dano']],
    reason: '按术语表、上下文和原版意思改过',
  },
  'Dart.name': ['shattered', 'items.weapon.missiles.darts.dart.name'],
  'Dart.info': {
    own: '自译，未经母语者审校',
  },
  'IncendiaryDart.name': ['shattered', 'items.weapon.missiles.darts.incendiarydart.name'],
  'IncendiaryDart.info': ['remixed', 'IncendiaryDart_Info'],
  'Javelin.name': {
    from: ['remixed', 'Javelin_Name'],
    reason: '译名表取 remixed 的叫法',
  },
  'Javelin.info': {
    own: '自译，未经母语者审校',
  },
  'MissileWeapon.title': ['remixed', 'MissileWeapon_Missiles'],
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
  'MissileWeapon.encumbered': {
    own: '自译，未经母语者审校',
  },
  'MissileWeapon.strong': {
    own: '自译，未经母语者审校',
  },
  'MissileWeapon.held': ['remixed', 'MissileWeapon_Info4'],
  'Shuriken.name': {
    own: '自译，未经母语者审校',
  },
  'Shuriken.info': ['remixed', 'Shuriken_Info'],
  'Tamahawk.name': {
    from: ['remixed', 'Tamahawk_Name'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'Tamahawk.info': ['remixed', 'Tamahawk_Info'],
} satisfies TranslationSources<typeof en>;
