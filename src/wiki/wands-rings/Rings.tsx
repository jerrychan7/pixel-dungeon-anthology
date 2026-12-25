// 戒指页。名字和说明向游戏对象取，数都来自取数结果。

import { itemChances } from '@content/item-chances';
import { ringLooks } from '@content/item-looks';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { t as ringText } from '@logic/items/rings/i18n';
import type { JSX } from '@solidjs/web';
import { DroppedBy } from '../components/DroppedBy';
import { Description } from '../components/Intro';
import { EntryLink, PageLink } from '../components/links';
import { List, marksOf, Names } from '../components/List';
import { ltr, percent, signed, times, Turns } from '../components/numbers';
import { Entry, Rules } from '../components/sections';
import { itemOf } from '../core/game';
import { type PageInfo, usePage } from '../core/page-context';
import {
  type Column,
  type Data,
  EntryFacts,
  LevelTable,
  Looks,
  num,
  obj,
  rowsOf,
  SHOWN,
  spanAt,
} from './parts';

// 手写的两份名单由 category.test.ts 对照规则代码查漏。
// 时长按元素戒指打折的状态。
export const SHORTENED = [
  'actors.buffs.Poison',
  'actors.buffs.Burning',
  'actors.buffs.Slow',
  'actors.buffs.Paralysis',
  'actors.buffs.Frost',
  'actors.buffs.Vertigo',
  'actors.buffs.Weakness',
  'actors.buffs.Charm',
  'actors.buffs.Roots',
];

// 元素戒指能抵抗的来源里有条目的那些。毒气和闪电陷阱没有条目，写在一句话里。
export const RESISTED = [
  'actors.buffs.Burning',
  'actors.buffs.Poison',
  'actors.mobs.Warlock',
  'actors.mobs.Eye',
  'actors.mobs.Yog.BurningFist',
  'actors.mobs.Shaman',
  'items.wands.WandOfLightning',
  'items.weapon.enchantments.Shock',
  'items.armor.glyphs.Potential',
];

interface RingEffect {
  readonly data: Data;
  readonly ctx: PageInfo;
  readonly entry: object;
  readonly columns: (list: readonly Column[]) => JSX.Element;
  readonly value: (key: string) => number;
  readonly stack: (key: string, shown: JSX.Element) => JSX.Element;
}

/** 页首收起的、各种戒指通用的规则。 */
function RingCommon(props: { data: Data }) {
  const ctx = usePage();
  const { rings } = props.data;
  const generated = rowsOf(rings.entries['items.rings.RingOfAccuracy'] ?? {}, 'generated');
  const chanceWhere = (test: (level: number) => boolean): JSX.Element =>
    percent(
      generated
        .filter((row) => test(num(row, 'level')))
        .reduce((sum, row) => sum + num(row, 'chance'), 0),
    );
  const levelList = (test: (level: number) => boolean): JSX.Element =>
    ltr(
      generated
        .map((row) => num(row, 'level'))
        .filter(test)
        .toSorted((a, b) => Math.abs(a) - Math.abs(b))
        .map((level) => (level > 0 ? `+${level}` : String(level)))
        .join(' / '),
    );
  const worn = rings.common.levels.find((row) => row.wornTurns !== null);
  return (
    <Rules title={ctx.text('allRings')}>
      <p>{ctx.text('tableTop', { shown: SHOWN })}</p>
      <p>
        {ctx.text('onlyFirst', {
          power: <EntryLink id="items.rings.RingOfPower" />,
          elements: <EntryLink id="items.rings.RingOfElements" />,
          herbalism: <EntryLink id="items.rings.RingOfHerbalism" />,
        })}
      </p>
      <p>
        {ctx.text('ringLevels', {
          haggler: <EntryLink id="items.rings.RingOfHaggler" />,
          thorns: <EntryLink id="items.rings.RingOfThorns" />,
          imp: <EntryLink id="actors.mobs.npcs.Imp" />,
          scroll: <EntryLink id="items.scrolls.ScrollOfRemoveCurse" />,
          fixed: num(
            rowsOf(rings.entries['items.rings.RingOfThorns'] ?? {}, 'generated')[0] ?? {},
            'level',
          ),
          turns: <Turns n={rings.common.equipTime} />,
          goodLevels: levelList((level) => level > 0),
          badLevels: levelList((level) => level < 0),
          good: chanceWhere((level) => level > 0),
          bad: chanceWhere((level) => level < 0),
        })}
      </p>
      <p>
        {ctx.text('ringShare', {
          haggler: <EntryLink id="items.rings.RingOfHaggler" />,
          thorns: <EntryLink id="items.rings.RingOfThorns" />,
          count: itemChances.RING.filter((row) => row.chance > 0).length,
          share: percent(num(rings.entries['items.rings.RingOfAccuracy'] ?? {}, 'share')),
        })}
      </p>
      <p>
        {ctx.text('ringBreak', { from: worn?.level ?? 0, broken: rings.common.brokenLevel })}
        {marksOf(ctx.language).space}
        {ctx.text('notSold')}
      </p>
      <LevelTable
        rows={rings.common.levels}
        columns={[
          [
            ctx.text('wornTurns'),
            (row) => (row['wornTurns'] === null ? ctx.text('never') : num(row, 'wornTurns')),
          ],
          [ctx.common('price'), (row) => num(row, 'price')],
        ]}
      />
      <p>
        {ctx.text('cursedPrice', {
          list: ltr(
            rings.common.levels
              .flatMap((row) => (row.liftedPrice === null ? [] : [row.liftedPrice]))
              .join(' / '),
          ),
        })}
      </p>
    </Rules>
  );
}

