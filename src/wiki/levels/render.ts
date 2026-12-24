// 楼层页和房间页的正文。

import { chapterText } from '@content/story-texts';
import { SacrificialFire } from '@logic/actors/blobs/SacrificialFire';
import { Foliage } from '@logic/actors/blobs/Foliage';
import { WaterOfAwareness } from '@logic/actors/blobs/WaterOfAwareness';
import { WaterOfHealth } from '@logic/actors/blobs/WaterOfHealth';
import { WaterOfTransmutation } from '@logic/actors/blobs/WaterOfTransmutation';
import { JournalFeature } from '@logic/Journal';
import { SewerLevel } from '@logic/levels/SewerLevel';
import { Terrain } from '@logic/levels/Terrain';
import { capitalizeShown } from '@shared/i18n';
import { ANCHORS } from '../core/anchors';
import type { RenderContext } from '../core/category';
import { html, type Html, type HtmlValue, ltr, percent, range, table } from '../core/html';
import type { EntryId, FoundOnFloor } from '../core/types';
import { DEPTH_LIST, type LevelsData } from './collect';
import { type RoomStatistics, type Statistics, storedStatistics } from './statistics';

export type Data = LevelsData;

const REGIONS: readonly { end: number; start: number; chapter: number }[] = [
  { start: 1, end: 5, chapter: 0 },
  { start: 6, end: 10, chapter: 1 },
  { start: 11, end: 15, chapter: 2 },
  { start: 16, end: 20, chapter: 3 },
  { start: 21, end: 26, chapter: 4 },
];

// 页面上各区域只数到首领层；总量统计里第五段记在 25。
const totalRegion = (end: number): number => Math.min(end, 25);

const TRAPS = [
  ['ToxicTrap', Terrain.TOXIC_TRAP],
  ['FireTrap', Terrain.FIRE_TRAP],
  ['ParalyticTrap', Terrain.PARALYTIC_TRAP],
  ['PoisonTrap', Terrain.POISON_TRAP],
  ['AlarmTrap', Terrain.ALARM_TRAP],
  ['LightningTrap', Terrain.LIGHTNING_TRAP],
  ['GrippingTrap', Terrain.GRIPPING_TRAP],
  ['SummoningTrap', Terrain.SUMMONING_TRAP],
] as const;

function join(parts: readonly HtmlValue[], separator: string): HtmlValue {
  return parts.flatMap((part, i) => (i === 0 ? [part] : [separator, part]));
}

/** 统计抽样得到的概率只写整数，误差有几个百分点。 */
function about(p: number): Html {
  if (p > 0 && p < 0.005) {
    return ltr('<1%');
  }
  if (p < 1 && p >= 0.995) {
    return ltr('>99%');
  }
  return ltr(`${Math.round(p * 100)}%`);
}

function listSeparator(ctx: RenderContext): string {
  return ctx.language === 'zh-Hans' ? '、' : ', ';
}

/** 链接和概率并排的一行。 */
function chances(
  ctx: RenderContext,
  label: Html,
  list: readonly { readonly id: EntryId; readonly p: number }[],
): HtmlValue {
  return (
    list.length > 0 &&
    html`<p>
      ${label}
      ${join(
        list.map(({ id, p }) => html`${ctx.link(id)} ${percent(p)}`),
        listSeparator(ctx),
      )}
    </p>`
  );
}

function questShop(ctx: RenderContext): Html {
  return html`<p>
    ${ctx.text('questShop', { depth: 21, imp: ctx.link('actors.mobs.npcs.Imp') })}
  </p>`;
}

// 药剂和卷轴认出前后价钱不同。
function priceCell(data: Data, depth: number, id: EntryId): Html | undefined {
  const price = data.shopPrices[`floors.${depth}`]?.[id];
  if (price === undefined) {
    return undefined;
  }
  return price.unknown === price.known
    ? range(price.known, price.known)
    : ltr(`${price.unknown} / ${price.known}`);
}

// 随机那几件的价钱：没认出时一个价，认出后按种类。
function randomPrices(
  data: Data,
  depth: number,
  goods: Statistics['shops'],
  page: (id: EntryId) => string,
): Record<string, Html> {
  const of = (kind: string): [Html, Html] => {
    const prices = goods
      // 固定出售的几种也可能在随机那几件里再出现，所以一起算。
      .filter((one) => page(one.item) === kind)
      .flatMap((one) => data.shopPrices[`floors.${depth}`]?.[one.item] ?? []);
    const span = (list: number[]): Html => range(Math.min(...list), Math.max(...list));
    return [span(prices.map((one) => one.unknown)), span(prices.map((one) => one.known))];
  };
  const [potion, potionKnown] = of('potions');
  const [scroll, scrollKnown] = of('scrolls');
  return { potion, potionKnown, scroll, scrollKnown };
}

