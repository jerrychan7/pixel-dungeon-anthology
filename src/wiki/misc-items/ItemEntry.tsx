// 一个条目的一节：图和说明、几句话、表格，和怎样得到它。

import { HeroClass } from '@logic/actors/hero/HeroClass';
import type { JSX } from '@solidjs/web';
import { ItemIntro } from '../components/Intro';
import { EntryLink } from '../components/links';
import { EntryLinks, marksOf } from '../components/List';
import { percent, range } from '../components/numbers';
import { Entry as EntrySection } from '../components/sections';
import { Facts, Table } from '../components/Table';
import { itemOf } from '../core/game';
import { must } from '../core/must';
import { plainText } from '../core/markup';
import { type PageInfo, usePage } from '../core/page-context';
import type { collect, Entry } from './collect';
import { EntryTables, Holds } from './EntryTables';
import { draft } from './draft';
import { pickupValue } from './found';
import { isSeed, names, params } from './words';

export type Data = ReturnType<typeof collect>;

/** 条目正文里词条的句子，键是「条目编号末段」。 */
function keyOf(id: string): string {
  return id.replace(/^(items|plants)\./, '').replace(/^(food|bags|keys|quest)\./, '');
}

// 阳春草和地缚根的两个百分数。
function plantNumbers(entry: Entry): Record<string, JSX.Element> {
  const found: Record<string, JSX.Element> = {};
  if (entry.heal !== undefined && !Array.isArray(entry.heal)) {
    found['healPercent'] = percent(entry.heal.healPercent / 100);
    found['every'] = entry.heal.every;
  }
  if (entry.armor !== undefined) {
    found['blockPercent'] = percent(entry.armor.blockPercent / 100);
  }
  if (entry.delay !== undefined && entry.accuracy !== undefined) {
    found['accuracy'] = percent(entry.accuracy - 1);
    found['delay'] = percent(1 - entry.delay);
  }
  if (entry.damage !== undefined && !Array.isArray(entry.damage)) {
    found['damage'] = range(entry.damage.min, entry.damage.max);
  }
  return found;
}

function numbers(entry: Entry): Record<string, JSX.Element> {
  const found: Record<string, JSX.Element> = {};
  for (const [name, value] of Object.entries(entry)) {
    if (typeof value === 'number') {
      found[name] = value;
    }
  }
  if (entry.frostTurns !== undefined) {
    found['frostTurns'] = range(entry.frostTurns.min, entry.frostTurns.max);
  }
  if (entry.quantity !== undefined) {
    found['quantity'] = range(entry.quantity.min, entry.quantity.max);
  }
  if (entry.furyBelow !== undefined) {
    found['furyBelow'] = percent(entry.furyBelow);
  }
  Object.assign(found, plantNumbers(entry));
  for (const name of ['curseDamage', 'inGarden'] as const) {
    const chance = entry[name];
    if (chance !== undefined) {
      found[name] = percent(chance);
    }
  }
  if (entry.reward !== undefined) {
    found['rewardLow'] = entry.reward.min;
    found['rewardHigh'] = entry.reward.max;
  }
  if (entry.classes?.[0] !== undefined) {
    found['turns'] = entry.classes[0].turns;
  }
  return found;
}

/** 说明这一条的几句话。键是条目名，后面接 .1、.2。 */
function Sentences(props: { id: string; entry: Entry }) {
  const ctx = usePage();
  const values = { ...params(), ...numbers(props.entry) };
  return Object.keys(draft)
    .filter((key) => key.startsWith(`${keyOf(props.id)}.`))
    .map((key) => <p>{ctx.text(key, values)}</p>);
}

function ShopTable(props: { rows: Entry['shop'] }) {
  const ctx = usePage();
  return (
    props.rows.length > 0 && (
      <Table
        head={[ctx.common('depth'), ctx.common('shopPrice')]}
        rows={props.rows.map((row) => [row.depth, row.price])}
      />
    )
  );
}

