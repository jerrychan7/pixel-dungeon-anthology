// 法杖页和戒指页。名字和说明向游戏对象取，数都来自取数结果。

import { itemChances } from '@content/item-chances';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { ringLooks, wandLooks } from '@content/item-looks';
import { t as ringText } from '@logic/items/rings/i18n';
import { t as wandText } from '@logic/items/wands/i18n';
import type { RenderContext } from '../core/category';
import { itemOf } from '../core/game';
import { html, type Html, type HtmlValue, ltr, percent, range, table } from '../core/html';
import { itemSprite } from '../core/png';
import { pickupChance } from '../core/found';
import { capitalizeShown } from '@shared/i18n';
import type { PageId } from '../core/pages';
import type { collectRings } from './collect-rings';
import { type collectWands, WANDS, type WandId } from './collect-wands';

export interface Data {
  readonly wands: ReturnType<typeof collectWands>;
  readonly rings: ReturnType<typeof collectRings>;
}

// 取数结果里各种法杖、戒指每一级的字段不同。存下的结果读回来是普通对象，按字段名取。
type Row = Readonly<Record<string, unknown>>;

function num(row: object, key: string): number {
  const value: unknown = Reflect.get(row, key);
  if (typeof value !== 'number') {
    throw new TypeError(`取数结果里没有数 ${key}。`);
  }
  return value;
}

function obj(row: object, key: string): Row {
  const value: unknown = Reflect.get(row, key);
  if (typeof value !== 'object' || value === null) {
    throw new TypeError(`取数结果里没有 ${key}。`);
  }
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  return value as Row;
}

function span(row: object, key: string): Html {
  const value = obj(row, key);
  return range(num(value, 'min'), num(value, 'max'));
}

function rowsOf(entry: object, key = 'levels'): Row[] {
  const value: unknown = Reflect.get(entry, key);
  if (!Array.isArray(value)) {
    throw new TypeError(`取数结果里没有列表 ${key}。`);
  }
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  return value as Row[];
}

const signed = (level: number): Html => ltr(level > 0 ? `+${level}` : String(level));
const times = (factor: number): Html => ltr(`×${Number(factor.toFixed(2))}`);
const turnsText = (ctx: RenderContext, n: number | Html): Html =>
  n === 1 ? ctx.text('oneTurn', { n }) : ctx.common('turns', { n });

type Column = readonly [HtmlValue, (row: Row) => HtmlValue];

// 表里列到的最高等级，再高的用一行说明。
const SHOWN = 5;
const LAST_DEPTH = 26;

function levelTable(ctx: RenderContext, rows: readonly Row[], columns: readonly Column[]): Html {
  const top = rows.at(-1);
  return html`${table(
    [ctx.common('level'), ...columns.map(([head]) => head)],
    rows
      .filter((row) => num(row, 'level') <= SHOWN)
      .map((row) => [signed(num(row, 'level')), ...columns.map(([, cell]) => cell(row))]),
  )}
  ${
    top !== undefined &&
    num(top, 'level') > SHOWN &&
    html`<p>
      ${[
        ctx.text('higher', { level: num(top, 'level') }),
        // 全角冒号后面不加空格。
        ctx.language === 'zh-Hans' ? '' : ' ',
        columns.map(([head, cell], i) => html`${i > 0 ? ' · ' : ''}${head} ${cell(top)}`),
      ]}
    </p>`
  }`;
}

// 每层能捡到的概率都差不多，写成一句范围，加上其中有多少来自珍品室。
function foundSentence(ctx: RenderContext, id: string): Html | false {
  const rows = ctx.shared.found.filter((row) => row.item === id);
  const chances = rows.map((row) => Math.round(pickupChance(row) * 100)).filter((n) => n > 0);
  if (chances.length === 0) {
    return false;
  }
  const total = rows.reduce((sum, row) => sum + row.chance - row.shopChance, 0);
  const vault = rows
    .flatMap((row) => row.rooms)
    .filter((one) => one.room === 'VAULT')
    .reduce((sum, one) => sum + one.chance, 0);
  const min = Math.min(...chances);
  const max = Math.max(...chances);
  const found = ctx.text(min === max ? 'foundSame' : 'foundRange', {
    min,
    max,
    vault: Math.round((vault / total) * 10) * 10,
    room: ctx.common('room.VAULT'),
  });
  // 全角冒号后面不能有空格，所以几段接在一行里。
  const colon = ctx.language === 'zh-Hans' ? '：' : ': ';
  return html`<p>${[ctx.common('pickupTitle'), colon, found]}</p>`;
}

