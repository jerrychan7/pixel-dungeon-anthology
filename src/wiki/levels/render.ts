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
import { html, type Html, type HtmlValue, percent, range, table } from '../core/html';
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

// 一层「可能有」里列的物品。
const WORTH_NOTING: readonly EntryId[] = [
  'items.potions.PotionOfStrength',
  'items.scrolls.ScrollOfUpgrade',
  'items.scrolls.ScrollOfEnchantment',
  'items.DewVial',
];

function join(parts: readonly HtmlValue[], separator: string): HtmlValue {
  return parts.flatMap((part, i) => (i === 0 ? [part] : [separator, part]));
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

function shopTable(statistics: Statistics, ctx: RenderContext, depth: number): HtmlValue {
  const goods = statistics.shops.filter((one) => one.depth === depth);
  if (goods.length === 0) {
    return false;
  }
  const page = (id: EntryId): string => ANCHORS[id]?.[0] ?? '';
  // 每家店都有的，和几选一的装备；随机的药水和卷轴另写一句。
  const listed = goods.filter(
    (one) => one.chance === 1 || !['potions', 'scrolls'].includes(page(one.item)),
  );
  const priceOf = (kind: string): HtmlValue => {
    const found = goods.find((one) => one.chance < 1 && page(one.item) === kind);
    return found === undefined ? '' : range(found.price.min, found.price.max);
  };
  // 几选一的装备，规则里每个备选的机会相同，所以按备选个数算，不用统计出来的比例。
  const choices = listed.filter((one) => one.chance < 1).length;
  return html`${ctx.heading(ctx.text('sale'))}
    ${table(
      [ctx.text('item'), ctx.common('shopPrice'), ctx.common('chance')],
      listed
        .toSorted((a, b) => b.chance - a.chance)
        .map((one) => [
          ctx.link(one.item),
          range(one.price.min, one.price.max),
          percent(one.chance < 1 ? 1 / choices : 1),
        ]),
    )}
    <p>${ctx.text('saleRandom', { potion: priceOf('potions'), scroll: priceOf('scrolls') })}</p>`;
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
    found !== undefined && chances(ctx, ctx.text('people'), [{ id: found.mob, p: found.chance }])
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
      : html`<p>${ctx.text('questMostly', { ...params, chance: percent(chance) })}</p>`;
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

function floorBody(data: Data, ctx: RenderContext, depth: number): Html {
  const floor = data.floors[`floors.${depth}`];
  if (floor === undefined) {
    throw new Error(`没有第 ${depth} 层的数据。`);
  }
  const statistics = storedStatistics();
  const found = ctx.shared.found.filter((one) => one.depth === depth);
  const own = statistics.floors.filter((one) => one.depth === depth);
  const traps = statistics.traps
    .filter((one) => one.depth === depth)
    .reduce((sum, one) => sum + one.average, 0);
  return html`${floor.boss !== null && html`<p>${ctx.text('bossFloor')} ${ctx.link(floor.boss)}</p>`}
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
  ${guaranteed(ctx, depth, own.length > 0 ? own : found)}
  ${chances(
    ctx,
    ctx.text('maybe'),
    own
      .filter(
        // 只在货物里出现的，货物表已经写了。
        (one) => WORTH_NOTING.includes(one.item) && one.chance < 1 && one.chance > one.shopChance,
      )
      .map((one) => ({ id: one.item, p: one.chance })),
  )}
  ${depth === 5 && ratKing(ctx)} ${questPeople(ctx, depth)}
  ${depth === 21 && html`<p>${ctx.text('noSpawn')}</p>`}
  ${
    floor.feelings.length > 0 &&
    html`<p>
      ${ctx.text('feelings')}
      ${join(
        floor.feelings.map(
          (one) => html`${ctx.text(`feeling.${one.feeling}`)} ${percent(one.chance)}`,
        ),
        listSeparator(ctx),
      )}
    </p>`
  }
  ${
    floor.viewDistance < 8 &&
    html`<p>
      ${ctx.text('view', { cells: floor.viewDistance })}
      ${floor.viewDistance < data.torchView && ctx.text('torch', { cells: data.torchView })}
    </p>`
  }
  ${
    traps > 0 &&
    html`<p>
      <a href="#traps">${ctx.text('trapCount', { count: Math.round(traps * 10) / 10 })}</a>
    </p>`
  }
  ${shopTable(statistics, ctx, depth)}`;
}

function regionIntro(ctx: RenderContext, region: (typeof REGIONS)[number]): Html {
  const totals = storedStatistics().totals.filter((one) => one.region === totalRegion(region.end));
  return html`${ctx.heading(ctx.text(`region.${region.end}`))}
    <p>${chapterText(region.chapter)}</p>
    ${totals.map(
      (one) =>
        html`<p>
          ${ctx.text('regionTotal', {
            item: ctx.link(one.item),
            count: range(one.min, one.max),
            average: one.average,
          })}
        </p>`,
    )}`;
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
  if (room.room === 'ALTAR') {
    return html`<p>${ctx.text('door.NONE')}</p>`;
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
  const { min, max } = data.secretDoor;
  return html`<p>${ctx.text('door.PLAIN', { chance: html`${percent(min)}–${percent(max)}` })}</p>`;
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

function contents(ctx: RenderContext, room: RoomStatistics): HtmlValue {
  const rows = LEVEL_PAGES.flatMap((page) => {
    const kind = room.kinds.find((one) => one.kind === page);
    return kind === undefined
      ? []
      : [[ctx.pageLink(page, ctx.text(`kind.${page}`)), percent(kind.share)]];
  });
  const others = room.items
    .filter((one) => ANCHORS[one.item]?.[0] === 'other-items')
    .map((one) => [ctx.link(one.item), percent(one.share)]);
  const containers = room.heaps.filter((one) => one.heap !== 'HEAP' && one.heap !== 'FOR_SALE');
  return html`${
    rows.length + others.length > 0 &&
    room.room !== 'SHOP' &&
    html`${ctx.heading(ctx.text('contents'))}
      ${table([ctx.text('kindColumn'), ctx.text('inRoom')], [...rows, ...others])}
      <p>${ctx.text('piles', { count: range(room.piles.min, room.piles.max) })}</p>`
  }
  ${
    containers.length > 0 &&
    html`<p>
      ${ctx.text('containers')}
      ${join(
        containers.map((one) => html`${ctx.text(`heap.${one.heap}`)} ${percent(one.share)}`),
        listSeparator(ctx),
      )}
    </p>`
  }
  ${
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
  }`;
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
      return html`<p>${new Foliage().tileDesc()}</p>`;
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
  const params = {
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
    <p>${ctx.text('perRun', { chance: percent(room.perRun) })}</p>
    ${floorLines(ctx, room)} ${contents(ctx, room)} ${extra(data, ctx, name)}`;
}

function chanceRange(chances: readonly number[]): Html {
  const low = percent(Math.min(...chances));
  const high = percent(Math.max(...chances));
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
