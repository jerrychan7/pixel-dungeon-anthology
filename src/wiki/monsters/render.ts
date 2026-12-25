// 普通怪物页。每种怪一节：图、游戏里的说明、招式、数值、出现层数、掉落。

import { t } from '@logic/actors/mobs/i18n';
import { t as levelText } from '@logic/levels/i18n';
import { Mob } from '@logic/actors/mobs/Mob';
import type { RenderContext } from '../core/category';
import { objectOf } from '../core/game';
import { html, type Html, type HtmlValue, ltr, percent, range, table } from '../core/html';
import { mobSprite } from '../core/png';
import type { OverviewRow } from '../components/Overview';
import { overview } from '../core/context';
import type { Drop, Range } from '../core/types';
import { type Data, type MonsterRow, QUEST_DEPTHS } from './collect';
import { REGULAR_DEPTHS } from './floors';
import { ASSUMED_STRENGTH_POTIONS } from './drops';

const span = ({ min, max }: Range): Html => range(min, max);
const chances = ({ min, max }: Range): Html =>
  min === max
    ? percent(min)
    : html`<bdi dir="ltr" class="wraps">${percent(min)}–${percent(max)}</bdi>`;

/** 游戏里的说明。雕像的说明要填手里武器的名字，这里填「武器」；两边的下划线是游戏里的高亮记号。 */
function description(id: string, ctx: RenderContext): string {
  const mob = objectOf(id);
  if (!(mob instanceof Mob)) {
    throw new TypeError(`${id} 不是怪物。`);
  }
  const text =
    id === 'actors.mobs.Statue'
      ? t('Statue.desc', {
          weapon: ctx.language === 'zh-Hans' ? '武器' : 'weapon',
        })
      : mob.description();
  return text.replaceAll('_', '');
}

function sprite(id: string, ctx: RenderContext): Html {
  const mob = objectOf(id);
  if (!(mob instanceof Mob) || mob.spriteId === null) {
    throw new TypeError(`${id} 没有图。`);
  }
  return ctx.sprite(mobSprite(mob.spriteId), mob.name);
}

type Say = (key: string, params?: Readonly<Record<string, HtmlValue>>) => void;

// 没有数的几句话，按怪分。
const PLAIN: Readonly<Record<string, readonly string[]>> = {
  Thief: ['steal'],
  Bandit: ['steal'],
  Bat: ['batHeal'],
  Scorpio: ['keepAway'],
  Acidic: ['keepAway', 'splash'],
  FetidRat: ['gas'],
};

// 攻击挂状态的怪说哪一句。术士的虚弱写在远程攻击那一段。
const ON_HIT: Readonly<Record<string, string>> = {
  Albino: 'bleed',
  Bandit: 'blind',
  Spinner: 'poison',
  Elemental: 'burn',
  Senior: 'paralyse',
  Succubus: 'charm',
  Scorpio: 'cripple',
  Acidic: 'cripple',
};

function attackMoves(monster: MonsterRow, ctx: RenderContext, say: Say): void {
  const name = monster.id.replace('actors.mobs.', '');
  const key = ON_HIT[name];
  if (key !== undefined) {
    for (const one of monster.inflicts ?? []) {
      say(key, {
        chance: percent(one.chance),
        turns: one.turns !== null && span(one.turns),
        effect: ctx.link(one.buff),
        burn: ltr(monster.burnTurns ?? 0),
      });
    }
  }
  if (monster.blink !== undefined) {
    say('blink', { n: ltr(monster.blink.over), steps: ltr(monster.blink.steps) });
  }
  if (monster.gold !== undefined) {
    say('fleeGold', { n: ltr(monster.gold) });
  }
  if (monster.stolenGold !== undefined) {
    const { chance, share } = monster.stolenGold;
    say('mimicGold', { chance: percent(chance), share: ltr(`${share.min}–${share.max}%`) });
  }
}

