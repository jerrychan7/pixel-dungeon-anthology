// 本目录词条里讲规则的句子依据哪些规则文件（从 src/ 起的路径），以及这些文件的内容摘要。文件改了检查
// 会失败，看过句子还对不对以后换上新摘要。

import type { RuleGroup } from '../core/draft-format';

export const textRules: readonly RuleGroup[] = [
  {
    files: ['logic/Badges.ts'],
    digest: '99bbf807b530',
    keys: [
      'intro',
      'listRule',
      'level',
      'boss',
      'bossClasses',
      'bossSubclasses',
      'allItems',
      'yasd',
      'victoryClasses',
      'hiddenText',
      'unobtainableText',
    ],
  },
  {
    files: ['ui/pages/StartScene.tsx'],
    digest: '2ab44df00a37',
    keys: ['unlockHuntress'],
  },
  {
    files: [
      'logic/actors/hero/init-hero.ts',
      'logic/actors/mobs/Tengu.ts',
      'logic/items/TomeOfMastery.ts',
    ],
    digest: 'ba8422c2ab6e',
    keys: ['unlockTome'],
  },
  {
    files: [
      'logic/Badges.ts',
      'logic/items/potions/PotionOfStrength.ts',
      'logic/items/potions/PotionOfMight.ts',
    ],
    digest: '46e1b8e1a4b9',
    keys: ['strength'],
  },
  {
    files: ['logic/Badges.ts', 'logic/items/Item.ts'],
    digest: '4cef08f60f62',
    keys: ['itemLevel'],
  },
  {
    files: ['logic/Badges.ts', 'logic/actors/mobs/Mob.ts'],
    digest: 'bab7d5a269bd',
    keys: ['monsters'],
  },
  {
    files: ['logic/Badges.ts', 'logic/actors/mobs/Piranha.ts'],
    digest: '8a34f22099d0',
    keys: ['piranhas'],
  },
  {
    files: [
      'logic/Badges.ts',
      'logic/actors/mobs/Mob.ts',
      'logic/DungeonSetup.ts',
      'logic/LevelChange.ts',
    ],
    digest: '630c2ceb63fb',
    keys: ['night'],
  },
  {
    files: [
      'logic/Badges.ts',
      'logic/actors/mobs/Mob.ts',
      'logic/DungeonSetup.ts',
      'logic/LevelChange.ts',
      'logic/Statistics.ts',
    ],
    digest: 'e2036b8ddb62',
    keys: ['noKill'],
  },
  {
    files: ['logic/Badges.ts', 'logic/actors/buffs/Combo.ts', 'logic/actors/hero/Hero.ts'],
    digest: 'a3652a9dea67',
    keys: ['combo'],
  },
  {
    files: ['logic/Badges.ts', 'logic/items/weapon/enchantments/Death.ts'],
    digest: '6fb096d993a5',
    keys: ['grim'],
  },
  {
    files: ['logic/Badges.ts', 'logic/actors/mobs/Albino.ts', 'logic/levels/features/Chasm.ts'],
    digest: '8ced5bf79276',
    keys: ['rare'],
  },
  {
    files: ['logic/Badges.ts', 'logic/items/Gold.ts', 'logic/items/trade.ts'],
    digest: 'a492bcb6879f',
    keys: ['gold'],
  },
  {
    files: ['logic/Badges.ts', 'logic/items/food/Food.ts'],
    digest: '4921337adf13',
    keys: ['food'],
  },
  {
    files: ['logic/Badges.ts', 'logic/items/Heap.ts'],
    digest: '723d77234f07',
    keys: ['cooked'],
  },
  {
    files: ['logic/Badges.ts', 'logic/items/ItemStatusHandler.ts'],
    digest: '258e4453eca5',
    keys: ['identified'],
  },
  {
    files: ['logic/Badges.ts', 'logic/items/rings/Ring.ts'],
    digest: '71eae19f3d88',
    keys: ['identifiedRings'],
  },
  {
    files: ['logic/Badges.ts', 'logic/items/bags/Bag.ts'],
    digest: '9959fe171df3',
    keys: ['bags'],
  },
  {
    files: ['logic/Badges.ts', 'logic/items/rings/RingOfHaggler.ts', 'logic/Bones.ts'],
    digest: '0589c1cea3b3',
    keys: ['haggler'],
  },
  {
    files: ['logic/Badges.ts', 'logic/items/rings/RingOfThorns.ts', 'logic/Bones.ts'],
    digest: '6fae899839a7',
    keys: ['thorns'],
  },
  {
    files: ['logic/Badges.ts', 'logic/actors/hero/HeroDeath.ts', 'logic/actors/hero/Hero.ts'],
    digest: 'cf73908204e7',
    keys: ['deathNote'],
  },
  {
    files: ['logic/Badges.ts', 'logic/actors/buffs/Burning.ts'],
    digest: '3cea6d98ab68',
    keys: ['fire'],
  },
  {
    files: ['logic/Badges.ts', 'logic/actors/buffs/Poison.ts'],
    digest: '4d2dba99f390',
    keys: ['poison'],
  },
  {
    files: ['logic/Badges.ts', 'logic/actors/blobs/ToxicGas.ts'],
    digest: '1e2f3bf4c0b4',
    keys: ['gas'],
  },
  {
    files: ['logic/Badges.ts', 'logic/actors/buffs/Hunger.ts'],
    digest: '7c3c0a9c620d',
    keys: ['hunger'],
  },
  {
    files: [
      'logic/Badges.ts',
      'logic/items/armor/Armor.ts',
      'logic/items/armor/glyphs/Potential.ts',
      'logic/items/armor/glyphs/Multiplicity.ts',
      'logic/items/armor/glyphs/Viscosity.ts',
    ],
    digest: 'f77a4836259a',
    keys: ['glyph'],
  },
  {
    files: ['logic/Badges.ts', 'logic/levels/features/Chasm.ts'],
    digest: 'ab78c2b6c61a',
    keys: ['fall'],
  },
  {
    files: ['logic/Badges.ts', 'logic/items/Amulet.ts'],
    digest: '4fa78404ddcb',
    keys: ['victory'],
  },
  {
    files: ['logic/GameInput.ts', 'logic/actors/hero/HeroActions.ts'],
    digest: '349101e00ce7',
    keys: ['happyEnd'],
  },
  {
    files: ['logic/Dungeon.ts', 'logic/actors/hero/HeroActions.ts', 'logic/LevelChange.ts'],
    digest: '3e2a2400b998',
    keys: ['champion'],
  },
  {
    files: ['logic/Badges.ts', 'logic/Rankings.ts'],
    digest: '03431d559caa',
    keys: ['games'],
  },
  {
    files: ['ui/pages/StartScene.tsx', 'ui/windows/WndChallenges.tsx', 'logic/DungeonSetup.ts'],
    digest: 'efd0d44d604a',
    keys: ['challengesIntro'],
  },
  {
    files: [
      'logic/Badges.ts',
      'logic/Rankings.ts',
      'logic/Dungeon.ts',
      'logic/levels/Level.ts',
      'logic/items/Gold.ts',
    ],
    digest: 'a10c12cbc453',
    keys: ['effectsOnRecords'],
  },
  {
    files: ['logic/levels/Level.ts', 'logic/actors/hero/HeroActions.ts', 'logic/items/trade.ts'],
    digest: '20601c3b3575',
    keys: ['goldRule'],
  },
  {
    files: ['logic/levels/Level.ts', 'logic/actors/hero/init-hero.ts'],
    digest: '2307883b7394',
    keys: ['noFood'],
  },
  {
    files: [
      'logic/levels/Level.ts',
      'logic/actors/hero/init-hero.ts',
      'logic/actors/mobs/npcs/Ghost.ts',
      'logic/items/armor/ClassArmor.ts',
      'logic/items/EquipableItem.ts',
    ],
    digest: '253d51c1430f',
    keys: ['noArmor'],
  },
  {
    files: [
      'logic/levels/Level.ts',
      'logic/actors/blobs/WaterOfTransmutation.ts',
      'logic/actors/blobs/WellWater.ts',
      'logic/items/ItemStatusHandler.ts',
    ],
    digest: '7040583a4acd',
    keys: ['noHealing'],
  },
  {
    files: ['logic/levels/features/HighGrass.ts', 'logic/plants/Plant.ts', 'logic/levels/Level.ts'],
    digest: '59510a2ed51a',
    keys: ['noHerbalism'],
  },
  {
    files: [
      'logic/actors/mobs/AiState.ts',
      'logic/actors/mobs/Mob.ts',
      'logic/actors/mobs/npcs/NPC.ts',
      'logic/actors/mobs/Statue.ts',
      'logic/actors/mobs/Yog.ts',
    ],
    digest: '32aeb71c01f5',
    keys: ['swarm'],
  },
  {
    files: [
      'logic/levels/Level.ts',
      'logic/levels/CavesLevel.ts',
      'logic/levels/CavesBossLevel.ts',
      'logic/levels/HallsLevel.ts',
      'logic/levels/HallsBossLevel.ts',
      'logic/actors/buffs/Light.ts',
      'logic/actors/Char.ts',
    ],
    digest: 'acc8e52c7e2b',
    keys: ['darkness'],
  },
  {
    files: [
      'logic/levels/Level.ts',
      'logic/actors/blobs/WaterOfTransmutation.ts',
      'logic/actors/blobs/WellWater.ts',
      'logic/items/scrolls/ScrollOfWipeOut.ts',
    ],
    digest: 'e860d6f6caf3',
    keys: ['noScrolls'],
  },
  {
    files: ['logic/Rankings.ts', 'logic/items/Gold.ts', 'logic/items/trade.ts'],
    digest: 'ec026ffb4ca0',
    keys: ['scoreRule'],
  },
  {
    files: ['logic/Rankings.ts'],
    digest: 'a20e03b660fe',
    keys: ['rankingKept'],
  },
  {
    files: [
      'logic/Badges.ts',
      'logic/items/ItemStatusHandler.ts',
      'logic/items/wands/WandOfMagicMissile.ts',
    ],
    digest: '50d6c8793379',
    keys: ['identifiedWands'],
  },
];