// 这件物品从哪里来：掉落和关卡统计，别的分类给出。
function sources(ctx: RenderContext, id: string): Html {
  const drops = ctx.shared.drops.filter((drop) => drop.item === id);
  return html`${
    drops.length > 0 &&
    html`<p>${ctx.common('droppedBy')}</p>
      <ul>
        ${drops.map(
          (drop) =>
            html`<li>
              ${ctx.link(drop.source)} ${percent(drop.chance)}
              ${drop.condition !== null && ctx.textFrom(drop.condition)}
            </li>`,
        )}
      </ul>`
  }
  ${foundSentence(ctx, id)}`;
}

function looks(ctx: RenderContext, names: readonly string[], images: readonly number[]): Html {
  return html`<p>${ctx.text('looks')}</p>
    <p>${images.map((image, i) => ctx.sprite(itemSprite(image), names[i] ?? ''))}</p>`;
}

const battlemage = (): string => HeroSubClass.title('BATTLEMAGE');

// 一串名字之间的顿号或逗号。
function list(ctx: RenderContext, items: readonly Html[]): Html {
  const comma = ctx.language === 'zh-Hans' ? '、' : ', ';
  return html`${items.map((item, i) => html`${i > 0 ? comma : ''}${item}`)}`;
}

// 手写的三份名单由 category.test.ts 对照规则代码查漏。
// 飞弹穿过角色的法杖（原版把 hitChars 设成假的那几种）。
export const THROUGH = [
  'items.wands.WandOfDisintegration',
  'items.wands.WandOfAvalanche',
  'items.wands.WandOfReach',
];

// 时长按元素戒指打折的状态。
export const SHORTENED = [
  'actors.buffs.Poison',
  'actors.buffs.Burning',
  'actors.buffs.Slow',
  'actors.buffs.Paralysis',
  'actors.buffs.Frost',
  'actors.buffs.Vertigo',
  'actors.buffs.Weakness',
  'actors.buffs.Charm',
  'actors.buffs.Roots',
];

// 元素戒指能抵抗的来源里有条目的那些。毒气和闪电陷阱没有条目，写在一句话里。
export const RESISTED = [
  'actors.buffs.Burning',
  'actors.buffs.Poison',
  'actors.mobs.Warlock',
  'actors.mobs.Eye',
  'actors.mobs.Yog.BurningFist',
  'actors.mobs.Shaman',
  'items.wands.WandOfLightning',
  'items.weapon.enchantments.Shock',
  'items.armor.glyphs.Potential',
];

// 朝紧挨着自己的墙施放的结果。
const SELF: Record<WandId, string> = {
  'items.wands.WandOfMagicMissile': 'selfHit',
  'items.wands.WandOfLightning': 'selfLightning',
  'items.wands.WandOfDisintegration': 'selfNothing',
  'items.wands.WandOfFirebolt': 'selfHit',
  'items.wands.WandOfAvalanche': 'selfAvalanche',
  'items.wands.WandOfPoison': 'selfHit',
  'items.wands.WandOfSlowness': 'selfHit',
  'items.wands.WandOfAmok': 'selfAmok',
  'items.wands.WandOfRegrowth': 'selfRegrowth',
  'items.wands.WandOfFlock': 'selfFlock',
  'items.wands.WandOfBlink': 'selfBlink',
  'items.wands.WandOfReach': 'selfNothing',
  'items.wands.WandOfTeleportation': 'selfTeleport',
};

function selfText(id: WandId, data: Data, ctx: RenderContext): Html {
  const turns: unknown = Reflect.get(data.wands.entries[id] ?? {}, 'selfTurns');
  return ctx.text(
    SELF[id],
    typeof turns === 'number'
      ? { vertigo: ctx.link('actors.buffs.Vertigo'), turns: turnsText(ctx, turns) }
      : {},
  );
}

// ---- 法杖 ----

interface Effect {
  readonly data: Data;
  readonly ctx: RenderContext;
  readonly rows: readonly Row[];
  readonly columns: (list: readonly Column[]) => Html;
}

