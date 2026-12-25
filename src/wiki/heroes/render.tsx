// 英雄页的正文。

import { HeroClass } from '@logic/actors/hero/HeroClass';
import type { JSX } from '@solidjs/web';
import { EntryLink, PageLink } from '../components/links';
import { List } from '../components/List';
import { percent } from '../components/numbers';
import { Heading } from '../components/sections';
import { Table } from '../components/Table';
import { itemOf } from '../core/game';
import { must } from '../core/must';
import { usePage } from '../core/page-context';
import type { EntryId } from '../core/types';
import { ClassSection } from './ClassSection';
import type { DraftKey } from './draft';
import { anchorOfName, classTitle, classWord, type Data } from './parts';

type Start = Data['classes'][number];

// 两样人人都带的东西写在表外面。
const SHARED_ITEMS = new Set(['items.food.Food', 'items.bags.Keyring']);

// 一张表放两个职业，窄屏上不用横向滚动。
const PAIRS: readonly (readonly HeroClass[])[] = [
  ['WARRIOR', 'MAGE'],
  ['ROGUE', 'HUNTRESS'],
];

// 开局背包里的东西，一样一项。
function Carried(props: { start: Start }) {
  const ctx = usePage();
  const { start } = props;
  const quantity = (item: EntryId, n: number): JSX.Element =>
    n > 1 ? ctx.text('quantity', { item: <EntryLink id={item} />, n }) : <EntryLink id={item} />;
  return (
    <Lines
      values={[
        ...(start.ring === null
          ? []
          : [
              <>
                <EntryLink id={start.ring.item} /> <bdi>+{start.ring.level}</bdi>
              </>,
            ]),
        ...start.carried
          .filter(({ item }) => !SHARED_ITEMS.has(item))
          .map(({ item, quantity: n }) => quantity(item, n)),
      ]}
    />
  );
}

// 表的一格里一项一行。
function Lines(props: { values: readonly JSX.Element[] }) {
  return props.values.map((value) => <div>{value}</div>);
}

// 几个职业开局时的对照表。
function StartTable(props: { data: Data; classes: readonly HeroClass[] }) {
  const ctx = usePage();
  const boss = <EntryLink id="actors.mobs.DM300" />;
  const starts = props.data.classes.filter(({ heroClass }) => props.classes.includes(heroClass));
  const row = (key: DraftKey, cell: (start: Start) => JSX.Element): JSX.Element[] => [
    ctx.text(key),
    ...starts.map(cell),
  ];
  return (
    <Table
      head={[
        ctx.text('classColumn'),
        ...starts.map(({ heroClass }) => (
          <PageLink page="heroes" anchor={anchorOfName(heroClass)}>
            {classTitle(heroClass)}
          </PageLink>
        )),
      ]}
      rows={[
        row('health', (start) => start.health),
        row('strength', (start) => start.strength),
        row('weapon', (start) => <EntryLink id={start.weapon} />),
        row('carried', (start) => <Carried start={start} />),
        row('quickslot', (start) => <EntryLink id={start.quickslot} />),
        row('known', (start) =>
          start.known.length === 0 ? (
            ctx.text('none')
          ) : (
            <Lines
              values={start.known.map((id) => (
                <EntryLink id={id} />
              ))}
            />
          ),
        ),
        row('unlock', (start) =>
          start.heroClass === HeroClass.HUNTRESS
            ? ctx.text('unlockShort', { boss })
            : ctx.text('always'),
        ),
      ]}
    />
  );
}

function Comparison(props: { data: Data }) {
  const ctx = usePage();
  return (
    <>
      <Heading anchor="compare">{ctx.text('compare')}</Heading>
      {PAIRS.map((classes) => (
        <StartTable data={props.data} classes={classes} />
      ))}
      <p>
        {ctx.text('common', {
          armor: <EntryLink id={must(props.data.classes[0]).armor} />,
          food: <EntryLink id="items.food.Food" />,
          keyring: <EntryLink id="items.bags.Keyring" />,
        })}
      </p>
    </>
  );
}

