// 楼层页的正文。

import { t as contentText } from '@content/i18n';
import type { JSX } from '@solidjs/web';
import { floorSpans } from '../core/floor-spans';
import { EntryLink } from '../components/links';
import { EntryLinks, marksOf, Names } from '../components/List';
import { ltr, percent, percentRange, range, span } from '../components/numbers';
import { Entry, Heading, Rules } from '../components/sections';
import { Facts, Table } from '../components/Table';
import { must } from '../core/must';
import { ANCHORS } from '../core/anchors';
import { pickupChance } from '../core/found';
import { usePage } from '../core/page-context';
import { placedRows } from '../core/quota-table';
import type { EntryId } from '../core/types';
import { DEPTH_LIST, type LevelsData } from './collect';
import { about } from './parts';
import { type Statistics, storedStatistics } from './statistics';
import { TrapSection } from './Traps';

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

// 药剂和卷轴认出前后价钱不同。
function priceCell(data: Data, depth: number, id: EntryId): JSX.Element | undefined {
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
): Record<string, JSX.Element> {
  const of = (kind: string): [JSX.Element, JSX.Element] => {
    const prices = goods
      // 固定出售的几种也可能在随机那几件里再出现，所以一起算。
      .filter((one) => page(one.item) === kind)
      .flatMap((one) => data.shopPrices[`floors.${depth}`]?.[one.item] ?? []);
    const spread = (list: number[]): JSX.Element => range(Math.min(...list), Math.max(...list));
    return [spread(prices.map((one) => one.unknown)), spread(prices.map((one) => one.known))];
  };
  const [potion, potionKnown] = of('potions');
  const [scroll, scrollKnown] = of('scrolls');
  return { potion, potionKnown, scroll, scrollKnown };
}

// 一层商店出售的东西。这一层没有商店时什么都不写。
function ShopTable(props: { data: Data; depth: number }) {
  const ctx = usePage();
  const { data, depth } = props;
  const statistics = storedStatistics();
  const goods = statistics.shops.filter((one) => one.depth === depth);
  const page = (id: EntryId): string => ANCHORS[id]?.[0] ?? '';
  // 每家店都有的，和几选一的装备；随机的药水和卷轴另写一句。
  const listed = goods.filter(
    (one) => one.chance === 1 || !['potions', 'scrolls'].includes(page(one.item)),
  );
  // 几选一的装备，规则里每个备选的机会相同，所以按备选个数算，不用统计出来的比例。
  const choices = listed.filter((one) => one.chance < 1).length;
  const counts = data.shopCounts[`floors.${depth}`]?.fixed ?? {};
  return (
    goods.length > 0 && (
      <>
        <Heading>{ctx.text('sale')}</Heading>
        <Table
          head={[
            ctx.text('item'),
            ctx.text('quantity'),
            ctx.text('priceHead'),
            ctx.common('chance'),
          ]}
          rows={listed
            .toSorted((a, b) => b.chance - a.chance)
            .map((one) => [
              <EntryLink id={one.item} />,
              counts[one.item] ?? 1,
              priceCell(data, depth, one.item) ?? span(one.price),
              percent(one.chance < 1 ? 1 / choices : 1),
            ])}
        />
        <p>
          {ctx.text('saleRandom', {
            ...randomPrices(data, depth, goods, page),
            potions: data.shopCounts[`floors.${depth}`]?.randomPotions ?? 0,
            scrolls: data.shopCounts[`floors.${depth}`]?.randomScrolls ?? 0,
          })}
        </p>
      </>
    )
  );
}

// 鼠王只在第 5 层。
function RatKing() {
  const ctx = usePage();
  const found = storedStatistics().npcs.find((one) => one.mob === 'actors.mobs.npcs.RatKing');
  return (
    found !== undefined && (
      <p>
        {ctx.text('people')} <EntryLink id={found.mob} /> {about(found.chance)}
      </p>
    )
  );
}

const QUEST_PEOPLE: readonly EntryId[] = [
  'actors.mobs.npcs.Ghost',
  'actors.mobs.npcs.Wandmaker',
  'actors.mobs.npcs.Blacksmith',
  'actors.mobs.npcs.Imp',
];