// 精准和闪避：一列倍率，加上戴两枚的例子。
function skillEffect({ ctx, columns, value, stack }: RingEffect, head: string): JSX.Element {
  return (
    <>
      {columns([[ctx.text(head), (row) => times(num(row, 'factor'))]])}
      {stack('stackAdd', times(value('pair')))}
      <p>{ctx.text(`${head}Note`, { page: <PageLink page="mechanics/combat" /> })}</p>
    </>
  );
}

// 每种戒指在说明下面的内容。
const RING_EFFECTS: Readonly<Record<string, (of: RingEffect) => JSX.Element>> = {
  'items.rings.RingOfAccuracy': (of) => skillEffect(of, 'accuracy'),
  'items.rings.RingOfEvasion': (of) => skillEffect(of, 'evasion'),
  'items.rings.RingOfHaste': ({ ctx, columns, value, stack }) => (
    <>
      {columns([[ctx.text('actionCost'), (row) => percent(num(row, 'time'))]])}
      {stack('stackAdd', percent(value('pair')))}
      <p>{ctx.text('haste')}</p>
    </>
  ),
  'items.rings.RingOfMending': ({ ctx, columns, value, stack }) => (
    <>
      {columns([[ctx.text('regenTurns'), (row) => ltr(Number(num(row, 'turns').toFixed(1)))]])}
      <p>{ctx.text('noRing', { value: <Turns n={value('base')} /> })}</p>
      {stack('stackMending', <Turns n={Number(value('pair').toFixed(1))} />)}
    </>
  ),
  'items.rings.RingOfSatiety': ({ ctx, entry, columns, value, stack }) => {
    const stop = rowsOf(entry).find((row) => num(row, 'rate') === 0);
    return (
      <>
        {columns([[ctx.text('hungerRate'), (row) => percent(num(row, 'rate'))]])}
        {stack('stackSatiety', percent(value('pair')))}
        {stop !== undefined && <p>{ctx.text('satiety', { stop: num(stop, 'level') })}</p>}
      </>
    );
  },
  'items.rings.RingOfShadows': ({ ctx, entry, columns, value, stack }) => {
    const base = obj(entry, 'base');
    return (
      <>
        <p>{ctx.text('shadows', { distance: value('distance') })}</p>
        {columns([
          [ctx.text('wake'), (row) => percent(num(row, 'wake'))],
          [ctx.text('spot'), (row) => percent(num(row, 'spot'))],
        ])}
        <p>
          {ctx.text('noRingOf', { label: ctx.text('wake'), value: percent(num(base, 'wake')) })}
        </p>
        <p>
          {ctx.text('noRingOf', { label: ctx.text('spot'), value: percent(num(base, 'spot')) })}
        </p>
        {stack('stackAdd', percent(value('pair')))}
      </>
    );
  },
  'items.rings.RingOfDetection': ({ ctx, columns, value }) => (
    <>
      {columns([
        [ctx.text('searchRadius'), (row) => num(row, 'radius')],
        [ctx.text('noticeChance'), (row) => times(num(row, 'factor'))],
      ])}
      <p>{ctx.text('noRing', { value: value('base') })}</p>
      <p>{ctx.text('detection')}</p>
    </>
  ),
  'items.rings.RingOfPower': ({ ctx, entry, columns }) => (
    <>
      <p>
        {ctx.text('power', {
          base: 0,
          wand: <EntryLink id="items.wands.WandOfDisintegration" />,
        })}
      </p>
      {columns([
        [ctx.text('powerBonus'), (row) => signed(num(row, 'bonus'))],
        [
          ctx.text('missileAt', { base: 0, wand: ctx.title('items.wands.WandOfMagicMissile') }),
          (row) => spanAt(row, 'missile'),
        ],
      ])}
      <p>{ctx.text('noRing', { value: spanAt(entry, 'base') })}</p>
    </>
  ),
  'items.rings.RingOfElements': ({ ctx, entry, columns, value }) => {
    const [open, close] = marksOf(ctx.language).brackets;
    const shortened = SHORTENED.map((id) =>
      // 缠绕只有神秘的肉借麻痹的时长算，别的缠绕不缩短。
      id === 'actors.buffs.Roots' ? (
        <>
          <EntryLink id={id} />
          {open}
          {ctx.text('meatOnly', { meat: <EntryLink id="items.food.MysteryMeat" /> })}
          {close}
        </>
      ) : (
        <EntryLink id={id} />
      ),
    );
    return (
      <>
        {columns([
          [ctx.text('resist'), (row) => percent(num(row, 'resist'))],
          [ctx.text('debuffTime'), (row) => percent(num(row, 'duration'))],
        ])}
        <p>{ctx.text('elementsSources')}</p>
        <List items={[...RESISTED.map((id) => <EntryLink id={id} />), ctx.text('gasElectric')]} />
        <p>
          {ctx.text('elements', {
            amount: value('example'),
            damage: spanAt(entry, 'resisted'),
            list: <Names items={shortened} />,
            avalanche: <EntryLink id="items.wands.WandOfAvalanche" />,
          })}
        </p>
      </>
    );
  },
  'items.rings.RingOfHerbalism': ({ ctx, entry, columns }) => {
    const base = obj(entry, 'base');
    return (
      <>
        <p>{ctx.text('herbalism')}</p>
        {columns([
          [ctx.text('seed'), (row) => percent(num(row, 'seed'))],
          [ctx.text('dew'), (row) => percent(num(row, 'dew'))],
        ])}
        <p>
          {ctx.text('noRingOf', { label: ctx.text('seed'), value: percent(num(base, 'seed')) })}
        </p>
        <p>{ctx.text('noRingOf', { label: ctx.text('dew'), value: percent(num(base, 'dew')) })}</p>
      </>
    );
  },
  'items.rings.RingOfHaggler': ({ ctx, value }) => (
    <p>{ctx.text('haggler', { factor: percent(value('factor')) })}</p>
  ),
  'items.rings.RingOfThorns': ({ ctx, entry, value }) => (
    <p>
      {ctx.text('thorns', {
        amount: value('example'),
        damage: spanAt(entry, 'reflected'),
        shaman: <EntryLink id="actors.mobs.Shaman" />,
        warlock: <EntryLink id="actors.mobs.Warlock" />,
        eye: <EntryLink id="actors.mobs.Eye" />,
        fist: <EntryLink id="actors.mobs.Yog.BurningFist" />,
      })}
    </p>
  ),
};

