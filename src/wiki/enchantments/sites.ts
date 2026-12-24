// 附魔和刻印里每处随机数、伤害和状态取到了哪个字段，或者为什么不取。

import type { SiteTable } from '../core/scan';

export const sites: SiteTable = {
  'items/armor/glyphs/Affection.ts': {
    'Affection.proc: Random.Int(Math.trunc(level / 2) + 5)': { read: 'chance' },
    'Affection.proc: Random.IntRange(3, 7)': { read: 'attacker' },
    'Affection.proc: Buff.affect(attacker, Charm, Charm.durationFactor(attacker) * duration)': {
      read: 'attacker',
    },
    'Affection.proc: Random.Float(0.5, 1)': { read: 'wearer' },
    'Affection.proc: Buff.affect(defender, Charm, Charm.durationFactor(defender) * duration)': {
      read: 'wearer',
    },
  },
  'items/armor/glyphs/AntiEntropy.ts': {
    'AntiEntropy.proc: Random.Int(level + 6)': { read: 'chance' },
    'AntiEntropy.proc: Buff.prolong(attacker, Frost, Frost.duration(attacker) * Random.Float(1, 1.5))':
      { read: 'freeze' },
    'AntiEntropy.proc: Random.Float(1, 1.5)': { read: 'freeze' },
    'AntiEntropy.proc: Buff.affect(defender, Burning)': { read: 'burnTurns' },
  },
  'items/armor/glyphs/Bounce.ts': {
    'Bounce.proc: Random.Int(level + 5)': { read: 'chance' },
  },
  'items/armor/glyphs/Displacement.ts': {
    'Displacement.proc: Random.Int(LevelGrid.LENGTH)': { read: 'tries' },
  },
  'items/armor/glyphs/Entanglement.ts': {
    'Entanglement.proc: Random.Int(4)': { read: 'chance' },
    'Entanglement.proc: Buff.prolong(defender, Roots, 5 - Math.trunc(level / 5))': {
      read: 'rootTurns',
    },
    'Entanglement.proc: Buff.affect(defender, EarthrootArmor)': { read: 'shield' },
  },
  'items/armor/glyphs/Metabolism.ts': {
    'Metabolism.proc: Random.Int(Math.trunc(level / 2) + 5)': { read: 'chance' },
    'Metabolism.proc: Random.Int(1, Math.trunc(defender.HT / 5))': { read: 'healShare' },
  },
  'items/armor/glyphs/Multiplicity.ts': {
    'Multiplicity.proc: Random.Int(Math.trunc(level / 2) + 6)': { read: 'chance' },
    'Multiplicity.proc: Random.elementOfCollection(respawnPoints)': {
      skip: '镜像出现在身边哪一格，页面只说在身边',
    },
    'Multiplicity.proc: defender.damage(Random.IntRange(1, Math.trunc(defender.HT / 6)), this)': {
      read: 'damageShare',
    },
    'Multiplicity.proc: Random.IntRange(1, Math.trunc(defender.HT / 6))': { read: 'damageShare' },
  },
  'items/armor/glyphs/Potential.ts': {
    'Potential.proc: Random.Int(level + 7)': { read: 'chance' },
    'Potential.proc: Random.IntRange(1, damage)': { skip: '对方受到一到这一击的伤害，句子里写明' },
    'Potential.proc: attacker.damage(dmg, LightningTrap.LIGHTNING)': { read: 'harm' },
    'Potential.proc: Random.IntRange(1, dmg)': { skip: '穿戴者受到一到对方所受的伤害，句子里写明' },
    'Potential.proc: defender.damage(dmg, LightningTrap.LIGHTNING)': { read: 'selfDamage' },
  },
  'items/armor/glyphs/Stench.ts': {
    'Stench.proc: Random.Int(level + 5)': { read: 'chance' },
  },
  'items/armor/glyphs/Viscosity.ts': {
    'Viscosity.proc: Random.Int(level + 7)': { read: 'chance' },
    'Viscosity.proc: debuff.attachTo(defender)': { read: 'chance' },
    'DeferedDamage.attachTo: super.attachTo(target)': {
      skip: '状态自己挂上的写法，来源就是上一处',
    },
    'DeferedDamage.act: target.damage(1, this)': {
      read: 'perTurn',
      entry: 'items.armor.glyphs.Viscosity',
    },
  },
  'items/weapon/enchantments/Death.ts': {
    'Death.proc: Random.Int(level + 100)': { read: 'chance' },
    'Death.proc: defender.damage(defender.HP, this)': { read: 'immune' },
  },
  'items/weapon/enchantments/Fire.ts': {
    'Fire.proc: Random.Int(level + 3)': { read: 'chance' },
    'Fire.proc: Random.Int(2)': { read: 'burnChance' },
    'Fire.proc: Buff.affect(defender, Burning)': { read: 'burnTurns' },
    'Fire.proc: defender.damage(Random.Int(1, level + 2), this)': { read: 'damage' },
    'Fire.proc: Random.Int(1, level + 2)': { read: 'damage' },
  },
  'items/weapon/enchantments/Horror.ts': {
    'Horror.proc: Random.Int(level + 5)': { read: 'chance' },
    'Horror.proc: Buff.affect(defender, Vertigo, Vertigo.duration(defender))': {
      read: 'vertigoTurns',
    },
    'Horror.proc: Buff.affect(defender, Terror, Terror.DURATION)': { read: 'terrorTurns' },
  },
  'items/weapon/enchantments/Leech.ts': {
    'Leech.proc: Random.IntRange(0, maxValue)': { read: 'healShare' },
  },
  'items/weapon/enchantments/Luck.ts': {
    'Luck.proc: defender.damage(dmg - damage, this)': { read: 'extra' },
  },
  'items/weapon/enchantments/Paralysis.ts': {
    'Paralysis.proc: Random.Int(level + 8)': { read: 'chance' },
    'Paralysis.proc: Buff.prolong(defender, ParalysisBuff, Random.Float(1, 1.5 + level))': {
      read: 'turns',
    },
    'Paralysis.proc: Random.Float(1, 1.5 + level)': { read: 'turns' },
  },
  'items/weapon/enchantments/Poison.ts': {
    'Poison.proc: Random.Int(level + 3)': { read: 'chance' },
    'Poison.proc: Buff.affect(defender, PoisonBuff)': { read: 'turns' },
  },
  'items/weapon/enchantments/Shock.ts': {
    'Shock.proc: Random.Int(level + 4)': { read: 'chance' },
    'Shock.proc: Random.Int(1, Math.trunc(damage / 2))': { read: 'examples' },
    'Shock.hit: ch.damage( at(LevelGrid.water, ch.pos) && !ch.flying ? damage * 2 : damage, LightningTrap.LIGHTNING, )':
      { read: 'examples' },
    'Shock.hit: Random.elementOfCollection(ns)': {
      skip: '连锁到哪个相邻角色是随机的，页面只说跳到旁边',
    },
    'Shock.hit: Random.Int(Math.trunc(damage / 2), damage)': {
      skip: '连锁的伤害不少于上一跳的一半、比上一跳小，句子里写明',
    },
  },
  'items/weapon/enchantments/Slowness.ts': {
    'Slowness.proc: Random.Int(level + 4)': { read: 'chance' },
    'Slowness.proc: Buff.prolong( defender, SlowBuff, Random.Float(1, 2 + level) * SlowBuff.durationFactor(defender), )':
      { read: 'turns' },
    'Slowness.proc: Random.Float(1, 2 + level)': { read: 'turns' },
  },
};
