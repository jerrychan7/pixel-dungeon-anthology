// 每条 zh-Hans 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Amok.name': ['shattered', 'actors.buffs.amok.name'],
  'Barkskin.name': ['shattered', 'actors.buffs.barkskin.name'],
  'Bleeding.name': ['shattered', 'actors.buffs.bleeding.name'],
  'Bleeding.death': {
    from: ['shattered', 'actors.buffs.bleeding.ondeath'],
    edits: [['...', '……']],
    reason: '标点统一成中文写法',
  },
  'Blindness.name': ['shattered', 'actors.buffs.blindness.name'],
  'Burning.burnsUp': ['shattered', 'actors.buffs.burning.burnsup'],
  'Burning.death': {
    from: ['shattered', 'actors.buffs.burning.ondeath'],
    edits: [['...', '……']],
    reason: '标点统一成中文写法',
  },
  'Burning.name': ['shattered', 'actors.buffs.burning.name'],
  'Charm.name': ['shattered', 'actors.buffs.charm.name'],
  'Combo.hit': ['shattered', 'actors.buffs.combo.combo'],
  'Combo.name': ['shattered', 'actors.buffs.combo.name'],
  'Cripple.name': ['shattered', 'actors.buffs.cripple.name'],
  'Disguise.warrior': { own: '没有现成译文，自译' },
  'Disguise.mage': { own: '没有现成译文，自译' },
  'Disguise.rogue': { own: '没有现成译文，自译' },
  'Disguise.huntress': { own: '没有现成译文，自译' },
  'Frost.name': ['shattered', 'actors.buffs.frost.name'],
  'Fury.name': {
    from: ['espd', 'actors.buffs.fury.name'],
    reason: '取自 espd:actors.buffs.fury.name；破碎版里同一个英文词是连击招式的名字',
  },
  'GasesImmunity.name': ['espd', 'actors.buffs.gasesimmunity.name'],
  'Hunger.hungry': ['shattered', 'actors.buffs.hunger.onhungry'],
  'Hunger.starving': ['shattered', 'actors.buffs.hunger.onstarving'],
  'Hunger.death': {
    from: ['shattered', 'actors.buffs.hunger.ondeath'],
    edits: [['...', '……']],
    reason: '标点统一成中文写法',
  },
  'Hunger.hungryName': ['shattered', 'actors.buffs.hunger.hungry'],
  'Hunger.starvingName': ['shattered', 'actors.buffs.hunger.starving'],
  'Invisibility.name': ['shattered', 'actors.buffs.invisibility.name'],
  'Levitation.name': ['shattered', 'actors.buffs.levitation.name'],
  'Light.name': ['shattered', 'actors.buffs.light.name'],
  'MindVision.name': ['shattered', 'actors.buffs.mindvision.name'],
  'Ooze.killed': {
    from: ['shattered', 'actors.char.kill'],
    edits: [
      ['%s', '{name}'],
      ['....', '……'],
    ],
    reason: '省略号统一成中文写法',
  },
  'Ooze.name': ['shattered', 'actors.buffs.ooze.name'],
  'Paralysis.name': ['shattered', 'actors.buffs.paralysis.name'],
  'Poison.name': ['shattered', 'actors.buffs.poison.name'],
  'Poison.death': {
    from: ['shattered', 'actors.buffs.poison.ondeath'],
    edits: [['...', '……']],
    reason: '标点统一成中文写法',
  },
  'Rage.name': { own: '三家仓库没有对得上的中文，自译' },
  'Roots.name': ['shattered', 'actors.buffs.roots.name'],
  'Shadows.name': ['shattered', 'actors.buffs.shadows.name'],
  'Slow.name': ['shattered', 'actors.buffs.slow.name'],
  'SnipersMark.name': ['shattered', 'actors.buffs.snipersmark.name'],
  'Terror.name': ['shattered', 'actors.buffs.terror.name'],
  'Vertigo.name': ['shattered', 'actors.buffs.vertigo.name'],
  'Weakness.name': ['shattered', 'actors.buffs.weakness.name'],
} satisfies TranslationSources<typeof en>;
