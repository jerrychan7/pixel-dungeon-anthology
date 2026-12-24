// 把取数结果填进两份 .md 的占位符。

import { readFileSync } from 'node:fs';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { at } from '@shared/at';
import { hitChance } from '../../core/hit-chance';
import type { RenderContext } from '../../core/category';
import { type Html, type HtmlValue, ltr, percent, range } from '../../core/html';
import { renderMarkdown, type Values } from '../../core/markdown';
import type { collect } from './collect';

type Data = ReturnType<typeof collect>;

/** 这一页的 Markdown 源文件。 */
export function source(language: string): string {
  const file = language === 'zh-Hans' ? './zh-Hans.md' : './en.md';
  return readFileSync(new URL(file, import.meta.url), 'utf8');
}

const times = (value: number): Html => ltr(`×${Number(value.toFixed(2))}`);

function tableValues(data: Data): Values {
  const hit = data.hit.flatMap((row, i): [string, HtmlValue][] => [
    [`hit.${i}.ratio`, times(row.ratio)],
    [`hit.${i}.normal`, percent(row.normal)],
    [`hit.${i}.magic`, percent(row.magic)],
  ]);
  const short = data.shortfalls.flatMap((row, i): [string, HtmlValue][] => [
    [`short.${i}.points`, row.points],
    [`short.${i}.accuracy`, times(row.accuracy)],
    [`short.${i}.delay`, times(row.delay)],
    [`short.${i}.evasion`, times(row.evasion)],
    [`short.${i}.step`, times(row.step)],
  ]);
  const all: [string, HtmlValue][] = [...hit, ...short];
  return Object.fromEntries(all);
}

// 连击表里单独成行的那几下的追加比例和间隔。
function comboRows(data: Data): Values {
  const { from, first, step, windows } = data.combo;
  const rows = windows.slice(from - 1).flatMap((window, i): [string, HtmlValue][] => [
    [`combo.hit.${i + 2}`, from + i],
    [`combo.bonus.${i + 2}`, percent(first + step * i)],
    [`combo.window.${i + 2}`, window],
  ]);
  return Object.fromEntries(rows);
}

// 一回合一下时连击最多到第几下：第一个接不上下一下的。
function lastHit(data: Data): number {
  return data.combo.windows.findIndex((window) => window < 1) + 1;
}

