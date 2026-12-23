// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Armor: {
    equipCursed: 'Deine {item} schnürt dich schmerzhaft ein.',
    identify:
      'Du bist nun vertraut genug mit deiner {item} um sie zu identifizieren. Es ist eine {result}.',
    incompatible:
      'Die Interaktion mit verschiedenen Arten von Magie hat die Glyphe von dieser Rüstung entfernt!',
    enchanted: 'Die Waffe ist verzaubert.',
    absorb: '\n\nDiese {name} bietet bis zu {absorb} Schadensreduzierung pro Angriff. ',
    encumberedWorn:
      '\n\nDeine Stärke ist zu gering. Deine Bewegungsgeschwindigkeit und deine Verteidigungsfähigkeit sind verringert, solange du diese Rüstung trägst. ',
    encumberedUnworn:
      '\n\nDa deine Stärke zu gering ist, wird das Tragen dieser Rüstung deine Bewegungsgeschwindigkeit und deine Verteidigungsfähigkeit verringern. ',
    typical:
      '\n\nEine typische {name} absorbiert bis zu {absorb} Schadenspunkte pro Angriff und benötigt {str} Stärkepunkte. ',
    tooHeavy: 'Diese Rüstung ist wahrscheinlich zu schwer für dich. ',
    wearing: '\n\nDu trägst die {name}.',
    wearingCursed:
      '\n\nDu trägst die {name}, und da sie verflucht ist, kannst du sie nicht entfernen.',
    lurking: '\n\nDu spürst, dass eine bösartige Magie in dieser {name} lauert.',
  },
  ClassArmor: {
    lowHealth: 'Deine Lebensenergie ist zu niedrig.',
    notEquipped: 'Du musst diese Rüstung tragen, um ihre speziellen Fähigkeiten zu verwenden.',
    info: 'Dieser Gegenstand sieht großartig aus.',
  },
  ClothArmor: {
    name: 'Stoffrüstung',
    info: 'Diese sehr leichte Rüstung bietet einen grundlegenen Schutz.',
  },
  HuntressArmor: {
    noEnemies: 'Keine Gegner in Sicht.',
    notHuntress: 'Diese Rüstung kann nur von Jägerinnen benutzt werden!',
    name: 'Seidenhülle der Jägerin',
    info: 'Eine Jägerin in solch einem Umhang kann einen Fächer aus geisterhaften Klingen erschaffen. Jede dieser Klingen wird einen einzelnen Gegner im Sichtfeld anvisieren und Schaden an ihm verursachen. Dieser Schaden hängt von ihrer momentan ausgerüsteten Nahkampfwaffe ab.',
  },
  LeatherArmor: {
    name: 'Lederharnisch',
    info: 'Diese Rüstung besteht aus gegerbtem Monsterleder. Der Lederharnisch ist zwar nicht so leicht wie die Stoffrüstung, gewährt aber dafür mehr Schutz.',
  },
  MageArmor: {
    notMage: 'Nur Magier können diese Rüstung nutzen.',
    name: 'Magierrobe',
  },
  MailArmor: {
    name: 'Kettenhemd',
    info: 'Verflochtene Metallverbindungen erzeugen eine harte, aber auch flexible Rüstung.',
  },
  PlateArmor: {
    name: 'Plattenrüstung',
    info: 'Riesige Platten aus Metall verbinden sich zu einer mächtigen Rüstung, die jedem, der stark genug ist, ihre atemberaubende Last zu tragen, unvergleichlichen Schutz bietet.',
  },
  RogueArmor: {
    fov: 'Du kannst nur an einen leeren Platz in deinem Sichtfeld springen.',
    notRogue: 'Nur Schurken können diese Rüstung nutzen!',
    name: 'Schurkentracht',
    prompt: 'Wähle den Ort, zu dem du springen willst.',
  },
  ScaleArmor: {
    name: 'Schuppenrüstung',
    info: 'Die Metallschuppen wurden an eine Lederweste angenäht und schaffen damit eine flexible, aber auch schützende Rüstung.',
  },
  WarriorArmor: {
    notWarrior: 'Nur Krieger können diese Rüstung nutzen.',
    name: 'Kriegerrüstung',
    prompt: 'Wähle die Richtung für deinen Sprung.',
  },
} satisfies Translation<typeof en, 'de'>;
