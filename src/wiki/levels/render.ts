// 楼层页和房间页的正文。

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
import { TERRAIN_ANCHORS } from '../core/terrain-anchors';
import type { RenderContext } from '../core/category';
import { html, type Html, type HtmlValue, ltr, percent, range, table } from '../core/html';
import { pickupChance } from '../core/found';
import { placedRows } from '../core/quota-table';
import type { EntryId } from '../core/types';
import { DEPTH_LIST, type LevelsData } from './collect';
import { type RoomStatistics, type Statistics, storedStatistics } from './statistics';

export type Data = LevelsData;

const REGIONS: readonly { end: number; start: number; chapter: number; anchor: string }[] = [
  { start: 1, end: 5, chapter: 0, anchor: 'sewers' },
  { start: 6, end: 10, chapter: 1, anchor: 'prison' },
  { start: 11, end: 15, chapter: 2, anchor: 'caves' },
  { start: 16, end: 20, chapter: 3, anchor: 'city' },
  { start: 21, end: 26, chapter: 4, anchor: 'halls' },
];

// 页面上各区域只数到首领层；总量统计里第五段记在 25。
const totalRegion = (end: number): number => Math.min(end, 25);

// 第三项是小节的锚点，发布以后不改。
const TRAPS = [
  ['ToxicTrap', Terrain.TOXIC_TRAP, TERRAIN_ANCHORS.TOXIC_TRAP],
  ['FireTrap', Terrain.FIRE_TRAP, TERRAIN_ANCHORS.FIRE_TRAP],
  ['ParalyticTrap', Terrain.PARALYTIC_TRAP, TERRAIN_ANCHORS.PARALYTIC_TRAP],
  ['PoisonTrap', Terrain.POISON_TRAP, TERRAIN_ANCHORS.POISON_TRAP],
  ['AlarmTrap', Terrain.ALARM_TRAP, TERRAIN_ANCHORS.ALARM_TRAP],
  ['LightningTrap', Terrain.LIGHTNING_TRAP, TERRAIN_ANCHORS.LIGHTNING_TRAP],
  ['GrippingTrap', Terrain.GRIPPING_TRAP, TERRAIN_ANCHORS.GRIPPING_TRAP],
  ['SummoningTrap', Terrain.SUMMONING_TRAP, TERRAIN_ANCHORS.SUMMONING_TRAP],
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
  const counts = data.shopCounts[`floors.${depth}`]?.fixed ?? {};
  return html`${ctx.heading(ctx.text('sale'))}
    ${table(
      [ctx.text('item'), ctx.text('quantity'), ctx.text('priceHead'), ctx.common('chance')],
      listed
        .toSorted((a, b) => b.chance - a.chance)
        .map((one) => [
          ctx.link(one.item),
          counts[one.item] ?? 1,
          priceCell(data, depth, one.item) ?? range(one.price.min, one.price.max),
          percent(one.chance < 1 ? 1 / choices : 1),
        ]),
    )}
    <p>
      ${ctx.text('saleRandom', {
        ...randomPrices(data, depth, goods, page),
        potions: data.shopCounts[`floors.${depth}`]?.randomPotions ?? 0,
        scrolls: data.shopCounts[`floors.${depth}`]?.randomScrolls ?? 0,
      })}
    </p>`;
}

// 鼠王只在第 5 层。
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

