// 一个条目的一节：图和说明、几句话、表格，和怎样得到它。

import { Challenges } from '@content/Challenges';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { t as levelText } from '@logic/levels/i18n';
import { capitalizeShown } from '@shared/i18n';
import type { JSX } from '@solidjs/web';
import { ItemIntro } from '../components/Intro';
import { EntryLink } from '../components/links';
import { EntryLinks, marksOf } from '../components/List';
import { percent, range } from '../components/numbers';
import { Entry as Section } from '../components/sections';
import { Table } from '../components/Table';
import { itemOf } from '../core/game';
import { markupOf } from '../core/markup';
import { type PageInfo, usePage } from '../core/page-context';
import type { collect, Entry } from './collect';
import { EntryTables, Holds } from './EntryTables';
import { PickupLine } from './found';

export type Data = ReturnType<typeof collect>;

export const isSeed = (id: string): boolean => id.startsWith('plants.');

/** 条目正文里草稿的句子，键是「条目编号末段」。 */
function keyOf(id: string): string {
  return id.replace(/^(items|plants)\./, '').replace(/^(food|bags|keys|quest)\./, '');
}

// 草稿里带链接的句子用的占位符。
const LINKS: Readonly<Record<string, string>> = {
  ghost: 'actors.mobs.npcs.Ghost',
  wandmaker: 'actors.mobs.npcs.Wandmaker',
  blacksmith: 'actors.mobs.npcs.Blacksmith',
  imp: 'actors.mobs.npcs.Imp',
  bee: 'actors.mobs.npcs.Bee',
  fetidRat: 'actors.mobs.FetidRat',
  bat: 'actors.mobs.Bat',
  golem: 'actors.mobs.Golem',
  monk: 'actors.mobs.Monk',
  tengu: 'actors.mobs.Tengu',
  king: 'actors.mobs.King',
  vault: 'rooms.VAULT',
  library: 'rooms.LIBRARY',
  laboratory: 'rooms.LABORATORY',
  crypt: 'rooms.CRYPT',
  treasury: 'rooms.TREASURY',
  statue: 'rooms.STATUE',
  armory: 'rooms.ARMORY',
  pit: 'rooms.PIT',
  garden: 'rooms.GARDEN',
  lastFloor: 'floors.26',
  pickaxe: 'items.quest.Pickaxe',
  meat: 'items.food.MysteryMeat',
  grilled: 'items.food.ChargrilledMeat',
  carpaccio: 'items.food.FrozenCarpaccio',
  vial: 'items.DewVial',
  dewdrop: 'items.Dewdrop',
  burning: 'actors.buffs.Burning',
  frost: 'actors.buffs.Frost',
  poisoned: 'actors.buffs.Poison',
  vertigo: 'actors.buffs.Vertigo',
  roots: 'actors.buffs.Roots',
  barkskin: 'actors.buffs.Barkskin',
  invisibility: 'actors.buffs.Invisibility',
  herbal: 'plants.Sungrass.Health',
  herbalArmor: 'plants.Earthroot.Armor',
  light: 'actors.buffs.Light',
  paralysis: 'actors.buffs.Paralysis',
  rat: 'actors.mobs.Rat',
  gnoll: 'actors.mobs.Gnoll',
  crab: 'actors.mobs.Crab',
  wraith: 'actors.mobs.Wraith',
  shopkeeper: 'actors.mobs.npcs.Shopkeeper',
  keyring: 'items.bags.Keyring',
  ankh: 'items.Ankh',
  rotberry: 'plants.Rotberry.Seed',
  ring: 'items.rings.RingOfHerbalism',
  firstFloor: 'floors.1',
  vialFloor: 'floors.3',
  floor5: 'floors.5',
  floor10: 'floors.10',
  floor15: 'floors.15',
  floor20: 'floors.20',
  floor21: 'floors.21',
  floor25: 'floors.25',
};

// 从游戏词条取的名字，跟着当前语言变。
export function names(): Record<string, string> {
  const challenge = (mask: number): string => {
    const name = Challenges.NAMES[Challenges.MASKS.indexOf(mask)];
    if (name === undefined) {
      throw new Error(`没有挑战 ${mask}。`);
    }
    return name;
  };
  return {
    warrior: capitalizeShown(HeroClass.title('WARRIOR')),
    mage: capitalizeShown(HeroClass.title('MAGE')),
    rogue: capitalizeShown(HeroClass.title('ROGUE')),
    warden: capitalizeShown(HeroSubClass.title('WARDEN')),
    berserker: capitalizeShown(HeroSubClass.title('BERSERKER')),
    noFood: challenge(Challenges.NO_FOOD),
    noHerbalism: challenge(Challenges.NO_HERBALISM),
    noScrolls: challenge(Challenges.NO_SCROLLS),
    pot: levelText('Level.alchemyName'),
    grass: levelText('Level.highGrassName'),
  };
}

export function params(): Record<string, JSX.Element> {
  return {
    ...names(),
    ...Object.fromEntries(
      Object.entries(LINKS).map(([name, target]) => [name, <EntryLink id={target} />]),
    ),
  };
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
function Sentences(props: { id: string; entry: Entry; keys: readonly string[] }) {
  const ctx = usePage();
  const values = { ...params(), ...numbers(props.entry) };
  return props.keys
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
    const tail = (
      <>
        {percent(drop.chance)}
        {condition !== null && (
          <>
            {open}
            {condition}
            {close}
          </>
        )}
      </>
    );
    // 显示出来一样的才算同一组。
    const key = markupOf(() => tail);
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
  const { colon } = marksOf(ctx.language, true);
  const startsWithAll =
    entry.startsWith.length === Object.keys(HeroClass).filter((k) => /^[A-Z]+$/.test(k)).length;
  // 露珠瓶和护符在哪几层已经写在句子里；种子的写在页首。
  const showsPickup = !isSeed(id) && id !== 'items.DewVial' && id !== 'items.Amulet';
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
      {entry.price > 0 && !isSeed(id) && (
        <p>
          {ctx.common('price')}
          {colon}
          {entry.price}
        </p>
      )}
      <ShopTable rows={entry.shop} />
      <DropLine id={id} />
      {showsPickup && <PickupLine rows={ctx.shared.found.filter((row) => row.item === id)} />}
      {id === 'items.Dewdrop' && (
        <p>{ctx.text('grassDew', { ...params(), chance: percent(data.grass.dew) })}</p>
      )}
    </>
  );
}

export function ItemEntry(props: { id: string; data: Data; keys: readonly string[] }) {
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
  return (
    <Section id={id}>
      <ItemIntro id={id}>{item.info()}</ItemIntro>
      {entry.restores !== undefined && <p>{ctx.text('restores', { n: entry.restores })}</p>}
      <Sentences id={id} entry={entry} keys={props.keys} />
      <Holds entry={entry} />
      <EntryTables entry={entry} />
      <Sourcing id={id} entry={entry} data={data} />
    </Section>
  );
}
