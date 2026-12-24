// 气体、火、井水、陷阱和地物里的随机数、伤害和状态，各取到了哪个字段。关卡生成里的不列，
// 由关卡统计覆盖。

import type { SiteNote, SiteTable } from '../core/scan';

const read = (field: string, entry: string): SiteNote => ({ read: field, entry });

export const sites: SiteTable = {
  'actors/blobs/ConfusionGas.ts': {
    'ConfusionGas.evolve: Buff.prolong(ch, Vertigo, Vertigo.duration(ch))': read(
      'turns',
      'blobs.ConfusionGas',
    ),
  },
  'actors/blobs/Fire.ts': {
    'burn: Buff.affect(ch, Burning)': read('turns', 'blobs.Fire'),
  },
  'actors/blobs/Foliage.ts': {
    'Foliage.evolve: Buff.affect(hero, Shadows)': read('turns', 'blobs.Foliage'),
  },
  'actors/blobs/Freezing.ts': {
    'Freezing.affect: Buff.prolong(ch, Frost, Frost.duration(ch) * Random.Float(1, 1.5))': read(
      'turns',
      'blobs.Freezing',
    ),
    'Freezing.affect: Random.Float(1, 1.5)': read('turns', 'blobs.Freezing'),
  },
  'actors/blobs/ParalyticGas.ts': {
    'ParalyticGas.evolve: Buff.prolong(ch, Paralysis, Paralysis.duration(ch))': read(
      'turns',
      'traps.ParalyticTrap',
    ),
  },
  'actors/blobs/Regrowth.ts': {
    'Regrowth.evolve: Buff.prolong(ch, Roots, Actor.TICK)': read('turns', 'blobs.Regrowth'),
  },
  'actors/blobs/SacrificialFire.ts': {
    'worth: Random.IntRange(1, 3)': read('worth', 'rooms.ALTAR'),
    'SacrificialFire.evolve: Buff.prolong(ch, Marked, Marked.DURATION)': read(
      'marked',
      'rooms.ALTAR',
    ),
  },
  'actors/blobs/ToxicGas.ts': {
    'ToxicGas.hurt: Random.Int(40)': read('damage', 'traps.ToxicTrap'),
    'ToxicGas.hurt: ch.damage(damage, this)': read('damage', 'traps.ToxicTrap'),
  },
  'actors/blobs/WaterOfAwareness.ts': {
    'WaterOfAwareness.affectHero: Buff.affect(hero, Awareness, Awareness.DURATION)': {
      skip: '觉察没有图标和条目，持续回合写在觉察之泉的说明里',
    },
  },
  'actors/blobs/WaterOfTransmutation.ts': {
    'WaterOfTransmutation.affectHero: Buff.affect(hero, Disguise, Disguise.DURATION)': read(
      'disguise',
      'rooms.MAGIC_WELL',
    ),
  },
  'actors/blobs/Web.ts': {
    'Web.evolve: Buff.prolong(ch, Roots, Actor.TICK)': read('turns', 'blobs.Web'),
  },
  'actors/blobs/WellWater.ts': {
    'WellWater.affect: Random.Int(8)': { skip: '井水对它无效的物品被弹到旁边哪一格，不影响读者' },
  },
  'levels/features/Chasm.ts': {
    'Chasm.heroLand: Buff.prolong(hero, Cripple, Cripple.DURATION)': read(
      'cripple',
      'features.chasm',
    ),
    'Chasm.heroLand: hero.damage(Random.IntRange(Math.trunc(hero.HT / 3), Math.trunc(hero.HT / 2)), fall)':
      read('share', 'features.chasm'),
    'Chasm.heroLand: Random.IntRange(Math.trunc(hero.HT / 3), Math.trunc(hero.HT / 2))': read(
      'share',
      'features.chasm',
    ),
  },
  'levels/features/HighGrass.ts': {
    'dropFinds: Random.Int(18)': read('seed', 'features.highGrass'),
    'dropFinds: Random.Int(herbalismLevel + 1)': read('seed', 'features.highGrass'),
    'dropFinds: Random.Int(6)': read('dew', 'features.highGrass'),
    'dropFinds: Random.Int(herbalismLevel + 1) #2': read('dew', 'features.highGrass'),
    "HighGrass.trample: Buff.affect(ch, classOf('Barkskin'))": {
      skip: '树皮护甲作为状态来源交给状态页，强度按生命上限定',
    },
  },
  'levels/traps/GrippingTrap.ts': {
    'GrippingTrap.trigger: Random.IntRange(0, Math.trunc(c.dr() / 2))': read(
      'bleeding',
      'traps.GrippingTrap',
    ),
    'GrippingTrap.trigger: Buff.affect(c, Bleeding)': read('bleeding', 'traps.GrippingTrap'),
    'GrippingTrap.trigger: Buff.prolong(c, Cripple, Cripple.DURATION)': read(
      'cripple',
      'traps.GrippingTrap',
    ),
  },
  'levels/traps/LightningTrap.ts': {
    'LightningTrap.trigger: Random.Int(Math.trunc(ch.HP / 3), Math.trunc((2 * ch.HP) / 3))': read(
      'share',
      'traps.LightningTrap',
    ),
    'LightningTrap.trigger: ch.damage(Math.max(1, damage), LightningTrap.LIGHTNING)': read(
      'share',
      'traps.LightningTrap',
    ),
  },
  'levels/traps/PoisonTrap.ts': {
    'PoisonTrap.trigger: Buff.affect(ch, Poison)': read('turns', 'traps.PoisonTrap'),
  },
  'levels/traps/SummoningTrap.ts': {
    'randomCount: Random.Int(2)': read('counts', 'traps.SummoningTrap'),
    'randomCount: Random.Int(2) #2': read('counts', 'traps.SummoningTrap'),
    'SummoningTrap.trigger: Random.index(candidates)': {
      skip: '召来的怪物落在周围哪一格',
    },
  },
};
