// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Death.name': {
    from: ['shattered', 'items.weapon.enchantments.grim.name'],
    edits: [['%s قاتم', '{item} بتعويذة الفتك']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Fire.name': {
    from: ['shattered', 'items.weapon.enchantments.blazing.name'],
    edits: [['%s مشتعل', '{item} بتعويذة اللهب']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Horror.name': {
    from: ['shattered', 'items.weapon.enchantments.eldritch.name'],
    edits: [['%s مرعب', '{item} بتعويذة الرعب']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Instability.name': {
    from: ['shattered', 'items.weapon.enchantments.unstable.name'],
    edits: [['%s غير مستقر', '{item} بتعويذة التقلب']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Leech.name': {
    from: ['shattered', 'items.weapon.enchantments.vampiric.name'],
    edits: [['%s مصاص دماء', '{item} بتعويذة مص الدماء']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Luck.name': {
    from: ['shattered', 'items.weapon.enchantments.lucky.name'],
    edits: [['%s محظوظ', '{item} بتعويذة الحظ']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Paralysis.name': { own: '自译，未经母语者审校' },
  'Poison.name': {
    from: ['shattered', 'items.weapon.enchantments.venomous.name'],
    edits: [['%s سام', '{item} بتعويذة السم']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Shock.name': {
    from: ['shattered', 'items.weapon.enchantments.shocking.name'],
    edits: [['%s صاعق', '{item} بتعويذة الصعق']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Slowness.name': {
    from: ['shattered', 'items.weapon.enchantments.chilling.name'],
    edits: [['%s مبرّد', '{item} بتعويذة التبريد']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Tempering.name': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