function shopTable(data: Data, ctx: RenderContext, depth: number): HtmlValue {
  const statistics = storedStatistics();
  const goods = statistics.shops.filter((one) => one.depth === depth);
  if (goods.length === 0) {
    return false;
  }
  const page = (id: EntryId): string => ANCHORS[id]?.[0] ?? '';
  // 每家店都有的，和几选一的装备；随机的药水和卷轴另写一句。
  const listed = goods.filter(
    (one) => one.chance === 1 || !['potions', 'scrolls'].includes(page(one.item)),
  );
  // 几选一的装备，规则里每个备选的机会相同，所以按备选个数算，不用统计出来的比例。
  const choices = listed.filter((one) => one.chance < 1).length;
  return html`${ctx.heading(ctx.text('sale'))}
    ${table(
      [ctx.text('item'), ctx.text('priceHead'), ctx.common('chance')],
      listed
        .toSorted((a, b) => b.chance - a.chance)
        .map((one) => [
          ctx.link(one.item),
          priceCell(data, depth, one.item) ?? range(one.price.min, one.price.max),
          percent(one.chance < 1 ? 1 / choices : 1),
        ]),
    )}
    <p>${ctx.text('saleRandom', randomPrices(data, depth, goods, page))}</p>`;
}

function guaranteed(ctx: RenderContext, depth: number, found: readonly FoundOnFloor[]): HtmlValue {
  // 商店里的东西在货物表里列。
  const sure = found.filter((one) => one.chance === 1 && one.shopChance === 0);
  // 口粮和馅饼每层二选一，单独看哪个都不到百分之百。
  const food = found.some((one) => one.item === 'items.food.Food') && depth !== 21 && depth !== 26;
  return html`${
    sure.length > 0 &&
    html`<p>
      ${ctx.text('always')}
      ${join(
        sure.map((one) => ctx.link(one.item)),
        listSeparator(ctx),
      )}
    </p>`
  }
  ${food && html`<p>${ctx.text('food')}</p>`}`;
}

function ratKing(ctx: RenderContext): HtmlValue {
  const found = storedStatistics().npcs.find((one) => one.mob === 'actors.mobs.npcs.RatKing');
  return (
    found !== undefined &&
    html`<p>${ctx.text('people')} ${ctx.link(found.mob)} ${about(found.chance)}</p>`
  );
}

const QUEST_PEOPLE: readonly EntryId[] = [
  'actors.mobs.npcs.Ghost',
  'actors.mobs.npcs.Wandmaker',
  'actors.mobs.npcs.Blacksmith',
  'actors.mobs.npcs.Imp',
];

// 任务角色一局只出现一次，所以写它可能在哪几层，不按单层写概率。
function questPeople(ctx: RenderContext, depth: number): HtmlValue {
  const { npcs } = storedStatistics();
  return QUEST_PEOPLE.map((id) => {
    // 第 21 层的小恶魔是做完任务以后开店的那一个。
    const seen = npcs.filter((one) => one.mob === id && one.depth !== 21);
    if (!seen.some((one) => one.depth === depth)) {
      return false;
    }
    const chance = seen.reduce((sum, one) => sum + one.chance, 0);
    const params = {
      npc: ctx.link(id),
      floors: spans(
        seen.map((one) => one.depth),
        listSeparator(ctx),
      ),
    };
    return chance > 0.999
      ? html`<p>${ctx.text('questSure', params)}</p>`
      : html`<p>${ctx.text('questMostly', { ...params, chance: about(chance) })}</p>`;
  });
}

function variants(data: Data, ctx: RenderContext, list: readonly EntryId[]): HtmlValue {
  if (list.length === 0) {
    return false;
  }
  const names = join(
    list.map((id) => ctx.link(id)),
    listSeparator(ctx),
  );
  return html`<p>
    ${ctx.text('variant', { names: html`${names}`, chance: percent(data.variantChance) })}
  </p>`;
}