function wandCommon(data: Data, ctx: RenderContext): Html {
  const { common, entries } = data.wands;
  const generated = rowsOf(entries['items.wands.WandOfLightning'] ?? {}, 'generated');
  const chanceOf = (level: number): Html =>
    percent(num(generated.find((row) => num(row, 'level') === level) ?? {}, 'chance'));
  const [, example] = common.merge;
  const rows: readonly Row[] = common.levels;
  const body = html`<p>${ctx.text('tableTop', { shown: SHOWN })}</p>
    <p>
      ${ctx.text('zapTime', {
        turns: turnsText(ctx, common.zapTime),
        through: list(
          ctx,
          THROUGH.map((id) => ctx.link(id)),
        ),
      })}
      ${ctx.text('selfZap')}
      ${ctx.text('shopkeeper', { shopkeeper: ctx.link('actors.mobs.npcs.Shopkeeper') })}
    </p>
    ${levelTable(ctx, rows, [
      [ctx.text('charges'), (row) => num(row, 'charges')],
      [
        ctx.text('missileCharges', { wand: ctx.title('items.wands.WandOfMagicMissile') }),
        (row) => num(row, 'missileCharges'),
      ],
      [ctx.text('recharge'), (row) => num(row, 'recharge')],
      [ctx.text('mageRecharge'), (row) => num(row, 'mageRecharge')],
    ])}
    <p>${ctx.text('recharging')}</p>
    <p>
      ${ctx.text('meleeRule')}
      ${ctx.text('battlemageRule', {
        name: battlemage(),
        wand: ctx.link('items.wands.WandOfMagicMissile'),
      })}
    </p>
    ${levelTable(ctx, rows, [
      [ctx.text('melee'), (row) => span(row, 'melee')],
      [
        ctx.text('battlemage', { name: capitalizeShown(battlemage()) }),
        (row) => span(row, 'battlemage'),
      ],
      [ctx.text('uses'), (row) => (row['uses'] === null ? ctx.text('never') : num(row, 'uses'))],
      [ctx.common('price'), (row) => num(row, 'price')],
    ])}
    <p>
      ${ctx.text('wandBreak', {
        base: common.brokenLevel,
        wand: ctx.link('items.wands.WandOfDisintegration'),
      })}
      ${ctx.text('notSold')}
    </p>
    ${
      example !== undefined &&
      html`<p>
        ${ctx.text('merge', { turns: turnsText(ctx, example.turns) })}
        ${ctx.text('mergeExample', {
          a: example.source,
          b: example.target,
          result: example.result,
        })}
      </p>`
    }
    <p>
      ${ctx.text('generatedWand', {
        a: 0,
        b: 1,
        c: 2,
        zero: chanceOf(0),
        one: chanceOf(1),
        two: chanceOf(2),
      })}
    </p>
    <p>${ctx.text('wandmakerWand', { wandmaker: ctx.link('actors.mobs.npcs.Wandmaker') })}</p>
    <p>${ctx.text('effectNote', { ring: ctx.link('items.rings.RingOfPower') })}</p>`;
  return ctx.rules(ctx.text('allWands'), body);
}

