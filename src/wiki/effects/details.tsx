// 状态页每个状态自己的数值，按条目编号查。

import { JournalFeature } from '@logic/Journal';
import type { JSX } from '@solidjs/web';
import { EntryLink, PageLink } from '../components/links';
import { EntryLinks } from '../components/List';
import { ltr, percent, range, span, Turns } from '../components/numbers';
import { Table } from '../components/Table';
import { must } from '../core/must';
import type { PageInfo, TextValues } from '../core/page-context';
import type { EntryId, Range } from '../core/types';
import type { collect } from './collect';

export type Data = ReturnType<typeof collect>;

/** 回合数。一个数套上从左往右的标记，范围由 Turns 自己套。 */
export function turns(value: Range | number): JSX.Element {
  return <Turns n={typeof value === 'number' ? ltr(value) : value} />;
}

// 生命之泉没有自己的条目，名字从游戏词条取。
function foodName(id: EntryId): JSX.Element {
  return id === 'actors.blobs.WaterOfHealth' ? (
    JournalFeature.desc(JournalFeature.WELL_OF_HEALTH)
  ) : (
    <EntryLink id={id} />
  );
}

/** 每个状态自己的数值。没有数值可说的状态只有那一句说明。 */
type Detail = (data: Data, ctx: PageInfo) => JSX.Element;

// 草稿里的一句，单独成段。
const sentence = (ctx: PageInfo, key: string, params?: TextValues): JSX.Element => (
  <p>{ctx.text(key, params)}</p>
);