// 按规则分配给这一层的物品。露珠瓶一局必有一个，另写一句。
function assignedLines(data: Data, ctx: RenderContext, depth: number): HtmlValue {
  const found = data.assigned[`floors.${depth}`];
  if (found === undefined) {
    return false;
  }
  const list = Object.entries(found)
    .filter(([id, p]) => id !== 'items.DewVial' && p !== undefined && p > 0)
    .map(([id, p]) => ({ id, p: p ?? 0 }));
  return html`${chances(ctx, ctx.text('maybe'), list)}
  ${
    found['items.DewVial'] !== undefined &&
    html`<p>${ctx.text('dewVial', { item: ctx.link('items.DewVial'), floors: ltr('1–3') })}</p>`
  }`;
}

// 散落的隐藏陷阱和房间里画出来的都算。
function trapLine(ctx: RenderContext, depth: number): HtmlValue {
  const level = new SewerLevel();
  const list = storedStatistics().traps.filter((one) => one.depth === depth);
  return (
    list.length > 0 &&
    html`<p>
      <a href="#traps">${ctx.text('trapsHere')}</a>
      ${join(
        list.flatMap((one) => {
          const trap = TRAPS.find(([name]) => name === one.trap);
          return trap === undefined ? [] : [html`${level.tileName(trap[1])} ${about(one.chance)}`];
        }),
        listSeparator(ctx),
      )}
    </p>`
  );
}

// 第 21 层的积水和草地是写死的，不看这一层的特点，只有深渊层起作用。
function feelingLine(
  ctx: RenderContext,
  all: readonly { readonly feeling: string; readonly chance: number }[],
  depth: number,
): HtmlValue {
  const list = all.filter((one) => depth !== 21 || one.feeling === 'CHASM');
  return (
    list.length > 0 &&
    html`<p>
      ${ctx.text('feelings')}
      ${join(
        list.map((one) => html`${ctx.text(`feeling.${one.feeling}`)} ${percent(one.chance)}`),
        listSeparator(ctx),
      )}
    </p>`
  );
}

function floorBody(data: Data, ctx: RenderContext, depth: number): Html {
  const floor = data.floors[`floors.${depth}`];
  if (floor === undefined) {
    throw new Error(`没有第 ${depth} 层的数据。`);
  }
  const statistics = storedStatistics();
  const found = ctx.shared.found.filter((one) => one.depth === depth);
  const own = statistics.floors.filter((one) => one.depth === depth);
  return html`${
    floor.boss !== null &&
    html`<p>${ctx.text('bossFloor')} ${ctx.link(floor.boss)}</p>
      <p>${ctx.text('bossExit', { key: ctx.link('items.keys.SkeletonKey') })}</p>`
  }
  ${[6, 11, 16].includes(depth) && html`<p>${ctx.link('rooms.SHOP', ctx.text('shopFloor'))}</p>`}
  ${depth === 21 && questShop(ctx)} ${depth === 26 && html`<p>${ctx.text('lastFloor')}</p>`}
  ${chances(
    ctx,
    ctx.text('monsters'),
    floor.mobs.map(({ id, share }) => ({ id, p: share })),
  )}
  ${variants(data, ctx, floor.variants)}
  ${
    floor.mobCount !== null &&
    html`<p>${ctx.text('startCount', { count: range(floor.mobCount.min, floor.mobCount.max) })}</p>`
  }
  ${guaranteed(ctx, depth, own.length > 0 ? own : found)} ${assignedLines(data, ctx, depth)}
  ${depth === 5 && ratKing(ctx)} ${questPeople(ctx, depth)}
  ${depth === 21 && html`<p>${ctx.text('noSpawn')}</p>`} ${feelingLine(ctx, floor.feelings, depth)}
  ${
    floor.viewDistance < 8 &&
    html`<p>
      ${ctx.text('view', { cells: floor.viewDistance })}
      ${floor.viewDistance < data.torchView && ctx.text('torch', { cells: data.torchView })}
    </p>`
  }
  ${trapLine(ctx, depth)} ${shopTable(data, ctx, depth)}`;
}

function regionIntro(ctx: RenderContext, region: (typeof REGIONS)[number]): Html {
  const totals = storedStatistics().totals.filter((one) => one.region === totalRegion(region.end));
  return html`${ctx.heading(ctx.text(`region.${region.end}`))}
    <p>${chapterText(region.chapter)}</p>
    ${totals.map((one) => {
      // 注魔卷轴没有固定的上下限，只写平均数。
      const key =
        one.item === 'items.scrolls.ScrollOfEnchantment' ? 'regionAverage' : 'regionTotal';
      return html`<p>
        ${ctx.text(key, {
          item: ctx.link(one.item),
          count: range(one.min, one.max),
          average: Math.round(one.average * 10) / 10,
        })}
      </p>`;
    })}`;
}