// 每种法杖在说明下面的内容。
const WAND_EFFECTS: Record<WandId, (of: Effect) => Html> = {
  'items.wands.WandOfMagicMissile': ({ ctx, columns, data }) =>
    html`<p>
        ${ctx.text('disenchant', {
          wand: ctx.title('items.wands.WandOfMagicMissile'),
          turns: turnsText(ctx, data.wands.common.disenchant.turns),
        })}
      </p>
      ${columns([[ctx.text('onTarget'), (row) => span(row, 'damage')]])}`,
  'items.wands.WandOfLightning': ({ ctx, columns }) =>
    html`<p>${ctx.text('lightning', { ring: ctx.link('items.rings.RingOfElements') })}</p>
      ${columns([
        [ctx.text('onTarget'), (row) => span(row, 'damage')],
        [ctx.text('water'), (row) => span(row, 'water')],
        [ctx.text('jump'), (row) => span(row, 'jump')],
      ])}`,
  'items.wands.WandOfDisintegration': ({ ctx, columns }) =>
    html`<p>${ctx.text('disintegration', { ring: ctx.link('items.rings.RingOfPower') })}</p>
      ${columns([
        [ctx.text('range'), (row) => num(row, 'reach')],
        [ctx.text('oneTarget'), (row) => span(row, 'one')],
        [ctx.text('twoTargets'), (row) => span(row, 'two')],
        [ctx.text('threeTargets'), (row) => span(row, 'three')],
      ])}`,
  'items.wands.WandOfFirebolt': ({ ctx, columns, rows }) =>
    html`<p>
        ${ctx.text('firebolt', {
          burning: ctx.link('actors.buffs.Burning'),
          turns: turnsText(ctx, num(rows[0] ?? {}, 'burning')),
        })}
      </p>
      ${columns([[ctx.text('onTarget'), (row) => span(row, 'damage')]])}`,
  'items.wands.WandOfAvalanche': ({ ctx, columns, rows }) => {
    const turns = span(rows[0] ?? {}, 'turns');
    return html`<p>${ctx.text('avalanche', { turns: turnsText(ctx, turns) })}</p>
      ${columns([
        [ctx.text('radius'), (row) => num(row, 'radius')],
        [ctx.text('centerDamage'), (row) => span(obj(row, 'center'), 'damage')],
        [ctx.text('edgeDamage'), (row) => span(obj(row, 'edge'), 'damage')],
        [
          ctx.link('actors.buffs.Paralysis', ctx.text('paralysisChance')),
          (row) => percent(num(obj(row, 'center'), 'chance')),
        ],
      ])}`;
  },
  'items.wands.WandOfPoison': ({ ctx, columns }) =>
    html`<p>${ctx.text('poison')} ${ctx.common('timerRestarts')}</p>
      ${columns([
        [ctx.link('actors.buffs.Poison', ctx.text('effectTurns')), (row) => num(row, 'turns')],
        [ctx.text('poisonTotal'), (row) => num(row, 'total')],
      ])}`,
  'items.wands.WandOfSlowness': ({ ctx, columns }) =>
    html`<p>${ctx.text('slowness')}</p>
      ${columns([
        [ctx.link('actors.buffs.Slow', ctx.text('effectTurns')), (row) => num(row, 'turns')],
        [ctx.text('actionTime'), (row) => turnsText(ctx, num(row, 'actionTime'))],
      ])}`,
  'items.wands.WandOfAmok': ({ ctx, columns }) =>
    html`<p>${ctx.text('amok')}</p>
      ${columns([
        [ctx.link('actors.buffs.Amok', ctx.text('effectTurns')), (row) => num(row, 'turns')],
      ])}`,
  'items.wands.WandOfRegrowth': ({ ctx, columns }) =>
    html`<p>${ctx.text('regrowth', { roots: ctx.link('actors.buffs.Roots') })}</p>
      ${columns([
        [ctx.text('grassWall'), (row) => num(row, 'wall')],
        [ctx.text('grassTarget'), (row) => num(row, 'target')],
      ])}`,
  'items.wands.WandOfFlock': ({ ctx, columns }) =>
    html`<p>${ctx.text('flock')}</p>
      ${columns([
        [ctx.text('sheep'), (row) => num(row, 'count')],
        [ctx.text('sheepTurns'), (row) => span(row, 'lifespan')],
      ])}`,
  'items.wands.WandOfBlink': ({ ctx, columns }) =>
    html`<p>${ctx.text('blink')}</p>
      ${columns([[ctx.text('blinkDistance'), (row) => num(row, 'distance')]])}`,
  'items.wands.WandOfReach': ({ ctx, columns }) =>
    html`<p>${ctx.text('reach')}</p>
      ${columns([[ctx.text('reachDistance'), (row) => num(row, 'distance')]])}`,
  'items.wands.WandOfTeleportation': ({ ctx, data }) => {
    const entry = data.wands.entries['items.wands.WandOfTeleportation'] ?? {};
    const depths: unknown = Reflect.get(entry, 'noTeleport');
    // 最后一层没有层数可写，单独在句子里说。
    const floors = (Array.isArray(depths) ? depths.map(Number) : [])
      .filter((depth) => depth < LAST_DEPTH)
      .map((depth) => ctx.link(`floors.${depth}`, ctx.common('floor', { depth })));
    return html`<p>${ctx.text('teleport')}</p>
      <p>${ctx.text('teleportFails', { floors: list(ctx, floors) })}</p>`;
  },
};