function ringEffect(id: string, data: Data, ctx: PageInfo): JSX.Element {
  const entry = data.rings.entries[id] ?? {};
  const columns = (list: readonly Column[]): JSX.Element => (
    <LevelTable rows={rowsOf(entry)} columns={list} />
  );
  const value = (key: string): number => num(entry, key);
  const stack = (key: string, shown: JSX.Element): JSX.Element => (
    <p>{ctx.text(key, { one: data.rings.common.pairLevel, value: shown })}</p>
  );
  const effect = RING_EFFECTS[id];
  if (effect === undefined) {
    throw new Error(`没有写 ${id} 的正文。`);
  }
  return effect({ data, ctx, entry, columns, value, stack });
}

export function Rings(props: { data: Data }) {
  const ctx = usePage();
  const { data } = props;
  const names = ringLooks.map(({ label }) =>
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    ringText('Ring.unknownName', { gem: ringText(`Ring.gems.${label as 'opal'}`) }),
  );
  return (
    <>
      <p>{ctx.common('pickupNote')}</p>
      <RingCommon data={data} />
      {itemChances.RING.map(({ id }) => (
        <Entry id={id}>
          <Description>{itemOf(id).desc()}</Description>
          <EntryFacts id={id} />
          {id === 'items.rings.RingOfShadows' && (
            <p>{ctx.text('startsWith', { hero: HeroClass.title(HeroClass.ROGUE) })}</p>
          )}
          {ringEffect(id, data, ctx)}
          <DroppedBy id={id} />
        </Entry>
      ))}
      <Looks names={names} images={ringLooks.map(({ image }) => image)} />
    </>
  );
}