function trapDetails(data: Data, ctx: RenderContext, name: (typeof TRAPS)[number][0]): HtmlValue {
  const { traps } = data;
  switch (name) {
    case 'ToxicTrap':
      return html`<p>${ctx.text(`trap.${name}`)}</p>
        <p>${ctx.text('gasNote')}</p>
        ${table(
          [ctx.common('depth'), ctx.text('gasHealth'), ctx.text('gasColumn')],
          traps['traps.ToxicTrap'].byDepth.map((row) => [
            row.depth,
            row.health,
            range(row.damage.min, row.damage.max),
          ]),
        )}`;
    case 'FireTrap':
      return html`<p>${ctx.text(`trap.${name}`, { turns: traps['traps.FireTrap'].turns })}</p>`;
    case 'ParalyticTrap':
      return html`<p>
        ${ctx.text(`trap.${name}`, { turns: traps['traps.ParalyticTrap'].turns })}
      </p>`;
    case 'PoisonTrap':
      return html`<p>${ctx.text(`trap.${name}`)}</p>
        ${table(
          [ctx.common('depth'), ctx.text('turnsColumn')],
          traps['traps.PoisonTrap'].byDepth.map((row) => [
            row.depth,
            range(row.turns.min, row.turns.max),
          ]),
        )}`;
    case 'LightningTrap': {
      const { share } = traps['traps.LightningTrap'];
      return html`<p>
        ${ctx.text(`trap.${name}`, {
          share: html`${percent(Math.round(share.min * 100) / 100)}–${percent(Math.round(share.max * 100) / 100)}`,
        })}
      </p>`;
    }
    case 'GrippingTrap':
      return html`<p>${ctx.text(`trap.${name}`, { turns: traps['traps.GrippingTrap'].cripple })}</p>
        ${table(
          [ctx.common('depth'), ctx.text('bleedColumn')],
          traps['traps.GrippingTrap'].byDepth.map((row) => [
            row.depth,
            range(row.bleeding.min, row.bleeding.max),
          ]),
        )}`;
    case 'SummoningTrap':
      return html`<p>${ctx.text(`trap.${name}`)}</p>
        ${table(
          [ctx.text('summonCount'), ctx.common('chance')],
          traps['traps.SummoningTrap'].counts.map((row) => [row.count, percent(row.chance)]),
        )}`;
    case 'AlarmTrap':
      return html`<p>${ctx.text(`trap.${name}`)}</p>`;
  }
}

function trapSection(data: Data, ctx: RenderContext): Html {
  const level = new SewerLevel();
  const { share } = data.features['features.chasm'];
  const grass = data.features['features.highGrass'];
  return html`<div id="traps">
    ${ctx.heading(ctx.text('traps'))}
    <p>${ctx.text('trapsIntro')}</p>
    ${TRAPS.map(
      ([name, terrain]) =>
        html`${ctx.heading(level.tileName(terrain))} ${trapDetails(data, ctx, name)}`,
    )}
    ${ctx.heading(level.tileName(Terrain.CHASM))}
    <p>${ctx.text('chasm', { share: html`${percent(share.min)}–${percent(share.max)}` })}</p>
    ${ctx.heading(level.tileName(Terrain.HIGH_GRASS))}
    <p>
      ${ctx.text('highGrass', {
        seed: percent(grass.seed),
        dew: percent(grass.dew),
        ring: ctx.link('items.rings.RingOfHerbalism'),
      })}
    </p>
  </div>`;
}

function floorsPage(data: Data, ctx: RenderContext): Html {
  const { runs } = storedStatistics();
  return html`${REGIONS.map((region) => [
    regionIntro(ctx, region),
    DEPTH_LIST.filter((depth) => depth >= region.start && depth <= region.end).map((depth) =>
      ctx.entry(`floors.${depth}`, floorBody(data, ctx, depth)),
    ),
  ])}
  ${trapSection(data, ctx)} ${runs > 0 && html`<p>${ctx.text('statsNote', { runs })}</p>`}`;
}

