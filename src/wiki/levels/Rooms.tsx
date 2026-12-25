// 房间页的正文。

import type { JSX } from '@solidjs/web';
import { EntryLink, PageLink } from '../components/links';
import { EntryLinks, marksOf, Names } from '../components/List';
import { ltr, percent, span } from '../components/numbers';
import { Entry, Heading, Rules } from '../components/sections';
import { Table } from '../components/Table';
import { ANCHORS } from '../core/anchors';
import { markupOf } from '../core/markup';
import { type PageInfo, usePage } from '../core/page-context';
import type { EntryId } from '../core/types';
import type { LevelsData as Data } from './collect';
import { about, spans } from './parts';
import { RoomExtra } from './RoomExtra';
import { type RoomStatistics, storedStatistics } from './statistics';

function shareOf<T extends { readonly share: number }>(
  list: readonly T[],
  test: (one: T) => boolean,
): number {
  return list.filter(test).reduce((sum, one) => sum + one.share, 0);
}

const LEVEL_PAGES = ['weapons', 'armor', 'potions', 'scrolls', 'wands', 'rings', 'food'] as const;

// 各种门开法的通用说明在页首，这里只写是哪一种。
function doorText(ctx: PageInfo, room: RoomStatistics): JSX.Element {
  const door = (name: string): number => shareOf(room.doors, (one) => one.door === name);
  const special: Readonly<Partial<Record<string, () => JSX.Element>>> = {
    ALTAR: () => ctx.text('door.ALTAR', { chance: about(door('DOOR') + door('SECRET_DOOR')) }),
    PIT: () => ctx.text('door.PIT', { key: <EntryLink id="items.keys.IronKey" /> }),
    SHOP: () => ctx.text('door.PLAIN'),
  };
  const kind = (): JSX.Element => {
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
  return (special[room.room] ?? kind)();
}

// 陷阱房和水池房：同一层一定另外放着过去要用的药水。
const PROVIDED: Readonly<Partial<Record<string, EntryId>>> = {
  TRAPS: 'items.potions.PotionOfLevitation',
  POOL: 'items.potions.PotionOfInvisibility',
};

function ProvidedLine(props: { room: RoomStatistics }) {
  const ctx = usePage();
  const potion = PROVIDED[props.room.room];
  return potion !== undefined && <p>{ctx.text('provided', { item: <EntryLink id={potion} /> })}</p>;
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

function ContentTable(props: { room: RoomStatistics }) {
  const ctx = usePage();
  const { room } = props;
  // 商店的货物在楼层页，花圃的东西写在说明里。
  if (room.room === 'SHOP' || room.room === 'GARDEN') {
    return false;
  }
  const rows = LEVEL_PAGES.flatMap((page) => {
    const kind = room.kinds.find((one) => one.kind === page);
    return kind === undefined
      ? []
      : [[<PageLink page={page}>{ctx.text(`kind.${page}`)}</PageLink>, about(kind.share)]];
  });
  const items = room.items
    .filter((one) => listedItem(room, one.item))
    .map((one) => [<EntryLink id={one.item} />, about(one.share)]);
  return (
    rows.length + items.length > 0 && (
      <>
        <Heading>{ctx.text('contents')}</Heading>
        <Table head={[ctx.text('kindColumn'), ctx.text('inRoom')]} rows={[...rows, ...items]} />
        <p>{ctx.text('piles', { count: span(room.piles) })}</p>
      </>
    )
  );
}

function Inside(props: { room: RoomStatistics }) {
  const ctx = usePage();
  const { room } = props;
  if (room.room === 'SHOP') {
    return (
      <p>
        {ctx.text('shopPeople', {
          keeper: <EntryLink id="actors.mobs.npcs.Shopkeeper" />,
          imp: <EntryLink id="actors.mobs.npcs.Imp" />,
          depth: 21,
        })}
      </p>
    );
  }
  return (
    room.mobs.length > 0 && (
      <p>
        {ctx.text('creatures')} <EntryLinks ids={room.mobs.map((one) => one.mob)} />{' '}
        {room.creatures.max > 1 && ctx.text('count', { count: span(room.creatures) })}
      </p>
    )
  );
}

function Contents(props: { room: RoomStatistics }) {
  const ctx = usePage();
  const { room } = props;
  const containers = RULE_CONTAINERS.includes(room.room)
    ? []
    : room.heaps.filter((one) => one.heap !== 'HEAP' && one.heap !== 'FOR_SALE');
  return (
    <>
      <ContentTable room={room} />
      {containers.length > 0 && (
        <p>
          {ctx.text('containers')}{' '}
          <Names
            items={containers.map((one) => (
              <>
                {ctx.text(`heap.${one.heap}`)} {about(one.share)}
              </>
            ))}
          />
        </p>
      )}
      <Inside room={room} />
    </>
  );
}

function ShopPointer() {
  const ctx = usePage();
  const floors = [6, 11, 16, 21].map((depth) => (
    <EntryLink id={`floors.${depth}`}>{String(depth)}</EntryLink>
  ));
  return <p>{ctx.text('goods', { floors: <Names items={floors} /> })}</p>;
}

function chanceRange(chances: readonly number[]): JSX.Element {
  const low = about(Math.min(...chances));
  const high = about(Math.max(...chances));
  return markupOf(() => low) === markupOf(() => high) ? (
    low
  ) : (
    <>
      {low}–{high}
    </>
  );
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
function FloorLines(props: { room: RoomStatistics }) {
  const ctx = usePage();
  const { room } = props;
  const often = room.floors.filter((one) => one.chance > 0.5);
  const rest = room.floors.filter((one) => one.chance <= 0.5);
  const main = rest.length > 0 ? rest : often;
  const floors = (list: RoomStatistics['floors']): string =>
    spans(
      list.map((one) => one.depth),
      marksOf(ctx.language).comma,
    );
  const usual = room.floors.map((one) => one.depth).join(' ') === usualFloors();
  return (
    <>
      <p>
        {ctx.text(usual && often.length === 0 ? 'floorsUsual' : 'floorsSeen', {
          floors: floors(main),
          chance: chanceRange(main.map((one) => one.chance)),
          game: about(room.perRun),
        })}
      </p>
      {rest.length > 0 && often.length > 0 && (
        <p>
          {ctx.text('floorsMostly', {
            floors: floors(often),
            chance: chanceRange(often.map((one) => one.chance)),
          })}
        </p>
      )}
    </>
  );
}

function RoomBody(props: { data: Data; id: EntryId }) {
  const ctx = usePage();
  const { data, id } = props;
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
    key: <EntryLink id="items.keys.IronKey" />,
    depth: 21,
    honeypot: <EntryLink id="items.Honeypot" />,
    sungrass: <EntryLink id="plants.Sungrass.Seed" />,
    wraith: <EntryLink id="actors.mobs.Wraith" />,
  };
  return (
    <>
      <p>{ctx.text(`room.${name}`, params)}</p>
      {name === 'SHOP' && (
        <>
          <ShopPointer />
          <p>{ctx.common('shopFloor21')}</p>
        </>
      )}
      {room !== undefined && (
        <>
          <p>{doorText(ctx, room)}</p>
          <ProvidedLine room={room} />
          <FloorLines room={room} />
          <Contents room={room} />
        </>
      )}
      <RoomExtra data={data} room={name} />
    </>
  );
}

function RoomRules(props: { data: Data }) {
  const ctx = usePage();
  const { runs, rooms } = storedStatistics();
  const { early, last, later } = props.data.secretDoor;
  const depths = usualFloors().split(' ').map(Number);
  return (
    <Rules title={ctx.text('rulesTitle')}>
      <p>{ctx.text('roomsNote')}</p>
      {rooms.length > 0 && (
        <p>{ctx.text('usualFloors', { floors: spans(depths, marksOf(ctx.language).comma) })}</p>
      )}
      <p>{ctx.text('rule.locked', { key: <EntryLink id="items.keys.IronKey" /> })}</p>
      <p>
        {ctx.text('rule.door', {
          first: 1,
          rising: ltr('2–5'),
          fixed: 6,
          early: percent(early),
          last: percent(last),
          later: percent(later),
          depth: 21,
        })}
      </p>
      <p>
        {ctx.text('rule.barricade', {
          item: <EntryLink id="items.potions.PotionOfLiquidFlame" />,
        })}
      </p>
      <p>{ctx.text('mustHave')}</p>
      {runs > 0 && <p>{ctx.text('statsNote', { runs })}</p>}
    </Rules>
  );
}

export function Rooms(props: { data: Data }) {
  const ids = Object.keys(ANCHORS).filter((id) => id.startsWith('rooms.'));
  return (
    <>
      <RoomRules data={props.data} />
      {ids.map((id) => (
        <Entry id={id}>
          <RoomBody data={props.data} id={id} />
        </Entry>
      ))}
    </>
  );
}
