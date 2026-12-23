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
    edits: [['Estos pequeños dardos', 'Estos pequeños y malvados dardos']],
    reason: '按术语表、上下文和原版意思改过',
  },
  'Dart.name': ['shattered', 'items.weapon.missiles.darts.dart.name'],
  'Dart.info': {
    own: '自译，未经母语者审校',
  },
  'IncendiaryDart.name': ['shattered', 'items.weapon.missiles.darts.incendiarydart.name'],
  'IncendiaryDart.info': ['remixed', 'IncendiaryDart_Info'],
  'Javelin.name': ['shattered', 'items.weapon.missiles.javelin.name'],
  'Javelin.info': {
    from: ['remixed', 'Javelin_Info'],
    edits: [['mantener su punta recta', 'mantener la punta por delante']],
    reason: '按术语表、上下文和原版意思改过',
  },
  'MissileWeapon.title': {
    from: ['remixed', 'MissileWeapon_Missiles'],
    edits: [['arma', 'Arma']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'MissileWeapon.yes': {
    from: ['remixed', 'MissileWeapon_Yes'],
    edits: [['se', 'sé']],
    reason:
      '更高次序仓库里同一句英文用在别的东西上，不套用；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'MissileWeapon.no': {
    from: ['remixed', 'MissileWeapon_No'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'MissileWeapon.sure': ['remixed', 'MissileWeapon_Sure'],
  'MissileWeapon.average': {
    from: ['remixed', 'MissileWeapon_Info1'],
    edits: [['ma ', 'ma es ']],
    reason: '原译漏了 es',
  },
  'MissileWeapon.encumbered': {
    own: '自译，未经母语者审校',
  },
  'MissileWeapon.strong': {
    from: ['remixed', 'MissileWeapon_Info3'],
    edits: [['con %s ha aumentado.', 'aumenta con esta arma: {name}.']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'MissileWeapon.held': {
    from: ['remixed', 'MissileWeapon_Info4'],
    edits: [['Sostienes la %s preparada.', 'Tienes preparada esta arma: {name}.']],
    reason: '只差引号和空白；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Shuriken.name': {
    own: '自译，未经母语者审校',
  },
  'Shuriken.info': {
    from: ['remixed', 'Shuriken_Info'],
    edits: [
      ['Pueden ser lanzados', 'Pueden lanzarse'],
      ['mucha velocidad.', 'un ritmo muy rápido.'],
    ],
    reason: '按术语表、上下文和原版意思改过；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Tamahawk.name': {
    from: ['remixed', 'Tamahawk_Name'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'Tamahawk.info': {
    from: ['remixed', 'Tamahawk_Info'],
    edits: [['no no es', 'no es']],
    reason: '按术语表、上下文和原版意思改过',
  },
} satisfies TranslationSources<typeof en>;
