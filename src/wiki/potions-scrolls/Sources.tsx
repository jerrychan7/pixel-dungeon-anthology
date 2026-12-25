// 药水页和卷轴页都用的几块：页首的外观列表、价钱、从哪里来。

import { potionLooks, scrollLooks } from '@content/item-looks';
import { t as gameText } from '@logic/i18n';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { t as potionText } from '@logic/items/potions/i18n';
import { t as scrollText } from '@logic/items/scrolls/i18n';
import { EntryLink } from '../components/links';
import { List, Names } from '../components/List';
import { percent, range } from '../components/numbers';
import { Heading } from '../components/sections';
import { Sprite } from '../components/Sprite';
import { Table } from '../components/Table';
import { pickupChance } from '../core/found';
import { usePage } from '../core/page-context';
import { itemSprite } from '../core/png';
import { placedRows } from '../core/quota-table';
import type { EntryId } from '../core/types';
import type { collect } from './collect';
import { SHOP_DEPTHS } from './potions';
import { type ScrollData, WIPE_OUT } from './scrolls';
import { type Quota, REGIONS } from './supply';

export type Data = ReturnType<typeof collect>;

export const P = 'items.potions.PotionOf';
export const S = 'items.scrolls.ScrollOf';

// 井和炼金釜没有条目，名字取冒险笔记里的词条。
export const transmutationWell = () => gameText('Journal.wellOfTransmutation');
export const alchemyPot = () => gameText('Journal.alchemy');

/** 这一局里会随机分到的全部外观。 */
export function Looks(props: { page: 'potions' | 'scrolls' }) {
  const ctx = usePage();
  const entries =
    props.page === 'potions'
      ? potionLooks.map(({ label, image }) => ({
          image,
          name: potionText('Potion.unknownName', { color: potionText(`Potion.colors.${label}`) }),
        }))
      : scrollLooks.map(({ label, image }) => ({
          image,
          name: scrollText('Scroll.unknownName', { rune: label }),
        }));
  return (
    <>
      <Heading>{ctx.text(props.page === 'potions' ? 'potionLooks' : 'scrollLooks')}</Heading>
      <List
        items={entries.map(({ image, name }) => (
          <>
            <Sprite of={itemSprite(image)} name={name} /> {name}
          </>
        ))}
      />
    </>
  );
}

export function PriceLine(props: {
  price: { readonly sell: number; readonly shop: ScrollData['shop'] };
}) {
  const ctx = usePage();
  const { price } = props;
  if (price.shop.length === 0) {
    return <p>{ctx.text('pricesUnsold', { sell: price.sell })}</p>;
  }
  return (
    <p>
      {ctx.text('prices', {
        sell: price.sell,
        floors: price.shop.map(({ depth }) => depth).join(' / '),
        prices: price.shop.map((one) => one.price).join(' / '),
      })}
    </p>
  );
}

/** 区域里真正会放下专门安排物品的层。 */
function placedFloors(data: Data, from: number, to: number): [number, number] {
  const floors = Array.from({ length: to - from + 1 }, (_, i) => from + i).filter(
    (depth) => !data.floors.discarding.includes(depth),
  );
  return [Math.min(...floors), Math.max(...floors)];
}

function QuotaBlock(props: { data: Data; kind: Quota }) {
  const ctx = usePage();
  const { data, kind } = props;
  // 有固定上限的两种写累计数：各区域的范围分开列会被读者直接相加，加出实际拿不到的总数。
  if (kind !== 'enchantment') {
    return (
      <>
        <p>{ctx.common('placedTitle')}</p>
        <Table head={['', ctx.text('count')]} rows={placedRows(ctx, [data.placed[kind]])} />
        <p>{ctx.common('placedNote')}</p>
      </>
    );
  }
  return (
    <>
      <p>{ctx.text('quota')}</p>
      <Table
        head={[ctx.text('region'), ctx.text('count'), ctx.text('average'), ctx.text('noneChance')]}
        rows={data.quotas[kind].map((row) => [
          range(...placedFloors(data, row.from, row.to)),
          range(row.min, row.max),
          row.mean,
          percent(row.none),
        ])}
      />
    </>
  );
}

/** 专门安排的东西放在某一层的概率，按规则算。相邻区域数值相同的并成一行。 */
function QuotaFloors(props: { data: Data; id: EntryId; kind: Quota }) {
  const ctx = usePage();
  const { data, id, kind } = props;
  // 不随机生成的东西，丢掉那一份的层上一个也没有。
  const never = (data.potions[id] ?? data.scrolls[id])?.chance === 0 ? data.floors.discarding : [];
  const rows: { from: number; to: number; min: number; max: number }[] = [];
  for (const {
    from,
    to,
    floorChance: { min, max },
  } of data.quotas[kind]) {
    const [first, last] = placedFloors(data, from, to);
    const previous = rows.at(-1);
    if (previous !== undefined && previous.min === min && previous.max === max) {
      previous.to = last;
    } else {
      rows.push({ from: first, to: last, min, max });
    }
  }
  return (
    <>
      <p>{ctx.text('quotaFloorTitle')}</p>
      <Table
        head={[ctx.text('region'), ctx.common('chance')]}
        rows={rows.map(({ from, to, min, max }) => [
          // 并起来的一行里可能夹着丢掉物品的层，下面另外写明。
          range(from, to),
          min === max ? (
            percent(min)
          ) : (
            <>
              {percent(min)}–{percent(max)}
            </>
          ),
        ])}
      />
      {never.map((depth) => (
        <p>{ctx.text('foundNone', { depth })}</p>
      ))}
    </>
  );
}

