// 法杖页。名字和说明向游戏对象取，数都来自取数结果。

import { wandLooks } from '@content/item-looks';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { t as wandText } from '@logic/items/wands/i18n';
import { capitalizeShown } from '@shared/i18n';
import type { JSX } from '@solidjs/web';
import { DroppedBy } from '../components/DroppedBy';
import { Intro } from '../components/Intro';
import { EntryLink } from '../components/links';
import { EntryLinks, Names, marksOf } from '../components/List';
import { percent, Turns } from '../components/numbers';
import { Entry, Rules } from '../components/sections';
import { itemOf } from '../core/game';
import { type PageInfo, usePage } from '../core/page-context';
import { itemSprite } from '../core/png';
import { WANDS, type WandId } from './collect-wands';
import {
  type Column,
  type Data,
  EntryFacts,
  LevelTable,
  Looks,
  num,
  obj,
  type Row,
  rowsOf,
  SHOWN,
  spanAt,
} from './parts';

const LAST_DEPTH = 26;

// 手写的名单（这里一份，Rings.tsx 两份）由 category.test.ts 对照规则代码查漏。
// 飞弹穿过角色的法杖（原版把 hitChars 设成假的那几种）。
export const THROUGH = [
  'items.wands.WandOfDisintegration',
  'items.wands.WandOfAvalanche',
  'items.wands.WandOfReach',
];

// 朝紧挨着自己的墙施放的结果。
const SELF: Record<WandId, string> = {
  'items.wands.WandOfMagicMissile': 'selfHit',
  'items.wands.WandOfLightning': 'selfLightning',
  'items.wands.WandOfDisintegration': 'selfNothing',
  'items.wands.WandOfFirebolt': 'selfHit',
  'items.wands.WandOfAvalanche': 'selfAvalanche',
  'items.wands.WandOfPoison': 'selfHit',
  'items.wands.WandOfSlowness': 'selfHit',
  'items.wands.WandOfAmok': 'selfAmok',
  'items.wands.WandOfRegrowth': 'selfRegrowth',
  'items.wands.WandOfFlock': 'selfFlock',
  'items.wands.WandOfBlink': 'selfBlink',
  'items.wands.WandOfReach': 'selfNothing',
  'items.wands.WandOfTeleportation': 'selfTeleport',
};

const battlemage = (): string => HeroSubClass.title('BATTLEMAGE');

function selfText(id: WandId, data: Data, ctx: PageInfo): JSX.Element {
  const turns: unknown = Reflect.get(data.wands.entries[id] ?? {}, 'selfTurns');
  return ctx.text(
    SELF[id],
    typeof turns === 'number'
      ? { vertigo: <EntryLink id="actors.buffs.Vertigo" />, turns: <Turns n={turns} /> }
      : {},
  );
}

interface Effect {
  readonly data: Data;
  readonly ctx: PageInfo;
  readonly rows: readonly Row[];
  readonly columns: (list: readonly Column[]) => JSX.Element;
}

/** 页首收起的、各种法杖通用的规则。 */
function WandCommon(props: { data: Data }) {
  const ctx = usePage();
  const { common, entries } = props.data.wands;
  const generated = rowsOf(entries['items.wands.WandOfLightning'] ?? {}, 'generated');
  const chanceOf = (level: number): JSX.Element =>
    percent(num(generated.find((row) => num(row, 'level') === level) ?? {}, 'chance'));
  const [, example] = common.merge;
  const rows: readonly Row[] = common.levels;
  return (
    <Rules title={ctx.text('allWands')}>
      <p>{ctx.text('tableTop', { shown: SHOWN })}</p>
      <p>
        {ctx.text('zapTime', {
          turns: <Turns n={common.zapTime} />,
          through: <EntryLinks ids={THROUGH} />,
        })}
        {marksOf(ctx.language).space}
        {ctx.text('selfZap')}
        {marksOf(ctx.language).space}
        {ctx.text('shopkeeper', { shopkeeper: <EntryLink id="actors.mobs.npcs.Shopkeeper" /> })}
      </p>
      <LevelTable
        rows={rows}
        columns={[
          [ctx.text('charges'), (row) => num(row, 'charges')],
          [
            ctx.text('missileCharges', { wand: ctx.title('items.wands.WandOfMagicMissile') }),
            (row) => num(row, 'missileCharges'),
          ],
          [ctx.text('recharge'), (row) => num(row, 'recharge')],
          [ctx.text('mageRecharge'), (row) => num(row, 'mageRecharge')],
        ]}
      />
      <p>{ctx.text('recharging')}</p>
      <p>
        {ctx.text('meleeRule')}
        {marksOf(ctx.language).space}
        {ctx.text('battlemageRule', {
          name: battlemage(),
          wand: <EntryLink id="items.wands.WandOfMagicMissile" />,
        })}
      </p>
      <LevelTable
        rows={rows}
        columns={[
          [ctx.text('melee'), (row) => spanAt(row, 'melee')],
          [
            ctx.text('battlemage', { name: capitalizeShown(battlemage()) }),
            (row) => spanAt(row, 'battlemage'),
          ],
          [
            ctx.text('uses'),
            (row) => (row['uses'] === null ? ctx.text('never') : num(row, 'uses')),
          ],
          [ctx.common('price'), (row) => num(row, 'price')],
        ]}
      />
      <p>
        {ctx.text('wandBreak', {
          base: common.brokenLevel,
          wand: <EntryLink id="items.wands.WandOfDisintegration" />,
        })}
        {marksOf(ctx.language).space}
        {ctx.text('notSold')}
      </p>
      {example !== undefined && (
        <p>
          {ctx.text('merge', { turns: <Turns n={example.turns} /> })}
          {marksOf(ctx.language).space}
          {ctx.text('mergeExample', {
            a: example.source,
            b: example.target,
            result: example.result,
          })}
        </p>
      )}
      <p>
        {ctx.text('generatedWand', {
          a: 0,
          b: 1,
          c: 2,
          zero: chanceOf(0),
          one: chanceOf(1),
          two: chanceOf(2),
        })}
      </p>
      <p>
        {ctx.text('wandmakerWand', { wandmaker: <EntryLink id="actors.mobs.npcs.Wandmaker" /> })}
      </p>
      <p>{ctx.text('effectNote', { ring: <EntryLink id="items.rings.RingOfPower" /> })}</p>
    </Rules>
  );
}

