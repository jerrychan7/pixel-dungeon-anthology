// 一件武器或护甲从哪里来，和这一页共用的几句说明。

import { itemChances } from '@content/item-chances';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { capitalizeShown } from '@shared/i18n';
import type { JSX } from '@solidjs/web';
import { EntryLink } from '../components/links';
import { joined, List } from '../components/List';
import { ltr, percent, signed } from '../components/numbers';
import { Heading, Rules } from '../components/sections';
import { ANCHORS } from '../core/anchors';
import { COMMON_NUMBERS } from '../core/draft';
import { pickupChance } from '../core/found';
import { type PageInfo, usePage } from '../core/page-context';
import type { Drop, EntryId } from '../core/types';
import { type Data, TOP_LEVEL } from './parts';

/** 要先完成小恶魔任务才有商店的层。 */
const LAST_SHOP: number = COMMON_NUMBERS.impShopDepth;

const DOT = ' · ';

// 区域和里面会随机放东西的层。首领层和第 21 层不放。区域的名字在楼层分类的词条里。
const REGIONS = [
  { key: 'region.5', floors: [1, 2, 3, 4] },
  { key: 'region.10', floors: [6, 7, 8, 9] },
  { key: 'region.15', floors: [11, 12, 13, 14] },
  { key: 'region.20', floors: [16, 17, 18, 19] },
  { key: 'region.26', floors: [22, 23, 24] },
] as const;

// 一个区域里平均每层捡到它的概率。结果是 0 的区域不列。
function byRegion(ctx: PageInfo, id: EntryId): JSX.Element[] {
  return REGIONS.flatMap(({ key, floors }) => {
    const found = ctx.shared.found.filter(
      ({ item, depth }) => item === id && (floors as readonly number[]).includes(depth),
    );
    const sum = found.reduce(
      (total, floor) => total + (floor.rule ?? Math.max(0, floor.chance - floor.shopChance)),
      0,
    );
    const [first] = found;
    if (first === undefined) {
      return [];
    }
    const chance = pickupChance({
      ...first,
      chance: sum / floors.length,
      shopChance: 0,
      rule: undefined,
    });
    return chance > 0
      ? [
          <>
            {ctx.textFrom({ draft: 'levels', key })} {percent(chance)}
          </>,
        ]
      : [];
  });
}

// 抽样得到的概率只写整数百分比。
function dropChance({ chance, sampled }: Drop): JSX.Element {
  return percent(sampled ? Math.max(1, Math.round(chance * 100)) / 100 : chance);
}

// 哪些职业开局带着它，带几件。
function starts(data: Data, id: EntryId): JSX.Element[] {
  return data.starting.flatMap(({ heroClass, items }) =>
    items
      .filter(({ item }) => item === id)
      .map(({ quantity }) => (
        <>
          {capitalizeShown(HeroClass.title(heroClass))}
          {quantity > 1 && <> {ltr(`×${quantity}`)}</>}
        </>
      )),
  );
}

// 哪几层的商店卖它。
function shops(ctx: PageInfo, data: Data, id: EntryId): JSX.Element[] {
  return data.shops
    .filter(({ item }) => item === id)
    .map((shop) => {
      const words = { depth: shop.depth, price: shop.price };
      const sold =
        shop.outOf === 1
          ? ctx.text('sold', words)
          : ctx.text('soldSometimes', { ...words, chance: percent(1 / shop.outOf) });
      return shop.depth === LAST_SHOP ? ctx.text('seeNotes', { line: sold }) : sold;
    });
}

/** 条目末尾的一节：怎样得到它。没有来路时什么都不写。 */
export function Sources(props: { data: Data; id: EntryId }) {
  const ctx = usePage();
  const { data, id } = props;
  const lines: JSX.Element[] = [];
  // 名称和内容之间的冒号随语言不同。
  const add = (label: JSX.Element, values: readonly JSX.Element[]): void => {
    if (values.length > 0) {
      lines.push(ctx.text('labelled', { label, value: joined(values, DOT) }));
    }
  };
  add(ctx.text('starts'), starts(data, id));
  lines.push(...shops(ctx, data, id));
  add(
    ctx.common('droppedBy'),
    ctx.shared.drops
      .filter(({ item }) => item === id)
      .map((drop) => (
        <>
          <EntryLink id={drop.source} /> {dropChance(drop)}
        </>
      )),
  );
  add(ctx.common('pickupTitle'), byRegion(ctx, id));
  // 没有关卡统计时只说它会随机出现。
  if (ctx.shared.found.length === 0) {
    for (const [pool, key] of [
      [itemChances.WEAPON, 'randomFind'],
      [itemChances.ARMOR, 'randomArmor'],
    ] as const) {
      if (pool.some((entry) => entry.id === id && entry.chance > 0)) {
        lines.push(ctx.text(key));
      }
    }
  }
  return (
    lines.length > 0 && (
      <>
        <Heading>{ctx.text('getTitle')}</Heading>
        <List items={lines} />
      </>
    )
  );
}

// 这一页的东西共有的话只在页首说一次：掉落的条件、随机装备出现在哪些房间、商店的条件。
function SourceNotes(props: { data: Data; ids: readonly EntryId[] }) {
  const ctx = usePage();
  const { data, ids } = props;
  const lines: JSX.Element[] = [];
  if (data.shops.some((shop) => shop.depth === LAST_SHOP && ids.includes(shop.item))) {
    lines.push(ctx.common('shopFloor21', COMMON_NUMBERS));
  }
  const rooms = new Set(
    ctx.shared.found
      .filter((floor) => ids.includes(floor.item) && pickupChance(floor) > 0)
      .flatMap((floor) => floor.rooms.map(({ room }) => `rooms.${room}`))
      .filter((room) => ANCHORS[room] !== undefined),
  );
  if (rooms.size > 0) {
    const links = [...rooms].map((room) => <EntryLink id={room} />);
    lines.push(ctx.text('labelled', { label: ctx.text('rooms'), value: joined(links, DOT) }));
  }
  // 同一个来源、同一个条件只写一次。
  const told = new Set<string>();
  for (const { item, source, condition } of ctx.shared.drops) {
    const key = JSON.stringify([source, condition]);
    if (condition !== null && ids.includes(item) && !told.has(key)) {
      told.add(key);
      lines.push(
        ctx.text('labelled', { label: <EntryLink id={source} />, value: ctx.textFrom(condition) }),
      );
    }
  }
  return <List items={lines} />;
}

/** 页首：几句读表要知道的话直接显示，来路的说明和 children 里的通用规则收起。 */
export function PageTop(props: { data: Data; ids: readonly EntryId[]; children: JSX.Element }) {
  const ctx = usePage();
  return (
    <>
      <p>{ctx.text('beyondTable', { top: signed(TOP_LEVEL) })}</p>
      {ctx.shared.found.length > 0 && <p>{ctx.common('pickupNote', COMMON_NUMBERS)}</p>}
      <Rules title={ctx.text('rulesTitle')}>
        <SourceNotes data={props.data} ids={props.ids} />
        {props.children}
      </Rules>
    </>
  );
}