function otherMoves(monster: MonsterRow, ctx: RenderContext, say: Say): void {
  if (monster.frostDamage !== undefined) {
    say('frost', { damage: span(monster.frostDamage) });
  }
  if (monster.enraged !== undefined) {
    const { below, damage } = monster.enraged;
    say('enraged', { health: ltr(below), damage: span(damage) });
  }
  if (monster.explosion !== undefined) {
    say('explosion', { damage: span(monster.explosion) });
  }
  if (monster.regeneration !== undefined) {
    say('curse', {
      n: ltr(monster.regeneration),
      // 走一步花的回合数是速度的倒数。
      turns: ltr(1 / monster.speed),
      ghost: ctx.link('actors.mobs.npcs.Ghost'),
    });
  }
}

// 招式。
function moves(monster: MonsterRow, ctx: RenderContext): HtmlValue[] {
  const lines: HtmlValue[] = [];
  const say: Say = (key, params) => {
    lines.push(ctx.text(key, params));
  };
  for (const key of PLAIN[monster.id.replace('actors.mobs.', '')] ?? []) {
    say(key);
  }
  if (monster.id === 'actors.mobs.Statue') {
    say('statueHit', {
      terror: ctx.link('actors.buffs.Terror'),
      amok: ctx.link('actors.buffs.Amok'),
      lullaby: ctx.link('items.scrolls.ScrollOfLullaby'),
    });
  }
  if (monster.disarm !== undefined) {
    say('disarm', {
      chance: percent(monster.disarm),
      knuckles: ctx.link('items.weapon.melee.Knuckles'),
    });
  }
  if (monster.splits !== undefined) {
    say('split', {
      burning: ctx.link('actors.buffs.Burning'),
      poison: ctx.link('actors.buffs.Poison'),
    });
  }
  attackMoves(monster, ctx, say);
  otherMoves(monster, ctx, say);
  return lines;
}

const WHERE: Readonly<Record<string, string>> = {
  'actors.mobs.Statue': 'whereStatue',
  'actors.mobs.Piranha': 'wherePiranha',
  'actors.mobs.Wraith': 'whereWraith',
  'actors.mobs.Mimic': 'whereMimic',
  'actors.mobs.FetidRat': 'whereFetid',
  'actors.mobs.CursePersonification': 'whereCurse',
};

// 出现位置那句话里要填的名字和层数。
function whereParams(
  monster: MonsterRow,
  data: Data,
  ctx: RenderContext,
): Readonly<Record<string, HtmlValue>> {
  return {
    from: ltr(data.mimicFloors.chests),
    first: ltr(1),
    king: ltr(data.mimicFloors.king),
    ghost: ctx.link('actors.mobs.npcs.Ghost'),
    skull: ctx.link('items.quest.RatSkull'),
    rat: ctx.link('actors.mobs.Rat'),
    gnoll: ctx.link('actors.mobs.Gnoll'),
    crab: ctx.link('actors.mobs.Crab'),
    treasury: ctx.link('rooms.TREASURY'),
    ratKing: ctx.link('rooms.RAT_KING'),
    room: ctx.link(monster.id === 'actors.mobs.Piranha' ? 'rooms.POOL' : 'rooms.STATUE'),
  };
}

// 电击不只来自一处，逐个列出，读者从别的页能对上。
function electricity(ctx: RenderContext): Html {
  return ctx.text('source.Electricity', {
    wand: ctx.link('items.wands.WandOfLightning'),
    shock: ctx.link('items.weapon.enchantments.Shock'),
    potential: ctx.link('items.armor.glyphs.Potential'),
    trap: levelText('Level.lightningTrapName'),
  });
}

function names(sources: readonly string[], ctx: RenderContext): HtmlValue {
  const separator = ctx.language === 'zh-Hans' ? '、' : ', ';
  const one = (source: string): HtmlValue => {
    // 写成「某附魔的效果」，免得读成整把武器不起作用。
    if (source.startsWith('items.weapon.enchantments.')) {
      return ctx.text('enchantEffect', { name: ctx.link(source) });
    }
    if (source === 'Electricity') {
      return electricity(ctx);
    }
    return source.includes('.') ? ctx.link(source) : ctx.text(`source.${source}`);
  };
  return sources.map((source, i) => [i > 0 && separator, one(source)]);
}

