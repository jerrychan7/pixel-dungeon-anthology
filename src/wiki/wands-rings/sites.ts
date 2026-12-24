import type { SiteTable } from '../core/scan';

export const sites: SiteTable = {
  'items/rings/Ring.ts': {
    'Ring.activate: this.buffValue.attachTo(ch)': {
      skip: '挂上戒指内部用的状态，不是给读者看的状态',
    },
    'Ring.renewBuff: this.buffValue.attachTo(owner)': { skip: '同上，换一个新的内部状态' },
    'RingBuff.attachTo: super.attachTo(target)': { skip: '同上' },
    'Ring.random: Random.Int(1, 3)': { read: 'generated', entry: 'items.rings.RingOfAccuracy' },
    'Ring.random: Random.Float()': { read: 'generated', entry: 'items.rings.RingOfAccuracy' },
  },
  'items/rings/RingOfElements.ts': {
    'Resistance.resistances: Random.Int(this.level + 3)': {
      read: 'resist',
      entry: 'items.rings.RingOfElements',
    },
  },
  'items/wands/Wand.ts': {
    'Wand.charge: this.charger.attachTo(owner)': { skip: '挂上充能用的内部状态' },
    'Charger.attachTo: super.attachTo(target)': { skip: '同上' },
    'Wand.random: Random.Float()': { read: 'generated', entry: 'items.wands.WandOfLightning' },
    'Wand.random: Random.Float() #2': { read: 'generated', entry: 'items.wands.WandOfLightning' },
  },
  'items/wands/WandOfAmok.ts': {
    'WandOfAmok.onZap: Buff.affect(ch, Vertigo, Vertigo.duration(ch))': { read: 'selfTurns' },
    'WandOfAmok.onZap: Buff.affect(ch, Amok, 3 + this.power())': { read: 'turns' },
  },
  'items/wands/WandOfAvalanche.ts': {
    'WandOfAvalanche.hitCell: ch.damage(Random.Int(2, (size + 4 - d) * (level + 1)), this)': {
      read: 'damage',
    },
    'WandOfAvalanche.hitCell: Random.Int(2, (size + 4 - d) * (level + 1))': { read: 'damage' },
    'WandOfAvalanche.hitCell: Random.Int(level + 2 + d)': { read: 'chance' },
    'WandOfAvalanche.hitCell: Buff.prolong(ch, Paralysis, Random.IntRange(3, 5))': {
      read: 'turns',
    },
    'WandOfAvalanche.hitCell: Random.IntRange(3, 5)': { read: 'turns' },
  },
  'items/wands/WandOfDisintegration.ts': {
    'WandOfDisintegration.onZap: ch.damage(Random.NormalIntRange(dmgMin, dmgMax), this)': {
      read: 'one',
    },
    'WandOfDisintegration.onZap: Random.NormalIntRange(dmgMin, dmgMax)': { read: 'one' },
  },
  'items/wands/WandOfFirebolt.ts': {
    'WandOfFirebolt.onZap: ch.damage(Random.Int(1, 6 + bonus), this)': { read: 'damage' },
    'WandOfFirebolt.onZap: Random.Int(1, 6 + bonus)': { read: 'damage' },
    'WandOfFirebolt.onZap: Buff.affect(ch, Burning)': { read: 'burning' },
  },
  'items/wands/WandOfFlock.ts': {
    'Sheep.act: Random.Float(2)': { read: 'lifespan', entry: 'items.wands.WandOfFlock' },
    'Sheep.interact: Random.element(QUOTES)': { skip: '只是挑一句羊叫' },
  },
  'items/wands/WandOfLightning.ts': {
    'WandOfLightning.hit: ch.damage( at(LevelGrid.water, ch.pos) && !ch.flying ? damage * 2 : damage, LightningTrap.LIGHTNING, )':
      { read: 'water' },
    'WandOfLightning.hit: Random.elementOfCollection(ns)': {
      skip: '跳到哪一个相邻角色上，页面用文字说明',
    },
    'WandOfLightning.hit: Random.Int(Math.trunc(damage / 2), damage)': { read: 'jump' },
    'WandOfLightning.fx: Random.Int(5 + Math.trunc(lvl / 2), 10 + lvl)': { read: 'damage' },
  },
  'items/wands/WandOfMagicMissile.ts': {
    'WandOfMagicMissile.onZap: ch.damage(Random.Int(1, 6 + level * 2), this)': { read: 'damage' },
    'WandOfMagicMissile.onZap: Random.Int(1, 6 + level * 2)': { read: 'damage' },
  },
  'items/wands/WandOfPoison.ts': {
    'WandOfPoison.onZap: Buff.affect(ch, Poison)': { read: 'turns' },
  },
  'items/wands/WandOfSlowness.ts': {
    'WandOfSlowness.onZap: Buff.affect(ch, Slow, (this.power() + 4) * Slow.durationFactor(ch))': {
      read: 'turns',
    },
  },
};