export const DETAILS: Readonly<Record<string, Detail>> = {
  'actors.buffs.Amok': (_, ctx) =>
    sentence(ctx, 'does.amok', { rage: <EntryLink id="actors.buffs.Rage" /> }),
  'actors.buffs.Blindness': (_, ctx) => sentence(ctx, 'does.blindness'),
  'actors.buffs.Frost': (_, ctx) => sentence(ctx, 'does.frost'),
  'actors.buffs.Levitation': (_, ctx) => sentence(ctx, 'does.levitation'),
  'actors.buffs.Barkskin': (data, ctx) => [
    sentence(ctx, 'does.barkskinFrom', {
      carpaccio: <EntryLink id="items.food.FrozenCarpaccio" />,
    }),
    sentence(ctx, 'does.barkskin', {
      level: data.barkskin.level,
      armor: ltr(data.barkskin.armor),
      turns: ltr(data.barkskin.turns),
    }),
  ],
  'actors.buffs.Bleeding': (data, ctx) => [
    sentence(ctx, 'does.bleeding'),
    <Table
      head={[ctx.text('head.level'), ctx.text('head.total'), ctx.text('head.average')]}
      rows={data.bleeding.byLevel.map((row) => [row.level, span(row.total), ltr(row.mean)])}
    />,
  ],
  'actors.buffs.Burning': (data, ctx) => {
    const { damage } = must(data.burning.atHealth[0]);
    return [
      sentence(ctx, 'does.burning', {
        damage: range(damage.min, damage.max),
        turns: ltr(data.burning.turns),
      }),
      <Table
        head={[ctx.text('head.healthLeft'), ctx.text('head.goesOut')]}
        rows={data.burning.atHealth.map((row) => [percent(row.health), percent(row.goesOut)])}
      />,
    ];
  },
  'actors.buffs.Charm': (_, ctx) =>
    sentence(ctx, 'does.charm', { glyph: <EntryLink id="items.armor.glyphs.Affection" /> }),
  'actors.buffs.Combo': (_, ctx) =>
    sentence(ctx, 'does.combo', { page: <PageLink page="mechanics/combat" /> }),
  'actors.buffs.Cripple': (data, ctx) =>
    sentence(ctx, 'does.cripple', { speed: percent(data.cripple) }),
  'actors.buffs.Disguise': (data, ctx) =>
    sentence(ctx, 'does.disguise', {
      turns: ltr(data.disguise.turns),
      again: ltr(data.disguise.again),
      well: JournalFeature.desc(JournalFeature.WELL_OF_TRANSMUTATION),
    }),
  'actors.buffs.Fury': (data, ctx) =>
    sentence(ctx, 'does.fury', {
      health: percent(data.fury.health),
      damage: ltr(data.fury.damage),
    }),
  'actors.buffs.GasesImmunity': (data, ctx) =>
    sentence(ctx, 'does.gases', { list: <EntryLinks ids={data.gases} traditional /> }),
  'actors.buffs.Hunger': (data, ctx) => [
    sentence(ctx, 'does.hunger', {
      chance: percent(data.starving.chance),
      damage: ltr(data.starving.damage),
      shadows: <EntryLink id="actors.buffs.Shadows" />,
    }),
    <Table
      head={[
        ctx.text('head.hero'),
        ctx.text('head.hungry'),
        ctx.text('head.starving'),
        ctx.text('head.every'),
      ]}
      rows={data.hunger.map((row) => [
        ctx.text(row.heroClass === 'ROGUE' ? 'hero.rogue' : 'hero.others'),
        turns(row.hungry),
        turns(row.starving),
        turns(row.step),
      ])}
    />,
    <Table
      head={[ctx.text('head.food'), ctx.text('head.restores')]}
      rows={data.foods.map((row) => [
        row.from === 'warlock' ? ctx.text('from.warlock') : foodName(row.from),
        row.turns === null ? ctx.text('food.all') : turns(row.turns),
      ])}
    />,
    <p>{ctx.text('hunger.more', { page: <PageLink page="mechanics/hunger" /> })}</p>,
  ],
  'actors.buffs.Light': (data, ctx) => sentence(ctx, 'does.light', { distance: ltr(data.light) }),
  'actors.buffs.Ooze': (data, ctx) => sentence(ctx, 'does.ooze', { damage: ltr(data.ooze.damage) }),
  'actors.buffs.Paralysis': (data, ctx) => [
    sentence(ctx, 'does.paralysis', { evasion: percent(data.paralysis.evasion) }),
    <Table
      head={[ctx.text('head.damageTaken'), ctx.text('head.breaks')]}
      rows={data.paralysis.breaks.map((row) => [
        ctx.text('damageOf', { damage: ltr(row.damage), health: ltr(row.health) }),
        percent(row.chance),
      ])}
    />,
  ],
  'actors.buffs.Poison': (data, ctx) => (
    <Table
      head={[ctx.text('head.left'), ctx.text('head.now'), ctx.text('head.total')]}
      rows={data.poison.byLeft.map((row) => [row.left, row.first, row.total])}
    />
  ),
  'actors.buffs.Shadows': (data, ctx) =>
    sentence(ctx, 'does.shadows', {
      turns: range(data.shadows.left.min, data.shadows.left.max),
      slower: ltr(data.shadows.hungerSlower),
      garden: JournalFeature.desc(JournalFeature.GARDEN),
    }),
  'actors.buffs.Slow': (data, ctx) => [
    sentence(ctx, 'does.slowness'),
    <Table
      head={[ctx.text('head.left'), ctx.text('head.actionTime')]}
      rows={data.slowness.map((row) => [row.left, ltr(`×${row.time}`)])}
    />,
  ],
  'actors.buffs.SnipersMark': (data, ctx) =>
    sentence(ctx, 'does.sniper', { time: percent(data.sniper.time) }),
  'actors.buffs.Terror': (data, ctx) => sentence(ctx, 'does.terror', { turns: ltr(data.terror) }),
  'actors.buffs.Weakness': (data, ctx) =>
    sentence(ctx, 'does.weakness', { strength: ltr(data.weakness) }),
  'actors.blobs.SacrificialFire.Marked': (data, ctx) => sentence(ctx, 'does.marked'),
  'plants.Sungrass.Health': (data, ctx) =>
    sentence(ctx, 'does.herbalHealing', {
      share: percent(data.herbalHealing.share),
      turns: ltr(data.herbalHealing.every),
    }),
  'plants.Earthroot.Armor': (data, ctx) =>
    sentence(ctx, 'does.herbalArmor', { share: percent(data.herbalArmor.share) }),
  'items.armor.glyphs.Viscosity.DeferedDamage': (data, ctx) =>
    sentence(ctx, 'does.deferred', { damage: ltr(data.deferred.damage) }),
};
