// 本目录词条里讲规则的句子依据哪些规则文件（从 src/ 起的路径），以及这些文件的内容摘要。文件改了检查
// 会失败，看过句子还对不对以后换上新摘要。

import type { RuleGroup } from '../core/draft-format';

export const textRules: readonly RuleGroup[] = [
  {
    files: ['logic/levels/LastLevel.ts'],
    digest: '736b53e1e92d',
    keys: ['lastFloor'],
  },
  {
    files: ['logic/levels/Level.ts', 'logic/levels/RegularLevel.ts'],
    digest: '0f7cf4b42a24',
    keys: ['startCount', 'food', 'respawn', 'startNote'],
  },
  {
    files: ['logic/actors/mobs/Bestiary.ts', 'content/Bestiary.ts'],
    digest: 'f6ad24bed649',
    keys: ['variant'],
  },
  {
    files: ['logic/levels/Level.ts', 'logic/Dungeon.ts'],
    digest: 'cd45cf462d23',
    keys: ['maybe'],
  },
  {
    files: [
      'logic/levels/CavesLevel.ts',
      'logic/levels/HallsLevel.ts',
      'logic/levels/CavesBossLevel.ts',
    ],
    digest: 'e5bb1eaf0953',
    keys: ['view'],
  },
  {
    files: ['logic/levels/painters/ShopPainter.ts', 'logic/items/trade.ts'],
    digest: '667c7f350050',
    keys: ['saleRandom'],
  },
  {
    files: ['logic/levels/Level.ts', 'logic/levels/RegularLevel.ts', 'logic/actors/hero/Hero.ts'],
    digest: 'e1c8d5c97a9e',
    keys: ['trapsIntro'],
  },
  {
    files: [
      'logic/levels/traps/ToxicTrap.ts',
      'logic/actors/blobs/ToxicGas.ts',
      'logic/actors/blobs/Blob.ts',
      'logic/levels/Terrain.ts',
    ],
    digest: 'ab590c724d77',
    keys: ['trap.ToxicTrap'],
  },
  {
    files: [
      'logic/levels/traps/FireTrap.ts',
      'logic/actors/blobs/Fire.ts',
      'logic/actors/buffs/Burning.ts',
    ],
    digest: '7a505650dcc5',
    keys: ['trap.FireTrap'],
  },
  {
    files: ['logic/levels/traps/ParalyticTrap.ts', 'logic/actors/blobs/ParalyticGas.ts'],
    digest: '015daa0138ec',
    keys: ['trap.ParalyticTrap'],
  },
  {
    files: ['logic/levels/traps/PoisonTrap.ts'],
    digest: '2000bb53b726',
    keys: ['trap.PoisonTrap'],
  },
  {
    files: [
      'logic/levels/traps/AlarmTrap.ts',
      'logic/actors/mobs/Statue.ts',
      'logic/actors/mobs/Mob.ts',
    ],
    digest: '931c14924257',
    keys: ['trap.AlarmTrap'],
  },
  {
    files: ['logic/levels/traps/LightningTrap.ts', 'logic/actors/hero/Belongings.ts'],
    digest: '4e9e82d2c5f4',
    keys: ['trap.LightningTrap'],
  },
  {
    files: ['logic/levels/traps/GrippingTrap.ts'],
    digest: '277686538820',
    keys: ['trap.GrippingTrap'],
  },
  {
    files: ['logic/levels/traps/SummoningTrap.ts'],
    digest: '09c901157ec8',
    keys: ['trap.SummoningTrap', 'summonOne'],
  },
  {
    files: [
      'logic/actors/blobs/ToxicGas.ts',
      'logic/levels/traps/PoisonTrap.ts',
      'logic/levels/traps/GrippingTrap.ts',
    ],
    digest: '0021b50d6746',
    keys: ['gasNote'],
  },
  {
    files: ['logic/levels/features/Chasm.ts'],
    digest: 'bfa71f0e2e1c',
    keys: ['chasm'],
  },
  {
    files: ['logic/levels/features/HighGrass.ts'],
    digest: '7cdf0a9c7534',
    keys: ['highGrass'],
  },
  {
    files: ['logic/levels/RegularLevel.ts', 'logic/levels/Room.ts'],
    digest: '49914c46e524',
    keys: ['roomsNote'],
  },
  {
    files: ['logic/levels/painters/ShopPainter.ts'],
    digest: '0546eb970612',
    keys: ['room.SHOP', 'goods', 'shopPeople'],
  },
  {
    files: ['logic/levels/painters/BlacksmithPainter.ts'],
    digest: '8187b7f80bf6',
    keys: ['room.BLACKSMITH'],
  },
  {
    files: ['logic/levels/painters/TreasuryPainter.ts'],
    digest: 'fc52e88855d8',
    keys: ['room.TREASURY'],
  },
  {
    files: ['logic/levels/painters/ArmoryPainter.ts'],
    digest: '1c30fcced4d5',
    keys: ['room.ARMORY'],
  },
  {
    files: ['logic/levels/painters/LibraryPainter.ts'],
    digest: '7628ee28fdc6',
    keys: ['room.LIBRARY'],
  },
  {
    files: ['logic/levels/painters/LaboratoryPainter.ts'],
    digest: '5ba472a9658c',
    keys: ['room.LABORATORY'],
  },
  {
    files: ['logic/levels/painters/VaultPainter.ts', 'logic/items/Heap.ts'],
    digest: 'd012fcd1ac99',
    keys: ['room.VAULT'],
  },
  {
    files: ['logic/levels/painters/TrapsPainter.ts'],
    digest: '6654e45e736e',
    keys: ['room.TRAPS'],
  },
  {
    files: ['logic/levels/painters/StoragePainter.ts'],
    digest: '43ee154cee00',
    keys: ['room.STORAGE', 'rule.barricade'],
  },
  {
    files: ['logic/levels/painters/MagicWellPainter.ts', 'logic/actors/blobs/WellWater.ts'],
    digest: 'cae2ceac9392',
    keys: ['room.MAGIC_WELL'],
  },
  {
    files: ['logic/levels/painters/GardenPainter.ts'],
    digest: '534635905fce',
    keys: ['room.GARDEN'],
  },
  {
    files: [
      'logic/levels/painters/CryptPainter.ts',
      'logic/items/Heap.ts',
      'logic/actors/mobs/Wraith.ts',
    ],
    digest: '3f14a5e730b1',
    keys: ['room.CRYPT'],
  },
  {
    files: ['logic/levels/painters/StatuePainter.ts', 'logic/actors/mobs/Statue.ts'],
    digest: '40f57a67c2a6',
    keys: ['room.STATUE'],
  },
  {
    files: ['logic/levels/painters/PoolPainter.ts'],
    digest: '4f88f7e5993e',
    keys: ['room.POOL'],
  },
  {
    files: ['logic/levels/painters/RatKingPainter.ts', 'logic/levels/SewerBossLevel.ts'],
    digest: '5ba35d42e931',
    keys: ['room.RAT_KING'],
  },
  {
    files: [
      'logic/levels/painters/WeakFloorPainter.ts',
      'logic/levels/features/Chasm.ts',
      'logic/levels/RegularLevel.ts',
    ],
    digest: 'b0696472d08c',
    keys: ['room.WEAK_FLOOR'],
  },
  {
    files: ['logic/levels/painters/PitPainter.ts', 'logic/items/Heap.ts'],
    digest: 'e9b4366d013e',
    keys: ['room.PIT'],
  },
  {
    files: ['logic/levels/painters/AltarPainter.ts', 'logic/actors/blobs/SacrificialFire.ts'],
    digest: '5097b650f2bb',
    keys: ['room.ALTAR'],
  },
  {
    files: ['logic/levels/RegularLevel.ts'],
    digest: '30ab0457bc80',
    keys: ['door.LOCKED', 'door.OPEN', 'floorsMostly', 'trapFloors', 'usualFloors'],
  },
  {
    files: ['logic/levels/painters/StoragePainter.ts', 'logic/levels/RegularLevel.ts'],
    digest: '0c818168207a',
    keys: ['door.BARRICADE'],
  },
  {
    files: ['logic/levels/painters/RatKingPainter.ts'],
    digest: '8612bc8af054',
    keys: ['door.HIDDEN'],
  },
  {
    files: [
      'logic/levels/RegularLevel.ts',
      'logic/levels/Room.ts',
      'logic/levels/LastShopLevel.ts',
    ],
    digest: '47b06a9d8abe',
    keys: ['door.PLAIN', 'rule.door'],
  },
  {
    files: ['logic/levels/painters/PoolPainter.ts', 'logic/levels/painters/TrapsPainter.ts'],
    digest: '468f0c637346',
    keys: ['provided'],
  },
  {
    files: ['logic/levels/painters/VaultPainter.ts'],
    digest: 'abbcc9572660',
    keys: ['vaultKey'],
  },
  {
    files: ['logic/actors/blobs/WaterOfHealth.ts', 'logic/items/potions/PotionOfHealing.ts'],
    digest: '4f994ce9772d',
    keys: ['water.health'],
  },
  {
    files: ['logic/actors/blobs/WaterOfAwareness.ts', 'logic/actors/hero/Belongings.ts'],
    digest: 'bca9baf9f7aa',
    keys: ['water.awareness'],
  },
  {
    files: ['logic/actors/blobs/WaterOfTransmutation.ts'],
    digest: 'ddf957a131c2',
    keys: ['water.transmutation', 'swapNote'],
  },
  {
    files: ['logic/actors/blobs/SacrificialFire.ts', 'logic/actors/mobs/Mob.ts'],
    digest: 'e89abc634535',
    keys: ['altarWorth'],
  },
  {
    files: ['logic/actors/blobs/SacrificialFire.ts'],
    digest: 'e37c99392aae',
    keys: ['altarReward'],
  },
  {
    files: ['logic/actors/blobs/SacrificialFire.ts', 'logic/actors/hero/Hero.ts'],
    digest: '17514bee85ca',
    keys: ['altarMark'],
  },
  {
    files: [
      'logic/actors/blobs/SacrificialFire.ts',
      'logic/actors/blobs/Blob.ts',
      'logic/levels/Level.ts',
    ],
    digest: 'eabf69fb61e7',
    keys: ['altarAfter'],
  },
  {
    files: [
      'logic/levels/Level.ts',
      'logic/levels/LastShopLevel.ts',
      'logic/levels/SewerBossLevel.ts',
      'logic/levels/PrisonBossLevel.ts',
      'logic/levels/CavesBossLevel.ts',
      'logic/levels/CityBossLevel.ts',
      'logic/levels/HallsBossLevel.ts',
      'logic/levels/LastLevel.ts',
    ],
    digest: '32a6f7d9b797',
    keys: ['respawnNone'],
  },
  {
    files: [
      'logic/DungeonSetup.ts',
      'logic/LevelChange.ts',
      'logic/levels/Level.ts',
      'logic/actors/mobs/Mob.ts',
    ],
    digest: '5085af6d41a1',
    keys: ['night'],
  },
  {
    files: ['logic/levels/Level.ts', 'logic/items/Amulet.ts'],
    digest: 'f1faeabc992c',
    keys: ['respawnAmulet'],
  },
  {
    files: ['logic/actors/buffs/Light.ts'],
    digest: '0f5fa02ff9f7',
    keys: ['torch'],
  },
  {
    files: ['logic/levels/Level.ts'],
    digest: '5089efb23f3c',
    keys: ['usualView', 'questSure', 'questMostly'],
  },
  {
    files: ['logic/levels/LastShopLevel.ts'],
    digest: '2bdd5b0189a9',
    keys: ['noSpawn'],
  },
  {
    files: ['logic/levels/SewerLevel.ts'],
    digest: '095058452f23',
    keys: ['dewVial'],
  },
  {
    files: [
      'logic/actors/mobs/Goo.ts',
      'logic/actors/mobs/Tengu.ts',
      'logic/actors/mobs/DM300.ts',
      'logic/actors/mobs/King.ts',
      'logic/actors/mobs/Yog.ts',
    ],
    digest: '0de9f4d283ab',
    keys: ['bossExit'],
  },
  {
    files: ['logic/items/trade.ts'],
    digest: '6adb75c3d0f2',
    keys: ['priceHead'],
  },
  {
    files: [
      'logic/levels/painters/AltarPainter.ts',
      'logic/levels/Room.ts',
      'logic/levels/RegularLevel.ts',
    ],
    digest: 'eb0d7f001bf7',
    keys: ['door.ALTAR'],
  },
  {
    files: ['logic/levels/painters/PitPainter.ts'],
    digest: 'fb2e3cc7eae2',
    keys: ['door.PIT'],
  },
  {
    files: [
      'logic/levels/Level.ts',
      'logic/levels/painters/StoragePainter.ts',
      'logic/levels/painters/PitPainter.ts',
      'logic/levels/painters/TrapsPainter.ts',
      'logic/levels/painters/PoolPainter.ts',
      'logic/levels/painters/LibraryPainter.ts',
      'logic/levels/painters/LaboratoryPainter.ts',
    ],
    digest: '5788c2f6b4e4',
    keys: ['mustHave'],
  },
  {
    files: ['logic/actors/blobs/Foliage.ts', 'logic/actors/buffs/Shadows.ts'],
    digest: '3a919d9ebb0e',
    keys: ['gardenShadows'],
  },
  {
    files: ['logic/levels/Level.ts', 'logic/levels/painters/ArmoryPainter.ts'],
    digest: 'b348bb167f5f',
    keys: ['rule.locked'],
  },
];