// 连续的层写成一段。
function spans(depths: readonly number[], separator = ', '): string {
  const found: [number, number][] = [];
  for (const depth of depths) {
    const last = found.at(-1);
    if (last !== undefined && depth === last[1] + 1) {
      last[1] = depth;
    } else {
      found.push([depth, depth]);
    }
  }
  return found.map(([a, b]) => (a === b ? String(a) : `${a}–${b}`)).join(separator);
}

function shareOf<T extends { readonly share: number }>(
  list: readonly T[],
  test: (one: T) => boolean,
): number {
  return list.filter(test).reduce((sum, one) => sum + one.share, 0);
}

const LEVEL_PAGES = ['weapons', 'armor', 'potions', 'scrolls', 'wands', 'rings', 'food'] as const;

function doorLine(data: Data, ctx: RenderContext, room: RoomStatistics): HtmlValue {
  const door = (name: string): number => shareOf(room.doors, (one) => one.door === name);
  const { early, last, later } = data.secretDoor;
  if (room.room === 'ALTAR') {
    return html`<p>
      ${ctx.text('door.ALTAR', { chance: about(door('DOOR') + door('SECRET_DOOR')) })}
    </p>`;
  }
  if (room.room === 'PIT') {
    return html`<p>${ctx.text('door.PIT', { key: ctx.link('items.keys.IronKey') })}</p>`;
  }
  if (room.room === 'SHOP') {
    return html`<p>
      ${ctx.text('door.SHOP', {
        chance: percent(later),
        floors: spans([6, 11, 16], listSeparator(ctx)),
        depth: 21,
      })}
    </p>`;
  }
  if (door('LOCKED_DOOR') > 0.9) {
    return html`<p>${ctx.text('door.LOCKED', { key: ctx.link('items.keys.IronKey') })}</p>`;
  }
  if (door('BARRICADE') + door('BOOKSHELF') > 0.9) {
    return html`<p>
      ${ctx.text('door.BARRICADE', { item: ctx.link('items.potions.PotionOfLiquidFlame') })}
    </p>`;
  }
  if (door('SECRET_DOOR') > 0.9) {
    return html`<p>${ctx.text('door.HIDDEN')}</p>`;
  }
  if (door('SECRET_DOOR') === 0) {
    return html`<p>${ctx.text('door.OPEN')}</p>`;
  }
  return html`<p>
    ${ctx.text('door.PLAIN', {
      first: 1,
      rising: ltr('2–5'),
      fixed: 6,
      early: percent(early),
      last: percent(last),
      later: percent(later),
    })}
  </p>`;
}

// 陷阱房和水池房：同一层一定另外放着过去要用的药水。
const PROVIDED: Readonly<Partial<Record<string, EntryId>>> = {
  TRAPS: 'items.potions.PotionOfLevitation',
  POOL: 'items.potions.PotionOfInvisibility',
};

function providedLine(ctx: RenderContext, room: RoomStatistics): HtmlValue {
  const potion = PROVIDED[room.room];
  return potion !== undefined && html`<p>${ctx.text('provided', { item: ctx.link(potion) })}</p>`;
}

// 一定要放的物品里也可能抽到这几种房间。图书馆只留卷轴，实验室只留药剂。
const PRIZE_ROOMS: Readonly<Partial<Record<string, string>>> = {
  STORAGE: 'mustHave',
  PIT: 'mustHave',
  TRAPS: 'mustHave',
  POOL: 'mustHave',
  LIBRARY: 'mustHaveScroll',
  LABORATORY: 'mustHavePotion',
};

// 容器和藏品按规则另写成句子的房间。
const RULE_CONTAINERS = ['TREASURY', 'VAULT', 'POOL', 'TRAPS'];

// 除按种类列的以外，单列的物品。钥匙和火把由上面那句话说明，坑底房的铁钥匙除外。
function listedItem(room: RoomStatistics, id: EntryId): boolean {
  if (id === 'items.scrolls.ScrollOfUpgrade' || id === 'items.potions.PotionOfStrength') {
    return true;
  }
  if (ANCHORS[id]?.[0] !== 'other-items') {
    return false;
  }
  return (
    !(id.startsWith('items.keys.') || id === 'items.Torch') ||
    (room.room === 'PIT' && id === 'items.keys.IronKey')
  );
}

