// 两页的句子里常填的词：指到条目的链接，和从游戏词条取的名字。

import { Challenges } from '@content/Challenges';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { t as levelText } from '@logic/levels/i18n';
import { capitalizeShown } from '@shared/i18n';
import type { JSX } from '@solidjs/web';
import { EntryLink } from '../components/links';

/** 种子的条目编号都以 plants. 开头。 */
export const isSeed = (id: string): boolean => id.startsWith('plants.');

// 草稿里带链接的句子用的占位符。
const LINKS: Readonly<Record<string, string>> = {
  ghost: 'actors.mobs.npcs.Ghost',
  wandmaker: 'actors.mobs.npcs.Wandmaker',
  blacksmith: 'actors.mobs.npcs.Blacksmith',
  imp: 'actors.mobs.npcs.Imp',
  bee: 'actors.mobs.npcs.Bee',
  fetidRat: 'actors.mobs.FetidRat',
  bat: 'actors.mobs.Bat',
  golem: 'actors.mobs.Golem',
  monk: 'actors.mobs.Monk',
  tengu: 'actors.mobs.Tengu',
  king: 'actors.mobs.King',
  vault: 'rooms.VAULT',
  library: 'rooms.LIBRARY',
  laboratory: 'rooms.LABORATORY',
  crypt: 'rooms.CRYPT',
  treasury: 'rooms.TREASURY',
  statue: 'rooms.STATUE',
  armory: 'rooms.ARMORY',
  pit: 'rooms.PIT',
  garden: 'rooms.GARDEN',
  lastFloor: 'floors.26',
  pickaxe: 'items.quest.Pickaxe',
  meat: 'items.food.MysteryMeat',
  grilled: 'items.food.ChargrilledMeat',
  carpaccio: 'items.food.FrozenCarpaccio',
  vial: 'items.DewVial',
  dewdrop: 'items.Dewdrop',
  burning: 'actors.buffs.Burning',
  frost: 'actors.buffs.Frost',
  poisoned: 'actors.buffs.Poison',
  vertigo: 'actors.buffs.Vertigo',
  roots: 'actors.buffs.Roots',
  barkskin: 'actors.buffs.Barkskin',
  invisibility: 'actors.buffs.Invisibility',
  herbal: 'plants.Sungrass.Health',
  herbalArmor: 'plants.Earthroot.Armor',
  light: 'actors.buffs.Light',
  paralysis: 'actors.buffs.Paralysis',
  rat: 'actors.mobs.Rat',
  gnoll: 'actors.mobs.Gnoll',
  crab: 'actors.mobs.Crab',
  wraith: 'actors.mobs.Wraith',
  shopkeeper: 'actors.mobs.npcs.Shopkeeper',
  keyring: 'items.bags.Keyring',
  ankh: 'items.Ankh',
  rotberry: 'plants.Rotberry.Seed',
  ring: 'items.rings.RingOfHerbalism',
  firstFloor: 'floors.1',
  vialFloor: 'floors.3',
  floor5: 'floors.5',
  floor10: 'floors.10',
  floor15: 'floors.15',
  floor20: 'floors.20',
  floor21: 'floors.21',
  floor25: 'floors.25',
};

// 从游戏词条取的名字，跟着当前语言变。
export function names(): Record<string, string> {
  const challenge = (mask: number): string => {
    const name = Challenges.NAMES[Challenges.MASKS.indexOf(mask)];
    if (name === undefined) {
      throw new Error(`没有挑战 ${mask}。`);
    }
    return name;
  };
  return {
    warrior: capitalizeShown(HeroClass.title('WARRIOR')),
    mage: capitalizeShown(HeroClass.title('MAGE')),
    rogue: capitalizeShown(HeroClass.title('ROGUE')),
    warden: capitalizeShown(HeroSubClass.title('WARDEN')),
    berserker: capitalizeShown(HeroSubClass.title('BERSERKER')),
    noFood: challenge(Challenges.NO_FOOD),
    noHerbalism: challenge(Challenges.NO_HERBALISM),
    noScrolls: challenge(Challenges.NO_SCROLLS),
    pot: levelText('Level.alchemyName'),
    grass: levelText('Level.highGrassName'),
  };
}

/** 上面两种合在一起，填进草稿里带链接的句子。 */
export function params(): Record<string, JSX.Element> {
  return {
    ...names(),
    ...Object.fromEntries(
      Object.entries(LINKS).map(([name, target]) => [name, <EntryLink id={target} />]),
    ),
  };
}