/** 常有实验室的层：原版 RegularLevel 在层数除以 5 余 2 时优先放实验室。 */
const hasLaboratory = (depth: number) => depth % 5 === 2;
export const LAB_FLOORS = REGIONS.flatMap(([from, to]) =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i).filter(hasLaboratory),
);

/** 普通楼层（不算首领层和有商店的层）捡到的概率，取整数百分比。 */
function Found(props: { data: Data; id: EntryId }) {
  const ctx = usePage();
  const { data, id } = props;
  const kind = QUOTAS[id];
  if (kind !== undefined) {
    return <QuotaFloors data={data} id={id} kind={kind} />;
  }
  const floors = REGIONS.flatMap(([from, to]) =>
    Array.from({ length: to - from + 1 }, (_, i) => from + i),
  ).filter((depth) => !SHOP_DEPTHS.includes(depth));
  const mean = (depths: readonly number[]): number => {
    const sum = depths.reduce((total, depth) => {
      const one = ctx.shared.found.find((found) => found.item === id && found.depth === depth);
      return total + (one === undefined ? 0 : pickupChance(one));
    }, 0);
    return Math.round((sum / depths.length) * 100) / 100;
  };
  const all = mean(floors);
  if (all === 0) {
    return false;
  }
  const lab = mean(floors.filter(hasLaboratory));
  const other = mean(floors.filter((depth) => !hasLaboratory(depth)));
  // 抽样误差约 3 个百分点：差得够多才分开写。
  const split = lab - other >= 0.03 && lab >= other * 1.3;
  return (
    <>
      <Heading>{ctx.common('pickupTitle')}</Heading>
      <p>
        {split
          ? ctx.text('foundSplit', { lab: percent(lab), other: percent(other) })
          : ctx.text('foundEven', { chance: percent(all) })}
      </p>
    </>
  );
}

function Drops(props: { id: EntryId }) {
  const ctx = usePage();
  const found = ctx.shared.drops.filter((drop) => drop.item === props.id);
  return (
    found.length > 0 && (
      <>
        <p>{ctx.common('droppedBy')}</p>
        <List
          items={found.map((drop) => (
            <>
              <EntryLink id={drop.source} /> {percent(drop.chance)}{' '}
              {drop.condition !== null && ctx.textFrom(drop.condition)}
            </>
          ))}
        />
      </>
    )
  );
}

const ROOMS: Readonly<Record<string, EntryId>> = {
  [`${P}LiquidFlame`]: 'rooms.STORAGE',
  [`${P}Invisibility`]: 'rooms.POOL',
  [`${P}Levitation`]: 'rooms.TRAPS',
};

const QUOTAS: Readonly<Record<string, Quota>> = {
  [`${P}Strength`]: 'strength',
  [`${S}Upgrade`]: 'upgrade',
  [`${S}Enchantment`]: 'enchantment',
};

const FROM_WELL: Readonly<Record<string, EntryId>> = {
  [`${P}Might`]: `${P}Strength`,
  [`${S}Upgrade`]: `${S}Enchantment`,
  [`${S}Enchantment`]: `${S}Upgrade`,
};

/** 条目里“从哪里来”的一节。 */
export function Sources(props: { data: Data; id: EntryId }) {
  const ctx = usePage();
  const { data, id } = props;
  const isPotion = id.startsWith('items.potions.');
  const chance = (isPotion ? data.potions[id] : data.scrolls[id])?.chance ?? 0;
  const shop = [...data.shop.potions.each, ...data.shop.scrolls.each].find((one) => one.id === id);
  const room = ROOMS[id];
  const quota = QUOTAS[id];
  const from = FROM_WELL[id];
  const known = data.startKnown[id];
  return (
    <>
      <Heading>{ctx.text('where')}</Heading>
      <p>
        {chance > 0
          ? ctx.text(isPotion ? 'randomChance' : 'randomScrollChance', { chance: percent(chance) })
          : ctx.text('notRandom')}
      </p>
      {quota !== undefined && <QuotaBlock data={data} kind={quota} />}
      {shop !== undefined && shop.count > 0 && <p>{ctx.text('inShop', { n: shop.count })}</p>}
      {room !== undefined && <p>{ctx.text('inRoom', { room: <EntryLink id={room} /> })}</p>}
      {data.alchemy.bySeed
        .filter((one) => one.potion === id && one.seed !== data.alchemy.single.seed)
        .map((one) => (
          <p>
            {ctx.text('brew', {
              pot: alchemyPot(),
              n: data.alchemy.seeds,
              chance: percent(one.chance),
              seed: <EntryLink id={one.seed} />,
            })}
          </p>
        ))}
      {id === `${P}Strength` && (
        <p>
          {ctx.text('brewOne', {
            pot: alchemyPot(),
            others: data.alchemy.seeds - 1,
            chance: percent(data.alchemy.single.chance),
            seed: <EntryLink id={data.alchemy.single.seed} />,
          })}
        </p>
      )}
      {id === `${P}Strength` && (
        <p>
          {ctx.text('brewQuest', {
            seed: <EntryLink id={data.alchemy.single.seed} />,
            wandmaker: <EntryLink id="actors.mobs.npcs.Wandmaker" />,
          })}
        </p>
      )}
      {from !== undefined && (
        <p>{ctx.text('fromWell', { well: transmutationWell(), from: <EntryLink id={from} /> })}</p>
      )}
      {id === WIPE_OUT && <p>{ctx.text('fromAltar', { room: <EntryLink id="rooms.ALTAR" /> })}</p>}
      <Drops id={id} />
      <Found data={data} id={id} />
      {known !== undefined && (
        <p>
          {ctx.text('startKnown', {
            classes: (
              <Names
                items={HeroClass.values.filter((one) => known.includes(one)).map(HeroClass.title)}
              />
            ),
          })}
        </p>
      )}
    </>
  );
}