function contentTable(ctx: RenderContext, room: RoomStatistics): HtmlValue {
  // 商店的货物在楼层页，花圃的东西写在说明里。
  if (room.room === 'SHOP' || room.room === 'GARDEN') {
    return false;
  }
  const rows = LEVEL_PAGES.flatMap((page) => {
    const kind = room.kinds.find((one) => one.kind === page);
    return kind === undefined
      ? []
      : [[ctx.pageLink(page, ctx.text(`kind.${page}`)), about(kind.share)]];
  });
  const items = room.items
    .filter((one) => listedItem(room, one.item))
    .map((one) => [ctx.link(one.item), about(one.share)]);
  return (
    rows.length + items.length > 0 &&
    html`${ctx.heading(ctx.text('contents'))}
      ${table([ctx.text('kindColumn'), ctx.text('inRoom')], [...rows, ...items])}
      <p>${ctx.text('piles', { count: range(room.piles.min, room.piles.max) })}</p>`
  );
}

function inside(ctx: RenderContext, room: RoomStatistics): HtmlValue {
  if (room.room === 'SHOP') {
    return html`<p>
      ${ctx.text('shopPeople', {
        keeper: ctx.link('actors.mobs.npcs.Shopkeeper'),
        imp: ctx.link('actors.mobs.npcs.Imp'),
        depth: 21,
      })}
    </p>`;
  }
  return (
    room.mobs.length > 0 &&
    html`<p>
      ${ctx.text('creatures')}
      ${join(
        room.mobs.map((one) => ctx.link(one.mob)),
        listSeparator(ctx),
      )}
      ${
        room.creatures.max > 1 &&
        ctx.text('count', { count: range(room.creatures.min, room.creatures.max) })
      }
    </p>`
  );
}

function contents(ctx: RenderContext, room: RoomStatistics): HtmlValue {
  const must = PRIZE_ROOMS[room.room];
  const containers = RULE_CONTAINERS.includes(room.room)
    ? []
    : room.heaps.filter((one) => one.heap !== 'HEAP' && one.heap !== 'FOR_SALE');
  return html`${contentTable(ctx, room)} ${must !== undefined && html`<p>${ctx.text(must)}</p>`}
  ${
    containers.length > 0 &&
    html`<p>
      ${ctx.text('containers')}
      ${join(
        containers.map((one) => html`${ctx.text(`heap.${one.heap}`)} ${about(one.share)}`),
        listSeparator(ctx),
      )}
    </p>`
  }
  ${inside(ctx, room)}`;
}

function wellExtra(data: Data, ctx: RenderContext): Html {
  const { weaponPairs, disguise } = data.rooms['rooms.MAGIC_WELL'];
  const { awareness } = data.turns;
  const wells = [
    [
      JournalFeature.WELL_OF_HEALTH,
      new WaterOfHealth(),
      ctx.text('water.health', { vial: ctx.link('items.DewVial') }),
    ],
    [
      JournalFeature.WELL_OF_AWARENESS,
      new WaterOfAwareness(),
      ctx.text('water.awareness', { turns: awareness }),
    ],
    [
      JournalFeature.WELL_OF_TRANSMUTATION,
      new WaterOfTransmutation(),
      ctx.text('water.transmutation', { turns: disguise }),
    ],
  ] as const;
  return html`${wells.map(
      ([feature, water, effect]) =>
        html`${ctx.heading(capitalizeShown(JournalFeature.desc(feature)))}
          <p>${water.tileDesc()}</p>
          <p>${effect}</p>`,
    )}
    ${table(
      [ctx.text('swapColumn'), ctx.text('resultColumn')],
      weaponPairs.map(({ from, to }) => [ctx.link(from), ctx.link(to)]),
    )}
    <p>
      ${ctx.text('swapNote', {
        sword: ctx.link('items.weapon.melee.ShortSword'),
        upgrade: ctx.link('items.scrolls.ScrollOfUpgrade'),
        enchant: ctx.link('items.scrolls.ScrollOfEnchantment'),
        strength: ctx.link('items.potions.PotionOfStrength'),
        might: ctx.link('items.potions.PotionOfMight'),
      })}
    </p>`;
}

function altarExtra(data: Data, ctx: RenderContext): Html {
  const { experience, worth } = data.rooms['rooms.ALTAR'];
  return html`<p>${new SacrificialFire().tileDesc()}</p>
    <p>
      ${ctx.text('altarWorth', {
        times: range(worth.min, worth.max),
        turns: data.turns.marked,
      })}
    </p>
    ${table(
      [ctx.common('depth'), ctx.text('altarNeed')],
      experience.map((row) => [row.depth, row.experience]),
    )}
    <p>${ctx.text('altarReward', { item: ctx.link('items.scrolls.ScrollOfWipeOut') })}</p>`;
}

