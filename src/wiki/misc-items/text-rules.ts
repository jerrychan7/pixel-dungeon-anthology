// 本目录词条里讲规则的句子依据哪些规则文件（从 src/ 起的路径），以及这些文件的内容摘要。文件改了检查
// 会失败，看过句子还对不对以后换上新摘要。

import type { RuleGroup } from '../core/draft-format';

export const textRules: readonly RuleGroup[] = [
  {
    files: ['logic/actors/buffs/Hunger.ts'],
    digest: '14137d7507d1',
    keys: ['hunger'],
  },
  {
    files: ['logic/items/food/Food.ts'],
    digest: 'c38a48e928b8',
    keys: ['eating'],
  },
  {
    files: [
      'logic/plants/Plant.ts',
      'logic/levels/Level.ts',
      'logic/actors/hero/Hero.ts',
      'logic/actors/mobs/Mob.ts',
    ],
    digest: 'aab1f4614cfa',
    keys: ['seeds.use'],
  },
  {
    files: ['logic/items/Heap.ts'],
    digest: '70845c6e347b',
    keys: ['seeds.alchemy', 'alchemy'],
  },
  {
    files: ['logic/levels/features/HighGrass.ts'],
    digest: '7cdf0a9c7534',
    keys: ['seeds.grass', 'grassDew'],
  },
  {
    files: ['logic/plants/Plant.ts', 'logic/levels/features/HighGrass.ts'],
    digest: '9b3247fc8517',
    keys: ['seeds.warden'],
  },
  {
    files: ['logic/items/food/Food.ts', 'logic/actors/buffs/Hunger.ts'],
    digest: 'cd2980b0e829',
    keys: ['restores'],
  },
  {
    files: ['logic/items/food/Food.ts', 'logic/actors/hero/Belongings.ts'],
    digest: 'ec427c7f9f55',
    keys: ['warriorMage'],
  },
  {
    files: ['logic/levels/Level.ts', 'content/item-chances.ts'],
    digest: '2d99b9c1c847',
    keys: ['perFloor'],
  },
  {
    files: ['logic/items/Heap.ts', 'logic/actors/mobs/npcs/Wandmaker.ts'],
    digest: 'f82d9596d4cd',
    keys: ['alchemyRotberry'],
  },
  {
    files: ['logic/actors/hero/init-hero.ts'],
    digest: '60337f7d7109',
    keys: ['startsWith'],
  },
  {
    files: ['logic/actors/hero/Belongings.ts'],
    digest: '603a795a3493',
    keys: ['kept'],
  },
  {
    files: ['logic/items/bags/Bag.ts', 'logic/items/Item.ts'],
    digest: '1604ab7cdfc9',
    keys: ['bagSlot', 'slots', 'holds'],
  },
  {
    files: [
      'logic/items/Heap.ts',
      'logic/actors/buffs/Burning.ts',
      'logic/actors/hero/Belongings.ts',
    ],
    digest: '563621fc516b',
    keys: ['ChargrilledMeat.1'],
  },
  {
    files: ['logic/levels/Level.ts', 'logic/levels/painters/ShopPainter.ts'],
    digest: '0cad27066b3a',
    keys: ['OverpricedRation.1', 'ScrollHolder.2', 'SeedPouch.2'],
  },
  {
    files: [
      'logic/items/Heap.ts',
      'logic/actors/buffs/Frost.ts',
      'logic/actors/hero/Belongings.ts',
    ],
    digest: '586a5bee70bc',
    keys: ['FrozenCarpaccio.1'],
  },
  {
    files: [
      'logic/items/food/MysteryMeat.ts',
      'logic/items/food/ChargrilledMeat.ts',
      'logic/items/food/FrozenCarpaccio.ts',
    ],
    digest: 'e5359f3c3c95',
    keys: ['MysteryMeat.1'],
  },
  {
    files: ['logic/plants/Firebloom.ts', 'logic/actors/blobs/Fire.ts'],
    digest: '0e196ff4d0c1',
    keys: ['Firebloom.Seed.1'],
  },
  {
    files: [
      'logic/plants/Icecap.ts',
      'logic/actors/blobs/Freezing.ts',
      'logic/actors/Char.ts',
      'logic/items/Heap.ts',
    ],
    digest: '79b639b95095',
    keys: ['Icecap.Seed.1'],
  },
  {
    files: ['logic/plants/Sorrowmoss.ts'],
    digest: 'b2f653b592cb',
    keys: ['Sorrowmoss.Seed.1'],
  },
  {
    files: ['logic/plants/Dreamweed.ts', 'logic/actors/blobs/ConfusionGas.ts'],
    digest: '2f3f7f018544',
    keys: ['Dreamweed.Seed.1'],
  },
  {
    files: ['logic/plants/Sungrass.ts'],
    digest: '590619c0b313',
    keys: ['Sungrass.Seed.1'],
  },
  {
    files: ['logic/plants/Earthroot.ts', 'logic/actors/hero/Hero.ts', 'logic/actors/Char.ts'],
    digest: '0092fbd87d45',
    keys: ['Earthroot.Seed.1'],
  },
  {
    files: ['logic/plants/Fadeleaf.ts'],
    digest: 'c3bae7c5e6b0',
    keys: ['Fadeleaf.Seed.1'],
  },
  {
    files: [
      'logic/plants/Fadeleaf.ts',
      'logic/levels/SewerBossLevel.ts',
      'logic/levels/PrisonBossLevel.ts',
      'logic/levels/CavesBossLevel.ts',
      'logic/levels/CityBossLevel.ts',
      'logic/levels/LastShopLevel.ts',
      'logic/levels/HallsBossLevel.ts',
      'logic/levels/LastLevel.ts',
    ],
    digest: 'fb8f99ae7fdc',
    keys: ['Fadeleaf.Seed.2'],
  },
  {
    files: ['logic/plants/Rotberry.ts', 'logic/actors/mobs/npcs/Wandmaker.ts'],
    digest: '6e26ef6258be',
    keys: ['Rotberry.Seed.1'],
  },
  {
    files: ['logic/plants/Rotberry.ts'],
    digest: 'fdf180a5bd78',
    keys: ['Rotberry.Seed.2'],
  },
  {
    files: [
      'logic/levels/painters/VaultPainter.ts',
      'logic/levels/painters/LibraryPainter.ts',
      'logic/levels/painters/LaboratoryPainter.ts',
      'logic/levels/painters/CryptPainter.ts',
      'logic/levels/painters/TreasuryPainter.ts',
      'logic/levels/painters/StatuePainter.ts',
      'logic/levels/painters/ArmoryPainter.ts',
      'logic/levels/painters/PitPainter.ts',
      'logic/actors/hero/HeroActions.ts',
    ],
    digest: 'e770078524a6',
    keys: ['IronKey.1'],
  },
  {
    files: ['logic/levels/PrisonBossLevel.ts'],
    digest: '22ce594d6c70',
    keys: ['IronKey.2'],
  },
  {
    files: ['logic/levels/painters/VaultPainter.ts', 'logic/actors/hero/HeroActions.ts'],
    digest: 'd111a5c6b495',
    keys: ['GoldenKey.1'],
  },
  {
    files: [
      'logic/actors/hero/HeroActions.ts',
      'logic/actors/mobs/Goo.ts',
      'logic/actors/mobs/Tengu.ts',
      'logic/actors/mobs/DM300.ts',
      'logic/actors/mobs/King.ts',
      'logic/actors/mobs/Yog.ts',
    ],
    digest: '64b0de793aae',
    keys: ['SkeletonKey.1'],
  },
  {
    files: ['logic/items/bags/Keyring.ts', 'logic/items/Item.ts'],
    digest: '0752114cfb42',
    keys: ['Keyring.1'],
  },
  {
    files: ['logic/actors/hero/Belongings.ts', 'logic/items/bags/Keyring.ts'],
    digest: '98d9c405dc10',
    keys: ['Keyring.2'],
  },
  {
    files: [
      'logic/items/bags/ScrollHolder.ts',
      'logic/actors/buffs/Burning.ts',
      'logic/actors/hero/Belongings.ts',
    ],
    digest: '64ab960d7577',
    keys: ['ScrollHolder.1'],
  },
  {
    files: ['logic/items/bags/Bag.ts', 'logic/items/bags/SeedPouch.ts'],
    digest: '5556d5741c10',
    keys: ['SeedPouch.1'],
  },
  {
    files: ['logic/items/bags/WandHolster.ts'],
    digest: '906a499322ef',
    keys: ['WandHolster.1'],
  },
  {
    files: ['logic/actors/mobs/npcs/Wandmaker.ts'],
    digest: '3ad13178369a',
    keys: ['CorpseDust.1', 'PhantomFish.1'],
  },
  {
    files: ['logic/items/Heap.ts', 'logic/items/quest/CorpseDust.ts'],
    digest: 'dca56ddd9ed2',
    keys: ['CorpseDust.2'],
  },
  {
    files: ['logic/items/quest/PhantomFish.ts'],
    digest: 'ba1467c428b6',
    keys: ['PhantomFish.2'],
  },
  {
    files: ['logic/actors/mobs/npcs/Ghost.ts'],
    digest: '43b0eabd9192',
    keys: ['DriedRose.1'],
  },
  {
    files: [
      'logic/actors/mobs/npcs/Ghost.ts',
      'logic/actors/mobs/FetidRat.ts',
      'logic/actors/mobs/Rat.ts',
      'logic/actors/mobs/Gnoll.ts',
      'logic/actors/mobs/Crab.ts',
    ],
    digest: 'aa3b24c2f8f0',
    keys: ['RatSkull.1'],
  },
  {
    files: ['logic/actors/mobs/npcs/Blacksmith.ts', 'logic/items/quest/Pickaxe.ts'],
    digest: 'dbfe5c89ef09',
    keys: ['Pickaxe.1', 'Pickaxe.2'],
  },
  {
    files: ['logic/actors/mobs/npcs/Blacksmith.ts'],
    digest: '55f1a548e05a',
    keys: ['DarkGold.1'],
  },
  {
    files: ['logic/actors/mobs/npcs/Imp.ts'],
    digest: '52b50997af5c',
    keys: ['DwarfToken.1', 'DwarfToken.2'],
  },
  {
    files: [
      'logic/levels/LastLevel.ts',
      'logic/items/Amulet.ts',
      'logic/actors/hero/HeroActions.ts',
    ],
    digest: '025daf60063e',
    keys: ['Amulet.1'],
  },
  {
    files: [
      'logic/actors/hero/Hero.ts',
      'logic/actors/hero/Belongings.ts',
      'logic/items/bags/Keyring.ts',
      'logic/items/DewVial.ts',
    ],
    digest: '0dfe53e4a327',
    keys: ['Ankh.1'],
  },
  {
    files: ['logic/LevelChange.ts', 'logic/levels/Level.ts', 'logic/actors/hero/Belongings.ts'],
    digest: '7bfc9dc92cb1',
    keys: ['Ankh.2'],
  },
  {
    files: [
      'logic/items/ArmorKit.ts',
      'logic/items/armor/ClassArmor.ts',
      'logic/actors/mobs/King.ts',
    ],
    digest: '5ed9819444b9',
    keys: ['ArmorKit.1'],
  },
  {
    files: [
      'logic/items/ArmorKit.ts',
      'logic/items/armor/ClassArmor.ts',
      'logic/items/armor/Armor.ts',
      'logic/items/Item.ts',
    ],
    digest: '6aac4a8eb8ba',
    keys: ['ArmorKit.2'],
  },
  {
    files: ['logic/items/Bomb.ts', 'logic/actors/mobs/npcs/Shopkeeper.ts'],
    digest: 'be3f6904a2cd',
    keys: ['Bomb.1'],
  },
  {
    files: ['logic/items/Bomb.ts'],
    digest: '985b10cce11d',
    keys: ['Bomb.2'],
  },
  {
    files: [
      'logic/levels/painters/ArmoryPainter.ts',
      'logic/items/Bomb.ts',
      'content/item-chances.ts',
    ],
    digest: '82eb0d29f5c9',
    keys: ['Bomb.3'],
  },
  {
    files: ['logic/items/Dewdrop.ts', 'logic/levels/features/HighGrass.ts'],
    digest: '4619984a177e',
    keys: ['Dewdrop.1'],
  },
  {
    files: ['logic/items/DewVial.ts', 'logic/levels/SewerLevel.ts', 'logic/actors/hero/Hero.ts'],
    digest: 'a1f82de7003c',
    keys: ['DewVial.1'],
  },
  {
    files: ['logic/items/DewVial.ts'],
    digest: '4d9f65086af9',
    keys: ['DewVial.2'],
  },
  {
    files: ['logic/items/Gold.ts'],
    digest: '91e10447fb0a',
    keys: ['Gold.1'],
  },
  {
    files: ['logic/items/Honeypot.ts', 'logic/actors/mobs/npcs/Bee.ts'],
    digest: 'f197a6d8ee01',
    keys: ['Honeypot.1'],
  },
  {
    files: ['logic/levels/painters/GardenPainter.ts', 'content/item-chances.ts'],
    digest: '814dba6b2820',
    keys: ['Honeypot.2'],
  },
  {
    files: ['logic/items/LloydsBeacon.ts'],
    digest: '70f678d52e63',
    keys: ['LloydsBeacon.1', 'LloydsBeacon.2'],
  },
  {
    files: ['logic/items/TomeOfMastery.ts'],
    digest: '8376f020b59d',
    keys: ['TomeOfMastery.1'],
  },
  {
    files: ['logic/actors/mobs/Tengu.ts', 'logic/actors/hero/init-hero.ts'],
    digest: 'e0d86fe6d7aa',
    keys: ['TomeOfMastery.2'],
  },
  {
    files: ['logic/items/TomeOfMastery.ts', 'logic/actors/buffs/Fury.ts'],
    digest: 'c3229c350a8f',
    keys: ['TomeOfMastery.3'],
  },
  {
    files: [
      'logic/items/Torch.ts',
      'logic/actors/buffs/Light.ts',
      'logic/levels/HallsLevel.ts',
      'logic/levels/LastShopLevel.ts',
    ],
    digest: '4471ab9c53fe',
    keys: ['Torch.1'],
  },
  {
    files: ['logic/items/Weightstone.ts', 'logic/items/weapon/Weapon.ts'],
    digest: '424e48626acf',
    keys: ['Weightstone.1'],
  },
  {
    files: ['logic/actors/mobs/npcs/Shopkeeper.ts'],
    digest: 'b61e96b4d44a',
    keys: ['seeds.shop'],
  },
];