// 每种法杖在说明下面的内容。
const WAND_EFFECTS: Record<WandId, (of: Effect) => JSX.Element> = {
  'items.wands.WandOfMagicMissile': ({ ctx, columns, data }) => (
    <>
      <p>
        {ctx.text('disenchant', {
          wand: ctx.title('items.wands.WandOfMagicMissile'),
          turns: <Turns n={data.wands.common.disenchant.turns} />,
        })}
      </p>
      {columns([[ctx.text('onTarget'), (row) => spanAt(row, 'damage')]])}
    </>
  ),
  'items.wands.WandOfLightning': ({ ctx, columns }) => (
    <>
      <p>{ctx.text('lightning', { ring: <EntryLink id="items.rings.RingOfElements" /> })}</p>
      {columns([
        [ctx.text('onTarget'), (row) => spanAt(row, 'damage')],
        [ctx.text('water'), (row) => spanAt(row, 'water')],
        [ctx.text('jump'), (row) => spanAt(row, 'jump')],
      ])}
    </>
  ),
  'items.wands.WandOfDisintegration': ({ ctx, columns }) => (
    <>
      <p>{ctx.text('disintegration', { ring: <EntryLink id="items.rings.RingOfPower" /> })}</p>
      {columns([
        [ctx.text('range'), (row) => num(row, 'reach')],
        [ctx.text('oneTarget'), (row) => spanAt(row, 'one')],
        [ctx.text('twoTargets'), (row) => spanAt(row, 'two')],
        [ctx.text('threeTargets'), (row) => spanAt(row, 'three')],
      ])}
    </>
  ),
  'items.wands.WandOfFirebolt': ({ ctx, columns, rows }) => (
    <>
      <p>
        {ctx.text('firebolt', {
          burning: <EntryLink id="actors.buffs.Burning" />,
          turns: <Turns n={num(rows[0] ?? {}, 'burning')} />,
        })}
      </p>
      {columns([[ctx.text('onTarget'), (row) => spanAt(row, 'damage')]])}
    </>
  ),
  'items.wands.WandOfAvalanche': ({ ctx, columns, rows }) => (
    <>
      <p>{ctx.text('avalanche', { turns: <Turns n={spanAt(rows[0] ?? {}, 'turns')} /> })}</p>
      {columns([
        [ctx.text('radius'), (row) => num(row, 'radius')],
        [ctx.text('centerDamage'), (row) => spanAt(obj(row, 'center'), 'damage')],
        [ctx.text('edgeDamage'), (row) => spanAt(obj(row, 'edge'), 'damage')],
        [
          <EntryLink id="actors.buffs.Paralysis">{ctx.text('paralysisChance')}</EntryLink>,
          (row) => percent(num(obj(row, 'center'), 'chance')),
        ],
      ])}
    </>
  ),
  'items.wands.WandOfPoison': ({ ctx, columns }) => (
    <>
      <p>
        {ctx.text('poison')}
        {marksOf(ctx.language).space}
        {ctx.common('timerRestarts')}
      </p>
      {columns([
        [
          <EntryLink id="actors.buffs.Poison">{ctx.text('effectTurns')}</EntryLink>,
          (row) => num(row, 'turns'),
        ],
        [ctx.text('poisonTotal'), (row) => num(row, 'total')],
      ])}
    </>
  ),
  'items.wands.WandOfSlowness': ({ ctx, columns }) => (
    <>
      <p>{ctx.text('slowness')}</p>
      {columns([
        [
          <EntryLink id="actors.buffs.Slow">{ctx.text('effectTurns')}</EntryLink>,
          (row) => num(row, 'turns'),
        ],
        [ctx.text('actionTime'), (row) => <Turns n={num(row, 'actionTime')} />],
      ])}
    </>
  ),
  'items.wands.WandOfAmok': ({ ctx, columns }) => (
    <>
      <p>{ctx.text('amok')}</p>
      {columns([
        [
          <EntryLink id="actors.buffs.Amok">{ctx.text('effectTurns')}</EntryLink>,
          (row) => num(row, 'turns'),
        ],
      ])}
    </>
  ),
  'items.wands.WandOfRegrowth': ({ ctx, columns }) => (
    <>
      <p>{ctx.text('regrowth', { roots: <EntryLink id="actors.buffs.Roots" /> })}</p>
      {columns([
        [ctx.text('grassWall'), (row) => num(row, 'wall')],
        [ctx.text('grassTarget'), (row) => num(row, 'target')],
      ])}
    </>
  ),
  'items.wands.WandOfFlock': ({ ctx, columns }) => (
    <>
      <p>{ctx.text('flock')}</p>
      {columns([
        [ctx.text('sheep'), (row) => num(row, 'count')],
        [ctx.text('sheepTurns'), (row) => spanAt(row, 'lifespan')],
      ])}
    </>
  ),
  'items.wands.WandOfBlink': ({ ctx, columns }) => (
    <>
      <p>{ctx.text('blink')}</p>
      {columns([[ctx.text('blinkDistance'), (row) => num(row, 'distance')]])}
    </>
  ),
  'items.wands.WandOfReach': ({ ctx, columns }) => (
    <>
      <p>{ctx.text('reach')}</p>
      {columns([[ctx.text('reachDistance'), (row) => num(row, 'distance')]])}
    </>
  ),
  'items.wands.WandOfTeleportation': ({ ctx, data }) => {
    const entry = data.wands.entries['items.wands.WandOfTeleportation'] ?? {};
    const depths: unknown = Reflect.get(entry, 'noTeleport');
    // 最后一层没有层数可写，单独在句子里说。
    const floors = (Array.isArray(depths) ? depths.map(Number) : [])
      .filter((depth) => depth < LAST_DEPTH)
      .map((depth) => (
        <EntryLink id={`floors.${depth}`}>{ctx.common('floor', { depth })}</EntryLink>
      ));
    return (
      <>
        <p>{ctx.text('teleport')}</p>
        <p>{ctx.text('teleportFails', { floors: <Names items={floors} /> })}</p>
      </>
    );
  },
};

