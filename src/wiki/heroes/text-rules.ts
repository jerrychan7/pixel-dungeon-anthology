// 本目录词条里讲规则的句子依据哪些规则文件（从 src/ 起的路径），以及这些文件的内容摘要。文件改了检查
// 会失败，看过句子还对不对以后换上新摘要。

import type { RuleGroup } from '../core/draft-format';

export const textRules: readonly RuleGroup[] = [
  {
    files: ['logic/actors/hero/init-hero.ts'],
    digest: '60337f7d7109',
    keys: ['common', 'warrior1', 'warrior5', 'mage5', 'rogue1', 'rogue6', 'huntress1'],
  },
  {
    files: ['ui/pages/start-state.ts', 'logic/Badges.ts'],
    digest: '9d8431970a5c',
    keys: ['unlockHuntress'],
  },
  {
    files: ['logic/items/weapon/melee/ShortSword.ts'],
    digest: 'ece78d8e86c4',
    keys: ['warrior2'],
  },
  {
    files: ['logic/items/weapon/Weapon.ts'],
    digest: 'e2d9038c065d',
    keys: ['warrior3', 'huntress3'],
  },
  {
    files: ['logic/items/food/Food.ts'],
    digest: 'c38a48e928b8',
    keys: ['warrior4'],
  },
  {
    files: ['logic/items/wands/WandOfMagicMissile.ts'],
    digest: '6ce08ab2bfe7',
    keys: ['mage1'],
  },
  {
    files: ['logic/items/wands/Wand.ts'],
    digest: '06cdc92ef12a',
    keys: ['mage2', 'mage4'],
  },
  {
    files: ['logic/items/food/Food.ts', 'logic/actors/hero/Belongings.ts'],
    digest: 'ec427c7f9f55',
    keys: ['mage3'],
  },
  {
    files: ['logic/items/rings/Ring.ts'],
    digest: '7425ab4078b5',
    keys: ['rogue2'],
  },
  {
    files: ['logic/actors/hero/Hero.ts'],
    digest: '22e1aace6396',
    keys: ['rogue3', 'battlemageMark', 'freerunnerSpeed', 'growth'],
  },
  {
    files: ['logic/actors/hero/Hero.ts', 'logic/actors/hero/HeroSearch.ts'],
    digest: '05ee241a3281',
    keys: ['rogue4'],
  },
  {
    files: ['logic/actors/buffs/Hunger.ts'],
    digest: '14137d7507d1',
    keys: ['rogue5'],
  },
  {
    files: ['logic/items/weapon/missiles/Boomerang.ts'],
    digest: 'adaf0b647c36',
    keys: ['huntress2'],
  },
  {
    files: ['logic/items/Dewdrop.ts'],
    digest: '8dd4916b9708',
    keys: ['huntress4'],
  },
  {
    files: ['logic/levels/Level.ts'],
    digest: '5089efb23f3c',
    keys: ['huntress5'],
  },
  {
    files: ['logic/items/weapon/missiles/MissileWeapon.ts'],
    digest: '1fec71b06e22',
    keys: ['throwEquip'],
  },
  {
    files: ['logic/items/ArmorKit.ts'],
    digest: 'ac7a15d6b730',
    keys: ['armorFrom'],
  },
  {
    files: ['logic/actors/mobs/Tengu.ts', 'logic/items/TomeOfMastery.ts'],
    digest: '75d302a713ae',
    keys: ['tomeWhere'],
  },
  {
    files: ['logic/items/TomeOfMastery.ts', 'logic/Badges.ts'],
    digest: 'dd0b2a9aef72',
    keys: ['tomeBadge'],
  },
  {
    files: ['logic/actors/hero/Hero.ts', 'logic/actors/buffs/Combo.ts'],
    digest: 'd9e0776331dd',
    keys: ['gladiator'],
  },
  {
    files: [
      'logic/actors/hero/Hero.ts',
      'logic/actors/buffs/Fury.ts',
      'logic/items/TomeOfMastery.ts',
      'logic/items/armor/WarriorArmor.ts',
    ],
    digest: '8f868833c43c',
    keys: ['berserkerFury'],
  },
  {
    files: ['logic/actors/hero/Hero.ts', 'logic/items/weapon/missiles/MissileWeapon.ts'],
    digest: 'c61ef2482e6e',
    keys: ['berserkerSpeed'],
  },
  {
    files: ['logic/actors/hero/Hero.ts', 'logic/items/potions/PotionOfExperience.ts'],
    digest: 'c073a4906609',
    keys: ['warlock'],
  },
  {
    files: ['logic/actors/hero/Hero.ts', 'logic/items/wands/Wand.ts'],
    digest: 'd917b627b7d6',
    keys: ['battlemage'],
  },
  {
    files: [
      'logic/actors/mobs/Mob.ts',
      'logic/actors/Char.ts',
      'logic/actors/mobs/Swarm.ts',
      'logic/actors/mobs/Thief.ts',
    ],
    digest: '571f5faed2bd',
    keys: ['assassin'],
  },
  {
    files: ['logic/actors/hero/Hero.ts', 'logic/actors/Char.ts'],
    digest: '1794e02fb039',
    keys: ['freerunnerEvasion'],
  },
  {
    files: [
      'logic/actors/hero/Hero.ts',
      'logic/actors/Char.ts',
      'logic/items/weapon/missiles/MissileWeapon.ts',
    ],
    digest: '58922990a61a',
    keys: ['sniper'],
  },
  {
    files: [
      'logic/levels/features/HighGrass.ts',
      'logic/plants/Plant.ts',
      'logic/actors/buffs/Barkskin.ts',
    ],
    digest: 'e09d856f5fec',
    keys: ['wardenBark'],
  },
  {
    files: ['logic/plants/Plant.ts', 'logic/levels/features/HighGrass.ts'],
    digest: '9b3247fc8517',
    keys: ['wardenLoot'],
  },
  {
    files: [
      'logic/actors/hero/Hero.ts',
      'logic/actors/mobs/Mob.ts',
      'logic/items/potions/PotionOfExperience.ts',
    ],
    digest: '805a82626a63',
    keys: ['cap'],
  },
  {
    files: ['logic/actors/hero/HeroSearch.ts', 'logic/actors/hero/Hero.ts'],
    digest: '05ee241a3281',
    keys: ['searching'],
  },
  {
    files: ['logic/actors/buffs/Regeneration.ts'],
    digest: '5014b54d044d',
    keys: ['regeneration'],
  },
  {
    files: ['logic/items/ArmorKit.ts', 'logic/actors/mobs/King.ts'],
    digest: '1df75af3718e',
    keys: ['armorKit'],
  },
];
