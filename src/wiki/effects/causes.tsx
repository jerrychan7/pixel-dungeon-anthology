// 状态页一节里后半的两块：提前结束的办法和来源。

import { JournalFeature } from '@logic/Journal';
import type { JSX } from '@solidjs/web';
import { EntryLink, PageLink } from '../components/links';
import { joined, List, Names } from '../components/List';
import { percent, range } from '../components/numbers';
import { Heading } from '../components/sections';
import { Table } from '../components/Table';
import { type PageInfo, usePage } from '../core/page-context';
import type { BuffSource, EntryId } from '../core/types';
import { type Data, turns } from './details';
import { type AttachSite, howFor, type Row, rowsOf } from './sources';

const CURE_ENTRIES: Readonly<Record<string, EntryId>> = {
  healing: 'items.potions.PotionOfHealing',
  removeCurse: 'items.scrolls.ScrollOfRemoveCurse',
  carpaccio: 'items.food.FrozenCarpaccio',
};

// 提前结束它的情形（用东西解除的另外从取数结果列）。
const ENDS: Readonly<Record<string, readonly string[]>> = {
  'actors.buffs.Barkskin': ['ends.reload'],
  'actors.buffs.Burning': ['ends.burningWater', 'ends.burningFrost'],
  'actors.buffs.Frost': ['ends.anyDamage'],
  'actors.buffs.Fury': ['ends.fury'],
  'actors.buffs.Invisibility': ['ends.invisibility'],
  'actors.buffs.Ooze': ['ends.ooze'],
  'actors.buffs.Roots': ['ends.roots'],
  'actors.buffs.Shadows': ['ends.shadows'],
  'actors.buffs.SnipersMark': ['ends.sniper'],
  'plants.Sungrass.Health': ['ends.herbalHealing'],
  'plants.Earthroot.Armor': ['ends.herbalArmor'],
};

/** 提前结束它的办法。一种也没有时什么都不写。 */
export function EndsEarly(props: { id: string; data: Data }) {
  const ctx = usePage();
  const { id, data } = props;
  const cures = (data.buffs[id]?.cures ?? []).map(({ how, chance }) => {
    const entry = CURE_ENTRIES[how];
    if (entry === undefined) {
      throw new Error(`没有 ${how} 对应的条目。`);
    }
    // 生命之泉做的就是治疗药剂做的事，写在同一行。
    const ways =
      how === 'healing'
        ? [<EntryLink id={entry} />, JournalFeature.desc(JournalFeature.WELL_OF_HEALTH)]
        : [<EntryLink id={entry} />];
    return (
      <>
        <Names items={ways} traditional />
        {chance < 1 && [' · ', ctx.common('chance'), ' ', percent(chance)]}
      </>
    );
  });
  const all = [...(ENDS[id] ?? []).map((key) => ctx.text(key)), ...cures];
  return (
    all.length > 0 && (
      <>
        <Heading>{ctx.text('head.ends')}</Heading>
        <List items={all} />
      </>
    )
  );
}

// 手机上放不下全部等级，只列这几级；完整的数在来源那一件的页面上。
const SHOWN_LEVELS: ReadonlySet<number> = new Set([0, 3, 6, 10]);

// 一个来源在各强化等级的数。
function LevelTable(props: { byLevel: NonNullable<BuffSource['byLevel']> }) {
  const ctx = usePage();
  const rows = props.byLevel.filter((row) => SHOWN_LEVELS.has(row.level));
  const columns: readonly (readonly [JSX.Element, readonly (JSX.Element | null)[]])[] = [
    [ctx.common('level'), rows.map((row) => row.level)],
    [ctx.common('duration'), rows.map((row) => row.turns && turns(row.turns))],
    [
      ctx.text('strength'),
      rows.map((row) => row.strength && range(row.strength.min, row.strength.max)),
    ],
    [ctx.common('chance'), rows.map((row) => percent(row.chance))],
  ];
  // 整列都没有值的不显示。
  const shown = columns.filter(([, cells]) => cells.some((cell) => cell !== null));
  return (
    <Table
      head={shown.map(([head]) => head)}
      rows={rows.map((_, i) => shown.map(([, cells]) => cells[i] ?? '—'))}
    />
  );
}

