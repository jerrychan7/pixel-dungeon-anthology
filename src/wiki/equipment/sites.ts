import type { SiteTable } from '../core/scan';

const SWORD = 'items.weapon.melee.ShortSword';
const CLOTH = 'items.armor.ClothArmor';
const LISTED_BY_ENCHANTMENTS = '各种附魔和刻印的比重由附魔和刻印分类列出';

export const sites: SiteTable = {
  'items/armor/Armor.ts': {
    'Glyph.random: Random.chances(glyphChances.map(({ chance }) => chance))': {
      skip: LISTED_BY_ENCHANTMENTS,
    },
    'Armor.upgradeWithGlyph: Random.Int(this.level())': { read: 'loses', entry: CLOTH },
    'Armor.random: Random.Float()': { read: 'found', entry: CLOTH },
    'Armor.random: Random.Int(3)': { read: 'found', entry: CLOTH },
    'Armor.random: Random.Int(3) #2': { read: 'found', entry: CLOTH },
    'Armor.random: Random.Int(2)': { read: 'found', entry: CLOTH },
    'Armor.random: Random.Int(10)': { read: 'found', entry: CLOTH },
  },
  'items/armor/MageArmor.ts': {
    'MageArmor.doSpecial: Buff.affect(mob, Burning)': { read: 'burning' },
    'MageArmor.doSpecial: Buff.prolong(mob, Roots, 3)': { read: 'roots' },
  },
  'items/armor/RogueArmor.ts': {
    'RogueArmor.teleport: Buff.prolong(mob, Blindness, 2)': { read: 'blindness' },
  },
  'items/armor/WarriorArmor.ts': {
    'WarriorArmor.leap: Buff.affect(hero, Fury)': { read: 'fury' },
    'WarriorArmor.land: Buff.prolong(mob, Paralysis, SHOCK_TIME)': { read: 'paralysis' },
  },
  'items/KindOfWeapon.ts': {
    'KindOfWeapon.damageRoll: Random.NormalIntRange(this.min(), this.max())': {
      read: 'damage',
      entry: SWORD,
    },
  },
  'items/weapon/melee/MeleeWeapon.ts': {
    'MeleeWeapon.random: Random.Int(10 + this.level())': { read: 'found', entry: SWORD },
  },
  'items/weapon/missiles/CurareDart.ts': {
    'CurareDart.proc: Buff.prolong(defender, Paralysis, CurareDart.DURATION)': {
      read: 'paralysis',
    },
    'CurareDart.random: Random.Int(2, 5)': { read: 'quantity' },
  },
  'items/weapon/missiles/Dart.ts': {
    'Dart.random: Random.Int(5, 15)': { read: 'quantity' },
  },
  'items/weapon/missiles/IncendiaryDart.ts': {
    'IncendiaryDart.proc: Buff.affect(defender, Burning)': { read: 'burning' },
    'IncendiaryDart.random: Random.Int(3, 6)': { read: 'quantity' },
  },
  'items/weapon/missiles/Javelin.ts': {
    'Javelin.proc: Buff.prolong(defender, Cripple, Cripple.DURATION)': { read: 'cripple' },
    'Javelin.random: Random.Int(5, 15)': { read: 'quantity' },
  },
  'items/weapon/missiles/Shuriken.ts': {
    'Shuriken.random: Random.Int(5, 15)': { read: 'quantity' },
  },
  'items/weapon/missiles/Tamahawk.ts': {
    'Tamahawk.proc: Buff.affect(defender, Bleeding)': { read: 'bleedingEqualsDamage' },
    'Tamahawk.random: Random.Int(5, 12)': { read: 'quantity' },
  },
  'items/weapon/Weapon.ts': {
    'Enchantment.random: Random.chances(enchantmentChances.map(({ chance }) => chance))': {
      skip: LISTED_BY_ENCHANTMENTS,
    },
    'Weapon.damageRoll: Random.IntRange(0, exStr)': { read: 'excessDamage', entry: SWORD },
    'Weapon.upgradeWithEnchantment: Random.Int(this.level())': { read: 'loses', entry: SWORD },
    'Weapon.random: Random.Float()': { read: 'found', entry: SWORD },
    'Weapon.random: Random.Int(3)': { read: 'found', entry: SWORD },
    'Weapon.random: Random.Int(3) #2': { read: 'found', entry: SWORD },
    'Weapon.random: Random.Int(2)': { read: 'found', entry: SWORD },
  },
};