// 任务角色一局只出现一次，在区域开头写它可能在哪几层。
function QuestPeople(props: { start: number; end: number }) {
  const ctx = usePage();
  const { npcs } = storedStatistics();
  return QUEST_PEOPLE.map((id) => {
    // 第 21 层的小恶魔是做完任务以后开店的那一个。
    const seen = npcs.filter(
      (one) =>
        one.mob === id && one.depth !== 21 && one.depth >= props.start && one.depth <= props.end,
    );
    if (seen.length === 0) {
      return false;
    }
    const chance = seen.reduce((sum, one) => sum + one.chance, 0);
    const params = {
      npc: <EntryLink id={id} />,
      floors: ltr(floorSpans(seen.map((one) => one.depth)).join(marksOf(ctx.language).comma)),
    };
    return chance > 0.999 ? (
      <p>{ctx.text('questSure', params)}</p>
    ) : (
      <p>{ctx.text('questMostly', { ...params, chance: about(chance) })}</p>
    );
  });
}

// 一层里的怪物。
function Monsters(props: { floor: LevelsData['floors'][string] }) {
  const ctx = usePage();
  const { floor } = props;
  return (
    floor.mobs.length > 0 && (
      <>
        <p>
          {ctx.text('monsters')}
          {marksOf(ctx.language).colon}
          <Names
            items={floor.mobs.map(({ id, share }) => (
              <>
                <EntryLink id={id} /> {percent(share)}
              </>
            ))}
          />
        </p>
        {floor.variants.length > 0 && (
          <p>{ctx.text('variantNames', { names: <EntryLinks ids={floor.variants} /> })}</p>
        )}
      </>
    )
  );
}

function FloorBody(props: { data: Data; depth: number }) {
  const ctx = usePage();
  const { data, depth } = props;
  const floor = data.floors[`floors.${depth}`];
  if (floor === undefined) {
    throw new Error(`没有第 ${depth} 层的数据。`);
  }
  // 第 1 到第 24 层里一定有的东西已经写在页首，这里只剩各层自己的。
  const sure = ctx.shared.found
    .filter((one) => one.depth === depth && pickupChance(one) === 1)
    .filter((one) => one.item === 'items.Torch' || one.item === 'items.Amulet');
  const facts: [JSX.Element, JSX.Element][] = [];
  if (floor.mobCount !== null) {
    facts.push([ctx.text('startCount'), span(floor.mobCount)]);
  }
  if (floor.viewDistance < 8) {
    facts.push([ctx.text('view'), ctx.text('viewCells', { n: floor.viewDistance })]);
  }
  return (
    <>
      {facts.length > 0 && <Facts rows={facts} />}
      {floor.boss !== null && (
        <p>{ctx.text('bossFloor', { boss: <EntryLink id={floor.boss} /> })}</p>
      )}
      {[6, 11, 16].includes(depth) && (
        <p>
          <EntryLink id="rooms.SHOP">{ctx.text('shopFloor')}</EntryLink>
        </p>
      )}
      {depth === 21 && (
        <>
          <p>{ctx.common('shopFloor21')}</p>
          <p>{ctx.text('noSpawn')}</p>
        </>
      )}
      {depth === 26 && <p>{ctx.text('lastFloor')}</p>}
      <Monsters floor={floor} />
      {sure.length > 0 && (
        <p>
          {ctx.text('always')} <EntryLinks ids={sure.map((one) => one.item)} />
        </p>
      )}
      {depth === 5 && <RatKing />}
      <ShopTable data={data} depth={depth} />
    </>
  );
}

const ASSIGNED: readonly EntryId[] = [
  'items.potions.PotionOfStrength',
  'items.scrolls.ScrollOfUpgrade',
  'items.scrolls.ScrollOfEnchantment',
];

