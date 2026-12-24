import type { SiteTable } from '../core/scan';

const OWN = { skip: '这是状态把自己挂上去的那一步，时长由来源决定' };
const HERO = { skip: '英雄自己造成的来源，写在 sources.ts 的 ownSources 里' };
const COMBAT = { skip: '命中与减伤的计算，属于命中与伤害那一页' };
const DEATH = { skip: '死亡时散落遗物，和状态无关' };
const SEARCH = { skip: '搜索暗门和陷阱，和状态无关' };
const BUFF_METHODS = { skip: 'Buff 的静态方法本身；重复挂上时怎样算写在页首' };

export const sites: SiteTable = {
  'actors/buffs/Bleeding.ts': {
    'Bleeding.act: Random.Int(Math.trunc(this.level / 2), this.level)': { read: 'total' },
    'Bleeding.act: target.damage(this.level, this)': { read: 'total' },
  },
  'actors/buffs/Buff.ts': {
    'Buff.append: buff.attachTo(target)': BUFF_METHODS,
    'Buff.affect: Buff.append(target, c)': BUFF_METHODS,
    'Buff.prolong: Buff.affect(target, c)': BUFF_METHODS,
  },
  'actors/buffs/Burning.ts': {
    'Burning.act: Buff.prolong(target, Light, Burning.TICK * 1.01)': HERO,
    'Burning.act: target.damage(Random.Int(1, 5), this)': { read: 'damage' },
    'Burning.act: Random.Int(1, 5)': { read: 'damage' },
    'Burning.act: Random.Float()': { read: 'goesOut' },
    'Burning.burnItem: Random.Float()': { skip: '挑中灭绝卷轴时才烧一半，页面只说可能烧掉卷轴' },
  },
  'actors/buffs/Disguise.ts': {
    'Disguise.choose: Random.element(costumes)': { skip: '换成哪身装扮是随机的，不影响规则' },
    'Disguise.attachTo: super.attachTo(target)': OWN,
  },
  'actors/buffs/Frost.ts': { 'Frost.attachTo: super.attachTo(target)': OWN },
  'actors/buffs/Hunger.ts': {
    'Hunger.act: Random.Float()': { read: 'chance' },
    'Hunger.act: hero.damage(1, this)': { read: 'damage' },
  },
  'actors/buffs/Invisibility.ts': { 'Invisibility.attachTo: super.attachTo(target)': OWN },
  'actors/buffs/Levitation.ts': { 'Levitation.attachTo: super.attachTo(target)': OWN },
  'actors/buffs/Light.ts': { 'Light.attachTo: super.attachTo(target)': OWN },
  'actors/buffs/Ooze.ts': { 'Ooze.act: target.damage(this.damage, this)': { read: 'damage' } },
  'actors/buffs/Paralysis.ts': { 'Paralysis.attachTo: super.attachTo(target)': OWN },
  'actors/buffs/Poison.ts': {
    'Poison.act: this.target.damage(Math.trunc(this.left / 3) + 1, this)': { read: 'total' },
  },
  'actors/buffs/Roots.ts': { 'Roots.attachTo: super.attachTo(target)': OWN },
  'actors/buffs/Shadows.ts': { 'Shadows.attachTo: super.attachTo(target)': OWN },
  'actors/buffs/Weakness.ts': { 'Weakness.attachTo: super.attachTo(target)': OWN },
  'actors/Char.ts': {
    'Char.restoreFromBundle: buff.attachTo(this)': { skip: '读档时把状态挂回去' },
    'Char.attack: Random.IntRange(0, enemy.dr())': COMBAT,
    'Char.attack: enemy.damage(effectiveDamage, this)': COMBAT,
    'Char.hit: Random.Float(attacker.attackSkill(defender))': COMBAT,
    'Char.hit: Random.Float(defender.defenseSkill(attacker))': COMBAT,
    'Char.damage: Random.IntRange(0, dmg)': { skip: '抵抗时的伤害，写在元素戒指那段说明里' },
    'Char.damage: Random.Int(taken)': {
      read: 'breaks',
      entry: 'actors.buffs.Paralysis',
    },
    'Char.damage: Random.Int(this.HP)': { read: 'breaks', entry: 'actors.buffs.Paralysis' },
    'Char.move: Random.Int(8)': { skip: '眩晕时走向随机的一格，说明里写了' },
  },
  'actors/hero/Belongings.ts': {
    'Belongings.randomUnequipped: Random.elementOfCollection(this.backpack.items)': {
      skip: '燃烧和冰冻从背包里随机挑一件，页面只说可能挑中什么',
    },
  },
  'actors/hero/Hero.ts': {
    'Hero.live: Buff.affect(this, Regeneration)': { skip: '自然回血没有图标，没有条目' },
    'Hero.live: Buff.affect(this, Hunger)': HERO,
    'Hero.damageRoll: Random.IntRange(1, this.STR() - 9)': COMBAT,
    'Hero.attackProc: Buff.prolong(enemy, Marked, Marked.DURATION)': HERO,
    'Hero.attackProc: Buff.affect(this, Combo)': HERO,
    'Hero.attackProc: Buff.prolong(this, SnipersMark, this.attackDelay() * 1.1)': HERO,
    'Hero.defenseProc: Random.IntRange(0, result)': { skip: '荆棘戒指的反伤，属于戒指' },
    'Hero.defenseProc: enemy.damage(dmg, thorns)': { skip: '荆棘戒指的反伤，属于戒指' },
    'Hero.damage: super.damage(dmg, src)': COMBAT,
    'Hero.damage: Buff.affect(this, Fury)': HERO,
  },
  'actors/hero/HeroDeath.ts': {
    'reallyDie: Random.shuffle(passable)': DEATH,
    'reallyDie: Random.elementOfCollection(items)': DEATH,
  },
  'actors/hero/HeroSearch.ts': {
    'search: Random.Float()': SEARCH,
    'searchCell: Random.Float()': SEARCH,
  },
};
