// 画面上角色的种类给人看的名字。新写的。

import type { CharLook } from '@logic/GameEvent';
import { t as mobText } from '@logic/actors/mobs/i18n';
import { t as npcText } from '@logic/actors/mobs/npcs/i18n';
import { t as wandText } from '@logic/items/wands/i18n';

// 几个首领回到浅层时叫另一个名字，种类标识相同，这里给的是本来的名字。
const NAMES: Readonly<Record<string, () => string>> = {
  AcidicSprite: () => mobText('Acidic.name'),
  AlbinoSprite: () => mobText('Albino.name'),
  BanditSprite: () => mobText('Bandit.name'),
  BatSprite: () => mobText('Bat.name'),
  BruteSprite: () => mobText('Brute.name'),
  CrabSprite: () => mobText('Crab.name'),
  CursePersonificationSprite: () => mobText('CursePersonification.name'),
  DM300Sprite: () => mobText('DM300.name'),
  ElementalSprite: () => mobText('Elemental.name'),
  EyeSprite: () => mobText('Eye.name'),
  FetidRatSprite: () => mobText('FetidRat.name'),
  GnollSprite: () => mobText('Gnoll.name'),
  GolemSprite: () => mobText('Golem.name'),
  GooSprite: () => mobText('Goo.name'),
  KingSprite: () => mobText('King.name'),
  UndeadSprite: () => mobText('Undead.name'),
  MimicSprite: () => mobText('Mimic.name'),
  MonkSprite: () => mobText('Monk.name'),
  PiranhaSprite: () => mobText('Piranha.name'),
  RatSprite: () => mobText('Rat.name'),
  SheepSprite: () => wandText('WandOfFlock.sheep'),
  ScorpioSprite: () => mobText('Scorpio.name'),
  SeniorSprite: () => mobText('Senior.name'),
  ShamanSprite: () => mobText('Shaman.name'),
  ShieldedSprite: () => mobText('Shielded.name'),
  SkeletonSprite: () => mobText('Skeleton.name'),
  SpinnerSprite: () => mobText('Spinner.name'),
  StatueSprite: () => mobText('Statue.name'),
  SuccubusSprite: () => mobText('Succubus.name'),
  SwarmSprite: () => mobText('Swarm.name'),
  TenguSprite: () => mobText('Tengu.name'),
  ThiefSprite: () => mobText('Thief.name'),
  WarlockSprite: () => mobText('Warlock.name'),
  WraithSprite: () => mobText('Wraith.name'),
  RottingFistSprite: () => mobText('RottingFist.name'),
  BurningFistSprite: () => mobText('BurningFist.name'),
  LarvaSprite: () => mobText('Larva.name'),
  YogSprite: () => mobText('Yog.name'),
  BeeSprite: () => npcText('Bee.name'),
  BlacksmithSprite: () => npcText('Blacksmith.name'),
  GhostSprite: () => npcText('Ghost.name'),
  ImpSprite: () => npcText('Imp.name'),
  MirrorSprite: () => npcText('MirrorImage.name'),
  RatKingSprite: () => npcText('RatKing.name'),
  ShopkeeperSprite: () => npcText('Shopkeeper.name'),
  WandmakerSprite: () => npcText('Wandmaker.name'),
};

/** 表里没有的种类原样返回标识。 */
export function lookName(look: CharLook): string {
  return NAMES[look.kind]?.() ?? look.kind;
}
