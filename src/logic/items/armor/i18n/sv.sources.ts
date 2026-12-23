// 每条瑞典语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Armor.equipCursed': { own: '自译，未经母语者审校' },
  'Armor.identify': { own: '自译，未经母语者审校' },
  'Armor.broken': { own: '自译，未经母语者审校' },
  'Armor.incompatible': {
    from: ['shattered', 'items.armor.armor.incompatible'],
    edits: [
      [
        'Interaktioner mellan olika slags magi har raderat glyfen på denna rustningen!',
        'Olika slags magi har påverkat varandra och raderat glyfen på den här rustningen!',
      ],
    ],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Armor.enchanted': { own: '自译，未经母语者审校' },
  'Armor.absorb': { own: '自译，未经母语者审校' },
  'Armor.encumberedWorn': { own: '自译，未经母语者审校' },
  'Armor.encumberedUnworn': { own: '自译，未经母语者审校' },
  'Armor.typical': { own: '自译，未经母语者审校' },
  'Armor.tooHeavy': {
    from: ['shattered', 'items.armor.armor.probably_too_heavy'],
    edits: [],
    reason: '首尾空白照英文',
  },
  'Armor.wearing': { own: '自译，未经母语者审校' },
  'Armor.wearingCursed': { own: '自译，未经母语者审校' },
  'Armor.lurking': { own: '自译，未经母语者审校' },
  'ClassArmor.lowHealth': { own: '自译，未经母语者审校' },
  'ClassArmor.notEquipped': ['shattered', 'items.armor.classarmor.not_equipped'],
  'ClassArmor.info': { own: '自译，未经母语者审校' },
  'ClothArmor.name': ['shattered', 'items.armor.clotharmor.name'],
  'ClothArmor.info': ['shattered', 'items.armor.clotharmor.desc'],
  'HuntressArmor.noEnemies': ['shattered', 'items.armor.huntressarmor.no_enemies'],
  'HuntressArmor.notHuntress': { own: '自译，未经母语者审校' },
  'HuntressArmor.name': { own: '自译，未经母语者审校' },
  'HuntressArmor.info': { own: '自译，未经母语者审校' },
  'LeatherArmor.name': ['shattered', 'items.armor.leatherarmor.name'],
  'LeatherArmor.info': {
    from: ['shattered', 'items.armor.leatherarmor.desc'],
    edits: [
      [
        'Pansar tillverkat av garvat monsterskinn. Inte lika lätt som tygpansar men ger bättre skydd.',
        'Rustning av garvat monsterskinn. Inte lika lätt som en tygrustning men ger bättre skydd.',
      ],
    ],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'MageArmor.notMage': { own: '自译，未经母语者审校' },
  'MageArmor.name': { own: '自译，未经母语者审校' },
  'MageArmor.info': { own: '自译，未经母语者审校' },
  'MailArmor.name': ['shattered', 'items.armor.mailarmor.name'],
  'MailArmor.info': {
    from: ['shattered', 'items.armor.mailarmor.desc'],
    edits: [
      [
        'Interlockerande metallänkar ger en tuff men flexibel rustning.',
        'Sammanlänkade metallringar ger en tålig men smidig rustning.',
      ],
    ],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'PlateArmor.name': ['shattered', 'items.armor.platearmor.name'],
  'PlateArmor.info': ['shattered', 'items.armor.platearmor.desc'],
  'RogueArmor.fov': ['shattered', 'actors.hero.abilities.rogue.smokebomb.fov'],
  'RogueArmor.notRogue': { own: '自译，未经母语者审校' },
  'RogueArmor.name': { own: '自译，未经母语者审校' },
  'RogueArmor.prompt': ['shattered', 'actors.hero.abilities.rogue.smokebomb.prompt'],
  'RogueArmor.info': { own: '自译，未经母语者审校' },
  'ScaleArmor.name': ['shattered', 'items.armor.scalearmor.name'],
  'ScaleArmor.info': {
    from: ['shattered', 'items.armor.scalearmor.desc'],
    edits: [
      [
        'Skalorna av metall som är fastsydda på en läderväst skapar en flexibel men skyddande rustning.',
        'Metallfjäll fastsydda på en läderväst ger en smidig men skyddande rustning.',
      ],
    ],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'WarriorArmor.notWarrior': { own: '自译，未经母语者审校' },
  'WarriorArmor.name': { own: '自译，未经母语者审校' },
  'WarriorArmor.prompt': ['shattered', 'actors.hero.abilities.warrior.heroicleap.prompt'],
  'WarriorArmor.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