// 时长固定的状态，换成新值和重新计时是一回事。
const RESTARTS: ReadonlySet<string> = new Set(['actors.buffs.Burning', 'actors.buffs.Shadows']);

/** 和页首通用规则不一样的地方：累加、换成新值、取较大值。给出草稿里那几句话的键。 */
function notesOf(ctx: PageInfo, sites: readonly AttachSite[], row: Row): string[] {
  const stacking = howFor(sites, row.basis, ctx.shared.buffSources)?.stacking ?? 'none';
  const usual =
    stacking === 'none' ||
    stacking === 'atLeast' ||
    (stacking === 'replaces' && RESTARTS.has(row.basis.buff));
  return usual ? [] : [`stack.${stacking}`];
}

// 元素之戒能缩短的来源后面放记号；看得见的是菱形，读屏读出的是整句。
const Diamond = () => <span aria-hidden="true">◆</span>;

// 陷阱没有自己的条目，链到楼层页讲它的那一节。
const TRAP_ANCHORS: Readonly<Record<string, string>> = {
  'from.fireTrap': 'trap-fire',
  'from.paralyticTrap': 'trap-paralytic',
  'from.poisonTrap': 'trap-poison',
  'from.grippingTrap': 'trap-gripping',
};

function fromOf(ctx: PageInfo, from: BuffSource['from']): JSX.Element {
  if (typeof from === 'string') {
    return <EntryLink id={from} />;
  }
  const anchor = TRAP_ANCHORS[from.key];
  return anchor === undefined ? (
    ctx.textFrom(from)
  ) : (
    <PageLink page="floors" anchor={anchor}>
      {ctx.textFrom(from)}
    </PageLink>
  );
}

function SourceLine(props: { source: BuffSource; notes: readonly string[]; shorter: boolean }) {
  const ctx = usePage();
  const { source } = props;
  const parts: JSX.Element[] = [fromOf(ctx, source.from)];
  if (source.byLevel === null) {
    if (source.turns !== null) {
      parts.push(turns(source.turns));
    }
    if (source.strength !== null) {
      parts.push([ctx.text('strength'), ' ', range(source.strength.min, source.strength.max)]);
    }
    if (source.chance < 1) {
      parts.push([ctx.common('chance'), ' ', percent(source.chance)]);
    }
  }
  if (source.condition !== null) {
    parts.push(ctx.textFrom(source.condition));
  }
  parts.push(...props.notes.map((key) => ctx.text(key)));
  if (source.sampled) {
    parts.push(ctx.common('sampled'));
  }
  return (
    <>
      {joined(parts, ' · ')}
      {props.shorter && (
        <>
          {' '}
          <Diamond />
          <span class="hidden-text">{ctx.common('elementsShorten')}</span>
        </>
      )}
      {source.byLevel !== null && <LevelTable byLevel={source.byLevel} />}
    </>
  );
}

/** 造成这种状态的东西，一样一行。 */
export function Sources(props: { id: EntryId; sites: readonly AttachSite[] }) {
  const ctx = usePage();
  const { sites } = props;
  const rows = rowsOf(props.id, ctx.shared.buffSources);
  const notes = rows.map((row) => notesOf(ctx, sites, row));
  const shorter = rows.map(
    (row) => howFor(sites, row.basis, ctx.shared.buffSources)?.ring === true,
  );
  // 各来源的说明都一样时只写一次。
  const [first = []] = notes;
  const common =
    rows.length > 1 && notes.every((one) => String(one) === String(first)) ? first : [];
  return (
    rows.length > 0 && (
      <>
        <Heading>{ctx.common('causedBy')}</Heading>
        {shorter.includes(true) && (
          <p>
            <Diamond /> {ctx.common('elementsShorten')}
          </p>
        )}
        {common.length > 0 && (
          <p>
            {joined(
              common.map((key) => ctx.text(key)),
              ' · ',
            )}
          </p>
        )}
        <List
          items={rows.map((row, i) => (
            <SourceLine
              source={row.shown}
              notes={common.length > 0 ? [] : (notes[i] ?? [])}
              shorter={shorter[i] ?? false}
            />
          ))}
        />
      </>
    )
  );
}
