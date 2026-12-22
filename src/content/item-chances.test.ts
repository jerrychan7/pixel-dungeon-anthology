// 覆盖：[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#WEAPON,ARMOR,POTION,SCROLL,WAND,RING,SEED,FOOD,GOLD,MISC,prob,classes,probs,order)。

import { categoryChances, itemChances } from '@content/item-chances';
import { ItemCategory } from '@content/ItemCategory';
import { expect, test } from 'vitest';

const shortNames = (category: ItemCategory): readonly string[] =>
  itemChances[category].map(({ id, chance }) => `${id.split('.').slice(-1).join('')} ${chance}`);

test('大类的次序和权重与原版相同', () => {
  expect(ItemCategory.values.map((name) => [name, categoryChances[name]])).toEqual([
    ['WEAPON', 15],
    ['ARMOR', 10],
    ['POTION', 50],
    ['SCROLL', 40],
    ['WAND', 4],
    ['RING', 2],
    ['SEED', 5],
    ['FOOD', 0],
    ['GOLD', 50],
    ['MISC', 5],
  ]);
  expect(ItemCategory.order('WEAPON')).toBe(0);
  expect(ItemCategory.order('MISC')).toBe(9);
});

test('每个大类里各种物品的次序和权重与原版相同', () => {
  expect(shortNames('SCROLL')).toEqual([
    'ScrollOfIdentify 30',
    'ScrollOfTeleportation 10',
    'ScrollOfRemoveCurse 15',
    'ScrollOfRecharging 10',
    'ScrollOfMagicMapping 15',
    'ScrollOfChallenge 12',
    'ScrollOfTerror 8',
    'ScrollOfLullaby 8',
    'ScrollOfPsionicBlast 4',
    'ScrollOfMirrorImage 6',
    'ScrollOfUpgrade 0',
    'ScrollOfEnchantment 1',
  ]);
  expect(shortNames('POTION')).toEqual([
    'PotionOfHealing 45',
    'PotionOfExperience 4',
    'PotionOfToxicGas 15',
    'PotionOfParalyticGas 10',
    'PotionOfLiquidFlame 15',
    'PotionOfLevitation 10',
    'PotionOfStrength 0',
    'PotionOfMindVision 20',
    'PotionOfPurity 12',
    'PotionOfInvisibility 10',
    'PotionOfMight 0',
    'PotionOfFrost 10',
  ]);
  expect(shortNames('WAND')).toEqual([
    'WandOfTeleportation 10',
    'WandOfSlowness 10',
    'WandOfFirebolt 15',
    'WandOfRegrowth 6',
    'WandOfPoison 10',
    'WandOfBlink 11',
    'WandOfLightning 15',
    'WandOfAmok 10',
    'WandOfReach 6',
    'WandOfFlock 10',
    'WandOfMagicMissile 0',
    'WandOfDisintegration 5',
    'WandOfAvalanche 5',
  ]);
  expect(shortNames('WEAPON')).toEqual([
    'Dagger 1',
    'Knuckles 1',
    'Quarterstaff 1',
    'Spear 1',
    'Mace 1',
    'Sword 1',
    'Longsword 1',
    'BattleAxe 1',
    'WarHammer 1',
    'Glaive 1',
    'ShortSword 0',
    'Dart 0',
    'Javelin 1',
    'IncendiaryDart 1',
    'CurareDart 1',
    'Shuriken 1',
    'Boomerang 0',
    'Tamahawk 1',
  ]);
  expect(shortNames('ARMOR')).toEqual([
    'ClothArmor 1',
    'LeatherArmor 1',
    'MailArmor 1',
    'ScaleArmor 1',
    'PlateArmor 1',
  ]);
  expect(shortNames('RING')).toEqual([
    'RingOfMending 1',
    'RingOfDetection 1',
    'RingOfShadows 1',
    'RingOfPower 1',
    'RingOfHerbalism 1',
    'RingOfAccuracy 1',
    'RingOfEvasion 1',
    'RingOfSatiety 1',
    'RingOfHaste 1',
    'RingOfElements 1',
    'RingOfHaggler 0',
    'RingOfThorns 0',
  ]);
  expect(shortNames('FOOD')).toEqual(['Food 4', 'Pasty 1', 'MysteryMeat 0']);
  expect(shortNames('GOLD')).toEqual(['Gold 1']);
  expect(shortNames('MISC')).toEqual(['Bomb 2', 'Honeypot 1']);
  expect(itemChances.SEED.map(({ id, chance }) => [id, chance])).toEqual([
    ['plants.Firebloom.Seed', 1],
    ['plants.Icecap.Seed', 1],
    ['plants.Sorrowmoss.Seed', 1],
    ['plants.Dreamweed.Seed', 1],
    ['plants.Sungrass.Seed', 1],
    ['plants.Earthroot.Seed', 1],
    ['plants.Fadeleaf.Seed', 1],
    ['plants.Rotberry.Seed', 0],
  ]);
});
