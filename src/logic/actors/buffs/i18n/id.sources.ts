// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Amok.name': {
    from: ['remixed', 'AmokBuff_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Barkskin.name': {
    from: ['shattered', 'actors.buffs.barkskin.name'],
    edits: [['kulit', 'Kulit']],
    reason: '大小写、标点照英文',
  },
  'Bleeding.name': {
    from: ['shattered', 'actors.buffs.bleeding.name'],
    edits: [['berdarah', 'Berdarah']],
    reason: '大小写、标点照英文',
  },
  'Bleeding.death': ['shattered', 'actors.buffs.bleeding.ondeath'],
  'Blindness.name': {
    from: ['remixed', 'BlindnessBuff_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Burning.burnsUp': ['shattered', 'actors.buffs.burning.burnsup'],
  'Burning.death': {
    from: ['shattered', 'actors.buffs.burning.ondeath'],
    edits: [['terbakar sampai mati...', 'mati terbakar...']],
    reason: '死因句式按英文，bones 是骨头',
  },
  'Burning.name': {
    from: ['remixed', 'BurningBuff_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Charm.name': {
    from: ['shattered', 'actors.buffs.charm.name'],
    edits: [['terpesona', 'Terpesona']],
    reason: '大小写、标点照英文',
  },
  'Combo.hit': {
    from: ['shattered', 'actors.buffs.combo.combo'],
    edits: [['%d kali kombo', '{count} kali kombo!']],
    reason: '按英文补感叹号',
  },
  'Combo.name': {
    from: ['remixed', 'ComboBuff_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Cripple.name': {
    from: ['shattered', 'actors.buffs.cripple.name'],
    edits: [['pincang', 'Pincang']],
    reason: '大小写、标点照英文',
  },
  'Disguise.warrior': { own: '自译，未经母语者审校' },
  'Disguise.mage': { own: '自译，未经母语者审校' },
  'Disguise.rogue': { own: '自译，未经母语者审校' },
  'Disguise.huntress': { own: '自译，未经母语者审校' },
  'Frost.name': {
    from: ['shattered', 'actors.buffs.frost.name'],
    edits: [['membeku', 'Membeku']],
    reason: '大小写、标点照英文',
  },
  'Fury.name': {
    from: ['remixed', 'FuryBuff_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'GasesImmunity.name': { own: '自译，未经母语者审校' },
  'Hunger.hungry': ['shattered', 'actors.buffs.hunger.onhungry'],
  'Hunger.starving': ['shattered', 'actors.buffs.hunger.onstarving'],
  'Hunger.death': ['shattered', 'actors.buffs.hunger.ondeath'],
  'Hunger.hungryName': {
    from: ['remixed', 'HungerBuff_Name1'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Hunger.starvingName': {
    from: ['remixed', 'HungerBuff_Name2'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Invisibility.name': {
    from: ['remixed', 'InvisibilityBuff_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Levitation.name': {
    from: ['remixed', 'LevitationBuff_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Light.name': ['shattered', 'actors.hero.spells.guidinglight$illuminated.name'],
  'MindVision.name': {
    from: ['remixed', 'MindVisionBuff_Name'],
    edits: [['penglihatan', 'Penglihatan']],
    reason: '大小写、标点照英文',
  },
  'Ooze.killed': ['shattered', 'actors.char.kill'],
  'Ooze.name': {
    from: ['shattered', 'actors.buffs.ooze.name'],
    edits: [['cairan', 'Cairan']],
    reason: '大小写、标点照英文',
  },
  'Paralysis.name': {
    from: ['shattered', 'actors.buffs.paralysis.name'],
    edits: [['lumpuh', 'Lumpuh']],
    reason: '大小写、标点照英文',
  },
  'Poison.name': ['shattered', 'badges$badge.death_from_poison.title'],
  'Poison.death': {
    from: ['remixed', 'Poison_Death'],
    edits: [['karena keracunan...', 'keracunan...']],
    reason: '死因句式按英文，bones 是骨头',
  },
  'Rage.name': { own: '自译，未经母语者审校' },
  'Roots.name': {
    from: ['remixed', 'RootsBuff_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Shadows.name': {
    from: ['shattered', 'actors.buffs.shadows.name'],
    edits: [['berbaur', 'Menyatu']],
    reason: '状态名写法统一',
  },
  'Slow.name': {
    from: ['remixed', 'SlowBuff_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'SnipersMark.name': { own: '自译，未经母语者审校' },
  'Terror.name': { own: '自译，未经母语者审校' },
  'Vertigo.name': {
    from: ['remixed', 'VertigoBuff_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Weakness.name': {
    from: ['remixed', 'WeaknessBuff_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
} satisfies TranslationSources<typeof en>;
