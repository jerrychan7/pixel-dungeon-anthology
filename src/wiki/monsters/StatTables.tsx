// 一种怪的数值表：固定的几项、出现层数，和随层数变的怪按层列的表。

import { t as levelText } from '@logic/levels/i18n';
import type { JSX } from '@solidjs/web';
import { EntryLink } from '../components/links';
import { joined, marksOf, Names } from '../components/List';
import { ltr, percent, percentRange, range, span } from '../components/numbers';
import { Heading } from '../components/sections';
import { Facts, Table } from '../components/Table';
import { markupOf } from '../core/markup';
import { markupIn, type PageInfo, usePage } from '../core/page-context';
import type { Range } from '../core/types';
import type { Data, MonsterRow } from './collect';
import { onlyRanged } from './Moves';

/** 打中概率的一个范围，两端相同时只写一个数。 */
export function chances({ min, max }: Range): JSX.Element {
  return min === max ? (
    percent(min)
  ) : (
    <bdi dir="ltr" class="wraps">
      {percentRange(min, max)}
    </bdi>
  );
}

type Row = readonly [name: JSX.Element, value: JSX.Element];

type Add = (label: JSX.Element, value: JSX.Element) => void;

function combatRows(monster: MonsterRow, ctx: PageInfo, add: Add): void {
  // 生命、伤害、护甲随层数变的写在按层的表里。
  if (monster.byDepth === undefined) {
    add(ctx.common('health'), ltr(monster.health));
    if (monster.damage !== null) {
      // 巨蝎只隔着距离打，伤害不能叫近战伤害。
      const apart = onlyRanged(monster);
      add(apart ? ctx.common('damage') : ctx.text('meleeDamage'), span(monster.damage));
    }
    if (monster.armor > 0) {
      add(ctx.common('armor'), ctx.common('blocked', { min: 0, max: monster.armor }));
    }
  }
  if (monster.attackTime !== null && monster.attackTime !== 1) {
    add(ctx.text('attackTime'), ltr(monster.attackTime));
  }
  if (monster.speed !== 1) {
    add(ctx.text('speed'), ctx.text('speedValue', { n: ltr(monster.speed) }));
  }
  if (monster.flying) {
    add(ctx.text('flying'), ctx.text('yes'));
  }
  if (monster.reference !== null) {
    add(
      ctx.text('hitRow'),
      ctx.text('hitValue', {
        depth: ltr(monster.reference),
        hitsYou: percent(monster.hitsYou ?? 0),
        youHit: percent(monster.youHit ?? 0),
      }),
    );
  }
}

function experienceValue(monster: MonsterRow, ctx: PageInfo): JSX.Element {
  if (monster.experience === 0) {
    return ctx.text('none');
  }
  // 英雄最高三十级，上限到了三十就等于没有上限。
  return monster.maxLevel < 30
    ? ctx.text('experienceValue', { n: ltr(monster.experience), level: ltr(monster.maxLevel) })
    : ltr(monster.experience);
}

type DepthRow = NonNullable<MonsterRow['byDepth']>[number];

// 表里每一列。整列一样的不进表，写在上面的数值里。
function depthColumns(monster: MonsterRow, ctx: PageInfo) {
  const statue = monster.id === 'actors.mobs.Statue';
  const columns: {
    name: string;
    label: JSX.Element;
    cell: (row: DepthRow) => JSX.Element;
  }[] = [
    { name: 'health', label: ctx.common('health'), cell: (row) => ltr(row.health) },
    ...(statue
      ? []
      : [
          {
            name: 'meleeDamage',
            label: ctx.text('meleeDamage'),
            cell: (row: DepthRow) => (row.damage === null ? ltr('') : span(row.damage)),
          },
        ]),
    { name: 'armor', label: ctx.common('armor'), cell: (row) => range(0, row.armor) },
    { name: 'experience', label: ctx.common('experience'), cell: (row) => ltr(row.experience) },
    { name: 'hitsYou', label: ctx.common('hitsYou'), cell: (row) => chances(row.hitsYou) },
    { name: 'youHit', label: ctx.common('youHit'), cell: (row) => percent(row.youHit) },
  ];
  const rows = monster.byDepth ?? [];
  const same = (cell: (row: DepthRow) => JSX.Element): boolean =>
    new Set(rows.map((row) => markupOf(() => cell(row)))).size === 1;
  return {
    fixed: columns.filter(({ cell }) => same(cell)),
    moving: columns.filter(({ cell }) => !same(cell)),
  };
}

// 电击不只来自一处，逐个列出，读者从别的页能对上。
function electricity(ctx: PageInfo): JSX.Element {
  return ctx.text('source.Electricity', {
    wand: <EntryLink id="items.wands.WandOfLightning" />,
    shock: <EntryLink id="items.weapon.enchantments.Shock" />,
    potential: <EntryLink id="items.armor.glyphs.Potential" />,
    trap: levelText('Level.lightningTrapName'),
  });
}