function wandEffect(id: WandId, data: Data, ctx: RenderContext): Html {
  const rows = rowsOf(data.wands.entries[id] ?? {});
  const columns = (list: readonly Column[]): Html => levelTable(ctx, rows, list);
  return WAND_EFFECTS[id]({ data, ctx, rows, columns });
}

function wandPage(data: Data, ctx: RenderContext): Html {
  const names = wandLooks.map(({ label }) =>
    // 外观标识和词条键是同一套。
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    wandText('Wand.unknownName', { wood: wandText(`Wand.woods.${label as 'oak'}`) }),
  );
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  const ids = Object.keys(WANDS) as WandId[];
  return html`<p>${ctx.common('pickupNote')}</p>
    ${wandCommon(data, ctx)}
    ${ids.map((id) => {
      const wand = itemOf(id);
      const share = num(data.wands.entries[id] ?? {}, 'share');
      return ctx.entry(
        id,
        html`${
            id === 'items.wands.WandOfMagicMissile' &&
            ctx.sprite(itemSprite(wand.image()), wand.name())
          }
          <p>${wand.desc()}</p>
          ${
            id === 'items.wands.WandOfMagicMissile' &&
            html`<p>${ctx.text('startsOnly', { hero: HeroClass.title(HeroClass.MAGE) })}</p>`
          }
          ${wandEffect(id, data, ctx)}
          <p>${selfText(id, data, ctx)}</p>
          ${share > 0 && html`<p>${ctx.text('share')} ${percent(share)}</p>`} ${sources(ctx, id)}`,
      );
    })}
    ${looks(
      ctx,
      names,
      wandLooks.map(({ image }) => image),
    )}`;
}

// ---- 戒指 ----

interface RingEffect {
  readonly data: Data;
  readonly ctx: RenderContext;
  readonly entry: object;
  readonly columns: (list: readonly Column[]) => Html;
  readonly value: (key: string) => number;
  readonly stack: (key: string, shown: Html) => Html;
}

function ringCommon(data: Data, ctx: RenderContext): Html {
  const generated = rowsOf(data.rings.entries['items.rings.RingOfAccuracy'] ?? {}, 'generated');
  const chanceWhere = (test: (level: number) => boolean): Html =>
    percent(
      generated
        .filter((row) => test(num(row, 'level')))
        .reduce((sum, row) => sum + num(row, 'chance'), 0),
    );
  const levelList = (test: (level: number) => boolean): Html =>
    ltr(
      generated
        .map((row) => num(row, 'level'))
        .filter(test)
        .toSorted((a, b) => Math.abs(a) - Math.abs(b))
        .map((level) => (level > 0 ? `+${level}` : String(level)))
        .join(' / '),
    );
  const worn = data.rings.common.levels.find((row) => row.wornTurns !== null);
  const named = (id: string): Html => ctx.link(id);
  const body = html`<p>${ctx.text('tableTop', { shown: SHOWN })}</p>
    <p>
      ${ctx.text('onlyFirst', {
        power: named('items.rings.RingOfPower'),
        elements: named('items.rings.RingOfElements'),
        herbalism: named('items.rings.RingOfHerbalism'),
      })}
    </p>
    <p>
      ${ctx.text('ringLevels', {
        haggler: ctx.link('items.rings.RingOfHaggler'),
        thorns: ctx.link('items.rings.RingOfThorns'),
        imp: ctx.link('actors.mobs.npcs.Imp'),
        scroll: ctx.link('items.scrolls.ScrollOfRemoveCurse'),
        fixed: num(
          rowsOf(data.rings.entries['items.rings.RingOfThorns'] ?? {}, 'generated')[0] ?? {},
          'level',
        ),
        turns: turnsText(ctx, data.rings.common.equipTime),
        goodLevels: levelList((level) => level > 0),
        badLevels: levelList((level) => level < 0),
        good: chanceWhere((level) => level > 0),
        bad: chanceWhere((level) => level < 0),
      })}
    </p>
    <p>
      ${ctx.text('ringShare', {
        haggler: ctx.link('items.rings.RingOfHaggler'),
        thorns: ctx.link('items.rings.RingOfThorns'),
        count: itemChances.RING.filter((row) => row.chance > 0).length,
        share: percent(num(data.rings.entries['items.rings.RingOfAccuracy'] ?? {}, 'share')),
      })}
    </p>
    <p>
      ${ctx.text('ringBreak', { from: worn?.level ?? 0, broken: data.rings.common.brokenLevel })}
      ${ctx.text('notSold')}
    </p>
    ${levelTable(ctx, data.rings.common.levels, [
      [
        ctx.text('wornTurns'),
        (row) => (row['wornTurns'] === null ? ctx.text('never') : num(row, 'wornTurns')),
      ],
      [ctx.common('price'), (row) => num(row, 'price')],
    ])}
    <p>
      ${ctx.text('cursedPrice', {
        list: ltr(
          data.rings.common.levels
            .flatMap((row) => (row.liftedPrice === null ? [] : [row.liftedPrice]))
            .join(' / '),
        ),
      })}
    </p>`;
  return ctx.rules(ctx.text('allRings'), body);
}