function extra(data: Data, ctx: RenderContext, room: string): HtmlValue {
  switch (room) {
    case 'MAGIC_WELL':
      return wellExtra(data, ctx);
    case 'ALTAR':
      return altarExtra(data, ctx);
    case 'GARDEN':
      return html`<p>${new Foliage().tileDesc()}</p>
        <p>${ctx.text('gardenShadows', { shadows: ctx.link('actors.buffs.Shadows') })}</p>`;
    case 'LABORATORY':
      return html`<p>${new SewerLevel().tileDesc(Terrain.ALCHEMY)}</p>`;
    case 'VAULT':
      return html`<p>${ctx.text('vaultKey', { key: ctx.link('items.keys.GoldenKey') })}</p>`;
    default:
      return false;
  }
}

function shopPointer(ctx: RenderContext): Html {
  const floors = [6, 11, 16, 21].map((depth) => ctx.link(`floors.${depth}`, String(depth)));
  return html`<p>${ctx.text('goods', { floors: html`${join(floors, listSeparator(ctx))}` })}</p>`;
}

function roomBody(data: Data, ctx: RenderContext, id: EntryId): Html {
  const name = id.slice('rooms.'.length);
  const room = storedStatistics().rooms.find((one) => one.room === name);
  const odds = data.roomOdds;
  const params = {
    chest: percent(name === 'TREASURY' ? odds.treasuryChest : odds.prizeChest),
    each: percent(odds.vaultEach),
    jar: percent(odds.honeypot),
    toxic: percent(odds.toxicRoom),
    paralytic: percent(odds.paralyticRoom),
    chasm: percent(odds.chasmRoom),
    key: ctx.link('items.keys.IronKey'),
    depth: 21,
    honeypot: ctx.link('items.Honeypot'),
    sungrass: ctx.link('plants.Sungrass.Seed'),
    wraith: ctx.link('actors.mobs.Wraith'),
  };
  const text = html`<p>${ctx.text(`room.${name}`, params)}</p>
    ${name === 'SHOP' && html`${shopPointer(ctx)} ${questShop(ctx)}`}`;
  if (room === undefined) {
    return html`${text}${extra(data, ctx, name)}`;
  }
  return html`${text} ${doorLine(data, ctx, room)} ${providedLine(ctx, room)}
    <p>${ctx.text('perRun', { chance: about(room.perRun) })}</p>
    ${floorLines(ctx, room)} ${contents(ctx, room)} ${extra(data, ctx, name)}`;
}

function chanceRange(chances: readonly number[]): Html {
  const low = about(Math.min(...chances));
  const high = about(Math.max(...chances));
  return String(low) === String(high) ? low : html`${low}–${high}`;
}

// 有的房间在个别几层出现得多得多，那几层另写一句，免得一个很宽的范围什么也没说。
function floorLines(ctx: RenderContext, room: RoomStatistics): HtmlValue {
  const often = room.floors.filter((one) => one.chance > 0.5);
  const rest = room.floors.filter((one) => one.chance <= 0.5);
  const line = (key: string, list: RoomStatistics['floors']): HtmlValue =>
    list.length > 0 &&
    html`<p>
      ${ctx.text(key, {
        floors: spans(
          list.map((one) => one.depth),
          listSeparator(ctx),
        ),
        chance: chanceRange(list.map((one) => one.chance)),
      })}
    </p>`;
  return html`${line('floorsSeen', rest.length > 0 ? rest : often)}
  ${rest.length > 0 && line('floorsMostly', often)}`;
}

function roomsPage(data: Data, ctx: RenderContext): Html {
  const ids = Object.keys(ANCHORS).filter((id) => id.startsWith('rooms.'));
  const { runs } = storedStatistics();
  return html`${ids.map((id) => ctx.entry(id, roomBody(data, ctx, id)))}
    <p>${ctx.text('roomsNote')}</p>
    ${runs > 0 && html`<p>${ctx.text('statsNote', { runs })}</p>`}`;
}

export function renderLevels(page: string, data: Data, ctx: RenderContext): Html {
  return page === 'floors' ? floorsPage(data, ctx) : roomsPage(data, ctx);
}
