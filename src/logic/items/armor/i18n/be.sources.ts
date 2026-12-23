// 每条Беларуская出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Armor.equipCursed': { own: '自译，未经母语者审校' },
  'Armor.identify': { own: '自译，未经母语者审校' },
  'Armor.broken': { own: '自译，未经母语者审校' },
  'Armor.incompatible': {
    from: ['shattered', 'items.armor.armor.incompatible'],
    edits: [['даспеха', 'даспеху']],
    reason: '对照英文核对后改词形、语法',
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
  'ClassArmor.notEquipped': { own: '自译，未经母语者审校；旧译文不用：术语或语法' },
  'ClassArmor.info': { own: '自译，未经母语者审校' },
  'ClothArmor.name': ['shattered', 'items.armor.clotharmor.name'],
  'ClothArmor.info': {
    from: ['shattered', 'items.armor.clotharmor.desc'],
    edits: [['ая лёгкая браня', 'ы лёгкі даспех']],
    reason: '对照英文复查后修改：术语、语法或正字法',
  },
  'HuntressArmor.noEnemies': ['shattered', 'items.armor.huntressarmor.no_enemies'],
  'HuntressArmor.notHuntress': { own: '自译，未经母语者审校' },
  'HuntressArmor.name': { own: '自译，未经母语者审校' },
  'HuntressArmor.info': { own: '自译，未经母语者审校' },
  'LeatherArmor.name': {
    from: ['shattered', 'items.armor.leatherarmor.name'],
    edits: [['ая браня', 'ы даспех']],
    reason: '对照英文复查后修改：术语、语法或正字法',
  },
  'LeatherArmor.info': {
    own: '自译，未经母语者审校；旧译文不用：«тканвая»; «monster hide» названа жывёлай',
  },
  'MageArmor.notMage': { own: '自译，未经母语者审校' },
  'MageArmor.name': { own: '自译，未经母语者审校' },
  'MageArmor.info': { own: '自译，未经母语者审校' },
  'MailArmor.name': {
    from: ['shattered', 'items.armor.mailarmor.name'],
    edits: [['ая браня', 'ы даспех']],
    reason: '对照英文复查后修改：术语、语法或正字法',
  },
  'MailArmor.info': ['shattered', 'items.armor.mailarmor.desc'],
  'PlateArmor.name': { own: '自译，未经母语者审校；旧译文不用：术语或语法' },
  'PlateArmor.info': ['shattered', 'items.armor.platearmor.desc'],
  'RogueArmor.fov': { own: '自译，未经母语者审校' },
  'RogueArmor.notRogue': { own: '自译，未经母语者审校' },
  'RogueArmor.name': { own: '自译，未经母语者审校' },
  'RogueArmor.prompt': ['shattered', 'actors.hero.abilities.rogue.smokebomb.prompt'],
  'RogueArmor.info': { own: '自译，未经母语者审校' },
  'ScaleArmor.name': {
    own: '自译，未经母语者审校；旧译文不用：scale armor названы пласціністай браней',
  },
  'ScaleArmor.info': {
    own: '自译，未经母语者审校；旧译文不用：«scales» названы жалезнымі палоскамі',
  },
  'WarriorArmor.notWarrior': { own: '自译，未经母语者审校' },
  'WarriorArmor.name': { own: '自译，未经母语者审校' },
  'WarriorArmor.prompt': ['shattered', 'actors.hero.abilities.warrior.heroicleap.prompt'],
  'WarriorArmor.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
