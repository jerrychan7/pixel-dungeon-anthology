// 本目录词条里讲规则的句子依据哪些规则文件（从 src/ 起的路径），以及这些文件的内容摘要。文件改了检查
// 会失败，看过句子还对不对以后换上新摘要。

import type { RuleGroup } from '../core/draft-format';

export const textRules: readonly RuleGroup[] = [
  {
    files: ['logic/items/weapon/Weapon.ts', 'logic/items/armor/Armor.ts'],
    digest: '6c53d538a322',
    keys: ['intro', 'loss'],
  },
  {
    files: [
      'logic/items/weapon/Weapon.ts',
      'logic/items/armor/Armor.ts',
      'logic/items/weapon/melee/MeleeWeapon.ts',
      'logic/actors/mobs/Statue.ts',
      'logic/items/scrolls/ScrollOfEnchantment.ts',
      'logic/items/bag-mode.ts',
    ],
    digest: '5b5fda518017',
    keys: ['sources'],
  },
  {
    files: [
      'logic/items/armor/Armor.ts',
      'logic/items/weapon/melee/MeleeWeapon.ts',
      'logic/items/armor/ClassArmor.ts',
    ],
    digest: 'ab91aacc6ea7',
    keys: ['price'],
  },
  {
    files: ['logic/items/Item.ts', 'logic/items/weapon/Weapon.ts', 'logic/items/armor/Armor.ts'],
    digest: '3fb45d2b291e',
    keys: ['broken'],
  },
  {
    files: ['logic/items/armor/Armor.ts', 'logic/items/armor/ClassArmor.ts'],
    digest: 'fa54b849c4e0',
    keys: ['block'],
  },
  {
    files: ['logic/items/armor/ClassArmor.ts', 'logic/items/armor/glyphs/AutoRepair.ts'],
    digest: 'b61675b03cea',
    keys: ['classGold'],
  },
  {
    files: ['logic/items/weapon/enchantments/Fire.ts'],
    digest: '944ef88a76f7',
    keys: ['fire'],
  },
  {
    files: ['logic/items/weapon/enchantments/Poison.ts', 'logic/actors/buffs/Poison.ts'],
    digest: '70ad0ded7ba0',
    keys: ['poison'],
  },
  {
    files: [
      'logic/items/weapon/enchantments/Death.ts',
      'logic/actors/Char.ts',
      'logic/actors/mobs/Statue.ts',
    ],
    digest: '35865dfd81d5',
    keys: ['death'],
  },
  {
    files: ['logic/items/weapon/enchantments/Paralysis.ts', 'logic/actors/Char.ts'],
    digest: '287fafd3ac9b',
    keys: ['paralysis'],
  },
  {
    files: ['logic/items/weapon/enchantments/Slowness.ts', 'logic/actors/buffs/Slow.ts'],
    digest: 'f632fbb311f9',
    keys: ['slowness'],
  },
  {
    files: ['logic/items/weapon/enchantments/Leech.ts'],
    digest: '38fc78f27a2d',
    keys: ['leech'],
  },
  {
    files: ['logic/items/weapon/enchantments/Shock.ts'],
    digest: '5d82d87c73bf',
    keys: ['shock'],
  },
  {
    files: ['logic/items/weapon/enchantments/Instability.ts', 'logic/items/weapon/Weapon.ts'],
    digest: 'd105bd592af8',
    keys: ['instability'],
  },
  {
    files: [
      'logic/items/weapon/enchantments/Horror.ts',
      'logic/actors/buffs/Terror.ts',
      'logic/actors/mobs/Statue.ts',
    ],
    digest: 'af2550a70e31',
    keys: ['horror'],
  },
  {
    files: ['logic/items/weapon/enchantments/Luck.ts', 'logic/actors/Char.ts'],
    digest: '22ba8cff8b7c',
    keys: ['luck'],
  },
  {
    files: [
      'logic/items/weapon/enchantments/Tempering.ts',
      'logic/items/weapon/Weapon.ts',
      'logic/items/Item.ts',
    ],
    digest: '594620773340',
    keys: ['tempering'],
  },
  {
    files: ['logic/items/armor/glyphs/Affection.ts', 'logic/actors/hero/HeroActions.ts'],
    digest: '680c70a00fb1',
    keys: ['affection'],
  },
  {
    files: ['logic/items/armor/glyphs/AntiEntropy.ts', 'logic/actors/Char.ts'],
    digest: '0c396348e5cc',
    keys: ['antiEntropy'],
  },
  {
    files: [
      'logic/items/armor/glyphs/AutoRepair.ts',
      'logic/items/armor/Armor.ts',
      'logic/items/Item.ts',
    ],
    digest: '41bd514eb4cf',
    keys: ['autoRepair'],
  },
  {
    files: [
      'logic/items/armor/glyphs/Bounce.ts',
      'logic/levels/Level.ts',
      'logic/levels/Terrain.ts',
    ],
    digest: '8a009b22c608',
    keys: ['bounce'],
  },
  {
    files: ['logic/items/armor/glyphs/Displacement.ts'],
    digest: '221b028f8fde',
    keys: ['displacement'],
  },
  {
    files: [
      'logic/items/armor/glyphs/Entanglement.ts',
      'logic/plants/Earthroot.ts',
      'logic/actors/buffs/Roots.ts',
      'logic/actors/hero/Hero.ts',
    ],
    digest: '6bfec4365446',
    keys: ['entanglement'],
  },
  {
    files: ['logic/items/armor/glyphs/Metabolism.ts', 'logic/actors/buffs/Hunger.ts'],
    digest: '9b0b85743499',
    keys: ['metabolism'],
  },
  {
    files: ['logic/items/armor/glyphs/Multiplicity.ts'],
    digest: 'f761bebdbda7',
    keys: ['multiplicity'],
  },
  {
    files: ['logic/items/armor/glyphs/Potential.ts'],
    digest: 'ec53c018ef74',
    keys: ['potential'],
  },
  {
    files: ['logic/items/armor/glyphs/Stench.ts', 'logic/actors/blobs/ToxicGas.ts'],
    digest: '29c3b1562dab',
    keys: ['stench'],
  },
  {
    files: ['logic/items/armor/glyphs/Viscosity.ts'],
    digest: '138ccd906665',
    keys: ['viscosity'],
  },
  {
    files: [
      'logic/actors/Char.ts',
      'logic/actors/mobs/Warlock.ts',
      'logic/actors/mobs/Shaman.ts',
      'logic/actors/mobs/Eye.ts',
    ],
    digest: 'fa2ca0f4972d',
    keys: ['glyphTrigger'],
  },
  {
    files: [
      'logic/items/weapon/enchantments/Death.ts',
      'logic/items/weapon/enchantments/Fire.ts',
      'logic/items/weapon/enchantments/Horror.ts',
      'logic/items/weapon/enchantments/Instability.ts',
      'logic/items/weapon/enchantments/Leech.ts',
      'logic/items/weapon/enchantments/Luck.ts',
      'logic/items/weapon/enchantments/Paralysis.ts',
      'logic/items/weapon/enchantments/Poison.ts',
      'logic/items/weapon/enchantments/Shock.ts',
      'logic/items/weapon/enchantments/Slowness.ts',
      'logic/items/weapon/enchantments/Tempering.ts',
      'logic/actors/buffs/Burning.ts',
    ],
    digest: 'f382bdc5a51f',
    keys: ['weaponSelf'],
  },
  {
    files: [
      'logic/items/weapon/enchantments/Instability.ts',
      'logic/items/weapon/enchantments/Leech.ts',
      'logic/items/weapon/enchantments/Luck.ts',
    ],
    digest: '6aac0a7e0782',
    keys: ['instabilityScene'],
  },
  {
    files: ['logic/actors/mobs/Elemental.ts'],
    digest: '58dce37357e6',
    keys: ['frozenElemental'],
  },
  {
    files: ['logic/actors/blobs/WaterOfTransmutation.ts', 'logic/items/weapon/Weapon.ts'],
    digest: '84ed795935f4',
    keys: ['transmutation'],
  },
  {
    files: ['logic/items/armor/ClassArmor.ts', 'logic/items/Item.ts'],
    digest: 'd31b55ec83f7',
    keys: ['classLevel'],
  },
  {
    files: ['logic/actors/mobs/Goo.ts'],
    digest: 'bb2b6a95d2d2',
    keys: ['pumped'],
  },
];
