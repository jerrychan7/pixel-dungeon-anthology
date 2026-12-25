// 附魔和刻印页。

import type { JSX } from '@solidjs/web';
import { EntryLink, PageLink } from '../components/links';
import { EntryLinks } from '../components/List';
import { ltr, percent } from '../components/numbers';
import { Entry, Heading, Rules } from '../components/sections';
import { Facts, Table } from '../components/Table';
import { must } from '../core/must';
import type { CommonKey } from '../core/draft';
import { type PageInfo, usePage } from '../core/page-context';
import type { BuffSource, EntryId } from '../core/types';
import { glyphBodies, glyphFacts } from './ArmorGlyphs';
import type { draft } from './draft';
import { type Data, levelLabel } from './parts';
import type { Glow } from './shared';
import { enchantmentBodies } from './WeaponEnchantments';

type EnchantmentKey = keyof Data['enchantments'];
type GlyphKey = keyof Data['glyphs'];
type Head = Data['glyphs']['items.armor.glyphs.AutoRepair'];
type Key = keyof typeof draft;

const COLORS: Readonly<Record<string, Key>> = {
  ff4400: 'orange',
  '4400aa': 'indigo',
  '000000': 'black',
  ccaa44: 'gold',
  '660022': 'darkRed',
  '0044ff': 'blue',
  '222222': 'darkGrey',
  '00ff00': 'brightGreen',
  cc8888: 'dustyPink',
  ffffff: 'white',
  ff4488: 'pink',
  '0000ff': 'deepBlue',
  ccaa88: 'beige',
  '66ccee': 'skyBlue',
  cc0000: 'red',
  '22cc44': 'green',
  '8844cc': 'purple',
  '66aaff': 'lightBlue',
  '448822': 'darkGreen',
};

function keys<K extends string>(record: Readonly<Record<K, unknown>>): K[] {
  // 对象的键就是上面类型里的编号。
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  return Object.keys(record) as K[];
}

function glow(ctx: PageInfo, { color, period }: Glow): JSX.Element {
  const name = COLORS[color];
  if (name === undefined) {
    throw new Error(`发光颜色 ${color} 还没有名字。`);
  }
  // 比别的闪得快的只有没有自己颜色的白光。
  return (
    <>
      <span
        aria-hidden="true"
        style={`display:inline-block;width:0.9em;height:0.9em;border:1px solid #888;background:#${color}`}
      />{' '}
      {ctx.text(name)}
      {period < 1 && ctx.text('fast')}
    </>
  );
}

function harmful({ harm }: Pick<Head, 'harm'>): boolean {
  return (
    harm.selfDamage ||
    harm.selfStatus.length > 0 ||
    harm.moves ||
    harm.gold > 0 ||
    harm.hungerTurns > 0
  );
}

// 对攻击者起作用的刻印：攻击者免疫时穿戴者照样可能中招。
const BACKFIRES: ReadonlySet<EntryId> = new Set([
  'items.armor.glyphs.Affection',
  'items.armor.glyphs.AntiEntropy',
  'items.armor.glyphs.Stench',
]);

function Immunity(props: {
  id: EntryId;
  entry: { readonly immune: readonly EntryId[]; readonly partly: readonly EntryId[] };
}) {
  const ctx = usePage();
  const { id, entry } = props;
  return (
    <>
      {entry.immune.length > 0 && (
        <p>
          {ctx.text(BACKFIRES.has(id) ? 'immuneAttacker' : 'immune')}{' '}
          <EntryLinks ids={entry.immune} />
        </p>
      )}
      {entry.partly.length > 0 && (
        <p>
          {ctx.text('partly')} <EntryLinks ids={entry.partly} />
        </p>
      )}
    </>
  );
}

/** 这种附魔或刻印挂上的状态。 */
function Statuses(props: { sources: readonly BuffSource[]; id: EntryId }) {
  const ctx = usePage();
  const ids = [
    ...new Set(props.sources.filter(({ from }) => from === props.id).map(({ buff }) => buff)),
  ];
  return (
    ids.length > 0 && (
      <p>
        {ctx.text('statuses')} <EntryLinks ids={ids} />
      </p>
    )
  );
}

