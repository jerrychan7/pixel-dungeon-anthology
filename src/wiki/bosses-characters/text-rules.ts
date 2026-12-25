// 本目录词条里讲规则的句子依据哪些规则文件（从 src/ 起的路径），以及这些文件的内容摘要。文件改了检查
// 会失败，看过句子还对不对以后换上新摘要。

import type { RuleGroup } from '../core/draft-format';

export const textRules: readonly RuleGroup[] = [
  {
    files: ['logic/actors/Char.ts'],
    digest: '168acf9659e9',
    keys: ['resistNote'],
  },
  {
    files: ['logic/items/scrolls/ScrollOfWipeOut.ts'],
    digest: 'b20af305f5a8',
    keys: ['wipeNote', 'shopWipe', 'charactersWipe'],
  },
  {
    files: ['logic/actors/mobs/DM300.ts'],
    digest: 'ec6b8410edfb',
    keys: ['rockCondition', 'dmGas', 'dmRocks', 'dmRepair'],
  },
  {
    files: ['logic/actors/mobs/Tengu.ts', 'logic/actors/hero/init-hero.ts'],
    digest: 'e0d86fe6d7aa',
    keys: ['tomeCondition'],
  },
  {
    files: ['logic/items/rings/RingOfThorns.ts'],
    digest: '2afba8b5e4eb',
    keys: ['thornsCondition'],
  },
  {
    files: ['logic/actors/mobs/npcs/Blacksmith.ts'],
    digest: '55f1a548e05a',
    keys: ['pickaxeCondition', 'bsKinds', 'bsReward', 'bsRoom'],
  },
  {
    files: ['logic/actors/mobs/Goo.ts', 'logic/levels/SewerBossLevel.ts'],
    digest: '161544e4be90',
    keys: ['gooArena'],
  },
  {
    files: ['logic/actors/mobs/Goo.ts'],
    digest: 'bb2b6a95d2d2',
    keys: ['gooWater', 'gooOoze', 'gooPump', 'gooBlow', 'gooCancel'],
  },
  {
    files: ['logic/levels/PrisonBossLevel.ts'],
    digest: '22ce594d6c70',
    keys: ['tenguArena'],
  },
  {
    files: ['logic/actors/mobs/Tengu.ts'],
    digest: '6ec75ea29a56',
    keys: ['tenguRange', 'tenguJump'],
  },
  {
    files: ['logic/actors/mobs/Tengu.ts', 'logic/levels/PrisonBossLevel.ts'],
    digest: '7aa75930ee88',
    keys: ['tenguTraps'],
  },
  {
    files: ['logic/levels/CavesBossLevel.ts'],
    digest: '6367b6c9e2ec',
    keys: ['dmArena'],
  },
  {
    files: ['logic/actors/mobs/AiState.ts'],
    digest: 'b858799a301e',
    keys: ['dmStay'],
  },
  {
    files: ['logic/levels/CityBossLevel.ts'],
    digest: '2a5032a184c9',
    keys: ['kingArena'],
  },
  {
    files: ['logic/actors/mobs/King.ts'],
    digest: '63b3d7828ced',
    keys: ['kingSummon', 'kingBlock', 'kingArmy', 'kingAfter', 'undeadStun'],
  },
  {
    files: ['logic/levels/HallsBossLevel.ts', 'logic/actors/mobs/Yog.ts'],
    digest: 'd4760c35fc05',
    keys: ['yogArena'],
  },
  {
    files: ['logic/actors/mobs/Yog.ts'],
    digest: '0ea9a3f1bbbf',
    keys: [
      'yogStill',
      'yogShare',
      'yogReload',
      'yogLarva',
      'fistWater',
      'fistFire',
      'fistRanged',
      'larvaBorn',
      'noArmorReduce',
    ],
  },
  {
    files: ['logic/actors/mobs/Yog.ts', 'logic/actors/mobs/Mob.ts'],
    digest: 'd8dd172f5248',
    keys: ['yogAssassin'],
  },
  {
    files: ['logic/actors/mobs/npcs/Ghost.ts'],
    digest: '43b0eabd9192',
    keys: ['ghostKinds', 'ghostRose', 'ghostReward', 'ghostNoArmor'],
  },
  {
    files: ['logic/actors/mobs/npcs/Ghost.ts', 'logic/actors/mobs/FetidRat.ts'],
    digest: '845f46863d86',
    keys: ['ghostRat'],
  },
  {
    files: ['logic/actors/mobs/npcs/Ghost.ts', 'logic/actors/mobs/CursePersonification.ts'],
    digest: 'a76511b2e776',
    keys: ['ghostCurse'],
  },
  {
    files: [
      'logic/actors/mobs/npcs/Ghost.ts',
      'logic/items/weapon/melee/MeleeWeapon.ts',
      'logic/items/weapon/Weapon.ts',
      'logic/items/armor/Armor.ts',
    ],
    digest: 'aee69ec80c19',
    keys: ['ghostEnchant'],
  },
  {
    files: [
      'logic/actors/mobs/npcs/Ghost.ts',
      'logic/items/armor/Armor.ts',
      'logic/items/weapon/Weapon.ts',
    ],
    digest: '7aed7e8d426c',
    keys: ['ghostLevels'],
  },
  {
    files: ['logic/actors/mobs/npcs/Ghost.ts', 'logic/items/Generator.ts'],
    digest: 'b32a6c44727f',
    keys: ['ghostOdds'],
  },
  {
    files: ['logic/actors/mobs/npcs/Wandmaker.ts'],
    digest: '3ad13178369a',
    keys: ['wmKinds', 'wmBerry', 'wmDust', 'wmFish', 'wmShares', 'wmReward'],
  },
  {
    files: ['logic/actors/mobs/npcs/Wandmaker.ts', 'logic/items/wands/Wand.ts'],
    digest: '8d0b8d320f4f',
    keys: ['wandLevels'],
  },
  {
    files: ['logic/actors/mobs/npcs/Blacksmith.ts', 'logic/items/quest/Pickaxe.ts'],
    digest: 'dbfe5c89ef09',
    keys: ['bsGold', 'bsBlood'],
  },
  {
    files: ['logic/items/quest/Pickaxe.ts'],
    digest: 'c9ca9544b71f',
    keys: ['bsMine'],
  },
  {
    files: ['logic/actors/mobs/npcs/Imp.ts'],
    digest: '52b50997af5c',
    keys: ['impKinds', 'impGolems', 'impMonks', 'impTake', 'impReward'],
  },
  {
    files: ['logic/actors/mobs/npcs/Imp.ts', 'logic/items/rings/Ring.ts'],
    digest: '71585a3dee73',
    keys: ['ringLevels'],
  },
  {
    files: [
      'logic/actors/mobs/npcs/Imp.ts',
      'logic/levels/LastShopLevel.ts',
      'logic/levels/painters/ShopPainter.ts',
    ],
    digest: 'dac04976efaf',
    keys: ['impShop'],
  },
  {
    files: [
      'logic/actors/mobs/npcs/Shopkeeper.ts',
      'logic/levels/painters/ShopPainter.ts',
      'logic/items/trade.ts',
      'logic/Dungeon.ts',
      'logic/levels/LastShopLevel.ts',
    ],
    digest: '12b304d6d94b',
    keys: ['shopFloors'],
  },
  {
    files: [
      'logic/actors/mobs/npcs/Shopkeeper.ts',
      'logic/levels/painters/ShopPainter.ts',
      'logic/items/trade.ts',
    ],
    digest: '348ed746f261',
    keys: ['shopBuy', 'shopSell'],
  },
  {
    files: [
      'logic/levels/Level.ts',
      'logic/levels/painters/ShopPainter.ts',
      'logic/actors/hero/HeroActions.ts',
    ],
    digest: '5a72d884cec9',
    keys: ['shopChallenge'],
  },
  {
    files: ['logic/actors/mobs/npcs/Shopkeeper.ts', 'logic/actors/mobs/npcs/ImpShopkeeper.ts'],
    digest: '4702f54a94b4',
    keys: ['shopFlee'],
  },
  {
    files: ['logic/levels/SewerBossLevel.ts', 'logic/levels/painters/RatKingPainter.ts'],
    digest: '5ba35d42e931',
    keys: ['ratWhere'],
  },
  {
    files: ['logic/actors/mobs/npcs/RatKing.ts'],
    digest: 'e7a1ec5f12cb',
    keys: ['ratTalk'],
  },
  {
    files: ['logic/levels/painters/RatKingPainter.ts'],
    digest: '8612bc8af054',
    keys: ['ratChests'],
  },
  {
    files: ['logic/items/Honeypot.ts'],
    digest: '423972422ffa',
    keys: ['beeFrom'],
  },
  {
    files: ['logic/actors/mobs/npcs/Bee.ts'],
    digest: '51569eb1c9e5',
    keys: ['beeAct', 'beeImmune'],
  },
  {
    files: ['logic/actors/mobs/npcs/Bee.ts', 'logic/actors/mobs/npcs/MirrorImage.ts'],
    digest: 'a47925e5b93f',
    keys: ['swap'],
  },
  {
    files: ['logic/actors/mobs/npcs/Bee.ts', 'logic/items/Honeypot.ts'],
    digest: 'f197a6d8ee01',
    keys: ['beeStats'],
  },
  {
    files: [
      'logic/actors/mobs/npcs/MirrorImage.ts',
      'logic/items/scrolls/ScrollOfMirrorImage.ts',
      'logic/items/armor/glyphs/Multiplicity.ts',
    ],
    digest: 'c713da921c49',
    keys: ['mirrorFrom'],
  },
  {
    files: ['logic/actors/mobs/npcs/MirrorImage.ts'],
    digest: '4b631dcfb00d',
    keys: ['mirrorCopy', 'mirrorFrail', 'mirrorImmune'],
  },
];