function wandEffect(id: WandId, data: Data, ctx: PageInfo): JSX.Element {
  const rows = rowsOf(data.wands.entries[id] ?? {});
  const columns = (list: readonly Column[]): JSX.Element => (
    <LevelTable rows={rows} columns={list} />
  );
  return WAND_EFFECTS[id]({ data, ctx, rows, columns });
}

export function Wands(props: { data: Data }) {
  const ctx = usePage();
  const { data } = props;
  const names = wandLooks.map(({ label }) =>
    // 外观标识和词条键是同一套。
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    wandText('Wand.unknownName', { wood: wandText(`Wand.woods.${label as 'oak'}`) }),
  );
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  const ids = Object.keys(WANDS) as WandId[];
  return (
    <>
      <p>{ctx.common('pickupNote')}</p>
      <WandCommon data={data} />
      {ids.map((id) => {
        const wand = itemOf(id);
        const share = num(data.wands.entries[id] ?? {}, 'share');
        const missile = id === 'items.wands.WandOfMagicMissile';
        return (
          <Entry id={id}>
            <Intro picture={missile ? itemSprite(wand.image()) : undefined}>{wand.desc()}</Intro>
            <EntryFacts id={id} rows={share > 0 ? [[ctx.text('share'), percent(share)]] : []} />
            {missile && <p>{ctx.text('startsOnly', { hero: HeroClass.title(HeroClass.MAGE) })}</p>}
            {wandEffect(id, data, ctx)}
            <p>{selfText(id, data, ctx)}</p>
            <DroppedBy id={id} />
          </Entry>
        );
      })}
      <Looks names={names} images={wandLooks.map(({ image }) => image)} />
    </>
  );
}