// 精准和闪避：一列倍率，加上戴两枚的例子。
function skillEffect({ ctx, columns, value, stack }: RingEffect, head: string): Html {
  return html`${columns([[ctx.text(head), (row) => times(num(row, 'factor'))]])}
    ${stack('stackAdd', times(value('pair')))}
    <p>${ctx.text(`${head}Note`, { page: ctx.pageLink('mechanics/combat') })}</p>`;
}

// 每种戒指在说明下面的内容。
const RING_EFFECTS: Readonly<Record<string, (of: RingEffect) => Html>> = {
  'items.rings.RingOfAccuracy': (of) => skillEffect(of, 'accuracy'),
  'items.rings.RingOfEvasion': (of) => skillEffect(of, 'evasion'),
  'items.rings.RingOfHaste': ({ ctx, columns, value, stack }) =>
    html`${columns([[ctx.text('actionCost'), (row) => percent(num(row, 'time'))]])}
      ${stack('stackAdd', percent(value('pair')))}
      <p>${ctx.text('haste')}</p>`,
  'items.rings.RingOfMending': ({ ctx, columns, value, stack }) =>
    html`${columns([[ctx.text('regenTurns'), (row) => ltr(Number(num(row, 'turns').toFixed(1)))]])}
      <p>${ctx.text('noRing', { value: turnsText(ctx, value('base')) })}</p>
      ${stack('stackMending', turnsText(ctx, Number(value('pair').toFixed(1))))}`,
  'items.rings.RingOfSatiety': ({ ctx, entry, columns, value, stack }) => {
    const stop = rowsOf(entry).find((row) => num(row, 'rate') === 0);
    return html`${columns([[ctx.text('hungerRate'), (row) => percent(num(row, 'rate'))]])}
      ${stack('stackSatiety', percent(value('pair')))}
      <p>${stop !== undefined && ctx.text('satiety', { stop: num(stop, 'level') })}</p>`;
  },
  'items.rings.RingOfShadows': ({ ctx, entry, columns, value, stack }) => {
    const base = obj(entry, 'base');
    return html`<p>${ctx.text('shadows', { distance: value('distance') })}</p>
      ${columns([
        [ctx.text('wake'), (row) => percent(num(row, 'wake'))],
        [ctx.text('spot'), (row) => percent(num(row, 'spot'))],
      ])}
      <p>${ctx.text('noRingOf', { label: ctx.text('wake'), value: percent(num(base, 'wake')) })}</p>
      <p>${ctx.text('noRingOf', { label: ctx.text('spot'), value: percent(num(base, 'spot')) })}</p>
      ${stack('stackAdd', percent(value('pair')))}`;
  },
  'items.rings.RingOfDetection': ({ ctx, columns, value }) =>
    html`${columns([
        [ctx.text('searchRadius'), (row) => num(row, 'radius')],
        [ctx.text('noticeChance'), (row) => times(num(row, 'factor'))],
      ])}
      <p>${ctx.text('noRing', { value: value('base') })}</p>
      <p>${ctx.text('detection')}</p>`,
  'items.rings.RingOfPower': ({ ctx, entry, columns }) =>
    html`<p>
        ${ctx.text('power', { base: 0, wand: ctx.link('items.wands.WandOfDisintegration') })}
      </p>
      ${columns([
        [ctx.text('powerBonus'), (row) => signed(num(row, 'bonus'))],
        [
          ctx.text('missileAt', { base: 0, wand: ctx.title('items.wands.WandOfMagicMissile') }),
          (row) => span(row, 'missile'),
        ],
      ])}
      <p>${ctx.text('noRing', { value: span(entry, 'base') })}</p>`,
  'items.rings.RingOfElements': ({ ctx, entry, columns, value }) =>
    html`${columns([
        [ctx.text('resist'), (row) => percent(num(row, 'resist'))],
        [ctx.text('debuffTime'), (row) => percent(num(row, 'duration'))],
      ])}
      <p>${ctx.text('elementsSources')}</p>
      <ul>
        ${[...RESISTED.map((id) => ctx.link(id)), ctx.text('gasElectric')].map(
          (item) => html`<li>${item}</li>`,
        )}
      </ul>
      <p>
        ${ctx.text('elements', {
          amount: value('example'),
          damage: span(entry, 'resisted'),
          list: list(
            ctx,
            SHORTENED.map((id) => {
              // 缠绕只有神秘的肉借麻痹的时长算，别的缠绕不缩短。
              const note = ctx.text('meatOnly', { meat: ctx.link('items.food.MysteryMeat') });
              const open = ctx.language === 'zh-Hans' ? '（' : ' (';
              const close = ctx.language === 'zh-Hans' ? '）' : ')';
              return id === 'actors.buffs.Roots'
                ? html`${ctx.link(id)}${open}${note}${close}`
                : ctx.link(id);
            }),
          ),
          avalanche: ctx.link('items.wands.WandOfAvalanche'),
        })}
      </p>`,
  'items.rings.RingOfHerbalism': ({ ctx, entry, columns }) => {
    const base = obj(entry, 'base');
    return html`<p>${ctx.text('herbalism')}</p>
      ${columns([
        [ctx.text('seed'), (row) => percent(num(row, 'seed'))],
        [ctx.text('dew'), (row) => percent(num(row, 'dew'))],
      ])}
      <p>${ctx.text('noRingOf', { label: ctx.text('seed'), value: percent(num(base, 'seed')) })}</p>
      <p>${ctx.text('noRingOf', { label: ctx.text('dew'), value: percent(num(base, 'dew')) })}</p>`;
  },
  'items.rings.RingOfHaggler': ({ ctx, value }) =>
    html`<p>${ctx.text('haggler', { factor: percent(value('factor')) })}</p>`,
  'items.rings.RingOfThorns': ({ ctx, entry, value }) =>
    html`<p>
      ${ctx.text('thorns', {
        amount: value('example'),
        damage: span(entry, 'reflected'),
        shaman: ctx.link('actors.mobs.Shaman'),
        warlock: ctx.link('actors.mobs.Warlock'),
        eye: ctx.link('actors.mobs.Eye'),
        fist: ctx.link('actors.mobs.Yog.BurningFist'),
      })}
    </p>`,
};

