// 状态页：页首折叠着重复挂上和元素之戒的通用规则，再按状态一节一节列数值、提前解除的办法、免疫和来源。

import { Assets } from '@content/Assets';
import { JournalFeature } from '@logic/Journal';
import type { RenderContext } from '../core/category';
import { html, type Html, type HtmlValue, ltr, percent, range, table } from '../core/html';
import type { BuffSource, EntryId, Range } from '../core/types';
import type { BUFF_IDS, collect } from './collect';
import { type AttachSite, attachSites, howFor, type Row, rowsOf } from './sources';

type Data = ReturnType<typeof collect>;

const ICON = 16;
const ICONS_PER_ROW = 8;

function iconOf(ctx: RenderContext, icon: number, name: string): Html {
  return ctx.sprite(
    {
      sheet: Assets.BUFFS_LARGE,
      x: (icon % ICONS_PER_ROW) * ICON,
      y: Math.floor(icon / ICONS_PER_ROW) * ICON,
      width: ICON,
      height: ICON,
    },
    name,
  );
}

const turns = (ctx: RenderContext, value: Range | number): Html =>
  ctx.common('turns', {
    n: typeof value === 'number' ? ltr(value) : range(value.min, value.max),
  });

const CURE_ENTRIES: Readonly<Record<string, EntryId>> = {
  healing: 'items.potions.PotionOfHealing',
  removeCurse: 'items.scrolls.ScrollOfRemoveCurse',
  carpaccio: 'items.food.FrozenCarpaccio',
};

const lines = (items: readonly HtmlValue[]): Html =>
  html`<ul>
    ${items.map((item) => html`<li>${item}</li>`)}
  </ul>`;

const p = (value: HtmlValue): Html => html`<p>${value}</p>`;

function list(ctx: RenderContext, items: readonly HtmlValue[]): HtmlValue {
  const comma = ctx.language.startsWith('zh') ? '、' : ', ';
  return items.map((item, i) => [i > 0 && comma, item]);
}

const links = (ctx: RenderContext, ids: readonly EntryId[]): HtmlValue =>
  list(
    ctx,
    ids.map((id) => ctx.link(id)),
  );

// 生命之泉没有自己的条目，名字从游戏词条取。
function foodName(ctx: RenderContext, id: EntryId): HtmlValue {
  return id === 'actors.blobs.WaterOfHealth'
    ? JournalFeature.desc(JournalFeature.WELL_OF_HEALTH)
    : ctx.link(id);
}

/** 每个状态自己的数值。没有数值可说的状态只有那一句说明。 */
type Detail = (data: Data, ctx: RenderContext) => HtmlValue;

const t = (ctx: RenderContext, key: string, params?: Record<string, HtmlValue>): Html =>
  p(ctx.text(key, params));

