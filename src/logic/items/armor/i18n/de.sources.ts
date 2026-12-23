// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Armor.equipCursed': {
    from: ['remixed', 'Armor_EquipCursed'],
    edits: [['Deine %s', '{item}']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Armor.identify': {
    from: ['remixed', 'Armor_Identify'],
    edits: [
      [
        'bist nun vertraut genug mit deiner %1$s um sie zu identifizieren. Es ist eine %2$s',
        'kennst diese Rüstung ({item}) nun gut genug, um sie zu identifizieren: {result}',
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Armor.broken': {
    own: '自译，未经母语者审校',
  },
  'Armor.incompatible': ['shattered', 'items.armor.armor.incompatible'],
  'Armor.enchanted': {
    own: '自译，未经母语者审校',
  },
  'Armor.absorb': {
    own: '自译，未经母语者审校',
  },
  'Armor.encumberedWorn': {
    from: ['remixed', 'Armor_Info2'],
    reason: '只差引号和空白',
  },
  'Armor.encumberedUnworn': {
    from: ['remixed', 'Armor_Info3'],
    reason: '只差引号和空白',
  },
  'Armor.typical': {
    own: '自译，未经母语者审校',
  },
  'Armor.tooHeavy': {
    from: ['remixed', 'Armor_Info5'],
    reason: '把 Armor_Info5 几段拼成整句',
  },
  'Armor.wearing': {
    own: '自译，未经母语者审校',
  },
  'Armor.wearingCursed': {
    own: '自译，未经母语者审校',
  },
  'Armor.lurking': {
    from: ['remixed', 'Armor_Info8'],
    edits: [
      [
        'Du spürst, dass eine bösartige Magie in dieser %s lauert',
        '\n\nDu spürst einen bösartigen Zauber, der in dieser Rüstung lauert: {name}',
      ],
    ],
    reason: '只差引号和空白；按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ClassArmor.lowHealth': ['remixed', 'ClassArmor_LowHealt'],
  'ClassArmor.notEquipped': ['shattered', 'items.armor.classarmor.not_equipped'],
  'ClassArmor.info': ['remixed', 'ClassArmor_Desc'],
  'ClothArmor.name': ['shattered', 'items.armor.clotharmor.name'],
  'ClothArmor.info': {
    from: ['shattered', 'items.armor.clotharmor.desc'],
    edits: [['sehr leichte Rüstung bietet einen grundlegen', 'leichte Rüstung bietet grundlegend']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'HuntressArmor.noEnemies': ['shattered', 'items.armor.huntressarmor.no_enemies'],
  'HuntressArmor.notHuntress': ['remixed', 'HuntressArmor_NotHuntress'],
  'HuntressArmor.name': ['remixed', 'HuntressArmor_Name'],
  'HuntressArmor.info': {
    from: ['remixed', 'HuntressArmor_Desc'],
    edits: [
      [
        'ihrer momentan ausgerüsteten Nahkampfwaffe ab',
        'der Nahkampfwaffe ab, die sie gerade ausrüstet',
      ],
    ],
    reason: '只差引号和空白；按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'LeatherArmor.name': ['shattered', 'items.armor.leatherarmor.name'],
  'LeatherArmor.info': ['shattered', 'items.armor.leatherarmor.desc'],
  'MageArmor.notMage': ['remixed', 'MageArmor_NotMage'],
  'MageArmor.name': ['remixed', 'MageArmor_Name'],
  'MageArmor.info': {
    from: ['remixed', 'MageArmor_Desc'],
    edits: [
      [
        'Ein Magier kann den Zauber "geschmolzene Erde" wirken während er diese prächtige Rüstung trägt. Alle Feinde in seinem Sichtfeld werden in Flammen aufgehen und können sich gleichzeitig nicht mehr bewegen',
        'In dieser prächtigen Robe kann ein Magier den Zauber der geschmolzenen Erde wirken: Alle Gegner in seinem Sichtfeld werden in Brand gesetzt und zugleich bewegungsunfähig',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'MailArmor.name': ['shattered', 'items.armor.mailarmor.name'],
  'MailArmor.info': ['shattered', 'items.armor.mailarmor.desc'],
  'PlateArmor.name': ['shattered', 'items.armor.platearmor.name'],
  'PlateArmor.info': ['shattered', 'items.armor.platearmor.desc'],
  'RogueArmor.fov': {
    from: ['remixed', 'RogueArmor_Fov'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'RogueArmor.notRogue': ['remixed', 'RogueArmor_NotRogue'],
  'RogueArmor.name': ['remixed', 'RogueArmor_Name'],
  'RogueArmor.prompt': {
    from: ['remixed', 'RogueArmor_Prompt'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'RogueArmor.info': {
    from: ['remixed', 'RogueArmor_Desc'],
    edits: [
      [
        'Während er dieses dunkle Kleidungsstück trägt, kann ein Schurke den sogenannten "Rauchbomben"-Trick anweden ( bei dem allerdings keine echten Explosionen vorkommen ): Er blendet Gegner, welche ihn sehen können, und springt dann',
        'In dieser dunklen Tracht kann ein Schurke einen Trick namens „Rauchbombe“ vorführen (auch wenn kein echter Sprengstoff verwendet wird): Er blendet die Gegner, die ihn sehen können, und springt',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'ScaleArmor.name': ['shattered', 'items.armor.scalearmor.name'],
  'ScaleArmor.info': ['shattered', 'items.armor.scalearmor.desc'],
  'WarriorArmor.notWarrior': ['remixed', 'WarriorArmor_NotWarrior'],
  'WarriorArmor.name': ['remixed', 'WarriorArmor_Name'],
  'WarriorArmor.prompt': {
    from: ['remixed', 'WarriorArmor_Prompt'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'WarriorArmor.info': {
    from: ['remixed', 'WarriorArmor_Desc'],
    edits: [
      [
        'Obwohl diese Rüstung schwer aussieht, erlaubt sie einem Krieger, mit einem heldenhaften Sprung zu einem anvisierten Platz zu springen und dabei alle angrenzenden Feinde niederzuschlagen und zu lähmen',
        'Diese Rüstung wirkt schwer, erlaubt einem Krieger aber einen Heldensprung zu einem anvisierten Ort, wobei er beim Aufschlag alle angrenzenden Gegner betäubt',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
} satisfies TranslationSources<typeof en>;