function ringEffect(id: string, data: Data, ctx: RenderContext): Html {
  const entry = data.rings.entries[id] ?? {};
  const columns = (list: readonly Column[]): Html => levelTable(ctx, rowsOf(entry), list);
  const value = (key: string): number => num(entry, key);
  const stack = (key: string, shown: Html): Html =>
    html`<p>${ctx.text(key, { one: data.rings.common.pairLevel, value: shown })}</p>`;
  const effect = RING_EFFECTS[id];
  if (effect === undefined) {
    throw new Error(`没有写 ${id} 的正文。`);
  }
  return effect({ data, ctx, entry, columns, value, stack });
}

function ringPage(data: Data, ctx: RenderContext): Html {
  const names = ringLooks.map(({ label }) =>
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    ringText('Ring.unknownName', { gem: ringText(`Ring.gems.${label as 'opal'}`) }),
  );
  return html`<p>${ctx.common('pickupNote')}</p>
    ${ringCommon(data, ctx)}
    ${itemChances.RING.map(({ id }) => {
      return ctx.entry(
        id,
        html`<p>${itemOf(id).desc()}</p>
          ${
            id === 'items.rings.RingOfShadows' &&
            html`<p>${ctx.text('startsWith', { hero: HeroClass.title(HeroClass.ROGUE) })}</p>`
          }
          ${ringEffect(id, data, ctx)} ${sources(ctx, id)}`,
      );
    })}
    ${looks(
      ctx,
      names,
      ringLooks.map(({ image }) => image),
    )}`;
}

export function render(page: PageId, data: Data, ctx: RenderContext): Html {
  return page === 'wands' ? wandPage(data, ctx) : ringPage(data, ctx);
}
