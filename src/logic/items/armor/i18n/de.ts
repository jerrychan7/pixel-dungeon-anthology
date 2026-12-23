// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Armor: {
    equipCursed: '{item} schnürt dich schmerzhaft ein.',
    identify: 'Du kennst diese Rüstung ({item}) nun gut genug, um sie zu identifizieren: {result}.',
    broken: '{item} (kaputt) :{str}',
    incompatible:
      'Die Interaktion mit verschiedenen Arten von Magie hat die Glyphe von dieser Rüstung entfernt!',
    enchanted: 'Sie ist verzaubert.',
    absorb: '\n\nSchadensabsorption von {name}: bis zu {absorb} Punkte pro Angriff. ',
    encumberedWorn:
      '\n\nDeine Stärke ist zu gering. Deine Bewegungsgeschwindigkeit und deine Verteidigungsfähigkeit sind verringert, solange du diese Rüstung trägst. ',
    encumberedUnworn:
      '\n\nDa deine Stärke zu gering ist, wird das Tragen dieser Rüstung deine Bewegungsgeschwindigkeit und deine Verteidigungsfähigkeit verringern. ',
    typical:
      '\n\nTypisch für {name}: Schadensabsorption bis zu {absorb} Punkte pro Angriff, benötigte Stärke {str}. ',
    tooHeavy: 'Diese Rüstung ist wahrscheinlich zu schwer für dich. ',
    wearing: '\n\nAngelegt: {name}.',
    wearingCursed: '\n\nAngelegt: {name}. Die Rüstung ist verflucht, du kannst sie nicht ablegen.',
    lurking: '\n\nDu spürst einen bösartigen Zauber, der in dieser Rüstung lauert: {name}.',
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
    info: 'Eine Jägerin in solch einem Umhang kann einen Fächer aus geisterhaften Klingen erschaffen. Jede dieser Klingen wird einen einzelnen Gegner im Sichtfeld anvisieren und Schaden an ihm verursachen. Dieser Schaden hängt von der Nahkampfwaffe ab, die sie gerade ausrüstet.',
  },
  LeatherArmor: {
    name: 'Lederharnisch',
    info: 'Diese Rüstung besteht aus gegerbtem Monsterleder. Der Lederharnisch ist zwar nicht so leicht wie die Stoffrüstung, gewährt aber dafür mehr Schutz.',
  },
  MageArmor: {
    notMage: 'Nur Magier können diese Rüstung nutzen.',
    name: 'Magierrobe',
    info: 'In dieser prächtigen Robe kann ein Magier den Zauber der geschmolzenen Erde wirken: Alle Gegner in seinem Sichtfeld werden in Brand gesetzt und zugleich bewegungsunfähig.',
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
    info: 'In dieser dunklen Tracht kann ein Schurke einen Trick namens „Rauchbombe“ vorführen (auch wenn kein echter Sprengstoff verwendet wird): Er blendet die Gegner, die ihn sehen können, und springt zur Seite.',
  },
  ScaleArmor: {
    name: 'Schuppenrüstung',
    info: 'Die Metallschuppen wurden an eine Lederweste angenäht und schaffen damit eine flexible, aber auch schützende Rüstung.',
  },
  WarriorArmor: {
    notWarrior: 'Nur Krieger können diese Rüstung nutzen.',
    name: 'Kriegerrüstung',
    prompt: 'Wähle die Richtung für deinen Sprung.',
    info: 'Diese Rüstung wirkt schwer, erlaubt einem Krieger aber einen Heldensprung zu einem anvisierten Ort, wobei er beim Aufschlag alle angrenzenden Gegner betäubt.',
  },
} satisfies Translation<typeof en, 'de'>;
