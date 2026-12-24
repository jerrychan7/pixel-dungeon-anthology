import type { SiteTable } from '../core/scan';

const PLANTS = 'plants.Firebloom.Seed';

export const sites: SiteTable = {
  'items/Bomb.ts': {
    'Bomb.hurt: Random.Int(1 + Dungeon.depth, 10 + Dungeon.depth * 2)': { read: 'damage' },
    'Bomb.hurt: Random.Int(ch.dr())': { read: 'damage' },
    'Bomb.hurt: ch.damage(dmg, this)': { read: 'damage' },
    'Bomb.hurt: Buff.prolong(ch, Paralysis, 2)': { read: 'paralysisTurns' },
    'Bomb.random: Random.IntRange(1, 3)': { read: 'quantity' },
  },
  'items/food/FrozenCarpaccio.ts': {
    'FrozenCarpaccio.effect: Random.Int(5)': { read: 'effects' },
    'FrozenCarpaccio.effect: Buff.affect(hero, Invisibility, Invisibility.DURATION)': {
      read: 'effects',
    },
    'FrozenCarpaccio.effect: Buff.affect(hero, Barkskin)': { read: 'effects' },
  },
  'items/food/MysteryMeat.ts': {
    'MysteryMeat.effect: Random.Int(5)': { read: 'effects' },
    'MysteryMeat.effect: Buff.affect(hero, Burning)': { read: 'effects' },
    'MysteryMeat.effect: Buff.prolong(hero, Roots, Paralysis.duration(hero))': { read: 'effects' },
    'MysteryMeat.effect: Buff.affect(hero, Poison)': { read: 'poison' },
    'MysteryMeat.effect: Buff.prolong(hero, Slow, Slow.duration(hero))': { read: 'effects' },
  },
  'items/Generator.ts': {
    'create: Random.chances(chances.map(({ chance }) => chance))': {
      skip: '抽取权重直接读 item-chances.ts，食物和种子的比例列在页面上',
    },
    'Generator.random: Random.chances(categoryProbs)': {
      skip: '抽哪一大类随整局已经出过几件变，在哪里捡得到由楼层分类的关卡统计给出',
    },
  },
  'items/Gold.ts': {
    'Gold.random: Random.Int(20 + Dungeon.depth * 10, 40 + Dungeon.depth * 20)': { read: 'amount' },
  },
  'items/Heap.ts': {
    'Heap.openSkeleton: hero.damage(Math.trunc(hero.HP / 2), this)': {
      read: 'curseDamage',
      entry: 'items.quest.CorpseDust',
    },
    'Heap.burn: Buff.affect(mimic, Burning)': { skip: '火烧到宝箱怪，写在怪物和状态里' },
    'Heap.freeze: Buff.prolong(mimic, Frost, Frost.duration(mimic) * Random.Float(1, 1.5))': {
      skip: '冰冻宝箱怪，写在怪物和状态里',
    },
    'Heap.freeze: Random.Float(1, 1.5)': { skip: '冰冻宝箱怪的时长' },
    'Heap.transmute: Random.Int(count)': { read: 'alchemy', entry: PLANTS },
    'Heap.transmute: Random.chances(chances)': { read: 'alchemy', entry: PLANTS },
  },
  'items/Honeypot.ts': {
    'Honeypot.shatter: Random.element(candidates)': { skip: '只决定蜜蜂出现在旁边哪一格' },
  },
  'items/ItemStatusHandler.ts': {
    'ItemStatusHandler.constructor: Random.Int(labelsLeft.length)': {
      skip: '每局分配药剂、卷轴、戒指的外观，写在那几类物品里',
    },
  },
  'items/quest/PhantomFish.ts': {
    'PhantomFish.execute: Buff.affect(hero, Invisibility, Invisibility.DURATION)': {
      read: 'invisibilityTurns',
    },
  },
  'items/TomeOfMastery.ts': {
    'TomeOfMastery.choose: Buff.affect(hero, Fury)': { read: 'furyBelow' },
  },
  'items/Torch.ts': {
    'Torch.execute: Buff.affect(hero, Light, Light.DURATION)': { read: 'lightTurns' },
  },
  'plants/Earthroot.ts': {
    'Earthroot.activate: Buff.affect(ch, EarthrootArmor)': { read: 'armor' },
    'EarthrootArmor.attachTo: super.attachTo(target)': {
      skip: '只记下挂上时的位置',
    },
  },
  'plants/Plant.ts': {
    "Plant.activate: Buff.affect(ch, classOf('Barkskin'))": {
      read: 'wardenBarkskin',
      entry: PLANTS,
    },
    'Plant.wither: Random.Int(5)': { read: 'wardenSeed', entry: PLANTS },
    'Plant.wither: Random.Int(5) #2': { read: 'wardenDew', entry: PLANTS },
  },
  'plants/Rotberry.ts': {
    'Rotberry.activate: Buff.prolong(ch, Roots, Actor.TICK * 3)': { read: 'rootsTurns' },
  },
  'plants/Sorrowmoss.ts': {
    'Sorrowmoss.activate: Buff.affect(ch, Poison)': { read: 'poison' },
  },
  'plants/Sungrass.ts': {
    'Sungrass.activate: Buff.affect(ch, SungrassHealth)': { read: 'heal' },
    'SungrassHealth.attachTo: super.attachTo(target)': { skip: '只记下挂上时的位置' },
  },
};
