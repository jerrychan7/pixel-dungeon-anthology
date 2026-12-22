// 按事件里 look.kind（Java 的类名）建角色精灵。全新编写，不对应 Java。

import {
  BlacksmithSprite,
  GhostSprite,
  ImpSprite,
  MirrorSprite,
  ShopkeeperSprite,
  WandmakerSprite,
} from './npc-sprites';
import type { CharSprite } from './CharSprite';
import { HeroSprite } from './HeroSprite';
import { SPRITE_SPECS, type MobSpriteName } from './mob-specs';
import * as mobs from './mob-sprites';

const SPECIAL: Partial<Record<MobSpriteName, () => CharSprite>> = {
  AcidicSprite: () => new mobs.AcidicSprite(),
  BurningFistSprite: () => new mobs.BurningFistSprite(),
  CursePersonificationSprite: () => new mobs.CursePersonificationSprite(),
  DM300Sprite: () => new mobs.DM300Sprite(),
  ElementalSprite: () => new mobs.ElementalSprite(),
  EyeSprite: () => new mobs.EyeSprite(),
  FetidRatSprite: () => new mobs.FetidRatSprite(),
  GolemSprite: () => new mobs.GolemSprite(),
  GooSprite: () => new mobs.GooSprite(),
  LarvaSprite: () => new mobs.LarvaSprite(),
  MonkSprite: () => new mobs.MonkSprite(),
  PiranhaSprite: () => new mobs.PiranhaSprite(),
  RottingFistSprite: () => new mobs.RottingFistSprite(),
  ScorpioSprite: () => new mobs.ScorpioSprite(),
  SeniorSprite: () => new mobs.SeniorSprite(),
  ShamanSprite: () => new mobs.ShamanSprite(),
  SheepSprite: () => new mobs.SheepSprite(),
  SkeletonSprite: () => new mobs.SkeletonSprite(),
  SuccubusSprite: () => new mobs.SuccubusSprite(),
  TenguSprite: () => new mobs.TenguSprite(),
  UndeadSprite: () => new mobs.UndeadSprite(),
  WarlockSprite: () => new mobs.WarlockSprite(),
  YogSprite: () => new mobs.YogSprite(),
  BlacksmithSprite: () => new BlacksmithSprite(),
  GhostSprite: () => new GhostSprite(),
  ImpSprite: () => new ImpSprite(),
  ShopkeeperSprite: () => new ShopkeeperSprite(),
  WandmakerSprite: () => new WandmakerSprite(),
};

function isMobSpriteName(kind: string): kind is MobSpriteName {
  return Object.hasOwn(SPRITE_SPECS, kind);
}

/** heroSpritesheet 是这一局英雄职业的图，只有英雄和镜像用。建出来以后由调用方 link。 */
export function createCharSprite(kind: string, heroSpritesheet: string): CharSprite {
  if (kind === 'HeroSprite') {
    return new HeroSprite(heroSpritesheet);
  }
  if (kind === 'MirrorSprite') {
    return new MirrorSprite(heroSpritesheet);
  }
  if (!isMobSpriteName(kind)) {
    throw new RangeError(`createCharSprite：不认识的精灵 ${kind}。`);
  }
  return SPECIAL[kind]?.() ?? new mobs.TableSprite(kind);
}