export function values(data: Data, ctx: RenderContext): Values {
  const link = (id: string): Html => ctx.link(id);
  return {
    ...tableValues(data),
    'hero.accuracy': data.base.accuracy,
    'hero.evasion': data.base.evasion,
    'level.accuracy': data.perLevel.accuracy,
    'level.evasion': data.perLevel.evasion,
    magicFactor: times(data.magicFactor),
    'ring.accuracy': times(data.rings.accuracy),
    'ring.evasion': times(data.rings.evasion),
    'ring.haste': times(data.rings.haste),
    paralysed: times(data.rings.paralysedEvasion),
    adjacentThrow: times(data.adjacentThrow),
    'warrior.throw': data.throwing.warriorAccuracy,
    'huntress.throw': data.throwing.huntressAccuracy,
    'imbue.accuracy': times(data.accurate.accuracy),
    'imbue.speed': times(data.speedy.delay),
    'unarmed.threshold': data.unarmed.threshold,
    'unarmed.weak': data.unarmed.weak.max,
    'unarmed.strength': data.unarmed.strong.strength,
    'unarmed.strong': range(data.unarmed.strong.min, data.unarmed.strong.max),
    'fury.factor': times(data.fury.factor),
    'fury.health': percent(data.fury.health),
    'armor.tier': data.armor.perTier,
    'armor.level': data.armor.perLevel,
    'armor.glyph': data.armor.glyph,
    'assassin.damage': data.assassin.damage,
    'assassin.extra': range(data.assassin.min, data.assassin.max),
    'assassin.small': data.assassin.small,
    'berserker.from': data.berserker.from,
    'berserker.per': percent(data.berserker.perNeighbour),
    sniperMark: times(data.sniperMark),
    'combo.from': data.combo.from,
    'combo.first': percent(data.combo.first),
    'combo.step': percent(data.combo.step),
    'freerunner.evasion': times(data.freerunner.evasion),
    'freerunner.speed': times(data.freerunner.speed),
    'ex.hit.attack': data.base.accuracy,
    'ex.hit.defense': data.base.evasion,
    'ex.hit.chance': percent(hitChance(data.base.accuracy, data.base.evasion)),
    'ex.miss.defense': data.base.accuracy * 2,
    'ex.miss.chance': percent(hitChance(data.base.accuracy, data.base.accuracy * 2)),
    'ex.miss.magic': percent(hitChance(data.base.accuracy, data.base.accuracy * 2, true)),
    'ex.combo.damage': data.examples.combo.damage,
    'ex.combo.extra': data.examples.combo.extra,
    'ex.level': data.examples.level,
    'ex.levelAccuracy': data.examples.levelAccuracy,
    'ex.ringLevel': data.examples.ringLevel,
    'ex.ringTwice': times(data.examples.ringTwice),
    'ex.ringAccuracy': data.examples.ringAccuracy,
    'ex.rogueSpare': data.examples.rogueSpare,
    'ex.rogueEvasion': data.examples.rogueEvasion,
    'ex.shortAccuracy': data.examples.shortAccuracy,
    'ex.spear.fit': data.examples.spear.fit,
    'ex.spear.short': data.examples.spear.short,
    'ex.plate.tier': data.examples.plate.tier,
    'ex.plate.level': data.examples.plate.level,
    'ex.plate.value': data.examples.plate.value,
    'ex.rolled': data.strike.plain.rolled,
    'ex.blocked': data.strike.plain.blocked,
    'ex.plain': data.strike.plain.dealt,
    'ex.furious': data.strike.furious.dealt,
    'slow.half': data.slow.half.turns,
    'slow.halfFactor': times(data.slow.half.factor),
    'slow.divisor': data.slow.divisor,
    'berserker.share': ltr(`1/${1 / data.berserker.perNeighbour}`),
    'berserker.two': times(data.berserker.two),
    'berserker.eight': times(data.berserker.eight),
    markLasts: times(data.markLasts),
    'mage.charges': data.battlemage.charges,
    'mage.extra': data.battlemage.extra,
    'combo.window1': at(data.combo.windows, 0),
    ...comboRows(data),
    'combo.early': range(1, data.combo.from - 1),
    'combo.none': '—',
    'combo.shrink': Number((at(data.combo.windows, 4) - at(data.combo.windows, 5)).toFixed(2)),
    'combo.last': lastHit(data),
    exempt: data.assassinExempt.flatMap((id, i) => [
      i > 0 ? (ctx.language === 'zh-Hans' ? '、' : ', ') : '',
      link(id),
    ]),
    battlemageName: HeroSubClass.title(HeroSubClass.BATTLEMAGE),
    plate: link('items.armor.PlateArmor'),
    spear: link('items.weapon.melee.Spear'),
    missileWand: link('items.wands.WandOfMagicMissile'),
    skeleton: link('actors.mobs.Skeleton'),
    bomb: link('items.Bomb'),
    rogueEvasion: data.roguePerPoint,
    cripple: times(data.cripple),
    'slow.turns': data.slow.turns,
    'slow.factor': times(data.slow.factor),
    warrior: HeroClass.title(HeroClass.WARRIOR),
    rogue: HeroClass.title(HeroClass.ROGUE),
    huntress: HeroClass.title(HeroClass.HUNTRESS),
    gladiator: HeroSubClass.title(HeroSubClass.GLADIATOR),
    berserkerName: HeroSubClass.title(HeroSubClass.BERSERKER),
    assassinName: HeroSubClass.title(HeroSubClass.ASSASSIN),
    freerunnerName: HeroSubClass.title(HeroSubClass.FREERUNNER),
    sniper: HeroSubClass.title(HeroSubClass.SNIPER),
    ringAccuracy: link('items.rings.RingOfAccuracy'),
    ringEvasion: link('items.rings.RingOfEvasion'),
    ringHaste: link('items.rings.RingOfHaste'),
    ringThorns: link('items.rings.RingOfThorns'),
    weightstone: link('items.Weightstone'),
    fury: link('actors.buffs.Fury'),
    barkskin: link('actors.buffs.Barkskin'),
    paralysis: link('actors.buffs.Paralysis'),
    frost: link('actors.buffs.Frost'),
    invisibility: link('actors.buffs.Invisibility'),
    crippleName: link('actors.buffs.Cripple'),
    slowName: link('actors.buffs.Slow'),
    earthroot: link('plants.Earthroot.Armor'),
    swarm: link('actors.mobs.Swarm'),
    thief: link('actors.mobs.Thief'),
    bandit: link('actors.mobs.Bandit'),
    yog: link('actors.mobs.Yog'),
    shaman: link('actors.mobs.Shaman'),
    warlock: link('actors.mobs.Warlock'),
    eye: link('actors.mobs.Eye'),
    burningFist: link('actors.mobs.Yog.BurningFist'),
    mimic: link('actors.mobs.Mimic'),
    wraith: link('actors.mobs.Wraith'),
  };
}

export function render(data: Data, ctx: RenderContext): Html {
  return renderMarkdown(source(ctx.language), values(data, ctx), ctx);
}