// 专精从哪里得到。
function Tome(props: { data: Data }) {
  const ctx = usePage();
  const { data } = props;
  const tome = { turns: data.tome.turns, tengu: <EntryLink id="actors.mobs.Tengu" /> };
  return (
    <>
      <Heading anchor="subclasses">{ctx.text('subclassTitle')}</Heading>
      <p>
        {ctx.text('tomeWhere', {
          ...tome,
          tome: <EntryLink id="items.TomeOfMastery" />,
          depth: data.tome.depth,
        })}
      </p>
      <p>{ctx.text('tomeRead', tome)}</p>
      <p>{ctx.text('tomeBadge')}</p>
      <p>{ctx.text('tomeStart', tome)}</p>
    </>
  );
}

// 四种职业护甲都一样的规则，整页只说一次。
function ArmorRules(props: { data: Data }) {
  const ctx = usePage();
  const { data } = props;
  return (
    <>
      <Heading depth={1}>{ctx.text('armorShared')}</Heading>
      <List
        items={[
          ctx.text('armorKit', {
            kit: <EntryLink id="items.ArmorKit" />,
            king: <EntryLink id="actors.mobs.King" />,
            depth: data.kingDepth,
          }),
          ctx.text('healthCost', { minimum: must(data.armor[0]).minimum }),
          ctx.text('classWorn'),
          ctx.text('classNpc', { shopkeeper: <EntryLink id="actors.mobs.npcs.Shopkeeper" /> }),
        ]}
      />
    </>
  );
}

// 四个职业都一样的规则。
function AllHeroes(props: { data: Data }) {
  const ctx = usePage();
  const { data } = props;
  const { searching, regeneration, awareness } = data;
  const potion = 'items.potions.PotionOfStrength';
  return (
    <>
      <Heading anchor="all-heroes">{ctx.text('allTitle')}</Heading>
      <List
        items={[
          ctx.text('growth', {
            levels: (
              <PageLink page="mechanics/levelling" anchor="hero-levels">
                {ctx.text('levelsSection')}
              </PageLink>
            ),
          }),
          ctx.text('cap', {
            limit: data.expLimit,
            experience: <EntryLink id={data.experiencePotion} />,
          }),
          ctx.text('searching', {
            distance: searching.distance,
            turns: searching.turns,
            long: searching.long,
            first: 1,
            last: awareness.other.last,
            low: percent(searching.other.low),
            high: percent(searching.other.high),
            rogue: classWord(HeroClass.ROGUE),
            rogueLow: percent(searching.rogue.low),
            rogueHigh: percent(searching.rogue.high),
            ring: <EntryLink id="items.rings.RingOfDetection" />,
            noticing: (
              <PageLink page="mechanics/levelling" anchor="noticing">
                {ctx.text('noticingSection')}
              </PageLink>
            ),
          }),
          ctx.text('regeneration', {
            ...regeneration,
            regen: <PageLink page="mechanics/hunger" anchor="regeneration" />,
          }),
          ctx.text('strengthLinks', {
            potion: <EntryLink id={potion}>{itemOf(potion).name()}</EntryLink>,
            short: (
              <PageLink page="mechanics/combat" anchor="low-strength">
                {ctx.text('lowStrength')}
              </PageLink>
            ),
            damage: (
              <PageLink page="mechanics/combat" anchor="damage">
                {ctx.text('spareStrength')}
              </PageLink>
            ),
          }),
        ]}
      />
      <ArmorRules data={data} />
    </>
  );
}

export function Heroes(props: { data: Data }) {
  return (
    <>
      <Comparison data={props.data} />
      <Tome data={props.data} />
      {props.data.classes.map(({ heroClass }) => (
        <ClassSection data={props.data} heroClass={heroClass} />
      ))}
      <AllHeroes data={props.data} />
    </>
  );
}
