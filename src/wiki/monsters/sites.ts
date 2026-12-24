// 扫描分工表分给本分类的每一处随机数、伤害和状态：取到了哪个字段，或者为什么不取。

import type { SiteTable } from '../core/scan';

export const sites: SiteTable = {
  'actors/mobs/Acidic.ts': {
    'Acidic.defenseProc: Random.IntRange(0, damage)': { read: 'splash' },
    'Acidic.defenseProc: enemy.damage(dmg, this)': { read: 'splash' },
  },
  'actors/mobs/AiState.ts': {
    'Sleeping.wakesUp: Random.Int(this.mob.distance(enemy) + enemy.stealth() + (enemy.flying ? 2 : 0))':
      { skip: '发现英雄的概率属于潜行规则，页面不列内部数' },
    'Wandering.notices: Random.Int(Math.trunc(this.mob.distance(enemy) / 2) + enemy.stealth())': {
      skip: '发现英雄的概率属于潜行规则，页面不列内部数',
    },
  },
  'actors/mobs/Albino.ts': {
    'Albino.attackProc: Random.Int(2)': { read: 'inflicts' },
    'Albino.attackProc: Buff.affect(enemy, Bleeding)': { read: 'inflicts' },
  },
  'actors/mobs/Bandit.ts': {
    'Bandit.steal: Buff.prolong(hero, Blindness, Random.Int(5, 12))': { read: 'inflicts' },
    'Bandit.steal: Random.Int(5, 12)': { read: 'inflicts' },
  },
  'actors/mobs/Bat.ts': {
    'Bat.damageRoll: Random.NormalIntRange(6, 12)': { read: 'damage' },
  },
  'actors/mobs/Bestiary.ts': {
    'randomId: Random.chances(entries.map((entry) => entry.chance))': {
      read: 'floors',
      entry: 'actors.mobs.Rat',
    },
    'Bestiary.mutable: Random.Int(30)': { read: 'variantChance', entry: 'actors.mobs.Albino' },
  },
  'actors/mobs/Brute.ts': {
    'Brute.damageRoll: Random.NormalIntRange(10, 40)': { read: 'damage' },
    'Brute.damageRoll: Random.NormalIntRange(8, 18)': { read: 'damage' },
    'Brute.damage: super.damage(dmg, src)': { skip: '只是交给 Char.damage' },
  },
  'actors/mobs/Crab.ts': {
    'Crab.damageRoll: Random.NormalIntRange(3, 6)': { read: 'damage' },
  },
  'actors/mobs/CursePersonification.ts': {
    'CursePersonification.damageRoll: Random.NormalIntRange(3, 5)': { read: 'damage' },
  },
  'actors/mobs/Elemental.ts': {
    'Elemental.damageRoll: Random.NormalIntRange(16, 20)': { read: 'damage' },
    'Elemental.attackProc: Random.Int(2)': { read: 'inflicts' },
    'Elemental.attackProc: Buff.affect(enemy, Burning)': { read: 'inflicts' },
    'Elemental.add: this.damage(Random.NormalIntRange(1, Math.trunc((this.HT * 2) / 3)), buff)': {
      read: 'frostDamage',
    },
    'Elemental.add: Random.NormalIntRange(1, Math.trunc((this.HT * 2) / 3))': {
      read: 'frostDamage',
    },
  },
  'actors/mobs/Eye.ts': {
    'Eye.attack: ch.damage(Random.NormalIntRange(14, 20), this)': { read: 'zap' },
    'Eye.attack: Random.NormalIntRange(14, 20)': { read: 'zap' },
  },
  'actors/mobs/FetidRat.ts': {
    'FetidRat.damageRoll: Random.NormalIntRange(2, 6)': { read: 'damage' },
  },
  'actors/mobs/Gnoll.ts': {
    'Gnoll.damageRoll: Random.NormalIntRange(2, 5)': { read: 'damage' },
  },
  'actors/mobs/Golem.ts': {
    'Golem.damageRoll: Random.NormalIntRange(20, 40)': { read: 'damage' },
  },
  'actors/mobs/Mimic.ts': {
    'Mimic.damageRoll: Random.NormalIntRange(Math.trunc(this.HT / 10), Math.trunc(this.HT / 4))': {
      read: 'damage',
    },
    'Mimic.attackProc: Random.Int(3)': { read: 'stolenGold' },
    'Mimic.attackProc: Random.Int(Math.trunc(Dungeon.gold / 10), Math.trunc(Dungeon.gold / 2))': {
      read: 'stolenGold',
    },
    'Mimic.adjustStats: this.HT = (3 + level) * 4': { read: 'health' },
    'Mimic.adjustStats: this.defenseSkillValue = Math.trunc(this.attackSkill(null) / 2)': {
      read: 'youHit',
    },
    'Mimic.spawnAt: Random.elementOfCollection(candidates)': {
      skip: '只决定把占着箱子的角色推到哪一格',
    },
  },
  'actors/mobs/Mob.ts': {
    'Mob.chooseEnemy: Random.elementOfCollection(enemies)': {
      skip: '狂乱时挑哪只怪打，是状态的效果',
    },
    'Mob.defenseProc: Random.Int(1, damage)': {
      skip: '刺客偷袭的加伤属于英雄的专长，不是怪物的数值',
    },
    'Mob.damage: super.damage(dmg, src)': { skip: '只是交给 Char.damage' },
    'Mob.dropLoot: Random.Float()': { read: 'loot', entry: 'actors.mobs.Gnoll' },
  },
  'actors/mobs/Monk.ts': {
    'Monk.damageRoll: Random.NormalIntRange(12, 16)': { read: 'damage' },
    'Monk.attackProc: Random.Int(6)': { read: 'disarm' },
  },
  'actors/mobs/Piranha.ts': {
    'Piranha.damageRoll: Random.NormalIntRange(Dungeon.depth, 4 + Dungeon.depth * 2)': {
      read: 'damage',
    },
  },
  'actors/mobs/Rat.ts': {
    'Rat.damageRoll: Random.NormalIntRange(1, 5)': { read: 'damage' },
  },
  'actors/mobs/Scorpio.ts': {
    'Scorpio.damageRoll: Random.NormalIntRange(20, 32)': { read: 'damage' },
    'Scorpio.attackProc: Random.Int(2)': { read: 'inflicts' },
    "Scorpio.attackProc: Buff.prolong(enemy, classOf('Cripple'), classOf('Cripple').DURATION)": {
      read: 'inflicts',
    },
    'Scorpio.dropLoot: Random.Int(8)': { read: 'loot' },
    'Scorpio.dropLoot: Random.Int(6)': { read: 'loot' },
  },
  'actors/mobs/Senior.ts': {
    'Senior.damageRoll: Random.NormalIntRange(12, 20)': { read: 'damage' },
    'Senior.attackProc: Random.Int(10)': { read: 'inflicts' },
    'Senior.attackProc: Buff.prolong(enemy, Paralysis, 1.1)': { read: 'inflicts' },
  },
  'actors/mobs/Shaman.ts': {
    'Shaman.damageRoll: Random.NormalIntRange(2, 6)': { read: 'damage' },
    'Shaman.doAttack: Random.Int(2, 12)': { read: 'zap' },
    'Shaman.doAttack: enemy.damage(dmg, LightningTrap.LIGHTNING)': { read: 'zap' },
  },
  'actors/mobs/Skeleton.ts': {
    'Skeleton.damageRoll: Random.NormalIntRange(3, 8)': { read: 'damage' },
    'Skeleton.die: Random.IntRange(0, Math.trunc(ch.dr() / 2))': { read: 'explosion' },
    'Skeleton.die: ch.damage(damage, this)': { read: 'explosion' },
    'Skeleton.dropLoot: Random.Int(5)': { read: 'loot' },
  },
  'actors/mobs/Spinner.ts': {
    'Spinner.damageRoll: Random.NormalIntRange(12, 16)': { read: 'damage' },
    'Spinner.attackProc: Random.Int(2)': { read: 'inflicts' },
    'Spinner.attackProc: Buff.affect(enemy, Poison)': { read: 'inflicts' },
    'Spinner.attackProc: Random.Int(7, 9)': { read: 'inflicts' },
    'Spinner.move: Random.Int(5, 7)': { skip: '蛛网的量只决定它留多久，页面只说它结网' },
  },
  'actors/mobs/Statue.ts': {
    'Statue.damageRoll: Random.NormalIntRange(this.weapon.min(), this.weapon.max())': {
      read: 'damage',
    },
    'Statue.damage: super.damage(dmg, src)': { skip: '只是交给 Char.damage' },
  },
  'actors/mobs/Succubus.ts': {
    'Succubus.damageRoll: Random.NormalIntRange(15, 25)': { read: 'damage' },
    'Succubus.attackProc: Random.Int(3)': { read: 'inflicts' },
    'Succubus.attackProc: Buff.affect(enemy, Charm, Charm.durationFactor(enemy) * Random.IntRange(3, 7))':
      { read: 'inflicts' },
    'Succubus.attackProc: Random.IntRange(3, 7)': { read: 'inflicts' },
  },
  'actors/mobs/Swarm.ts': {
    'Swarm.damageRoll: Random.NormalIntRange(1, 4)': { read: 'damage' },
    'Swarm.defenseProc: Random.elementOfCollection(candidates)': {
      skip: '只决定分出来的那只站在哪一格',
    },
    'Swarm.split: Buff.affect(clone, Burning)': {
      skip: '分出来的那只继承燃烧和中毒，挂在怪身上，页面用一句话说',
    },
    'Swarm.split: Buff.affect(clone, Poison)': {
      skip: '分出来的那只继承燃烧和中毒，挂在怪身上，页面用一句话说',
    },
    'Swarm.dropLoot: Random.Int(5 * (this.generation + 1))': { read: 'byGeneration' },
  },
  'actors/mobs/Thief.ts': {
    'Thief.damageRoll: Random.NormalIntRange(1, 7)': { read: 'damage' },
  },
  'actors/mobs/Warlock.ts': {
    'Warlock.damageRoll: Random.NormalIntRange(12, 20)': { read: 'damage' },
    'Warlock.zap: Random.Int(2)': { read: 'inflicts' },
    'Warlock.zap: Buff.prolong(enemy, Weakness, Weakness.duration(enemy))': { read: 'inflicts' },
    'Warlock.zap: Random.Int(12, 18)': { read: 'zap' },
    'Warlock.zap: enemy.damage(dmg, this)': { read: 'zap' },
  },
  'actors/mobs/Wraith.ts': {
    'Wraith.damageRoll: Random.NormalIntRange(1, 3 + this.level)': { read: 'damage' },
    'Wraith.adjustStats: this.defenseSkillValue = this.attackSkill(null) * 5': { read: 'youHit' },
  },
};
