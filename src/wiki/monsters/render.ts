// 普通怪物页。每种怪一节：图、游戏里的说明、招式、数值、出现层数、掉落。

import { t } from '@logic/actors/mobs/i18n';
import { t as levelText } from '@logic/levels/i18n';
import { Mob } from '@logic/actors/mobs/Mob';
import type { RenderContext } from '../core/category';
import { objectOf } from '../core/game';
import { html, type Html, type HtmlValue, ltr, percent, range, table } from '../core/html';
import { mobSprite } from '../core/png';
import type { Drop, Range } from '../core/types';
import type { Data, MonsterRow } from './collect';
import { ASSUMED_STRENGTH_POTIONS } from './drops';

const span = ({ min, max }: Range): Html => range(min, max);
const chances = ({ min, max }: Range): Html =>
  min === max ? percent(min) : html`${percent(min)}–${percent(max)}`;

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
    add(ctx.common('hitsYou'), percent(monster.hitsYou ?? 0));
    add(ctx.common('youHit'), percent(monster.youHit ?? 0));
    add(ctx.text('compared'), ctx.text('warrior', { level: ltr(monster.reference) }));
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

function statTable(monster: MonsterRow, ctx: RenderContext): Html {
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
  return table([], rows);
}

// 层数多的怪每几层列一行，免得手机上太长。
const EVERY = 5;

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

function rangedSection(monster: MonsterRow, ctx: RenderContext): HtmlValue {
  if (monster.zap === undefined) {
    return null;
  }
  const { zap } = monster;
  const key = {
    'actors.mobs.Shaman': 'shamanZap',
    'actors.mobs.Warlock': 'warlockZap',
    'actors.mobs.Eye': 'gaze',
  }[monster.id];
  const weaken = monster.inflicts ?? [];
  return html`${ctx.heading(ctx.text('ranged'))}
    <p>${ctx.text(key ?? 'gaze')}</p>
    ${table(
      [],
      [
        [ctx.text('rangedDamage'), span(zap.damage)],
        ...(zap.wetDamage === null ? [] : [[ctx.text('rangedWet'), span(zap.wetDamage)]]),
        [ctx.text('attackTime'), ltr(zap.attackTime)],
        [ctx.common('hitsYou'), percent(zap.hitsYou)],
      ],
    )}
    ${weaken.map(
      (one) =>
        html`<p>
          ${ctx.text('weaken', {
            effect: ctx.link(one.buff),
            chance: percent(one.chance),
            turns: one.turns === null ? '' : span(one.turns),
          })}
        </p>`,
    )}`;
}

function floorTable(monster: MonsterRow, ctx: RenderContext): HtmlValue {
  if (monster.floors.length === 0) {
    return null;
  }
  return table(
    [ctx.common('depth'), ctx.text(monster.variantOf === null ? 'floorShare' : 'lateShare')],
    monster.floors.map(({ depth, chance }) => [ltr(depth), percent(chance)]),
  );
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

function dropSection(monster: MonsterRow, drops: readonly Drop[], ctx: RenderContext): HtmlValue {
  const own = drops.filter((drop) => drop.source === monster.id);
  if (own.length === 0) {
    return null;
  }
  const condition = (drop: Drop | undefined): HtmlValue => {
    const ref = drop?.condition ?? null;
    if (ref === null) {
      return null;
    }
    const open = ctx.language === 'zh-Hans' ? '（' : ' (';
    const close = ctx.language === 'zh-Hans' ? '）' : ')';
    return [open, ctx.textFrom(ref), close];
  };
  const one = (drop: Drop, note: boolean): Html =>
    html`<li>
      ${ctx.link(drop.item)}
      ${percent(drop.chance)}${
        drop.quantity !== null && [
          ' · ',
          ctx.text(drop.item === 'items.Gold' ? 'gold' : 'pieces', { n: span(drop.quantity) }),
        ]
      }${note && condition(drop)}
    </li>`;
  const category = own.filter((drop) => drop.viaCategory !== null);
  const single = own.filter((drop) => drop.viaCategory === null);
  // 雕像掉的是手里那件，各种武器的概率在上面的表里。
  if (monster.id === 'actors.mobs.Statue') {
    return html`${ctx.heading(ctx.common('drops'))}
      <p>${ctx.text('statueDrop')}</p>`;
  }
  const categoryKey = CATEGORY_KEYS[category[0]?.viaCategory ?? ''];
  const total = category.reduce((sum, drop) => sum + drop.chance, 0);
  return html`${ctx.heading(ctx.common('drops'))}
  ${
    categoryKey !== undefined &&
    html`<p>${ctx.text(categoryKey)} ${percent(total)}${condition(category[0])}</p>
      <ul>
        ${category.map((drop) => one(drop, false))}
      </ul>`
  }
  ${
    single.length > 0 &&
    html`<ul>
      ${single.map((drop) => one(drop, true))}
    </ul>`
  }
  ${
    monster.byGeneration !== undefined &&
    table(
      [
        ctx.text('timesSplit'),
        ctx.text('potionChance', { potion: ctx.link('items.potions.PotionOfHealing') }),
      ],
      monster.byGeneration.map((row) => [ltr(row.generation), percent(row.chance)]),
    )
  }`;
}

function section(monster: MonsterRow, data: Data, ctx: RenderContext): Html {
  const variant = data.monsters.find((other) => other.variantOf === monster.id);
  const lines = moves(monster, ctx);
  const where = WHERE[monster.id];
  return ctx.entry(
    monster.id,
    html`${sprite(monster.id, ctx)}
      <p>${description(monster.id, ctx)}</p>
      ${
        monster.variantOf !== null &&
        html`<p>
          ${ctx.text('variant', {
            base: ctx.link(monster.variantOf),
            chance: percent(monster.variantChance ?? 0),
          })}
        </p>`
      }
      ${variant !== undefined && html`<p>${ctx.text('hasVariant', { variant: ctx.link(variant.id) })}</p>`}
      ${where !== undefined && html`<p>${ctx.text(where, whereParams(monster, data, ctx))}</p>`}
      ${statTable(monster, ctx)}
      ${
        lines.length > 0 &&
        html`<ul>
          ${lines.map((line) => html`<li>${line}</li>`)}
        </ul>`
      }
      ${rangedSection(monster, ctx)} ${weaponTable(monster, data, ctx)}
      ${depthTables(monster, data, ctx)} ${floorTable(monster, ctx)}
      ${dropSection(monster, data.drops, ctx)}`,
  );
}

export function render(data: Data, ctx: RenderContext): Html {
  return html`<p>${ctx.text('introHit')}</p>
    ${data.monsters.map((monster) => section(monster, data, ctx))}
    ${ctx.heading(ctx.text('aboutFigures'))}
    <p>${ctx.text('introResist')}</p>
    <p>${ctx.text('introLevel')}</p>
    <p>${ctx.text('introDuration', { ring: ctx.link('items.rings.RingOfElements') })}</p>`;
}
