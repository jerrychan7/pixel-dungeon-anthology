// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Boomerang.name': ['shattered', 'items.weapon.missiles.boomerang.name'],
  'Boomerang.info': ['shattered', 'items.weapon.missiles.boomerang.desc'],
  'CurareDart.name': {
    from: ['remixed', 'CurareDart_Name'],
    edits: [['è', 'é']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'CurareDart.info': {
    from: ['remixed', 'CurareDart_Info'],
    edits: [
      [
        'petites fléchettes ne font que peu de dommages mais elles peuvent paralyser leur cible, la laissant immobile et sans défense pour un certain temps',
        'méchantes petites fléchettes font peu de dégâts, mais elles peuvent paralyser la cible et la laisser un moment impuissante et immobile',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Dart.name': ['shattered', 'items.weapon.missiles.darts.dart.name'],
  'Dart.info': {
    own: '自译，未经母语者审校',
  },
  'IncendiaryDart.name': ['shattered', 'items.weapon.missiles.darts.incendiarydart.name'],
  'IncendiaryDart.info': {
    from: ['remixed', 'IncendiaryDart_Info'],
    edits: [['è', 'é']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Javelin.name': ['shattered', 'items.weapon.missiles.javelin.name'],
  'Javelin.info': {
    from: ['remixed', 'Javelin_Info'],
    edits: [
      [
        "équilibrée pour garder sa pointe en avant alors qu'elle file dans le vent",
        'lestée pour garder sa pointe en avant quand elle fend les airs',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'MissileWeapon.title': ['remixed', 'MissileWeapon_Missiles'],
  'MissileWeapon.yes': ['remixed', 'MissileWeapon_Yes'],
  'MissileWeapon.no': ['remixed', 'MissileWeapon_No'],
  'MissileWeapon.sure': {
    from: ['remixed', 'MissileWeapon_Sure'],
    edits: [
      [
        " vous vraiment vous en équiper en tant qu'arme de mêlée ",
        "-vous vraiment l'équiper comme arme de mêlée ",
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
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
  'MissileWeapon.held': {
    from: ['remixed', 'MissileWeapon_Info4'],
    edits: [["Vous maintenez le %s prête à l'emploi", '\n\nVous tenez cette arme prête : {name}']],
    reason:
      '只差引号和空白；按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Shuriken.name': ['shattered', 'items.weapon.missiles.shuriken.name'],
  'Shuriken.info': {
    from: ['remixed', 'Shuriken_Info'],
    edits: [
      [
        "Des morceaux de métal en forme d'étoile avec des lames aiguisées font des dommages considérables quand ils atteignent leur cible. Ils peuvent être lancés à un rythme soutenu",
        'Ces étoiles de métal aux lames acérées infligent des dégâts considérables quand elles atteignent leur cible. On peut les lancer à un rythme très rapide',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Tamahawk.name': ['shattered', 'items.weapon.missiles.tomahawk.name'],
  'Tamahawk.info': {
    from: ['remixed', 'Tamahawk_Info'],
    edits: [
      [
        'la manier efficacement requiert une force importante',
        'il faut tout de même une force considérable pour la manier efficacement',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
} satisfies TranslationSources<typeof en>;