type Add = (label: HtmlValue, value: HtmlValue) => void;

function combatRows(monster: MonsterRow, ctx: RenderContext, add: Add): void {
  // 生命、伤害、护甲随层数变的写在按层的表里。
  if (monster.byDepth === undefined) {
    add(ctx.common('health'), ltr(monster.health));
    if (monster.damage !== null) {
      // 巨蝎只隔着距离打，伤害不能叫近战伤害。
      const apart = PLAIN[monster.id.replace('actors.mobs.', '')]?.includes('keepAway') ?? false;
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

function experienceValue(monster: MonsterRow, ctx: RenderContext): HtmlValue {
  if (monster.experience === 0) {
    return ctx.text('none');
  }
  // 英雄最高三十级，上限到了三十就等于没有上限。
  return monster.maxLevel < 30
    ? ctx.text('experienceValue', { n: ltr(monster.experience), level: ltr(monster.maxLevel) })
    : ltr(monster.experience);
}

function statRows(monster: MonsterRow, ctx: RenderContext): HtmlValue[][] {
  const rows: HtmlValue[][] = [];
  const add: Add = (label, value) => {
    rows.push([label, value]);
  };
  combatRows(monster, ctx, add);
  const [first] = monster.byDepth ?? [];
  if (first === undefined) {
    add(ctx.common('experience'), experienceValue(monster, ctx));
  } else {
    for (const { label, cell } of depthColumns(monster, ctx).fixed) {
      // 经验每层一样时照样带上英雄等级的上限；护甲是 0 时不写。
      if (label.toString() === ctx.common('experience').toString()) {
        add(label, experienceValue(monster, ctx));
      } else if (label.toString() !== ctx.common('armor').toString() || first.armor > 0) {
        add(label, cell(first));
      }
    }
  }
  if (monster.resistances.length > 0) {
    add(ctx.text('resists'), names(monster.resistances, ctx));
  }
  if (monster.immunities.length > 0) {
    add(ctx.text('immune'), names(monster.immunities, ctx));
  }
  return rows;
}

// 出现层数写成一行。稀有变种替换的概率已经在上面说过，只列层数。
function floorRow(monster: MonsterRow, ctx: RenderContext): HtmlValue[][] {
  if (monster.floors.length === 0) {
    return [];
  }
  const zh = ctx.language === 'zh-Hans';
  const value = monster.floors.map(({ depth, chance }, i) => [
    i > 0 && (zh ? '、' : ', '),
    ltr(depth),
    monster.variantOf === null && [zh ? '（' : ' (', percent(chance), zh ? '）' : ')'],
  ]);
  return [[ctx.text('floors'), value]];
}

function statTable(monster: MonsterRow, data: Data, ctx: RenderContext): Html {
  const base = data.monsters.find((other) => other.id === monster.variantOf);
  let rows = statRows(monster, ctx);
  if (base !== undefined) {
    const shared = new Set(statRows(base, ctx).map((row) => String(html`${row}`)));
    rows = rows.filter((row) => !shared.has(String(html`${row}`)));
  }
  return table([], [...rows, ...floorRow(monster, ctx)]);
}

// 层数多的怪每几层列一行，免得手机上太长。
const EVERY = 10;

type DepthRow = NonNullable<MonsterRow['byDepth']>[number];

// 表里每一列。整列一样的不进表，写在上面的数值里。
function depthColumns(monster: MonsterRow, ctx: RenderContext) {
  const statue = monster.id === 'actors.mobs.Statue';
  const columns: { label: Html; cell: (row: DepthRow) => Html }[] = [
    { label: ctx.common('health'), cell: (row) => ltr(row.health) },
    ...(statue
      ? []
      : [
          {
            label: ctx.text('meleeDamage'),
            cell: (row: DepthRow) => (row.damage === null ? ltr('') : span(row.damage)),
          },
        ]),
    { label: ctx.common('armor'), cell: (row) => range(0, row.armor) },
    { label: ctx.common('experience'), cell: (row) => ltr(row.experience) },
    { label: ctx.common('hitsYou'), cell: (row) => chances(row.hitsYou) },
    { label: ctx.common('youHit'), cell: (row) => percent(row.youHit) },
  ];
  const rows = monster.byDepth ?? [];
  const same = (cell: (row: DepthRow) => Html): boolean =>
    new Set(rows.map((row) => cell(row).toString())).size === 1;
  return {
    fixed: columns.filter(({ cell }) => same(cell)),
    moving: columns.filter(({ cell }) => !same(cell)),
  };
}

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

function depthTables(monster: MonsterRow, data: Data, ctx: RenderContext): HtmlValue {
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
  return html`${ctx.heading(ctx.text('byDepth'))}
  ${long && html`<p>${ctx.text('betweenRows')}${step !== null && ctx.text('healthStep', { n: ltr(step) })}</p>`}
  ${table(
    [ctx.common('depth'), ...moving.map(({ label }) => label)],
    rows.map((row) => [ltr(row.depth), ...moving.map(({ cell }) => cell(row))]),
  )}`;
}

// 远程攻击。
function rangedLines(monster: MonsterRow, ctx: RenderContext): HtmlValue[] {
  if (monster.zap === undefined) {
    return [];
  }
  const { zap } = monster;
  const key =
    {
      'actors.mobs.Shaman': 'shamanZap',
      'actors.mobs.Warlock': 'warlockZap',
      'actors.mobs.Eye': 'gaze',
    }[monster.id] ?? 'gaze';
  return [
    ctx.text(key, {
      damage: span(zap.damage),
      wet: zap.wetDamage !== null && span(zap.wetDamage),
      time: ltr(zap.attackTime),
      hit: percent(zap.hitsYou),
    }),
    ...(monster.inflicts ?? []).map((one) =>
      ctx.text('weaken', {
        effect: ctx.link(one.buff),
        chance: percent(one.chance),
        turns: one.turns === null ? '' : span(one.turns),
      }),
    ),
  ];
}

function weaponTable(monster: MonsterRow, data: Data, ctx: RenderContext): HtmlValue {
  if (monster.weapons === undefined) {
    return null;
  }
  return html`<p>
      ${ctx.text('statueTable', {
        chance: percent(data.statueUpgraded),
        count: ltr(ASSUMED_STRENGTH_POTIONS.statue),
        potion: ctx.link('items.potions.PotionOfStrength'),
      })}
    </p>
    ${table(
      [
        ctx.text('weapon'),
        ctx.text('meleeDamage'),
        ctx.text('attackTime'),
        ctx.text('accuracy'),
        ctx.common('chance'),
      ],
      monster.weapons.map((one) => [
        ctx.link(one.weapon),
        span(one.damage),
        ltr(one.attackTime),
        ltr(`×${one.accuracy}`),
        percent(one.chance),
      ]),
    )}`;
}

const CATEGORY_KEYS: Readonly<Record<string, string>> = {
  SCROLL: 'anyScroll',
  POTION: 'anyPotion',
  WEAPON: 'anyWeapon',
};

// 几项掉落连成一段，省得每项占一行。
function dropList(drops: readonly Drop[], note: (drop: Drop) => HtmlValue, ctx: RenderContext) {
  const separator = ctx.language === 'zh-Hans' ? '、' : ', ';
  return drops.map((drop, i) => [
    i > 0 && separator,
    ctx.link(drop.item),
    ' ',
    percent(drop.chance),
    drop.quantity !== null && [
      ' · ',
      ctx.text(drop.item === 'items.Gold' ? 'gold' : 'pieces', { n: span(drop.quantity) }),
    ],
    note(drop),
  ]);
}

function dropNote(monster: MonsterRow, drop: Drop, ctx: RenderContext): HtmlValue {
  const ref = drop.condition;
  // 平常掉落的等级上限在页首说过一次。
  if (ref === null || (typeof ref === 'object' && 'key' in ref && ref.key === 'ifLevel')) {
    return null;
  }
  const open = ctx.language === 'zh-Hans' ? '（' : ' (';
  const close = ctx.language === 'zh-Hans' ? '）' : ')';
  return [open, ctx.textFrom(ref), close];
}

// 稀有变种掉的和常见种一样时不重复列。
function sameDrops(monster: MonsterRow, data: Data): boolean {
  const list = (id: string): string =>
    JSON.stringify(
      data.drops.filter((drop) => drop.source === id).map((drop) => ({ ...drop, source: '' })),
    );
  return monster.variantOf !== null && list(monster.id) === list(monster.variantOf);
}

function swarmChances(monster: MonsterRow, ctx: RenderContext): HtmlValue {
  if (monster.byGeneration === undefined) {
    return null;
  }
  const separator = ctx.language === 'zh-Hans' ? '、' : ', ';
  return html`<p>
    ${ctx.text('splitChance', {
      potion: ctx.link('items.potions.PotionOfHealing'),
      times: monster.byGeneration.map((row, i) => [i > 0 && separator, ltr(row.generation)]),
      list: monster.byGeneration.map((row, i) => [i > 0 && separator, percent(row.chance)]),
    })}
  </p>`;
}

function dropSection(monster: MonsterRow, data: Data, ctx: RenderContext): HtmlValue {
  const own = data.drops.filter((drop) => drop.source === monster.id);
  if (own.length === 0) {
    return null;
  }
  if (monster.variantOf !== null && sameDrops(monster, data)) {
    return html`<p>${ctx.text('sameDrops', { base: ctx.link(monster.variantOf) })}</p>`;
  }
  const heading = ctx.heading(ctx.common('drops'));
  // 雕像掉的是手里那件，各种武器的概率在上面的表里。
  if (monster.id === 'actors.mobs.Statue') {
    return html`${heading}
      <p>${ctx.text('statueDrop')}</p>`;
  }
  const category = own.filter((drop) => drop.viaCategory !== null);
  const single = own.filter((drop) => drop.viaCategory === null);
  const categoryKey = CATEGORY_KEYS[category[0]?.viaCategory ?? ''];
  const total = category.reduce((sum, drop) => sum + drop.chance, 0);
  const [head] = category;
  const colon = ctx.language === 'zh-Hans' ? '：' : ': ';
  return html`${heading}
  ${
    categoryKey !== undefined &&
    head !== undefined &&
    html`<p>
      ${ctx.text(categoryKey)}
      ${percent(total)}${dropNote(monster, head, ctx)}${colon}${dropList(category, () => null, ctx)}
    </p>`
  }
  ${
    monster.id === 'actors.mobs.Skeleton' &&
    html`<p>
      ${ctx.text('skeletonWeapon', {
        count: ltr(ASSUMED_STRENGTH_POTIONS.skeleton),
        potion: ctx.link('items.potions.PotionOfStrength'),
      })}
    </p>`
  }
  ${
    single.length > 0 &&
    html`<p>${dropList(single, (drop) => dropNote(monster, drop, ctx), ctx)}</p>`
  }
  ${swarmChances(monster, ctx)}`;
}

function section(monster: MonsterRow, data: Data, ctx: RenderContext): Html {
  const variant = data.monsters.find((other) => other.variantOf === monster.id);
  const lines = [...moves(monster, ctx), ...rangedLines(monster, ctx)];
  const where = WHERE[monster.id];
  return ctx.entry(
    monster.id,
    html`${sprite(monster.id, ctx)}
    ${
      // 变种的游戏内说明和常见种一字不差时不重复。
      (monster.variantOf === null ||
        description(monster.id, ctx) !== description(monster.variantOf, ctx)) &&
      html`<p>${description(monster.id, ctx)}</p>`
    }
    ${
      monster.variantOf !== null &&
      html`<p>
        ${ctx.text('variant', {
          base: ctx.link(monster.variantOf),
          chance: percent(monster.variantChance ?? 0),
        })}
        ${ctx.text('sameAsBase', { base: ctx.link(monster.variantOf) })}
      </p>`
    }
    ${variant !== undefined && html`<p>${ctx.text('hasVariant', { variant: ctx.link(variant.id) })}</p>`}
    ${where !== undefined && html`<p>${ctx.text(where, whereParams(monster, data, ctx))}</p>`}
    ${statTable(monster, data, ctx)}
    ${
      lines.length > 0 &&
      html`<ul>
        ${lines.map((line) => html`<li>${line}</li>`)}
      </ul>`
    }
    ${weaponTable(monster, data, ctx)} ${depthTables(monster, data, ctx)}
    ${dropSection(monster, data, ctx)}`,
  );
}

// 几个层数写成几段。中间只隔着不出普通怪物的层（首领层等）时算连着。
function floorRuns(depths: readonly number[], ctx: RenderContext): HtmlValue {
  const runs: { from: number; to: number }[] = [];
  for (const depth of depths) {
    const last = runs.at(-1);
    if (last !== undefined && REGULAR_DEPTHS.every((one) => one <= last.to || one >= depth)) {
      last.to = depth;
    } else {
      runs.push({ from: depth, to: depth });
    }
  }
  const separator = ctx.language === 'zh-Hans' ? '、' : ', ';
  return runs.map(({ from, to }, i) => [i > 0 && separator, range(from, to)]);
}

// 有固定出怪层的按最早出现的层排，稀有变种紧跟常见种。其余的（任务、特殊房间等）另成一组。
function overviewGroups(data: Data): MonsterRow[][] {
  const first = (monster: MonsterRow): number => monster.floors[0]?.depth ?? 0;
  const spawned = data.monsters.filter((monster) => monster.floors.length > 0);
  const common = spawned
    .filter((monster) => monster.variantOf === null)
    .toSorted((a, b) => first(a) - first(b));
  return [
    common.flatMap((monster) => [
      monster,
      ...spawned.filter((one) => one.variantOf === monster.id),
    ]),
    data.monsters.filter((monster) => monster.floors.length === 0),
  ];
}

// 只从远处打的怪，它的伤害和打中你的概率都标「远程」。
function onlyRanged(monster: MonsterRow): boolean {
  return PLAIN[monster.id.replace('actors.mobs.', '')]?.includes('keepAway') ?? false;
}

// 总表里一个怪在某一层的数。
interface Figures {
  readonly health: number;
  readonly damage: Range | null;
  readonly armor: number;
  readonly youHit: number;
  readonly hitsYou: Range;
}

const single = (value: number): Range => ({ min: value, max: value });

// 数值固定的怪只有一份；随层数变的给第一层和最后一层两份。
function figures(monster: MonsterRow): readonly Figures[] {
  const rows = monster.byDepth;
  if (rows === undefined) {
    const { health, damage, armor, youHit = 0, hitsYou = 0 } = monster;
    return [{ health, damage, armor, youHit, hitsYou: single(hitsYou) }];
  }
  return [rows.at(0), rows.at(-1)].flatMap((row) => (row === undefined ? [] : [row]));
}

// 第一层和最后一层的数分两行；两行一样时只写一行。
function twoFloors(ends: readonly Figures[], cell: (one: Figures) => Html): HtmlValue {
  const [first = html``, last = first] = ends.map(cell);
  return String(first) === String(last)
    ? first
    : [first, html`<br /><bdi dir="ltr" class="wraps arrow">→ ${last}</bdi>`];
}

function rangedLine(value: Html, ctx: RenderContext): Html {
  return html`<small>${ctx.text('rangedTag')}<br />${value}</small>`;
}

function damageCell(monster: MonsterRow, ctx: RenderContext): HtmlValue {
  // 活化石像的伤害随手里的武器变，写在条目的表里。
  if (monster.weapons !== undefined) {
    return ctx.link(monster.id, ctx.text('byWeapon'));
  }
  const value = twoFloors(figures(monster), ({ damage }) =>
    damage === null ? html`` : span(damage),
  );
  if (onlyRanged(monster)) {
    return html`<small>${ctx.text('rangedTag')}</small>${value}`;
  }
  return [value, monster.zap !== undefined && rangedLine(span(monster.zap.damage), ctx)];
}

function hitsYouCell(monster: MonsterRow, ctx: RenderContext): HtmlValue {
  const value = twoFloors(figures(monster), ({ hitsYou }) => chances(hitsYou));
  // 邪眼没有近战，取到的命中率就是光束的。
  if (onlyRanged(monster) || (monster.damage === null && monster.zap !== undefined)) {
    return html`<small>${ctx.text('rangedTag')}</small>${value}`;
  }
  return [value, monster.zap !== undefined && rangedLine(percent(monster.zap.hitsYou), ctx)];
}

// 名字下面的小字：稀有变种，或者分两行的数各是哪一层。
function nameTag(monster: MonsterRow, ctx: RenderContext): Html | false {
  if (monster.variantOf !== null) {
    return ctx.text('variantTag');
  }
  const first = monster.byDepth?.at(0);
  const last = monster.byDepth?.at(-1);
  return (
    first !== undefined &&
    last !== undefined &&
    html`${ctx.common('floor', { depth: ltr(first.depth) })} →<br />
      ${ctx.common('floor', { depth: ltr(last.depth) })}`
  );
}

function overviewRow(monster: MonsterRow, ctx: RenderContext): OverviewRow {
  const ends = figures(monster);
  const { id } = monster;
  const mob = objectOf(id);
  if (!(mob instanceof Mob) || mob.spriteId === null) {
    throw new TypeError(`${id} 没有图。`);
  }
  const tag = nameTag(monster, ctx);
  const name = ctx.link(
    id,
    html`${ctx.sprite(mobSprite(mob.spriteId))}<span
        >${ctx.title(id)}${tag !== false && html`<small>${tag}</small>`}</span
      >`,
  );
  const depths =
    monster.floors.length > 0
      ? monster.floors.map(({ depth }) => depth)
      : (monster.byDepth?.map(({ depth }) => depth) ?? QUEST_DEPTHS);
  return {
    name,
    cells: [
      floorRuns(depths, ctx),
      twoFloors(ends, ({ health }) => ltr(health)),
      damageCell(monster, ctx),
      twoFloors(ends, ({ youHit }) => percent(youHit)),
      hitsYouCell(monster, ctx),
      twoFloors(ends, ({ armor }) => range(0, armor)),
    ],
  };
}

function monsterOverview(data: Data, ctx: RenderContext): Html {
  return overview(ctx, [
    {
      caption: ctx.common('page.monsters'),
      columns: [
        { label: ctx.text('monster') },
        { label: ctx.common('depth') },
        { label: ctx.common('health') },
        { label: ctx.common('damage') },
        { label: ctx.common('youHit') },
        { label: ctx.common('hitsYou'), wide: true },
        { label: ctx.common('armor'), wide: true },
      ],
      note: ctx.text('hitAgainst'),
      groups: overviewGroups(data).map((group, i) => ({
        ...(i > 0 && { heading: ctx.text('notSpawned') }),
        rows: group.map((one) => overviewRow(one, ctx)),
      })),
    },
  ]);
}

export function render(data: Data, ctx: RenderContext): Html {
  const rules = html`<p>${ctx.text('introHit')}</p>
    <p>${ctx.text('introResist')}</p>
    <p>${ctx.text('introLevel', { n: ltr(data.lootMargin) })}</p>
    <p>${ctx.text('introDuration', { ring: ctx.link('items.rings.RingOfElements') })}</p>`;
  return html`${monsterOverview(data, ctx)} ${ctx.rules(ctx.text('aboutFigures'), rules)}
    <p>
      ${ctx.text('respawnPointer', { page: ctx.pageLink('floors', undefined, 'new-monsters') })}
    </p>
    ${data.monsters.map((monster) => section(monster, data, ctx))}`;
}