// 抗性、免疫里列的几种伤害来源和状态，连成一行。
function sourceNames(sources: readonly string[], ctx: PageInfo): JSX.Element {
  const one = (source: string): JSX.Element => {
    // 写成「某附魔的效果」，免得读成整把武器不起作用。
    if (source.startsWith('items.weapon.enchantments.')) {
      return ctx.text('enchantEffect', { name: <EntryLink id={source} /> });
    }
    if (source === 'Electricity') {
      return electricity(ctx);
    }
    return source.includes('.') ? <EntryLink id={source} /> : ctx.text(`source.${source}`);
  };
  return <Names items={sources.map(one)} />;
}

function statRows(monster: MonsterRow, ctx: PageInfo): Row[] {
  const rows: Row[] = [];
  const add: Add = (label, value) => {
    rows.push([label, value]);
  };
  combatRows(monster, ctx, add);
  const [first] = monster.byDepth ?? [];
  if (first === undefined) {
    add(ctx.common('experience'), experienceValue(monster, ctx));
  } else {
    for (const { name, label, cell } of depthColumns(monster, ctx).fixed) {
      // 经验每层一样时照样带上英雄等级的上限；护甲是 0 时不写。
      if (name === 'experience') {
        add(label, experienceValue(monster, ctx));
      } else if (name !== 'armor' || first.armor > 0) {
        add(label, cell(first));
      }
    }
  }
  if (monster.resistances.length > 0) {
    add(ctx.text('resists'), sourceNames(monster.resistances, ctx));
  }
  if (monster.immunities.length > 0) {
    add(ctx.text('immune'), sourceNames(monster.immunities, ctx));
  }
  return rows;
}

// 出现层数写成一行。稀有变种替换的概率已经在上面说过，只列层数。
function floorRow(monster: MonsterRow, ctx: PageInfo): Row[] {
  if (monster.floors.length === 0) {
    return [];
  }
  const { comma, brackets } = marksOf(ctx.language);
  const value = joined(
    monster.floors.map(({ depth, chance }) => [
      ltr(depth),
      monster.variantOf === null && [brackets[0], percent(chance), brackets[1]],
    ]),
    comma,
  );
  return [[ctx.text('floors'), value]];
}

/** 条目里的数值。稀有变种和常见种写法一样的行不重复。 */
export function StatFacts(props: { monster: MonsterRow; data: Data }) {
  const ctx = usePage();
  const { monster } = props;
  const base = props.data.monsters.find((other) => other.id === monster.variantOf);
  let rows = statRows(monster, ctx);
  if (base !== undefined) {
    // 组件不能直接比较，比较它们生成的 HTML。
    const written = (row: Row): string => markupIn(ctx, () => row);
    const shared = new Set(statRows(base, ctx).map(written));
    rows = rows.filter((row) => !shared.has(written(row)));
  }
  return <Facts rows={[...rows, ...floorRow(monster, ctx)]} />;
}

// 层数多的怪每几层列一行，免得手机上太长。
const EVERY = 10;

// 每深一层生命多多少；不是均匀地变时返回 null。
function healthStep(rows: readonly DepthRow[]): number | null {
  const steps = new Set(
    rows.slice(1).map((row, i) => {
      const before = rows[i] ?? row;
      return (row.health - before.health) / (row.depth - before.depth);
    }),
  );
  const [step] = steps;
  return steps.size === 1 && step !== undefined && step > 0 ? step : null;
}

/** 随层数变的怪各层的数。 */
export function DepthTable(props: { monster: MonsterRow; data: Data }) {
  const ctx = usePage();
  const { monster, data } = props;
  if (monster.byDepth === undefined) {
    return null;
  }
  const all = monster.byDepth;
  const long = all.length > EVERY;
  const last = all.at(-1)?.depth;
  const rows = long
    ? all.filter(
        ({ depth }) =>
          depth % EVERY === 1 ||
          depth === last ||
          (monster.id === 'actors.mobs.Mimic' && depth === data.mimicFloors.king),
      )
    : all;
  const { moving } = depthColumns(monster, ctx);
  const step = healthStep(all);
  return (
    <>
      <Heading>{ctx.text('byDepth')}</Heading>
      {long && (
        <p>
          {ctx.text('betweenRows')}
          {step !== null && ctx.text('healthStep', { n: ltr(step) })}
        </p>
      )}
      <Table
        head={[ctx.common('depth'), ...moving.map(({ label }) => label)]}
        rows={rows.map((row) => [ltr(row.depth), ...moving.map(({ cell }) => cell(row))])}
      />
    </>
  );
}