// 任务角色一局只出现一次，在区域开头写它可能在哪几层。
function questPeople(ctx: RenderContext, start: number, end: number): HtmlValue {
  const { npcs } = storedStatistics();
  return QUEST_PEOPLE.map((id) => {
    // 第 21 层的小恶魔是做完任务以后开店的那一个。
    const seen = npcs.filter(
      (one) => one.mob === id && one.depth !== 21 && one.depth >= start && one.depth <= end,
    );
    if (seen.length === 0) {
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

// 一层里的怪物。
function monsters(ctx: RenderContext, floor: LevelsData['floors'][string] | undefined): HtmlValue {
  if (floor === undefined || floor.mobs.length === 0) {
    return false;
  }
  return html`<p>
      ${ctx.text('monsters')}
      ${join(
        floor.mobs.map(({ id, share }) => html`${ctx.link(id)} ${percent(share)}`),
        listSeparator(ctx),
      )}
    </p>
    ${
      floor.variants.length > 0 &&
      html`<p>
        ${ctx.text('variantNames', {
          names: html`${join(
            floor.variants.map((id) => ctx.link(id)),
            listSeparator(ctx),
          )}`,
        })}
      </p>`
    }`;
}

function floorBody(data: Data, ctx: RenderContext, depth: number): Html {
  const floor = data.floors[`floors.${depth}`];
  if (floor === undefined) {
    throw new Error(`没有第 ${depth} 层的数据。`);
  }
  // 第 1 到第 24 层里一定有的东西已经写在页首，这里只剩各层自己的。
  const sure = ctx.shared.found
    .filter((one) => one.depth === depth && pickupChance(one) === 1)
    .filter((one) => one.item === 'items.Torch' || one.item === 'items.Amulet');
  return html`${
    floor.boss !== null && html`<p>${ctx.text('bossFloor', { boss: ctx.link(floor.boss) })}</p>`
  }
  ${[6, 11, 16].includes(depth) && html`<p>${ctx.link('rooms.SHOP', ctx.text('shopFloor'))}</p>`}
  ${
    depth === 21 &&
    html`<p>${ctx.common('shopFloor21')}</p>
      <p>${ctx.text('noSpawn')}</p>`
  }
  ${depth === 26 && html`<p>${ctx.text('lastFloor')}</p>`} ${monsters(ctx, floor)}
  ${
    floor.mobCount !== null &&
    html`<p>${ctx.text('startCount', { count: range(floor.mobCount.min, floor.mobCount.max) })}</p>`
  }
  ${
    sure.length > 0 &&
    html`<p>
      ${ctx.text('always')}
      ${join(
        sure.map((one) => ctx.link(one.item)),
        listSeparator(ctx),
      )}
    </p>`
  }
  ${depth === 5 && ratKing(ctx)}
  ${floor.viewDistance < 8 && html`<p>${ctx.text('view', { cells: floor.viewDistance })}</p>`}
  ${shopTable(data, ctx, depth)}`;
}

const ASSIGNED: readonly EntryId[] = [
  'items.potions.PotionOfStrength',
  'items.scrolls.ScrollOfUpgrade',
  'items.scrolls.ScrollOfEnchantment',
];

// 按规则分配到各层的概率，一个区域一行。
function pickupSection(data: Data, ctx: RenderContext): Html {
  const rows = REGIONS.map((region) => {
    const found = Object.entries(data.assigned)
      .map(([id, values]) => ({ depth: Number(id.slice('floors.'.length)), values }))
      .filter((one) => one.depth >= region.start && one.depth <= region.end);
    return [
      spans(found.map((one) => one.depth)),
      ...ASSIGNED.map((item) => {
        const values = found.map((one) => one.values[item] ?? 0);
        const low = percent(Math.min(...values));
        const high = percent(Math.max(...values));
        return String(low) === String(high) ? low : html`${low}–${high}`;
      }),
    ];
  });
  const { totals } = storedStatistics();
  // 注魔卷轴没有固定的上下限，只写平均数。
  const enchant = 'items.scrolls.ScrollOfEnchantment';
  const totalRows = REGIONS.map((region) => {
    const one = totals.find((t) => t.item === enchant && t.region === totalRegion(region.end));
    const average = one === undefined ? undefined : Math.round(one.average * 10) / 10;
    return [ctx.text(`region.${region.end}`), average === undefined ? '' : range(average, average)];
  });
  const head = (first: Html): HtmlValue[] => [first, ...ASSIGNED.map((item) => ctx.link(item))];
  return html`${ctx.heading(ctx.common('pickupTitle'))}
    <p>${ctx.text('maybe')}</p>
    ${table(head(ctx.text('floorsColumn')), rows)}
    <p>${ctx.text('dewVial', { item: ctx.link('items.DewVial'), floors: ltr('1–3') })}</p>
    <p>${ctx.common('placedTitle')}</p>
    ${table(
      ['', ctx.link('items.scrolls.ScrollOfUpgrade'), ctx.link('items.potions.PotionOfStrength')],
      placedRows(ctx, [data.placed.upgrade, data.placed.strength]),
    )}
    <p>${ctx.common('placedNote')}</p>
    <p>${ctx.text('totalsNote')}</p>
    ${table([ctx.text('regionColumn'), ctx.link(enchant)], totalRows)}`;
}

// 各层都一样的话只在页首说一次。
function floorRules(data: Data, ctx: RenderContext): Html {
  const { runs } = storedStatistics();
  const feelings = data.floors['floors.2']?.feelings ?? [];
  return ctx.rules(
    ctx.text('rulesTitle'),
    html`<p>${ctx.text('food')}</p>
      <p>${ctx.text('startNote')}</p>
      <p>${ctx.text('variant', { chance: percent(data.variantChance) })}</p>
      <p>
        ${ctx.text('feelings', {
          chance: percent(feelings[0]?.chance ?? 0),
          depth: 21,
        })}
        ${join(
          feelings.map((one) => ctx.text(`feeling.${one.feeling}`)),
          listSeparator(ctx),
        )}
      </p>
      <p>${ctx.text('bossExit', { key: ctx.link('items.keys.SkeletonKey') })}</p>
      <p>${ctx.text('torch', { cells: data.torchView })}</p>
      ${runs > 0 && html`<p>${ctx.text('statsNote', { runs })}</p>`}`,
  );
}

function respawnSection(data: Data, ctx: RenderContext): Html {
  const none = DEPTH_LIST.filter((depth) => data.floors[`floors.${depth}`]?.respawns !== true);
  const { day, night, nightEnds } = data.respawn;
  return html`${ctx.heading(ctx.text('respawnTitle'), 'new-monsters')}
    <p>${ctx.text('respawn', { day })}</p>
    <p>${ctx.text('respawnNone', { floors: ltr(spans(none, listSeparator(ctx))) })}</p>
    <p>${ctx.text('night', { hour: nightEnds, night })}</p>
    <p>${ctx.text('respawnAmulet', { amulet: ctx.link('items.Amulet') })}</p>`;
}

function trapDetails(data: Data, ctx: RenderContext, name: (typeof TRAPS)[number][0]): HtmlValue {
  const { traps } = data;
  switch (name) {
    case 'FireTrap':
      return ctx.text(`trap.${name}`, { turns: traps['traps.FireTrap'].turns });
    case 'ParalyticTrap':
      return ctx.text(`trap.${name}`, { turns: traps['traps.ParalyticTrap'].turns });
    case 'LightningTrap': {
      const { share } = traps['traps.LightningTrap'];
      return ctx.text(`trap.${name}`, {
        share: html`${percent(Math.round(share.min * 100) / 100)}–${percent(Math.round(share.max * 100) / 100)}`,
      });
    }
    case 'GrippingTrap':
      return ctx.text(`trap.${name}`, { turns: traps['traps.GrippingTrap'].cripple });
    case 'SummoningTrap': {
      const counts = traps['traps.SummoningTrap'].counts.toSorted((a, b) => a.count - b.count);
      return ctx.text(`trap.${name}`, {
        counts: html`${join(
          counts.map((row) =>
            ctx.text('summonOne', { count: row.count, chance: percent(row.chance) }),
          ),
          listSeparator(ctx),
        )}`,
      });
    }
    case 'ToxicTrap':
    case 'PoisonTrap':
    case 'AlarmTrap':
      return ctx.text(`trap.${name}`);
  }
}

// 随层数变的三种效果并成一张表。
function trapTable(data: Data, ctx: RenderContext): Html {
  const { traps } = data;
  const level = new SewerLevel();
  return table(
    [
      ctx.common('depth'),
      level.tileName(Terrain.TOXIC_TRAP),
      level.tileName(Terrain.POISON_TRAP),
      level.tileName(Terrain.GRIPPING_TRAP),
    ],
    traps['traps.ToxicTrap'].byDepth.map((row, i) => {
      const poison = traps['traps.PoisonTrap'].byDepth[i];
      const gripping = traps['traps.GrippingTrap'].byDepth[i];
      return [
        row.depth,
        range(row.damage.min, row.damage.max),
        poison !== undefined && range(poison.turns.min, poison.turns.max),
        gripping !== undefined && range(gripping.bleeding.min, gripping.bleeding.max),
      ];
    }),
  );
}

function trapSection(data: Data, ctx: RenderContext): Html {
  const level = new SewerLevel();
  const { share } = data.features['features.chasm'];
  const grass = data.features['features.highGrass'];
  const { traps } = storedStatistics();
  return html`<div>
    ${ctx.heading(ctx.text('traps'), 'traps')}
    <p>${ctx.text('trapsIntro')}</p>
    ${TRAPS.map(([name, terrain, anchor]) => {
      const depths = traps.filter((one) => one.trap === name).map((one) => one.depth);
      return html`${ctx.heading(level.tileName(terrain), anchor, 1)}
        <p>${trapDetails(data, ctx, name)}</p>
        ${
          depths.length > 0 &&
          html`<p>${ctx.text('trapFloors', { floors: spans(depths, listSeparator(ctx)) })}</p>`
        }`;
    })}
    <p>${ctx.text('gasNote')}</p>
    ${trapTable(data, ctx)} ${ctx.heading(level.tileName(Terrain.CHASM), TERRAIN_ANCHORS.CHASM, 1)}
    <p>${ctx.text('chasm', { share: html`${percent(share.min)}–${percent(share.max)}` })}</p>
    ${ctx.heading(level.tileName(Terrain.HIGH_GRASS), TERRAIN_ANCHORS.HIGH_GRASS, 1)}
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
  return html`${floorRules(data, ctx)} ${respawnSection(data, ctx)} ${pickupSection(data, ctx)}
  ${REGIONS.map((region) => [
    ctx.heading(ctx.text(`region.${region.end}`), region.anchor),
    questPeople(ctx, region.start, region.end),
    DEPTH_LIST.filter((depth) => depth >= region.start && depth <= region.end).map((depth) =>
      ctx.entry(`floors.${depth}`, floorBody(data, ctx, depth)),
    ),
  ])}
  ${trapSection(data, ctx)}`;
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

// 各种门开法的通用说明在页首，这里只写是哪一种。
function doorLine(ctx: RenderContext, room: RoomStatistics): HtmlValue {
  const door = (name: string): number => shareOf(room.doors, (one) => one.door === name);
  const special: Readonly<Partial<Record<string, () => Html>>> = {
    ALTAR: () => ctx.text('door.ALTAR', { chance: about(door('DOOR') + door('SECRET_DOOR')) }),
    PIT: () => ctx.text('door.PIT', { key: ctx.link('items.keys.IronKey') }),
    SHOP: () => ctx.text('door.PLAIN'),
  };
  const kind = (): Html => {
    if (door('LOCKED_DOOR') > 0.9) {
      return ctx.text('door.LOCKED');
    }
    if (door('BARRICADE') + door('BOOKSHELF') > 0.9) {
      return ctx.text('door.BARRICADE');
    }
    if (door('SECRET_DOOR') > 0.9) {
      return ctx.text('door.HIDDEN');
    }
    return door('SECRET_DOOR') === 0 ? ctx.text('door.OPEN') : ctx.text('door.PLAIN');
  };
  return html`<p>${(special[room.room] ?? kind)()}</p>`;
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
  const containers = RULE_CONTAINERS.includes(room.room)
    ? []
    : room.heaps.filter((one) => one.heap !== 'HEAP' && one.heap !== 'FOR_SALE');
  return html`${contentTable(ctx, room)}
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
      'well-health',
    ],
    [
      JournalFeature.WELL_OF_AWARENESS,
      new WaterOfAwareness(),
      ctx.text('water.awareness', { turns: awareness }),
      'well-awareness',
    ],
    [
      JournalFeature.WELL_OF_TRANSMUTATION,
      new WaterOfTransmutation(),
      ctx.text('water.transmutation', { turns: disguise }),
      'well-transmutation',
    ],
  ] as const;
  return html`${wells.map(
      ([feature, water, effect, anchor]) =>
        html`${ctx.heading(capitalizeShown(JournalFeature.desc(feature)), anchor, 1)}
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
    <p>${ctx.text('altarMark', { mark: ctx.link('actors.blobs.SacrificialFire.Marked') })}</p>
    ${table(
      [ctx.common('depth'), ctx.text('altarNeed')],
      experience.map((row) => [row.depth, row.experience]),
    )}
    <p>${ctx.text('altarReward', { item: ctx.link('items.scrolls.ScrollOfWipeOut') })}</p>
    <p>${ctx.text('altarAfter', { item: ctx.link('items.scrolls.ScrollOfWipeOut') })}</p>`;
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
    ${
      name === 'SHOP' &&
      html`${shopPointer(ctx)}
        <p>${ctx.common('shopFloor21')}</p>`
    }`;
  if (room === undefined) {
    return html`${text}${extra(data, ctx, name)}`;
  }
  return html`${text} ${doorLine(ctx, room)} ${providedLine(ctx, room)} ${floorLines(ctx, room)}
  ${contents(ctx, room)} ${extra(data, ctx, name)}`;
}

function chanceRange(chances: readonly number[]): Html {
  const low = about(Math.min(...chances));
  const high = about(Math.max(...chances));
  return String(low) === String(high) ? low : html`${low}–${high}`;
}

// 多数特殊房间能出现的那些层，只在页首列一次。
function usualFloors(): string {
  const count = new Map<string, number>();
  for (const room of storedStatistics().rooms) {
    const key = room.floors.map((one) => one.depth).join(' ');
    count.set(key, (count.get(key) ?? 0) + 1);
  }
  const [first] = [...count].toSorted((a, b) => b[1] - a[1]);
  return first?.[0] ?? '';
}

// 有的房间在个别几层出现得多得多，那几层另写一句，免得一个很宽的范围什么也没说。
function floorLines(ctx: RenderContext, room: RoomStatistics): HtmlValue {
  const often = room.floors.filter((one) => one.chance > 0.5);
  const rest = room.floors.filter((one) => one.chance <= 0.5);
  const main = rest.length > 0 ? rest : often;
  const floors = (list: RoomStatistics['floors']): string =>
    spans(
      list.map((one) => one.depth),
      listSeparator(ctx),
    );
  const usual = room.floors.map((one) => one.depth).join(' ') === usualFloors();
  return html`<p>
      ${ctx.text(usual && often.length === 0 ? 'floorsUsual' : 'floorsSeen', {
        floors: floors(main),
        chance: chanceRange(main.map((one) => one.chance)),
        game: about(room.perRun),
      })}
    </p>
    ${
      rest.length > 0 &&
      often.length > 0 &&
      html`<p>
        ${ctx.text('floorsMostly', {
          floors: floors(often),
          chance: chanceRange(often.map((one) => one.chance)),
        })}
      </p>`
    }`;
}

function roomRules(data: Data, ctx: RenderContext): Html {
  const { runs, rooms } = storedStatistics();
  const { early, last, later } = data.secretDoor;
  const depths = usualFloors().split(' ').map(Number);
  return ctx.rules(
    ctx.text('rulesTitle'),
    html`<p>${ctx.text('roomsNote')}</p>
      ${rooms.length > 0 && html`<p>${ctx.text('usualFloors', { floors: spans(depths, listSeparator(ctx)) })}</p>`}
      <p>${ctx.text('rule.locked', { key: ctx.link('items.keys.IronKey') })}</p>
      <p>
        ${ctx.text('rule.door', {
          first: 1,
          rising: ltr('2–5'),
          fixed: 6,
          early: percent(early),
          last: percent(last),
          later: percent(later),
          depth: 21,
        })}
      </p>
      <p>${ctx.text('rule.barricade', { item: ctx.link('items.potions.PotionOfLiquidFlame') })}</p>
      <p>${ctx.text('mustHave')}</p>
      ${runs > 0 && html`<p>${ctx.text('statsNote', { runs })}</p>`}`,
  );
}

function roomsPage(data: Data, ctx: RenderContext): Html {
  const ids = Object.keys(ANCHORS).filter((id) => id.startsWith('rooms.'));
  return html`${roomRules(data, ctx)} ${ids.map((id) => ctx.entry(id, roomBody(data, ctx, id)))}`;
}

export function renderLevels(page: string, data: Data, ctx: RenderContext): Html {
  return page === 'floors' ? floorsPage(data, ctx) : roomsPage(data, ctx);
}