// 掉落来源。概率和条件相同的来源写在一起，条件只说一次。
function DropLine(props: { id: string }) {
  const ctx: PageInfo = usePage();
  const groups = new Map<string, { sources: string[]; tail: JSX.Element }>();
  const [open, close] = marksOf(ctx.language, true).brackets;
  for (const drop of ctx.shared.drops.filter((one) => one.item === props.id)) {
    const condition = drop.condition === null ? null : ctx.textFrom(drop.condition);
    const chance = percent(drop.chance);
    const tail = (
      <>
        {chance}
        {condition !== null && (
          <>
            {open}
            {condition}
            {close}
          </>
        )}
      </>
    );
    const key = JSON.stringify([plainText(chance), drop.condition]);
    const group = groups.get(key) ?? { sources: [], tail };
    if (!group.sources.includes(drop.source)) {
      group.sources.push(drop.source);
    }
    groups.set(key, group);
  }
  const { colon, semicolon } = marksOf(ctx.language, true);
  return (
    groups.size > 0 && (
      <p>
        {ctx.common('droppedBy')}
        {colon}
        {[...groups.values()].map((group, i) => (
          <>
            {i > 0 && semicolon}
            <EntryLinks ids={group.sources} traditional /> {group.tail}
          </>
        ))}
      </p>
    )
  );
}

// 这种种子的价钱、随机出现的比例、每层捡到的概率都和别的种子一样，写在页首。
function Sourcing(props: { id: string; entry: Entry; data: Data }) {
  const ctx = usePage();
  const { id, entry, data } = props;
  const startsWithAll =
    entry.startsWith.length === Object.keys(HeroClass).filter((k) => /^[A-Z]+$/.test(k)).length;
  return (
    <>
      {entry.perFloor !== undefined && (
        <p>{ctx.text('perFloor', { ...names(), chance: percent(entry.perFloor) })}</p>
      )}
      {entry.alchemy !== undefined && (
        <p>
          {ctx.text(id === 'plants.Rotberry.Seed' ? 'alchemyRotberry' : 'alchemy', {
            ...names(),
            potion: <EntryLink id={entry.alchemy.potion} />,
            chance: percent(entry.alchemy.chance),
          })}
        </p>
      )}
      {startsWithAll && <p>{ctx.text('startsWith')}</p>}
      <ShopTable rows={entry.shop} />
      <DropLine id={id} />
      {id === 'items.Dewdrop' && (
        <p>{ctx.text('grassDew', { ...params(), chance: percent(data.grass.dew) })}</p>
      )}
    </>
  );
}

// 紧跟在说明后面的几项数值。种子的价钱和概率写在页首。
function factsOf(ctx: PageInfo, id: string, entry: Entry): [JSX.Element, JSX.Element][] {
  const rows: [JSX.Element, JSX.Element][] = [];
  if (entry.price > 0 && !isSeed(id)) {
    rows.push([ctx.common('price'), entry.price]);
  }
  if (entry.restores !== undefined) {
    rows.push([ctx.text('restores'), ctx.text('points', { points: entry.restores })]);
  }
  if (entry.holds !== undefined) {
    rows.push([ctx.text('slots'), must(entry.size)]);
  }
  // 露珠瓶和护符在哪几层已经写在句子里。
  if (!isSeed(id) && id !== 'items.DewVial' && id !== 'items.Amulet') {
    const found = pickupValue(
      ctx,
      ctx.shared.found.filter((row) => row.item === id),
    );
    if (found !== undefined) {
      rows.push([ctx.common('pickupTitle'), found]);
    }
  }
  return rows;
}

export function ItemEntry(props: { id: string; data: Data }) {
  const ctx = usePage();
  const { id, data } = props;
  const entry = data.entries[id];
  if (entry === undefined) {
    throw new Error(`取数结果里没有 ${id}。`);
  }
  const item = itemOf(id);
  // 金币的说明按数量变，数量是 0 时只讲它的用处。
  if (id === 'items.Gold') {
    item.setQuantity(0);
  }
  const rows = factsOf(ctx, id, entry);
  return (
    <EntrySection id={id}>
      <ItemIntro id={id}>{item.info()}</ItemIntro>
      {rows.length > 0 && <Facts rows={rows} />}
      <Sentences id={id} entry={entry} />
      <Holds entry={entry} />
      <EntryTables entry={entry} />
      <Sourcing id={id} entry={entry} data={data} />
    </EntrySection>
  );
}
