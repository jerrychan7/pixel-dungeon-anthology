// 把取数结果填进两份 .md 的占位符。

import { readFileSync } from 'node:fs';
import { Challenges } from '@content/Challenges';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { at } from '@shared/at';
import type { RenderContext } from '../../core/category';
import { type Html, type HtmlValue, ltr, percent } from '../../core/html';
import { renderMarkdown, type Values } from '../../core/markdown';
import type { collect } from './collect';

type Data = ReturnType<typeof collect>;

/** 这一页的 Markdown 源文件。 */
export function source(language: string): string {
  const file = language === 'zh-Hans' ? './zh-Hans.md' : './en.md';
  return readFileSync(new URL(file, import.meta.url), 'utf8');
}

const signed = (value: number): Html => ltr(value > 0 ? `+${value}` : value);
const turns = (value: number): Html => ltr(Number(value.toFixed(1)));

const depths = (list: readonly number[], ctx: RenderContext): Html =>
  ltr(list.join(ctx.language === 'zh-Hans' ? '、' : ', '));

function rows(data: Data, ctx: RenderContext): Values {
  const satiety = data.satiety.flatMap((row, i): [string, HtmlValue][] => [
    [`satiety.${i}.level`, signed(row.level)],
    [`satiety.${i}.gain`, row.gain],
    [`satiety.${i}.hungry`, row.hungryAfter],
    [`satiety.${i}.starving`, row.starvingAfter],
  ]);
  const mending = data.regeneration.mending.flatMap((row, i): [string, HtmlValue][] => [
    [`mending.${i}.level`, signed(row.level)],
    [`mending.${i}.interval`, turns(row.interval)],
  ]);
  const food = data.food.flatMap((row): [string, HtmlValue][] => [
    [`${row.key}.name`, ctx.link(row.id)],
    [`${row.key}.energy`, row.energy],
  ]);
  const all: [string, HtmlValue][] = [...satiety, ...mending, ...food];
  return Object.fromEntries(all);
}

export function values(data: Data, ctx: RenderContext): Values {
  const first = at(data.food, 0);
  return {
    ...rows(data, ctx),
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
    ringSatiety: ctx.link('items.rings.RingOfSatiety'),
    ringMending: ctx.link('items.rings.RingOfMending'),
    shadows: ctx.link('actors.buffs.Shadows'),
    garden: ctx.link('rooms.GARDEN'),
    paralysis: ctx.link('actors.buffs.Paralysis'),
    burning: ctx.link('actors.buffs.Burning'),
    roots: ctx.link('actors.buffs.Roots'),
    poison: ctx.link('actors.buffs.Poison'),
    slowName: ctx.link('actors.buffs.Slow'),
    invisibility: ctx.link('actors.buffs.Invisibility'),
    barkskin: ctx.link('actors.buffs.Barkskin'),
    pickaxe: ctx.link('items.quest.Pickaxe'),
    ankh: ctx.link('items.Ankh'),
    metabolism: ctx.link('items.armor.glyphs.Metabolism'),
  };
}

export function render(data: Data, ctx: RenderContext): Html {
  return renderMarkdown(source(ctx.language), values(data, ctx), ctx);
}