const DETAILS: Readonly<Record<string, Detail>> = {
  'actors.buffs.Amok': (_, ctx) => t(ctx, 'does.amok', { rage: ctx.link('actors.buffs.Rage') }),
  'actors.buffs.Blindness': (_, ctx) => t(ctx, 'does.blindness'),
  'actors.buffs.Frost': (_, ctx) => t(ctx, 'does.frost'),
  'actors.buffs.Levitation': (_, ctx) => t(ctx, 'does.levitation'),
  'actors.buffs.Barkskin': (data, ctx) => [
    t(ctx, 'does.barkskinFrom', { carpaccio: ctx.link('items.food.FrozenCarpaccio') }),
    t(ctx, 'does.barkskin', {
      level: data.barkskin.level,
      armor: ltr(data.barkskin.armor),
      turns: ltr(data.barkskin.turns),
    }),
  ],
  'actors.buffs.Bleeding': (data, ctx) => [
    t(ctx, 'does.bleeding'),
    table(
      [ctx.text('head.level'), ctx.text('head.total'), ctx.text('head.average')],
      data.bleeding.byLevel.map((row) => [
        row.level,
        range(row.total.min, row.total.max),
        ltr(row.mean),
      ]),
    ),
  ],
  'actors.buffs.Burning': (data, ctx) => {
    const { damage } = data.burning.atHealth[0] ?? { damage: { min: 0, max: 0 } };
    return [
      t(ctx, 'does.burning', {
        damage: range(damage.min, damage.max),
        turns: ltr(data.burning.turns),
      }),
      table(
        [ctx.text('head.healthLeft'), ctx.text('head.goesOut')],
        data.burning.atHealth.map((row) => [percent(row.health), percent(row.goesOut)]),
      ),
    ];
  },
  'actors.buffs.Charm': (_, ctx) =>
    t(ctx, 'does.charm', { glyph: ctx.link('items.armor.glyphs.Affection') }),
  'actors.buffs.Combo': (_, ctx) =>
    t(ctx, 'does.combo', { page: ctx.pageLink('mechanics/combat') }),
  'actors.buffs.Cripple': (data, ctx) => t(ctx, 'does.cripple', { speed: percent(data.cripple) }),
  'actors.buffs.Disguise': (data, ctx) =>
    t(ctx, 'does.disguise', {
      turns: ltr(data.disguise.turns),
      again: ltr(data.disguise.again),
      well: JournalFeature.desc(JournalFeature.WELL_OF_TRANSMUTATION),
    }),
  'actors.buffs.Fury': (data, ctx) =>
    t(ctx, 'does.fury', {
      health: percent(data.fury.health),
      damage: ltr(data.fury.damage),
    }),
  'actors.buffs.GasesImmunity': (data, ctx) =>
    t(ctx, 'does.gases', { list: links(ctx, data.gases) }),
  'actors.buffs.Hunger': (data, ctx) => [
    t(ctx, 'does.hunger', {
      chance: percent(data.starving.chance),
      damage: ltr(data.starving.damage),
      shadows: ctx.link('actors.buffs.Shadows'),
    }),
    table(
      [
        ctx.text('head.hero'),
        ctx.text('head.hungry'),
        ctx.text('head.starving'),
        ctx.text('head.every'),
      ],
      data.hunger.map((row) => [
        ctx.text(row.heroClass === 'ROGUE' ? 'hero.rogue' : 'hero.others'),
        turns(ctx, row.hungry),
        turns(ctx, row.starving),
        turns(ctx, row.step),
      ]),
    ),
    table(
      [ctx.text('head.food'), ctx.text('head.restores')],
      data.foods.map((row) => [
        row.from === 'warlock' ? ctx.text('from.warlock') : foodName(ctx, row.from),
        row.turns === null ? ctx.text('food.all') : turns(ctx, row.turns),
      ]),
    ),
    p(ctx.text('hunger.more', { page: ctx.pageLink('mechanics/hunger') })),
  ],
  'actors.buffs.Light': (data, ctx) => t(ctx, 'does.light', { distance: ltr(data.light) }),
  'actors.buffs.Ooze': (data, ctx) => t(ctx, 'does.ooze', { damage: ltr(data.ooze.damage) }),
  'actors.buffs.Paralysis': (data, ctx) => [
    t(ctx, 'does.paralysis', { evasion: percent(data.paralysis.evasion) }),
    table(
      [ctx.text('head.damageTaken'), ctx.text('head.breaks')],
      data.paralysis.breaks.map((row) => [
        ctx.text('damageOf', { damage: ltr(row.damage), health: ltr(row.health) }),
        percent(row.chance),
      ]),
    ),
  ],
  'actors.buffs.Poison': (data, ctx) =>
    table(
      [ctx.text('head.left'), ctx.text('head.now'), ctx.text('head.total')],
      data.poison.byLeft.map((row) => [row.left, row.first, row.total]),
    ),
  'actors.buffs.Shadows': (data, ctx) =>
    t(ctx, 'does.shadows', {
      turns: range(data.shadows.left.min, data.shadows.left.max),
      slower: ltr(data.shadows.hungerSlower),
      garden: JournalFeature.desc(JournalFeature.GARDEN),
    }),
  'actors.buffs.Slow': (data, ctx) => [
    t(ctx, 'does.slowness'),
    table(
      [ctx.text('head.left'), ctx.text('head.actionTime')],
      data.slowness.map((row) => [row.left, ltr(`×${row.time}`)]),
    ),
  ],
  'actors.buffs.SnipersMark': (data, ctx) =>
    t(ctx, 'does.sniper', { time: percent(data.sniper.time) }),
  'actors.buffs.Terror': (data, ctx) => t(ctx, 'does.terror', { turns: ltr(data.terror) }),
  'actors.buffs.Weakness': (data, ctx) => t(ctx, 'does.weakness', { strength: ltr(data.weakness) }),
  'actors.blobs.SacrificialFire.Marked': (data, ctx) => t(ctx, 'does.marked'),
  'plants.Sungrass.Health': (data, ctx) =>
    t(ctx, 'does.herbalHealing', {
      share: percent(data.herbalHealing.share),
      turns: ltr(data.herbalHealing.every),
    }),
  'plants.Earthroot.Armor': (data, ctx) =>
    t(ctx, 'does.herbalArmor', { share: percent(data.herbalArmor.share) }),
  'items.armor.glyphs.Viscosity.DeferedDamage': (data, ctx) =>
    t(ctx, 'does.deferred', { damage: ltr(data.deferred.damage) }),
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

function endsEarly(id: string, data: Data, ctx: RenderContext): HtmlValue {
  const cures = (data.buffs[id]?.cures ?? []).map(({ how, chance }) => {
    const entry = CURE_ENTRIES[how];
    if (entry === undefined) {
      throw new Error(`没有 ${how} 对应的条目。`);
    }
    // 生命之泉做的就是治疗药剂做的事，写在同一行。
    const ways =
      how === 'healing'
        ? [ctx.link(entry), JournalFeature.desc(JournalFeature.WELL_OF_HEALTH)]
        : [ctx.link(entry)];
    return [list(ctx, ways), chance < 1 && [' · ', ctx.common('chance'), ' ', percent(chance)]];
  });
  const all = [...(ENDS[id] ?? []).map((key) => ctx.text(key)), ...cures];
  return all.length > 0 && [ctx.heading(ctx.text('head.ends')), lines(all)];
}

// 手机上放不下全部等级，只列这几级；完整的数在来源那一件的页面上。
const SHOWN_LEVELS: ReadonlySet<number> = new Set([0, 3, 6, 10]);

function atLevels(ctx: RenderContext, source: BuffSource): HtmlValue {
  if (source.byLevel === null) {
    return false;
  }
  const rows = source.byLevel.filter((row) => SHOWN_LEVELS.has(row.level));
  const columns: readonly (readonly [HtmlValue, readonly (HtmlValue | null)[]])[] = [
    [ctx.common('level'), rows.map((row) => row.level)],
    [ctx.common('duration'), rows.map((row) => row.turns && turns(ctx, row.turns))],
    [
      ctx.text('strength'),
      rows.map((row) => row.strength && range(row.strength.min, row.strength.max)),
    ],
    [ctx.common('chance'), rows.map((row) => percent(row.chance))],
  ];
  // 整列都没有值的不显示。
  const shown = columns.filter(([, cells]) => cells.some((cell) => cell !== null));
  return table(
    shown.map(([head]) => head),
    rows.map((_, i) => shown.map(([, cells]) => cells[i] ?? '—')),
  );
}

// 时长固定的状态，换成新值和重新计时是一回事。
const RESTARTS: ReadonlySet<string> = new Set(['actors.buffs.Burning', 'actors.buffs.Shadows']);

/** 和页首通用规则不一样的地方：累加、换成新值、取较大值。 */
function notesOf(ctx: RenderContext, sites: readonly AttachSite[], row: Row): Html[] {
  const stacking = howFor(sites, row.basis, ctx.shared.buffSources)?.stacking ?? 'none';
  const usual =
    stacking === 'none' ||
    stacking === 'atLeast' ||
    (stacking === 'replaces' && RESTARTS.has(row.basis.buff));
  return usual ? [] : [ctx.text(`stack.${stacking}`)];
}

// 元素之戒能缩短的来源后面放记号；看得见的是菱形，读屏读出的是整句。
const SHAPE = html`<span aria-hidden="true">◆</span>`;

const mark = (ctx: RenderContext): Html =>
  html` ${SHAPE}<span class="hidden-text">${ctx.common('elementsShorten')}</span>`;

const joined = (parts: readonly HtmlValue[]): HtmlValue =>
  parts.map((part, i) => [i > 0 && ' · ', part]);

// 陷阱没有自己的条目，链到楼层页讲它的那一节。
const TRAP_ANCHORS: Readonly<Record<string, string>> = {
  'from.fireTrap': 'trap-fire',
  'from.paralyticTrap': 'trap-paralytic',
  'from.poisonTrap': 'trap-poison',
  'from.grippingTrap': 'trap-gripping',
};

function fromOf(ctx: RenderContext, from: BuffSource['from']): HtmlValue {
  if (typeof from === 'string') {
    return ctx.link(from);
  }
  const anchor = TRAP_ANCHORS[from.key];
  return anchor === undefined
    ? ctx.textFrom(from)
    : ctx.pageLink('floors', ctx.textFrom(from), anchor);
}

function sourceLine(
  ctx: RenderContext,
  source: BuffSource,
  notes: readonly Html[],
  shorter: boolean,
): Html {
  const parts: HtmlValue[] = [fromOf(ctx, source.from)];
  if (source.byLevel === null) {
    if (source.turns !== null) {
      parts.push(turns(ctx, source.turns));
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
  parts.push(...notes);
  if (source.sampled) {
    parts.push(ctx.common('sampled'));
  }
  return html`${joined(parts)}${shorter && mark(ctx)}${atLevels(ctx, source)}`;
}

function sources(id: EntryId, ctx: RenderContext, sites: readonly AttachSite[]): HtmlValue {
  const rows = rowsOf(id, ctx.shared.buffSources);
  const notes = rows.map((row) => notesOf(ctx, sites, row));
  const shorter = rows.map(
    (row) => howFor(sites, row.basis, ctx.shared.buffSources)?.ring === true,
  );
  // 各来源的说明都一样时只写一次。
  const [first = []] = notes;
  const common =
    rows.length > 1 && notes.every((one) => String(one) === String(first)) ? first : [];
  return (
    rows.length > 0 && [
      ctx.heading(ctx.common('causedBy')),
      shorter.includes(true) && p([SHAPE, ' ', ctx.common('elementsShorten')]),
      common.length > 0 && p(joined(common)),
      lines(
        rows.map((row, i) =>
          sourceLine(
            ctx,
            row.shown,
            common.length > 0 ? [] : (notes[i] ?? []),
            shorter[i] ?? false,
          ),
        ),
      ),
    ]
  );
}

/** 页首折叠起来的通用规则：重复挂上时怎样算，元素之戒管什么。 */
function rules(data: Data, ctx: RenderContext): HtmlValue {
  const ring = ctx.link('items.rings.RingOfElements');
  return ctx.rules(
    ctx.text('rules.title', { ring: ctx.title('items.rings.RingOfElements') }),
    html`${p([
      ctx.text('rules.repeat'),
      !ctx.language.startsWith('zh') && ' ',
      ctx.common('timerRestarts'),
    ])}
    ${ctx.heading(ring)} ${p(ctx.text('ring'))}
    ${table(
      [ctx.common('level'), ctx.text('head.ringDuration'), ctx.text('head.ringResist')],
      data.ring.map((row) => [row.level, percent(row.duration), percent(row.resist)]),
    )}
    ${p(ctx.text('ringCursed'))}`,
  );
}

// 这几个状态的数值句子已经把它是什么说全了，不再另写一句。
const DETAILS_SAY_IT: ReadonlySet<string> = new Set([
  'actors.buffs.Fury',
  'actors.buffs.GasesImmunity',
  'actors.buffs.SnipersMark',
  'actors.buffs.Weakness',
]);

/** 条目编号到草稿里说明句子的键。 */
export function aboutKey(id: (typeof BUFF_IDS)[number]): string {
  return `about.${id.split('.').at(-1) === 'Armor' ? 'HerbalArmor' : (id.split('.').at(-1) ?? id)}`;
}

export function render(data: Data, ctx: RenderContext): Html {
  const sites = attachSites();
  const sections = Object.keys(data.buffs).map((id) => {
    const immune = data.buffs[id]?.immune ?? [];
    return ctx.entry(
      id,
      html`${iconOf(ctx, data.iconOf[id] ?? 0, ctx.title(id))}
      ${!DETAILS_SAY_IT.has(id) && p(ctx.text(aboutKey(id)))} ${DETAILS[id]?.(data, ctx)}
      ${endsEarly(id, data, ctx)}
      ${immune.length > 0 && [ctx.heading(ctx.text('head.immune')), p(links(ctx, immune))]}
      ${sources(id, ctx, sites)}`,
    );
  });
  return html`${rules(data, ctx)} ${sections}`;
}
