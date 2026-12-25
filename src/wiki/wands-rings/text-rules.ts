// 本目录词条里讲规则的句子依据哪些规则文件（从 src/ 起的路径），以及这些文件的内容摘要。文件改了检查
// 会失败，看过句子还对不对以后换上新摘要。

import type { RuleGroup } from '../core/draft-format';

export const textRules: readonly RuleGroup[] = [
  {
    files: ['logic/items/wands/Wand.ts'],
    digest: '06cdc92ef12a',
    keys: ['recharging', 'generatedWand', 'mergeExample', 'power', 'merge', 'effectNote'],
  },
  {
    files: ['logic/items/wands/Wand.ts', 'logic/items/KindOfWeapon.ts'],
    digest: '627fee09b7ea',
    keys: ['meleeRule'],
  },
  {
    files: [
      'logic/actors/buffs/Slow.ts',
      'logic/actors/Char.ts',
      'logic/items/wands/WandOfSlowness.ts',
    ],
    digest: '9a2598dd33eb',
    keys: ['slowness'],
  },
  {
    files: ['logic/items/wands/WandOfAmok.ts'],
    digest: 'fd5a947e35ba',
    keys: ['amok'],
  },
  {
    files: ['logic/items/wands/WandOfFlock.ts'],
    digest: '5a7bc043d4e1',
    keys: ['flock'],
  },
  {
    files: ['logic/items/rings/Ring.ts', 'logic/items/Item.ts'],
    digest: '600d5b8b9357',
    keys: ['ringBreak'],
  },
  {
    files: ['logic/actors/hero/Hero.ts'],
    digest: '22e1aace6396',
    keys: ['stackAdd', 'haste', 'battlemageRule'],
  },
  {
    files: ['logic/actors/buffs/Hunger.ts'],
    digest: '14137d7507d1',
    keys: ['stackSatiety', 'satiety'],
  },
  {
    files: ['logic/actors/buffs/Regeneration.ts'],
    digest: '5014b54d044d',
    keys: ['stackMending'],
  },
  {
    files: ['logic/actors/mobs/AiState.ts'],
    digest: 'b858799a301e',
    keys: ['shadows'],
  },
  {
    files: ['logic/items/rings/RingOfElements.ts'],
    digest: '35cd988b0c62',
    keys: ['elementsSources'],
  },
  {
    files: ['logic/items/wands/WandOfAvalanche.ts'],
    digest: 'd234758b451b',
    keys: ['fromAvalanche', 'avalanche'],
  },
  {
    files: ['logic/items/wands/WandOfMagicMissile.ts'],
    digest: '6ce08ab2bfe7',
    keys: ['disenchant'],
  },
  {
    files: ['logic/items/wands/WandOfLightning.ts'],
    digest: '05b25a8ab591',
    keys: ['lightning'],
  },
  {
    files: ['logic/items/wands/WandOfDisintegration.ts'],
    digest: '8261a7e4a6ab',
    keys: ['disintegration'],
  },
  {
    files: ['logic/items/wands/WandOfFirebolt.ts', 'logic/actors/buffs/Burning.ts'],
    digest: 'd2f2976a451f',
    keys: ['firebolt'],
  },
  {
    files: ['logic/actors/hero/HeroSearch.ts'],
    digest: '0ab999cbf7e3',
    keys: ['detection'],
  },
  {
    files: ['logic/items/trade.ts', 'logic/items/rings/RingOfHaggler.ts'],
    digest: 'fd61db2325a9',
    keys: ['haggler'],
  },
  {
    files: ['logic/items/rings/RingOfElements.ts', 'logic/actors/Char.ts'],
    digest: '90606428d544',
    keys: ['elements'],
  },
  {
    files: ['logic/levels/features/HighGrass.ts'],
    digest: '7cdf0a9c7534',
    keys: ['herbalism'],
  },
  {
    files: ['logic/items/wands/Wand.ts', 'logic/mechanics/Ballistica.ts'],
    digest: 'ef7588f4575d',
    keys: ['selfZap'],
  },
  {
    files: [
      'logic/mechanics/Ballistica.ts',
      'logic/items/wands/WandOfMagicMissile.ts',
      'logic/items/wands/WandOfFirebolt.ts',
      'logic/items/wands/WandOfPoison.ts',
      'logic/items/wands/WandOfSlowness.ts',
    ],
    digest: 'b5a46b070d4a',
    keys: ['selfHit'],
  },
  {
    files: ['logic/mechanics/Ballistica.ts', 'logic/items/wands/WandOfLightning.ts'],
    digest: 'baf429bee18e',
    keys: ['selfLightning'],
  },
  {
    files: ['logic/mechanics/Ballistica.ts', 'logic/items/wands/WandOfAvalanche.ts'],
    digest: '5120beb26524',
    keys: ['selfAvalanche'],
  },
  {
    files: [
      'logic/mechanics/Ballistica.ts',
      'logic/items/wands/WandOfRegrowth.ts',
      'logic/actors/blobs/Regrowth.ts',
    ],
    digest: '4fe0c8e5dbf5',
    keys: ['selfRegrowth'],
  },
  {
    files: ['logic/mechanics/Ballistica.ts', 'logic/items/wands/WandOfTeleportation.ts'],
    digest: '4541cc2accbb',
    keys: ['selfTeleport'],
  },
  {
    files: [
      'logic/mechanics/Ballistica.ts',
      'logic/items/wands/WandOfAmok.ts',
      'logic/actors/buffs/Vertigo.ts',
    ],
    digest: 'c5644c815906',
    keys: ['selfAmok'],
  },
  {
    files: ['logic/mechanics/Ballistica.ts', 'logic/items/wands/WandOfFlock.ts'],
    digest: '10b96ccb93cc',
    keys: ['selfFlock'],
  },
  {
    files: ['logic/mechanics/Ballistica.ts', 'logic/items/wands/WandOfBlink.ts'],
    digest: '313734d9295a',
    keys: ['selfBlink'],
  },
  {
    files: [
      'logic/mechanics/Ballistica.ts',
      'logic/items/wands/Wand.ts',
      'logic/items/wands/WandOfDisintegration.ts',
      'logic/items/wands/WandOfReach.ts',
    ],
    digest: '592b82520c80',
    keys: ['selfNothing'],
  },
  {
    files: ['logic/items/wands/WandOfTeleportation.ts'],
    digest: '522ae24a818a',
    keys: ['teleport'],
  },
  {
    files: [
      'logic/items/wands/Wand.ts',
      'logic/items/Item.ts',
      'logic/items/wands/WandOfDisintegration.ts',
    ],
    digest: '2df152789050',
    keys: ['wandBreak'],
  },
  {
    files: [
      'logic/items/wands/Wand.ts',
      'logic/mechanics/Ballistica.ts',
      'logic/items/wands/WandOfDisintegration.ts',
      'logic/items/wands/WandOfAvalanche.ts',
      'logic/items/wands/WandOfReach.ts',
    ],
    digest: 'c3a69fc650c6',
    keys: ['zapTime'],
  },
  {
    files: ['logic/items/wands/WandOfRegrowth.ts', 'logic/actors/blobs/Regrowth.ts'],
    digest: '803065cc880f',
    keys: ['regrowth'],
  },
  {
    files: ['logic/items/wands/WandOfBlink.ts'],
    digest: '55cccfacd70d',
    keys: ['blink'],
  },
  {
    files: ['logic/items/wands/WandOfReach.ts'],
    digest: '4e87d1cc8d1e',
    keys: ['reach'],
  },
  {
    files: ['logic/items/rings/RingOfElements.ts', 'logic/levels/traps/LightningTrap.ts'],
    digest: '19e785232550',
    keys: ['gasElectric'],
  },
  {
    files: ['content/item-chances.ts'],
    digest: 'c2b8cb371bc4',
    keys: ['ringShare'],
  },
  {
    files: ['logic/items/rings/Ring.ts'],
    digest: '7425ab4078b5',
    keys: ['ringLevels'],
  },
  {
    files: ['logic/actors/mobs/npcs/Wandmaker.ts'],
    digest: '3ad13178369a',
    keys: ['wandmakerWand'],
  },
  {
    files: ['logic/items/Item.ts', 'logic/items/rings/Ring.ts'],
    digest: '600d5b8b9357',
    keys: ['cursedPrice'],
  },
  {
    files: [
      'logic/items/rings/RingOfThorns.ts',
      'logic/actors/hero/Hero.ts',
      'logic/actors/Char.ts',
      'logic/actors/mobs/Shaman.ts',
      'logic/actors/mobs/Warlock.ts',
      'logic/actors/mobs/Eye.ts',
      'logic/actors/mobs/Yog.ts',
    ],
    digest: 'fc9f0de87533',
    keys: ['thorns'],
  },
  {
    files: ['logic/actors/mobs/npcs/Shopkeeper.ts'],
    digest: 'b61e96b4d44a',
    keys: ['shopkeeper'],
  },
  {
    files: ['logic/actors/buffs/Poison.ts', 'logic/items/wands/WandOfPoison.ts'],
    digest: '1cf780076a37',
    keys: ['poison'],
  },
  {
    files: [
      'logic/actors/Char.ts',
      'logic/items/rings/Ring.ts',
      'logic/items/rings/RingOfPower.ts',
      'logic/items/rings/RingOfElements.ts',
      'logic/items/rings/RingOfHerbalism.ts',
    ],
    digest: 'b3d3dced151a',
    keys: ['onlyFirst'],
  },
  {
    files: [
      'logic/items/wands/WandOfTeleportation.ts',
      'logic/items/scrolls/ScrollOfTeleportation.ts',
      'logic/levels/Level.ts',
      'logic/levels/RegularLevel.ts',
      'logic/levels/SewerBossLevel.ts',
      'logic/levels/PrisonBossLevel.ts',
      'logic/levels/CavesBossLevel.ts',
      'logic/levels/CityBossLevel.ts',
      'logic/levels/HallsBossLevel.ts',
      'logic/levels/LastShopLevel.ts',
      'logic/levels/LastLevel.ts',
    ],
    digest: '42a9ac84b159',
    keys: ['teleportFails'],
  },
  {
    files: ['logic/actors/hero/init-hero.ts'],
    digest: '60337f7d7109',
    keys: ['startsWith'],
  },
  {
    files: ['logic/actors/hero/init-hero.ts', 'content/item-chances.ts'],
    digest: '1cec9d8ea0dc',
    keys: ['startsOnly'],
  },
  {
    files: ['logic/items/food/MysteryMeat.ts'],
    digest: '2f0fb1d45c31',
    keys: ['meatOnly'],
  },
  {
    files: ['logic/actors/hero/Hero.ts', 'logic/actors/Char.ts'],
    digest: '1794e02fb039',
    keys: ['accuracyNote', 'evasionNote'],
  },
];
