// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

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
        'تفاعل أنواع مختلفة من السحر قد محا النقش الموجود على هذا الدرع!',
        'تفاعل أنواع مختلفة من السحر محا النقش الموجود على هذا الدرع!',
      ],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Armor.enchanted': { own: '自译，未经母语者审校' },
  'Armor.absorb': { own: '自译，未经母语者审校' },
  'Armor.encumberedWorn': { own: '自译，未经母语者审校' },
  'Armor.encumberedUnworn': {
    from: ['remixed', 'Armor_Info3'],
    edits: [
      [
        'نظراً لأن قوتك غير كافية، فإن ارتداء هذه الدروع سيقلل من سرعة حركتك ومهاراتك الدفاعية.',
        '\n\nلأن قوتك غير كافية، فإن ارتداء هذا الدرع سيقلل من سرعة حركتك ومهارتك الدفاعية. ',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Armor.typical': { own: '自译，未经母语者审校' },
  'Armor.tooHeavy': {
    from: ['shattered', 'items.armor.armor.probably_too_heavy'],
    edits: [['ربما يكون هذا الدرع ثقيلاً جداً بالنسبة لك.', 'ربما يكون هذا الدرع أثقل مما تحتمل. ']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Armor.wearing': { own: '自译，未经母语者审校' },
  'Armor.wearingCursed': { own: '自译，未经母语者审校' },
  'Armor.lurking': { own: '自译，未经母语者审校' },
  'ClassArmor.lowHealth': { own: '自译，未经母语者审校' },
  'ClassArmor.notEquipped': {
    from: ['shattered', 'items.armor.classarmor.not_equipped'],
    edits: [
      [
        'تحتاج إلى ارتداء هذا الدرع لاستخدام قوته الخاصة!',
        'يجب أن ترتدي هذا الدرع لاستخدام قوته الخاصة!',
      ],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'ClassArmor.info': { own: '自译，未经母语者审校' },
  'ClothArmor.name': ['shattered', 'items.armor.clotharmor.name'],
  'ClothArmor.info': ['shattered', 'items.armor.clotharmor.desc'],
  'HuntressArmor.noEnemies': ['shattered', 'items.armor.huntressarmor.no_enemies'],
  'HuntressArmor.notHuntress': {
    from: ['remixed', 'HuntressArmor_NotHuntress'],
    edits: [['يمكن للصيادات فقط استخدام هذا الدرع!', 'لا يستطيع استخدام هذا الدرع إلا الصيادة!']],
    reason: '术语统一',
  },
  'HuntressArmor.name': {
    from: ['remixed', 'HuntressArmor_Name'],
    edits: [['رداء الصياد', 'عباءة الصيادة']],
    reason: '术语统一',
  },
  'HuntressArmor.info': {
    from: ['remixed', 'HuntressArmor_Desc'],
    edits: [
      [
        'يمكن للصياد في مثل هذا الرداء أن يخلق مروحة من الشفرات الشبحية. سيستهدف كل من هذه الشفرات عدواً واحداً في مجال رؤية الصياد، مسبباً ضرراً يعتمد على سلاحه القريب الحالي.',
        'تستطيع الصيادة بهذه العباءة أن تطلق مروحة من الشفرات الطيفية. تستهدف كل شفرة منها عدوًا واحدًا في مجال رؤية الصيادة، وتلحق به ضررًا يعتمد على سلاح القتال القريب الذي تحمله حاليًا.',
      ],
    ],
    reason: 'huntress 译成阳性的“猎人”，blades 的伤害依据的是当前装备的近战武器',
  },
  'LeatherArmor.name': ['shattered', 'items.armor.leatherarmor.name'],
  'LeatherArmor.info': ['shattered', 'items.armor.leatherarmor.desc'],
  'MageArmor.notMage': { own: '自译，未经母语者审校' },
  'MageArmor.name': ['remixed', 'MageArmor_Name'],
  'MageArmor.info': { own: '自译，未经母语者审校' },
  'MailArmor.name': ['shattered', 'items.armor.mailarmor.name'],
  'MailArmor.info': ['shattered', 'items.armor.mailarmor.desc'],
  'PlateArmor.name': ['shattered', 'items.armor.platearmor.name'],
  'PlateArmor.info': ['shattered', 'items.armor.platearmor.desc'],
  'RogueArmor.fov': {
    from: ['shattered', 'actors.hero.abilities.rogue.smokebomb.fov'],
    edits: [
      [
        'يمكنك القفز فقط إلى موقع خالي داخل مجال رؤيتك.',
        'لا يمكنك القفز إلا إلى موقع خالٍ في مجال رؤيتك',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'RogueArmor.notRogue': { own: '自译，未经母语者审校' },
  'RogueArmor.name': { own: '自译，未经母语者审校' },
  'RogueArmor.prompt': {
    from: ['shattered', 'actors.hero.abilities.rogue.smokebomb.prompt'],
    edits: [['اختر موقعا للقفز إليه', 'اختر موقعًا للقفز إليه']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'RogueArmor.info': { own: '自译，未经母语者审校' },
  'ScaleArmor.name': ['shattered', 'items.armor.scalearmor.name'],
  'ScaleArmor.info': ['shattered', 'items.armor.scalearmor.desc'],
  'WarriorArmor.notWarrior': { own: '自译，未经母语者审校' },
  'WarriorArmor.name': { own: '自译，未经母语者审校' },
  'WarriorArmor.prompt': ['shattered', 'actors.hero.abilities.warrior.heroicleap.prompt'],
  'WarriorArmor.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
