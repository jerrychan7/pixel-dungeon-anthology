// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  MeleeWeapon: {
    intro: {
      plain: 'Nahkampfwaffe (Rang {tier}): {name}. ',
      upgraded: 'Verbesserte Nahkampfwaffe (Rang {tier}): {name}. ',
      degraded: 'Verschlechterte Nahkampfwaffe (Rang {tier}): {name}. ',
      broken: 'Kaputte Nahkampfwaffe (Rang {tier}): {name}. ',
    },
    damage: 'Der durchschnittliche Schaden beträgt {damage} Punkte pro Treffer. ',
    typicalDamage:
      'Der typische Durchschnittsschaden beträgt {damage} Punkte pro Treffer, und üblicherweise sind {str} Punkte Stärke nötig. ',
    tooHeavy: 'Diese Waffe ist vermutlich zu schwer für dich. ',
    balance: {
      fast: 'Die Waffe ist recht schnell. ',
      slow: 'Die Waffe ist recht langsam. ',
      accurate: 'Die Waffe ist recht genau. ',
      inaccurate: 'Die Waffe ist recht ungenau. ',
      fastAccurate: 'Die Waffe ist recht schnell und genau. ',
      fastInaccurate: 'Die Waffe ist recht schnell, aber ungenau. ',
      slowAccurate: 'Die Waffe ist recht langsam, aber genau. ',
      slowInaccurate: 'Die Waffe ist recht langsam und ungenau. ',
    },
    balancedSpeed: 'Die Waffe wurde ausbalanciert, um schneller zu sein. ',
    balancedAccuracy: 'Die Waffe wurde ausbalanciert, um genauer zu sein. ',
    enchanted: 'Die Waffe ist verzaubert.',
    encumbered:
      '\n\nDeine Stärke reicht nicht aus, daher sind Genauigkeit und Tempo deiner Angriffe mit dieser Waffe verringert: {name}.',
    strong:
      '\n\nDank deiner überschüssigen Stärke ist der Schaden deiner Angriffe mit dieser Waffe erhöht: {name}.',
    held: '\n\nKampfbereit in deiner Hand: {name}.',
    heldCursed:
      '\n\nKampfbereit in deiner Hand: {name}. Die Waffe ist verflucht, du kannst sie nicht loslassen.',
    lurking: '\n\nDu spürst einen bösartigen Zauber, der in dieser Waffe lauert: {name}.',
  },
  BattleAxe: {
    name: 'Streitaxt',
    info: 'Der enorme stählerne Kopf dieser Streitaxt bringt eine beachtliche Kraft in jeden deiner Schläge.',
  },
  Dagger: {
    name: 'Dolch',
    info: 'Ein einfacher eiserner Dolch mit einem stark abgenutzten Holzgriff.',
  },
  Glaive: {
    name: 'Glefe',
    info: 'Eine Waffe aus einer Schwertklinge, die am Ende einer Stange befestigt ist.',
  },
  Knuckles: {
    name: 'Schlagring',
    info: 'Ein Stück Eisen mit Löchern für deine Finger.',
  },
  Longsword: {
    name: 'Langschwert',
    info: 'Diese gewaltige Klinge verursacht aufgrund ihres Gewichts mit jedem Schnitt schweren Schaden.',
  },
  Mace: {
    name: 'Streitkolben',
    info: 'Der eiserne Kopf dieser Waffe verursacht erheblichen Schaden.',
  },
  Quarterstaff: {
    name: 'Kampfstab',
    info: 'Dieser Stab besteht aus Hartholz, seine Enden sind mit Eisen beschlagen.',
  },
  ShortSword: {
    selectWeapon: 'Wähle eine Waffe, die du verbessern möchtest',
    reforged: 'Du hast dein Kurzschwert zerlegt, um eine Waffe zu verbessern: {item}.',
    notBoomerang: 'Du kannst auf diese Weise keinen Bumerang verbessern.',
    name: 'Kurzschwert',
    info: 'Dieses Schwert ist in der Tat sehr kurz. Nur wenige Zentimeter länger als ein Dolch.',
  },
  Spear: {
    name: 'Speer',
    info: 'Ein schlanker Holzstab. An seiner Spitze ruht eine scharfe Eisenspitze.',
  },
  Sword: {
    name: 'Schwert',
    info: 'Die rasiermesserscharfe Stahlklinge glänzt beruhigend.',
  },
  WarHammer: {
    name: 'Streithammer',
    info: 'Nur wenige Kreaturen können dem zerschmetternden Schlag dieser gewaltigen Masse aus Blei und Stahl standhalten, aber nur die stärksten Abenteurer können sie effizient einsetzen.',
  },
} satisfies Translation<typeof en, 'de'>;
