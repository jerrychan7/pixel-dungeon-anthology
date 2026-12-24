// 每处随机数、伤害和状态对应取数结果里的哪个字段。

import type { SiteTable } from '../core/scan';

export const sites: SiteTable = {
  'items/potions/PotionOfInvisibility.ts': {
    'PotionOfInvisibility.apply: Buff.affect(hero, Invisibility, Invisibility.DURATION)': {
      read: 'buffs',
    },
  },
  'items/potions/PotionOfLevitation.ts': {
    'PotionOfLevitation.apply: Buff.affect(hero, Levitation, Levitation.DURATION)': {
      read: 'buffs',
    },
  },
  'items/potions/PotionOfMindVision.ts': {
    'PotionOfMindVision.apply: Buff.affect(hero, MindVision, MindVision.DURATION)': {
      read: 'buffs',
    },
  },
  'items/potions/PotionOfPurity.ts': {
    'PotionOfPurity.apply: Buff.prolong(hero, GasesImmunity, GasesImmunity.DURATION)': {
      read: 'buffs',
    },
  },
  'items/scrolls/ScrollOfChallenge.ts': {
    'ScrollOfChallenge.doRead: Buff.affect(mob, Rage, LevelGrid.distance(Item.curUser.pos, mob.pos))':
      { read: 'rageAtFourTiles' },
  },
  'items/scrolls/ScrollOfLullaby.ts': {
    'ScrollOfLullaby.doRead: Buff.affect(mob, Sleep)': { read: 'sleeps' },
  },
  'items/scrolls/ScrollOfMirrorImage.ts': {
    'ScrollOfMirrorImage.doRead: Random.index(respawnPoints)': { read: 'images' },
  },
  'items/scrolls/ScrollOfPsionicBlast.ts': {
    'ScrollOfPsionicBlast.doRead: Buff.prolong(mob, Blindness, Random.Int(3, 6))': {
      read: 'blindTarget',
    },
    'ScrollOfPsionicBlast.doRead: Random.Int(3, 6)': { read: 'blindTarget' },
    'ScrollOfPsionicBlast.doRead: mob.damage(Random.IntRange(1, Math.trunc((mob.HT * 2) / 3)), this)':
      { read: 'damage' },
    'ScrollOfPsionicBlast.doRead: Random.IntRange(1, Math.trunc((mob.HT * 2) / 3))': {
      read: 'damage',
    },
    'ScrollOfPsionicBlast.doRead: Buff.prolong(Item.curUser, Blindness, Random.Int(3, 6))': {
      read: 'blindHero',
    },
    'ScrollOfPsionicBlast.doRead: Random.Int(3, 6) #2': { read: 'blindHero' },
  },
  'items/scrolls/ScrollOfTerror.ts': {
    'ScrollOfTerror.doRead: Buff.affect(mob, Terror, Terror.DURATION)': { read: 'turns' },
  },
};
