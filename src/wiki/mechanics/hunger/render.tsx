// 把取数结果填进两份 .md 的占位符。

import { readFileSync } from 'node:fs';
import { Challenges } from '@content/Challenges';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { at } from '@shared/at';
import type { JSX } from '@solidjs/web';
import { EntryLink } from '../../components/links';
import { Markdown } from '../../components/Markdown';
import { type PageInfo, type TextValues, usePage } from '../../core/page-context';
import { ltr, percent, signed } from '../../components/numbers';
import type { collect } from './collect';

type Data = ReturnType<typeof collect>;

/** 这一页的 Markdown 源文件。 */
export function source(language: string): string {
  const file = language === 'zh-Hans' ? './zh-Hans.md' : './en.md';
  return readFileSync(new URL(file, import.meta.url), 'utf8');
}

const turns = (value: number): JSX.Element => ltr(Number(value.toFixed(1)));

const depths = (list: readonly number[], ctx: PageInfo): JSX.Element =>
  ltr(list.join(ctx.language === 'zh-Hans' ? '、' : ', '));

function rows(data: Data): TextValues {
  const satiety = data.satiety.flatMap((row, i): [string, JSX.Element][] => [
    [`satiety.${i}.level`, signed(row.level)],
    [`satiety.${i}.gain`, row.gain],
    [`satiety.${i}.hungry`, row.hungryAfter],
    [`satiety.${i}.starving`, row.starvingAfter],
  ]);
  const mending = data.regeneration.mending.flatMap((row, i): [string, JSX.Element][] => [
    [`mending.${i}.level`, signed(row.level)],
    [`mending.${i}.interval`, turns(row.interval)],
  ]);
  const food = data.food.flatMap((row): [string, JSX.Element][] => [
    [`${row.key}.name`, <EntryLink id={row.id} />],
    [`${row.key}.energy`, row.energy],
  ]);
  const all: [string, JSX.Element][] = [...satiety, ...mending, ...food];
  return Object.fromEntries(all);
}

export function values(data: Data, ctx: PageInfo): TextValues {
  const first = at(data.food, 0);
  return {
    ...rows(data),
    hungry: data.hungry,
    starving: data.starving,
    interval: data.normal.interval,
    gain: data.normal.gain,
    hungryAfter: data.normal.hungryAfter,
    starvingAfter: data.normal.starvingAfter,
    'rogue.interval': data.rogue.interval,
    'rogue.hungry': data.rogue.hungryAfter,
    'rogue.starving': data.rogue.starvingAfter,
    'shadows.interval': data.shadows.interval,
    'shadows.rogue': data.rogueShadows.interval,
    'starve.average': Math.round(data.normal.interval / data.starve.chance),
    'meal.before': data.meal.before,
    'meal.after': data.meal.after,
    'satiety.example': at(data.satiety, 4).level,
    'satiety.exampleGain': at(data.satiety, 4).gain,
    'floors.none': depths(data.floors.none, ctx),
    'shops.all': depths(
      data.floors.shops.map((shop) => shop.depth),
      ctx,
    ),
    'shops.rations': at(data.floors.shops, 0).rations,
    shopFloor21: ctx.common('shopFloor21'),
    'starve.chance': percent(data.starve.chance),
    'starve.damage': data.starve.damage,
    'regen.interval': data.regeneration.interval,
    'eat.turns': first.turns,
    'warrior.heal': first.warriorHeal,
    'mystery.side': percent(data.sides.mystery),
    'carpaccio.side': percent(data.sides.carpaccio),
    'floor.ration': percent(at(data.floorFood, 0).chance),
    'floor.pasty': percent(at(data.floorFood, 1).chance),
    stairs: data.costs.stairs,
    pickaxeCost: data.costs.pickaxe,
    metabolismCost: data.costs.metabolism,
    'warlock.energy': data.warlock.energy,
    'warlock.depth': data.warlock.depth,
    'warlock.heal': data.warlock.heal,
    warrior: HeroClass.title(HeroClass.WARRIOR),
    mage: HeroClass.title(HeroClass.MAGE),
    rogue: HeroClass.title(HeroClass.ROGUE),
    warlock: HeroSubClass.title(HeroSubClass.WARLOCK),
    freerunner: HeroSubClass.title(HeroSubClass.FREERUNNER),
    noFood: at(Challenges.NAMES, 0),
    ringSatiety: <EntryLink id="items.rings.RingOfSatiety" />,
    ringMending: <EntryLink id="items.rings.RingOfMending" />,
    shadows: <EntryLink id="actors.buffs.Shadows" />,
    garden: <EntryLink id="rooms.GARDEN" />,
    paralysis: <EntryLink id="actors.buffs.Paralysis" />,
    burning: <EntryLink id="actors.buffs.Burning" />,
    roots: <EntryLink id="actors.buffs.Roots" />,
    poison: <EntryLink id="actors.buffs.Poison" />,
    slowName: <EntryLink id="actors.buffs.Slow" />,
    invisibility: <EntryLink id="actors.buffs.Invisibility" />,
    barkskin: <EntryLink id="actors.buffs.Barkskin" />,
    pickaxe: <EntryLink id="items.quest.Pickaxe" />,
    ankh: <EntryLink id="items.Ankh" />,
    metabolism: <EntryLink id="items.armor.glyphs.Metabolism" />,
  };
}

export function HungerPage(props: { data: Data }) {
  const ctx = usePage();
  return <Markdown source={source(ctx.language)} values={values(props.data, ctx)} />;
}
