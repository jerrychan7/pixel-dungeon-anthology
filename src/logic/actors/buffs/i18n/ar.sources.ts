// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Amok.name': {
    from: ['shattered', 'actors.buffs.amok.name'],
    edits: [['همج', 'هياج']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Barkskin.name': ['shattered', 'actors.buffs.barkskin.name'],
  'Bleeding.name': ['shattered', 'actors.buffs.bleeding.name'],
  'Bleeding.death': ['shattered', 'actors.buffs.bleeding.ondeath'],
  'Blindness.name': {
    from: ['shattered', 'actors.buffs.blindness.name'],
    edits: [['اعمي', 'عمى']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Burning.burnsUp': {
    from: ['shattered', 'actors.buffs.burning.burnsup'],
    edits: [['%s يحترق!', 'التهمت النار غرضًا: {item}!']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Burning.death': ['shattered', 'actors.buffs.burning.ondeath'],
  'Burning.name': {
    from: ['shattered', 'actors.buffs.burning.name'],
    edits: [['يحترق', 'احتراق']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Charm.name': {
    from: ['shattered', 'actors.buffs.charm.name'],
    edits: [['سحر الفتن', 'افتتان']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Combo.hit': {
    from: ['shattered', 'actors.buffs.combo.combo'],
    edits: [['سلسلة من %d ضربة!', 'ضربات متتالية: {count}!']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Combo.name': {
    from: ['shattered', 'actors.buffs.combo.name'],
    edits: [['كومبو', 'سلسلة ضربات']],
    reason: '术语统一',
  },
  'Cripple.name': {
    from: ['shattered', 'actors.buffs.cripple.name'],
    edits: [['شلل', 'عرج']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Disguise.warrior': { own: '自译，未经母语者审校' },
  'Disguise.mage': { own: '自译，未经母语者审校' },
  'Disguise.rogue': { own: '自译，未经母语者审校' },
  'Disguise.huntress': { own: '自译，未经母语者审校' },
  'Frost.name': {
    from: ['shattered', 'actors.buffs.frost.name'],
    edits: [['متجمد', 'تجمد']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Fury.name': {
    from: ['remixed', 'FuryBuff_Name'],
    edits: [['جنون', 'غضب']],
    reason: '对照英文通读后改正语法和用词',
  },
  'GasesImmunity.name': { own: '自译，未经母语者审校' },
  'Hunger.hungry': {
    from: ['shattered', 'actors.buffs.hunger.onhungry'],
    edits: [['أنت جائع.', 'أصابك الجوع.']],
    reason: '改成不分性别、通顺的说法',
  },
  'Hunger.starving': {
    from: ['shattered', 'actors.buffs.hunger.onstarving'],
    edits: [['أنت تتضوّر جوعًا!', 'أنت تتضور جوعًا!']],
    reason: '改成不分性别、通顺的说法',
  },
  'Hunger.death': {
    from: ['shattered', 'actors.buffs.hunger.ondeath'],
    edits: [['لقد متّ جوعًا...', 'لقد مت جوعًا...']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Hunger.hungryName': {
    from: ['shattered', 'actors.buffs.hunger.hungry'],
    edits: [['الجوع', 'جوع']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Hunger.starvingName': {
    from: ['shattered', 'actors.buffs.hunger.starving'],
    edits: [['يتضور جوعا', 'تضور جوعًا']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Invisibility.name': {
    from: ['shattered', 'actors.buffs.invisibility.name'],
    edits: [['غير مرئي', 'اختفاء']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Levitation.name': {
    from: ['shattered', 'actors.buffs.levitation.name'],
    edits: [['يطير في الهواء', 'طفو في الهواء']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Light.name': {
    from: ['shattered', 'actors.buffs.light.name'],
    edits: [['مضي', 'إنارة']],
    reason: '对照英文通读后改正语法和用词',
  },
  'MindVision.name': ['shattered', 'actors.buffs.mindvision.name'],
  'Ooze.killed': {
    from: ['shattered', 'actors.char.kill'],
    edits: [['%s قتلك...', 'لقيت حتفك على يد {name}...']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Ooze.name': ['shattered', 'actors.buffs.ooze.name'],
  'Paralysis.name': ['shattered', 'actors.buffs.paralysis.name'],
  'Poison.name': {
    from: ['shattered', 'actors.buffs.poison.name'],
    edits: [['مسموم', 'تسمم']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Poison.death': {
    from: ['shattered', 'actors.buffs.poison.ondeath'],
    edits: [['متّ بسبب السم...', 'لقيت حتفك بسبب السم...']],
    reason: '改成不分性别、通顺的说法',
  },
  'Rage.name': { own: '自译，未经母语者审校' },
  'Roots.name': {
    from: ['shattered', 'actors.buffs.roots.name'],
    edits: [['متجزر', 'تقيّد بالجذور']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Shadows.name': {
    from: ['shattered', 'actors.buffs.shadows.name'],
    edits: [['مندمج في الظل', 'اندماج في الظل']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Slow.name': ['shattered', 'actors.buffs.slow.name'],
  'SnipersMark.name': { own: '自译，未经母语者审校' },
  'Terror.name': { own: '自译，未经母语者审校' },
  'Vertigo.name': {
    from: ['shattered', 'actors.buffs.vertigo.name'],
    edits: [['دائخ', 'دوار']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Weakness.name': {
    from: ['shattered', 'actors.buffs.weakness.name'],
    edits: [['اضعاف', 'وهن']],
    reason: '对照英文通读后改正语法和用词',
  },
} satisfies TranslationSources<typeof en>;
