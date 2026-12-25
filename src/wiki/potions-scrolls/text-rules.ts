// 本目录词条里讲规则的句子依据哪些规则文件（从 src/ 起的路径），以及这些文件的内容摘要。文件改了检查
// 会失败，看过句子还对不对以后换上新摘要。

import type { RuleGroup } from '../core/draft-format';

export const textRules: readonly RuleGroup[] = [
  {
    files: ['logic/Dungeon.ts', 'logic/levels/Level.ts'],
    digest: 'cd45cf462d23',
    keys: ['quota'],
  },
  {
    files: ['logic/levels/Level.ts', 'logic/levels/LastShopLevel.ts'],
    digest: 'f3500161227c',
    keys: ['lost'],
  },
  {
    files: ['logic/levels/painters/ShopPainter.ts'],
    digest: '0546eb970612',
    keys: ['inShop', 'shopRandomPotions', 'shopRandomScrolls'],
  },
  {
    files: [
      'logic/levels/painters/StoragePainter.ts',
      'logic/levels/painters/PoolPainter.ts',
      'logic/levels/painters/TrapsPainter.ts',
    ],
    digest: '6b61f4aa5a54',
    keys: ['inRoom'],
  },
  {
    files: ['logic/items/Heap.ts'],
    digest: '70845c6e347b',
    keys: ['brew', 'brewOne'],
  },
  {
    files: ['logic/actors/blobs/WaterOfTransmutation.ts'],
    digest: 'ddf957a131c2',
    keys: ['fromWell', 'potionWell'],
  },
  {
    files: ['logic/actors/blobs/SacrificialFire.ts'],
    digest: 'e37c99392aae',
    keys: ['fromAltar'],
  },
  {
    files: ['logic/levels/Level.ts'],
    digest: '5089efb23f3c',
    keys: ['noHealing', 'scrollChallenge', 'mindVisionRule'],
  },
  {
    files: ['logic/items/potions/Potion.ts', 'logic/items/ItemStatusHandler.ts'],
    digest: 'e0d0f20f503d',
    keys: ['potionRandom'],
  },
  {
    files: ['logic/items/potions/Potion.ts'],
    digest: '2418b778fcb0',
    keys: ['potionUnknownPrice', 'potionThrowRule', 'potionAsk', 'noEffectThrown', 'asDrunk'],
  },
  {
    files: ['logic/items/potions/PotionOfHealing.ts'],
    digest: '4b02692d7209',
    keys: ['healDrink'],
  },
  {
    files: ['logic/items/potions/PotionOfExperience.ts'],
    digest: 'e7147d02afe6',
    keys: ['expDrink'],
  },
  {
    files: ['logic/items/potions/PotionOfStrength.ts'],
    digest: 'f5fd51769fe2',
    keys: ['strengthDrink'],
  },
  {
    files: ['logic/items/potions/PotionOfMight.ts'],
    digest: '46fa22a633cc',
    keys: ['mightDrink'],
  },
  {
    files: [
      'logic/items/potions/PotionOfInvisibility.ts',
      'logic/items/potions/PotionOfLevitation.ts',
      'logic/items/potions/PotionOfMindVision.ts',
      'logic/items/potions/PotionOfPurity.ts',
    ],
    digest: '2d8cbe5f160a',
    keys: ['buffDrink'],
  },
  {
    files: [
      'logic/actors/buffs/Invisibility.ts',
      'logic/actors/hero/Hero.ts',
      'logic/items/wands/Wand.ts',
      'logic/items/armor/WarriorArmor.ts',
      'logic/items/weapon/missiles/MissileWeapon.ts',
    ],
    digest: '1a9dfe7e1d9d',
    keys: ['invisibilityEnds'],
  },
  {
    files: [
      'logic/items/potions/PotionOfToxicGas.ts',
      'logic/items/potions/PotionOfParalyticGas.ts',
      'logic/items/potions/PotionOfLiquidFlame.ts',
    ],
    digest: '123777d553dd',
    keys: ['breaksInSight'],
  },
  {
    files: ['logic/actors/blobs/Blob.ts'],
    digest: 'af5dfb467baa',
    keys: ['gasSpread'],
  },
  {
    files: ['logic/actors/blobs/ToxicGas.ts'],
    digest: '48604649739c',
    keys: ['toxicHurts', 'gasesCancel'],
  },
  {
    files: ['logic/actors/blobs/ParalyticGas.ts', 'logic/actors/Char.ts'],
    digest: '22f9d1e9f633',
    keys: ['paralyses'],
  },
  {
    files: ['logic/items/potions/PotionOfLiquidFlame.ts', 'logic/actors/blobs/Fire.ts'],
    digest: 'bf1cfbd9f3d5',
    keys: ['flameBreaks'],
  },
  {
    files: ['logic/actors/buffs/Burning.ts'],
    digest: '16a48a47b4f8',
    keys: ['burningDoes', 'wipeBurns'],
  },
  {
    files: ['logic/items/potions/PotionOfFrost.ts', 'logic/actors/blobs/Freezing.ts'],
    digest: '907e48e06de2',
    keys: ['frostBreaks'],
  },
  {
    files: ['logic/actors/buffs/Frost.ts', 'logic/actors/Char.ts'],
    digest: 'a6ac8f92f9b4',
    keys: ['frozenDoes'],
  },
  {
    files: ['logic/items/potions/PotionOfPurity.ts'],
    digest: '7d21624cca3f',
    keys: ['purityClears'],
  },
  {
    files: ['logic/items/scrolls/Scroll.ts', 'logic/items/scrolls/ScrollOfWipeOut.ts'],
    digest: '65ff8545193c',
    keys: ['scrollRandom'],
  },
  {
    files: ['logic/items/scrolls/Scroll.ts'],
    digest: 'bc093eb76a77',
    keys: ['scrollUnknownPrice', 'scrollRule'],
  },
  {
    files: ['logic/items/Heap.ts', 'logic/actors/buffs/Burning.ts'],
    digest: 'f199b71d640c',
    keys: ['scrollBurns'],
  },
  {
    files: ['logic/items/scrolls/ScrollOfIdentify.ts'],
    digest: '29a9ca720fcf',
    keys: ['identifyRead'],
  },
  {
    files: ['logic/items/scrolls/ScrollOfMagicMapping.ts'],
    digest: '1d5263d8529a',
    keys: ['mappingRead'],
  },
  {
    files: ['logic/items/scrolls/ScrollOfRecharging.ts', 'logic/actors/hero/Belongings.ts'],
    digest: 'f550e32f5b07',
    keys: ['rechargeRead'],
  },
  {
    files: ['logic/items/scrolls/ScrollOfRemoveCurse.ts'],
    digest: '37ae7a2dc168',
    keys: ['uncurseRead'],
  },
  {
    files: ['logic/items/scrolls/ScrollOfTeleportation.ts'],
    digest: '14578557b3b8',
    keys: ['teleportRead', 'riskTeleport'],
  },
  {
    files: [
      'logic/levels/SewerBossLevel.ts',
      'logic/levels/PrisonBossLevel.ts',
      'logic/levels/CavesBossLevel.ts',
      'logic/levels/CityBossLevel.ts',
      'logic/levels/LastShopLevel.ts',
      'logic/levels/HallsBossLevel.ts',
      'logic/levels/LastLevel.ts',
      'logic/items/scrolls/ScrollOfTeleportation.ts',
    ],
    digest: '561e35263d4e',
    keys: ['teleportFails'],
  },
  {
    files: ['logic/items/scrolls/ScrollOfChallenge.ts'],
    digest: 'd8214ffb3c82',
    keys: ['challengeRead', 'riskChallenge'],
  },
  {
    files: ['logic/items/scrolls/ScrollOfTerror.ts', 'logic/actors/buffs/Terror.ts'],
    digest: 'b057da4f53a2',
    keys: ['terrorRead'],
  },
  {
    files: ['logic/items/scrolls/ScrollOfLullaby.ts', 'logic/actors/buffs/Sleep.ts'],
    digest: '820fe7feea8f',
    keys: ['lullabyRead'],
  },
  {
    files: ['logic/items/scrolls/ScrollOfPsionicBlast.ts'],
    digest: '7dc13c607238',
    keys: ['psionicRead', 'psionicDamage', 'riskBlind'],
  },
  {
    files: ['logic/items/scrolls/ScrollOfMirrorImage.ts', 'logic/actors/mobs/npcs/MirrorImage.ts'],
    digest: '6a4d76cb9469',
    keys: ['mirrorRead'],
  },
  {
    files: ['logic/actors/mobs/npcs/MirrorImage.ts'],
    digest: '4b631dcfb00d',
    keys: ['mirrorImage', 'images'],
  },
  {
    files: ['logic/items/scrolls/ScrollOfUpgrade.ts'],
    digest: 'b6acaf93d6f9',
    keys: ['upgradeRead'],
  },
  {
    files: ['logic/items/scrolls/ScrollOfEnchantment.ts'],
    digest: '62c0a353676a',
    keys: ['enchantRead'],
  },
  {
    files: ['logic/items/scrolls/ScrollOfWipeOut.ts'],
    digest: 'b20af305f5a8',
    keys: ['wipeRead', 'wipeShop'],
  },
  {
    files: ['logic/items/bags/ScrollHolder.ts'],
    digest: '40d3f73aa211',
    keys: ['wipeBag'],
  },
  {
    files: ['logic/actors/mobs/npcs/Shopkeeper.ts'],
    digest: 'b61e96b4d44a',
    keys: ['shopkeeper', 'riskShop', 'potionShopkeeper'],
  },
  {
    files: ['logic/levels/painters/ShopPainter.ts', 'content/item-chances.ts'],
    digest: 'ea6a12696559',
    keys: ['shopOnFloors'],
  },
  {
    files: ['logic/actors/buffs/GasesImmunity.ts'],
    digest: '466b94ae905c',
    keys: ['immunityBlocks'],
  },
  {
    files: ['logic/actors/mobs/Statue.ts', 'logic/actors/mobs/Yog.ts'],
    digest: 'f0b944b327cb',
    keys: ['deaf'],
  },
  {
    files: ['logic/actors/mobs/Skeleton.ts'],
    digest: '18f914149b15',
    keys: ['wipeSkeleton'],
  },
  {
    files: ['logic/levels/painters/LaboratoryPainter.ts'],
    digest: '5ba472a9658c',
    keys: ['laboratory'],
  },
  {
    files: ['logic/levels/painters/LibraryPainter.ts'],
    digest: '7628ee28fdc6',
    keys: ['library'],
  },
  {
    files: ['logic/actors/mobs/npcs/Wandmaker.ts'],
    digest: '3ad13178369a',
    keys: ['brewQuest'],
  },
  {
    files: ['logic/items/Heap.ts', 'logic/items/Item.ts'],
    digest: 'f8b41de7b92d',
    keys: ['brewMore'],
  },
  {
    files: ['logic/levels/LastShopLevel.ts'],
    digest: '2bdd5b0189a9',
    keys: ['foundNone'],
  },
  {
    files: ['logic/actors/mobs/Elemental.ts'],
    digest: '58dce37357e6',
    keys: ['frozenElemental'],
  },
  {
    files: ['logic/items/scrolls/InventoryScroll.ts'],
    digest: 'e86a8e329f68',
    keys: ['pickRule', 'riskPick'],
  },
  {
    files: ['logic/Dungeon.ts', 'logic/actors/buffs/Rage.ts'],
    digest: 'ed3b985b829a',
    keys: ['rageMeans'],
  },
  {
    files: ['logic/levels/RegularLevel.ts'],
    digest: '30ab0457bc80',
    keys: ['labFloors'],
  },
  {
    files: ['logic/items/weapon/Weapon.ts', 'logic/items/armor/Armor.ts'],
    digest: '6c53d538a322',
    keys: ['upgradeMayStrip'],
  },
  {
    files: ['logic/items/potions/PotionOfToxicGas.ts'],
    digest: 'a774bc6465c1',
    keys: ['riskToxic'],
  },
  {
    files: ['logic/items/potions/PotionOfParalyticGas.ts'],
    digest: '4388c00c45c0',
    keys: ['riskParalytic'],
  },
  {
    files: ['logic/items/potions/PotionOfLiquidFlame.ts'],
    digest: 'cb5000913d93',
    keys: ['riskFlame'],
  },
  {
    files: ['logic/items/potions/PotionOfFrost.ts'],
    digest: 'ae31e4e5aa9d',
    keys: ['riskFrost'],
  },
];
