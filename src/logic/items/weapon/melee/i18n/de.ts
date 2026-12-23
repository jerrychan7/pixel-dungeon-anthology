// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  MeleeWeapon: {
    intro: {
      plain: 'Dieser {name} ist eine Nahkampfwaffe der Stufe {tier}. ',
      upgraded: 'Dieser {name} ist eine verbesserte Nahkampfwaffe der Stufe {tier}. ',
      degraded: 'Dieser {name} ist eine verschlechterte Nahkampfwaffe der Stufe {tier}. ',
    },
    damage: 'Der typische Schaden dieser Waffe sind {damage} Punkte pro Treffer. ',
    typicalDamage:
      'Der typische Schaden dieser Waffe sind {damage} punkte pro Treffer, normalerweise benötigt ein Angriff {str} Stärkepunkte. ',
    tooHeavy: 'Diese Waffe ist vermutlich zu schwer für dich. ',
    balance: {
      fast: 'Dies ist eine eher schnelle Waffe. ',
      slow: 'Dies ist eine eher langsame Waffe. ',
      accurate: 'Dies ist eine eher genaue Waffe. ',
      inaccurate: 'Dies ist eine eher ungenaue Waffe. ',
      fastAccurate: 'Dies ist eine eher schnelle und genaue Waffe. ',
      fastInaccurate: 'Dies ist eine eher schnelle aber ungenaue Waffe. ',
      slowAccurate: 'Dies ist eine eher langsame aber genaue Waffe. ',
      slowInaccurate: 'Dies ist eine eher langsame und ungenaue Waffe. ',
    },
    balancedSpeed: 'Es wurde ausbalanciert um es schneller zu machen. ',
    balancedAccuracy: 'Es wurde ausbalanciert um es genauer zu machen. ',
    enchanted: 'Die Waffe ist verzaubert.',
    encumbered:
      '\n\nAufgrund deiner unzulänglichen Stärke sind die Angriffsgenauigkeit und -geschwindigkeit deines {name} verringert.',
    held: '\n\nDu hast dein {name} ausgerüstet.',
    heldCursed:
      '\n\nDu hast dein {name} ausgerüstet und weil diese Waffe verflucht ist, kannst du sie leider nicht loslassen.',
    lurking: '\n\nDu kannst eine böse Magie in diesem {name} spüren.',
  },
  BattleAxe: {
    name: 'Streitaxt',
    info: 'Der enorme stählerne Kopf dieser Axt bringt eine beachtliche Kraft in jeden deiner Schläge.',
  },
  Dagger: {
    name: 'Dolch',
    info: 'Ein einfacher eisener Dolch mit einem stark abgenutzten Holzgriff.',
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
    selectWeapon: 'Wähle eine Waffe die du verbessern möchtest',
    reforged: 'Du hast dein Kurzschwert zerlegt um dein {item} zu verbessern.',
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
  },
  WarHammer: {
    name: 'Streithammer',
    info: 'Nur wenige Kreaturen können dem zerschmetternden Schlag dieser gewaltigen Masse aus Blei und Stahl standhalten, aber nur die stärksten Abenteurer können sie effizient einsetzen.',
  },
} satisfies Translation<typeof en, 'de'>;