// 按规则分配到各层的概率，一个区域一行。
function PickupSection(props: { data: Data }) {
  const ctx = usePage();
  const { data } = props;
  const rows = REGIONS.map((region) => {
    const found = Object.entries(data.assigned)
      .map(([id, values]) => ({ depth: Number(id.slice('floors.'.length)), values }))
      .filter((one) => one.depth >= region.start && one.depth <= region.end);
    return [
      ltr(floorSpans(found.map((one) => one.depth)).join(marksOf(ctx.language).comma)),
      ...ASSIGNED.map((item) => {
        const values = found.map((one) => one.values[item] ?? 0);
        return percentRange(Math.min(...values), Math.max(...values));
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
  const head = (first: JSX.Element): JSX.Element[] => [
    first,
    ...ASSIGNED.map((item) => <EntryLink id={item} />),
  ];
  return (
    <>
      <Heading>{ctx.common('pickupTitle')}</Heading>
      <p>{ctx.text('maybe')}</p>
      <Table head={head(ctx.text('floorsColumn'))} rows={rows} />
      <p>{ctx.text('dewVial', { item: <EntryLink id="items.DewVial" />, floors: ltr('1–3') })}</p>
      <p>{ctx.common('placedTitle')}</p>
      <Table
        head={[
          '',
          <EntryLink id="items.scrolls.ScrollOfUpgrade" />,
          <EntryLink id="items.potions.PotionOfStrength" />,
        ]}
        rows={placedRows(ctx, [data.placed.upgrade, data.placed.strength])}
      />
      <p>{ctx.common('placedNote')}</p>
      <p>{ctx.text('totalsNote')}</p>
      <Table head={[ctx.text('regionColumn'), <EntryLink id={enchant} />]} rows={totalRows} />
    </>
  );
}

// 各层都一样的话只在页首说一次。
function FloorRules(props: { data: Data }) {
  const ctx = usePage();
  const { data } = props;
  const { runs } = storedStatistics();
  const feelings = data.floors['floors.2']?.feelings ?? [];
  return (
    <Rules title={ctx.text('rulesTitle')}>
      <p>{ctx.text('food')}</p>
      <p>{ctx.text('startNote')}</p>
      <p>{ctx.text('variant', { chance: percent(data.variantChance) })}</p>
      <p>
        {ctx.text('feelings', {
          chance: percent(must(feelings[0]).chance),
          depth: 21,
        })}
        {marksOf(ctx.language).space}
        <Names items={feelings.map((one) => ctx.text(`feeling.${one.feeling}`))} />
      </p>
      <p>{ctx.text('bossExit', { key: <EntryLink id="items.keys.SkeletonKey" /> })}</p>
      <p>
        {ctx.text('usualView', {
          challenge: contentText('Challenges.darkness'),
          cells: Math.max(...Object.values(data.floors).map((floor) => floor.viewDistance)),
        })}
      </p>
      <p>{ctx.text('torch', { cells: data.torchView })}</p>
      {runs > 0 && <p>{ctx.text('statsNote', { runs })}</p>}
    </Rules>
  );
}

function RespawnSection(props: { data: Data }) {
  const ctx = usePage();
  const { data } = props;
  const none = DEPTH_LIST.filter((depth) => data.floors[`floors.${depth}`]?.respawns !== true);
  const { day, night, nightEnds } = data.respawn;
  return (
    <>
      <Heading anchor="new-monsters">{ctx.text('respawnTitle')}</Heading>
      <p>{ctx.text('respawn', { day })}</p>
      <p>
        {ctx.text('respawnNone', {
          floors: ltr(floorSpans(none).join(marksOf(ctx.language).comma)),
        })}
      </p>
      <p>{ctx.text('night', { hour: nightEnds, night })}</p>
      <p>{ctx.text('respawnAmulet', { amulet: <EntryLink id="items.Amulet" /> })}</p>
    </>
  );
}

export function Floors(props: { data: Data }) {
  const ctx = usePage();
  const { data } = props;
  return (
    <>
      <FloorRules data={data} />
      <RespawnSection data={data} />
      <PickupSection data={data} />
      {REGIONS.map((region) => (
        <>
          <Heading anchor={region.anchor}>{ctx.text(`region.${region.end}`)}</Heading>
          <QuestPeople start={region.start} end={region.end} />
          {DEPTH_LIST.filter((depth) => depth >= region.start && depth <= region.end).map(
            (depth) => (
              <Entry id={`floors.${depth}`}>
                <FloorBody data={data} depth={depth} />
              </Entry>
            ),
          )}
        </>
      ))}
      <TrapSection data={data} />
    </>
  );
}
