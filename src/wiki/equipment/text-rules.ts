// 本目录词条里讲规则的句子依据哪些规则文件（从 src/ 起的路径），以及这些文件的内容摘要。文件改了检查
// 会失败，看过句子还对不对以后换上新摘要。

import type { RuleGroup } from '../core/draft-format';

export const textRules: readonly RuleGroup[] = [
  {
    files: ['content/item-chances.ts'],
    digest: 'c2b8cb371bc4',
    keys: ['randomFind', 'randomArmor'],
  },
  {
    files: ['logic/items/weapon/Weapon.ts', 'logic/actors/hero/Hero.ts'],
    digest: '5508dea06ecd',
    keys: ['weaponShort', 'weaponSpare', 'thrownNeed', 'adjacent'],
  },
  {
    files: [
      'logic/items/weapon/missiles/MissileWeapon.ts',
      'logic/items/weapon/missiles/Boomerang.ts',
    ],
    digest: '70e30389f5cf',
    keys: ['thrownLoss', 'thrownHeld'],
  },
  {
    files: ['logic/items/weapon/melee/MeleeWeapon.ts'],
    digest: 'b1460957b7f9',
    keys: ['upgradeWeapon'],
  },
  {
    files: ['logic/items/armor/Armor.ts', 'logic/actors/hero/Hero.ts'],
    digest: '16ae66af5395',
    keys: ['upgradeArmorText', 'identifyArmor', 'rogueSpare', 'armorShort', 'equipSpeed'],
  },
  {
    files: ['logic/items/Item.ts', 'logic/items/weapon/Weapon.ts', 'logic/items/armor/Armor.ts'],
    digest: '3fb45d2b291e',
    keys: ['wear'],
  },
  {
    files: ['logic/items/weapon/Weapon.ts', 'logic/items/Item.ts'],
    digest: '6df0554bf2de',
    keys: ['brokenEffect', 'identifyWeapon'],
  },
  {
    files: ['logic/items/EquipableItem.ts', 'logic/items/Item.ts'],
    digest: '319ae18d7a4f',
    keys: ['cursed'],
  },
  {
    files: ['logic/items/weapon/melee/MeleeWeapon.ts', 'logic/items/armor/Armor.ts'],
    digest: 'cc4781b8e8c8',
    keys: ['enchantedPrice'],
  },
  {
    files: ['logic/items/trade.ts'],
    digest: '6adb75c3d0f2',
    keys: ['shopRule'],
  },
  {
    files: ['logic/items/Weightstone.ts', 'logic/items/weapon/Weapon.ts'],
    digest: '424e48626acf',
    keys: ['stone'],
  },
  {
    files: [
      'logic/items/armor/ClassArmor.ts',
      'logic/items/ArmorKit.ts',
      'logic/actors/mobs/King.ts',
    ],
    digest: '5ed9819444b9',
    keys: ['classMade', 'classFixed'],
  },
  {
    files: ['logic/items/weapon/missiles/IncendiaryDart.ts'],
    digest: '070781a084d0',
    keys: ['incendiaryFire'],
  },
  {
    files: ['logic/items/weapon/missiles/Tamahawk.ts'],
    digest: '8bcdb23440a1',
    keys: ['bleedingFromDamage'],
  },
  {
    files: [
      'logic/items/weapon/Weapon.ts',
      'logic/items/weapon/melee/MeleeWeapon.ts',
      'logic/items/Generator.ts',
    ],
    digest: 'eb93c789cf2e',
    keys: ['foundWeapon'],
  },
  {
    files: ['logic/items/armor/Armor.ts', 'logic/items/Generator.ts'],
    digest: '73492314f851',
    keys: ['foundArmor'],
  },
  {
    files: ['logic/levels/painters/RatKingPainter.ts'],
    digest: '8612bc8af054',
    keys: ['ratKing'],
  },
  {
    files: ['logic/actors/mobs/Statue.ts'],
    digest: 'f483d688f1ba',
    keys: ['statueWeapon'],
  },
  {
    files: [
      'logic/items/armor/Armor.ts',
      'logic/items/KindOfWeapon.ts',
      'logic/items/EquipableItem.ts',
    ],
    digest: 'c2603c8073cb',
    keys: ['equipTime'],
  },
  {
    files: [
      'logic/items/armor/Armor.ts',
      'logic/items/weapon/Weapon.ts',
      'logic/items/Generator.ts',
    ],
    digest: '78a10c74f28b',
    keys: ['beforePick'],
  },
  {
    files: ['logic/items/Item.ts', 'logic/items/scrolls/ScrollOfUpgrade.ts'],
    digest: '6940c9df5910',
    keys: ['repair'],
  },
  {
    files: [
      'logic/items/scrolls/ScrollOfEnchantment.ts',
      'logic/items/weapon/Weapon.ts',
      'logic/items/armor/Armor.ts',
    ],
    digest: '8ae819e6b7e7',
    keys: ['repairEnchant'],
  },
  {
    files: ['logic/items/Weightstone.ts'],
    digest: '50a995eb9730',
    keys: ['repairStone'],
  },
  {
    files: ['logic/items/weapon/enchantments/Tempering.ts'],
    digest: '616733a77864',
    keys: ['repairTempering'],
  },
  {
    files: ['logic/items/armor/glyphs/AutoRepair.ts'],
    digest: 'df7a6b4cb329',
    keys: ['repairAuto'],
  },
  {
    files: ['logic/items/weapon/Weapon.ts', 'logic/items/armor/Armor.ts'],
    digest: '6c53d538a322',
    keys: ['beyondHits'],
  },
  {
    files: ['logic/items/weapon/melee/ShortSword.ts'],
    digest: 'ece78d8e86c4',
    keys: ['reforge'],
  },
  {
    files: ['logic/actors/mobs/npcs/Blacksmith.ts'],
    digest: '55f1a548e05a',
    keys: ['smith'],
  },
  {
    files: ['logic/items/armor/ClassArmor.ts'],
    digest: '9425f5a26ff5',
    keys: ['classWorn'],
  },
  {
    files: [
      'logic/actors/mobs/npcs/Shopkeeper.ts',
      'logic/items/armor/WarriorArmor.ts',
      'logic/items/armor/MageArmor.ts',
      'logic/items/armor/RogueArmor.ts',
      'logic/items/armor/HuntressArmor.ts',
    ],
    digest: '958efb794f11',
    keys: ['classNpc'],
  },
  {
    files: [
      'logic/items/armor/ClassArmor.ts',
      'logic/items/armor/WarriorArmor.ts',
      'logic/items/armor/MageArmor.ts',
      'logic/items/armor/RogueArmor.ts',
      'logic/items/armor/HuntressArmor.ts',
    ],
    digest: '4f42ee366b59',
    keys: ['healthCost'],
  },
  {
    files: ['logic/items/armor/WarriorArmor.ts', 'logic/actors/buffs/Fury.ts'],
    digest: 'dfca9cc8040e',
    keys: ['warriorArmor', 'furyCondition'],
  },
  {
    files: ['logic/items/armor/MageArmor.ts'],
    digest: '114dd38db31d',
    keys: ['mageArmor'],
  },
  {
    files: ['logic/items/armor/RogueArmor.ts'],
    digest: '8c4f1713bc2d',
    keys: ['rogueArmor'],
  },
  {
    files: ['logic/items/armor/HuntressArmor.ts'],
    digest: 'a5cea1d2b635',
    keys: ['huntressArmor'],
  },
  {
    files: ['logic/levels/painters/ShopPainter.ts'],
    digest: '0546eb970612',
    keys: ['soldSometimes'],
  },
  {
    files: [
      'logic/items/weapon/melee/MeleeWeapon.ts',
      'logic/items/weapon/missiles/Boomerang.ts',
      'logic/items/armor/Armor.ts',
      'logic/items/Item.ts',
    ],
    digest: 'd352565b2845',
    keys: ['beyondTable'],
  },
  {
    files: ['logic/items/weapon/Weapon.ts'],
    digest: 'e2d9038c065d',
    keys: ['losesEnchantment'],
  },
  {
    files: ['logic/items/armor/Armor.ts'],
    digest: 'fcc87fb8f0b9',
    keys: ['losesGlyph'],
  },
];