/** 条目开头的几项数值。随机时抽中的比例只有附魔给：刻印的比例都一样，写在总表上面。 */
function EntryFacts(props: {
  glow: Glow;
  share?: number;
  more?: readonly (readonly [name: JSX.Element, value: JSX.Element])[] | undefined;
}) {
  const ctx = usePage();
  const { share } = props;
  return (
    <Facts
      rows={[
        ...(share === undefined || share === 0
          ? []
          : [[ctx.text('share'), percent(share)] as const]),
        [ctx.text('glow'), glow(ctx, props.glow)],
        ...(props.more ?? []),
      ]}
    />
  );
}

/** 页首的两张总表。 */
function Summary(props: { data: Data }) {
  const ctx = usePage();
  const { data } = props;
  const head = (kind: CommonKey): JSX.Element[] => [ctx.common(kind), ctx.text('glow')];
  const glyphShare = must(Object.values(data.glyphs)[0]).share;
  return (
    <>
      <Heading>{ctx.text('weaponList')}</Heading>
      <Table
        head={[...head('weapon'), ctx.text('share')]}
        rows={keys(data.enchantments).map((id) => [
          <EntryLink id={id} />,
          glow(ctx, data.enchantments[id].glow),
          percent(data.enchantments[id].share),
        ])}
      />
      <Heading>{ctx.text('glyphList')}</Heading>
      <p>{ctx.text('glyphShare', { share: percent(glyphShare) })}</p>
      <Table
        head={[...head('armorWord'), ctx.text('harmsYou')]}
        rows={keys(data.glyphs).map((id) => [
          <EntryLink id={id} />,
          glow(ctx, data.glyphs[id].glow),
          harmful(data.glyphs[id]) ? ctx.text('yes') : '–',
        ])}
      />
    </>
  );
}

/** 页首收起的通用规则。 */
function CommonRules(props: { data: Data }) {
  const ctx = usePage();
  const { data } = props;
  return (
    <Rules title={ctx.text('rulesTitle')}>
      <p>{ctx.text('broken')}</p>
      <p>{ctx.text('classLevel', { level: levelLabel(data.classArmor.level) })}</p>
      <p>{ctx.text('glyphTrigger')}</p>
      <p>{ctx.text('weaponSelf')}</p>
      <p>
        {ctx.text('sources', {
          scroll: <EntryLink id="items.scrolls.ScrollOfEnchantment" />,
          weapon: percent(data.found.weapon),
          armor: percent(data.found.armor),
          statue: <EntryLink id="actors.mobs.Statue" />,
          boomerang: <EntryLink id="items.weapon.missiles.Boomerang" />,
        })}
      </p>
      <p>
        {ctx.text('transmutation', { sword: <EntryLink id="items.weapon.melee.ShortSword" /> })}
      </p>
      <p>{ctx.text('price', { percent: percent(data.priceFactor - 1) })}</p>
      <p>
        {ctx.text('loss', {
          page: <PageLink page="mechanics/levelling" anchor="enchantment-loss" />,
        })}
      </p>
      <Heading>{ctx.text('blockTitle')}</Heading>
      <p>{ctx.text('block')}</p>
      <Table
        head={[ctx.text('armorColumn'), ctx.text('extraBlock')]}
        rows={data.armors.map(({ armor, extraBlock }) => [
          <EntryLink id={armor} />,
          ltr(`+${extraBlock}`),
        ])}
      />
    </Rules>
  );
}

export function Enchantments(props: { data: Data }) {
  const ctx = usePage();
  const { data } = props;
  const weapons = enchantmentBodies(data);
  const armors = glyphBodies(data);
  const more = glyphFacts(data);
  const section = (
    id: EnchantmentKey | GlyphKey,
    entry: Omit<Head, 'harm'>,
    body: () => JSX.Element,
    facts: () => JSX.Element,
  ): JSX.Element => (
    <Entry id={id}>
      {facts()}
      {body()}
      <Statuses sources={data.buffSources} id={id} />
      <Immunity id={id} entry={entry} />
    </Entry>
  );
  return (
    <>
      <p>{ctx.text('intro')}</p>
      <CommonRules data={data} />
      <Summary data={data} />
      {keys(data.enchantments).map((id) => {
        const entry = data.enchantments[id];
        return section(id, entry, weapons[id], () => (
          <EntryFacts glow={entry.glow} share={entry.share} />
        ));
      })}
      {keys(data.glyphs).map((id) => {
        const entry = data.glyphs[id];
        return section(id, entry, armors[id], () => (
          <EntryFacts glow={entry.glow} more={more[id]} />
        ));
      })}
    </>
  );
}
