// 武器页和护甲页的正文。

import { itemChances } from '@content/item-chances';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { capitalizeShown } from '@shared/i18n';
import { ANCHORS } from '../core/anchors';
import type { RenderContext } from '../core/category';
import { itemOf } from '../core/game';
import { html, type Html, type HtmlValue, ltr, percent, range, table } from '../core/html';
import type { PageId } from '../core/pages';
import { itemSprite } from '../core/png';
import type { EntryId, Range } from '../core/types';
import { ARMOR_IDS, CLASS_ARMORS, type collect, MELEE_IDS, MISSILE_IDS } from './collect';

type Data = ReturnType<typeof collect>;

/** 要先完成小恶魔任务才有商店的层。 */
const LAST_SHOP = 21;

/** 表里列到的最高等级，再往上用一行写每级的变化。 */
const TOP_LEVEL = 5;

function must<T>(value: T | undefined): T {
  if (value === undefined) {
    throw new Error('取数结果里缺这一项。');
  }
  return value;
}

const span = ({ min, max }: Range): Html => range(min, max);
// 强化等级带正负号。
const signed = (level: number): Html => ltr(level > 0 ? `+${level}` : `${level}`);
const list = (values: readonly HtmlValue[]): Html =>
  html`<ul>
    ${values.map((value) => html`<li>${value}</li>`)}
  </ul>`;
const facts = (rows: readonly (readonly [HtmlValue, HtmlValue])[]): Html => table([], rows);
const paragraph = (text: HtmlValue): Html => html`<p>${text}</p>`;

// 连续的层数合成一段。
function floorRanges(depths: readonly number[]): Html[] {
  const groups: { from: number; to: number }[] = [];
  for (const depth of depths.toSorted((a, b) => a - b)) {
    const last = groups.at(-1);
    if (last !== undefined && depth <= last.to + 1) {
      last.to = depth;
    } else {
      groups.push({ from: depth, to: depth });
    }
  }
  return groups.map(({ from, to }, i) => html`${i > 0 && ', '}${range(from, to)}`);
}

function sources(data: Data, ctx: RenderContext, id: EntryId): Html {
  const lines: HtmlValue[] = [];
  const starts = data.starting.flatMap(({ heroClass, items }) =>
    items.filter(({ item }) => item === id).map(({ quantity }) => ({ heroClass, quantity })),
  );
  if (starts.length > 0) {
    lines.push(
      html`${ctx.text('starts')}:
      ${starts.map(
        ({ heroClass, quantity }, i) =>
          html`${i > 0 && ' · '}${capitalizeShown(HeroClass.title(heroClass))}${
            quantity > 1 && html` ${ltr(`×${quantity}`)}`
          }`,
      )}`,
    );
  }
  for (const shop of data.shops.filter(({ item }) => item === id)) {
    const words = { depth: shop.depth, price: shop.price };
    const sold =
      shop.outOf === 1
        ? ctx.text('sold', words)
        : ctx.text('soldSometimes', { ...words, chance: percent(1 / shop.outOf) });
    lines.push(
      shop.depth === LAST_SHOP
        ? html`${sold} ${ctx.text('needsImp', { imp: ctx.link('actors.mobs.npcs.Imp') })}`
        : sold,
    );
  }
  for (const [pool, key] of [
    [itemChances.WEAPON, 'randomFind'],
    [itemChances.ARMOR, 'randomArmor'],
  ] as const) {
    if (pool.some((entry) => entry.id === id && entry.chance > 0)) {
      lines.push(ctx.text(key));
    }
  }
  for (const drop of ctx.shared.drops.filter(({ item }) => item === id)) {
    lines.push(
      html`${ctx.common('droppedBy')}: ${ctx.link(drop.source)}
      ${percent(drop.chance)}${drop.condition !== null && html` (${ctx.textFrom(drop.condition)})`}`,
    );
  }
  const found = ctx.shared.found.filter(({ item, chance }) => item === id && chance > 0);
  if (found.length > 0) {
    const rooms = [...new Set(found.flatMap((floor) => floor.rooms.map(({ room }) => room)))]
      .map((room) => `rooms.${room}`)
      .filter((room) => ANCHORS[room] !== undefined);
    lines.push(
      html`${ctx.common('foundOn')}:
      ${ctx.text('floors', { list: floorRanges(found.map(({ depth }) => depth)) })}`,
    );
    if (rooms.length > 0) {
      lines.push(
        html`${ctx.text('rooms')}:
        ${rooms.map((room, i) => html`${i > 0 && ' · '}${ctx.link(room)}`)}`,
      );
    }
  }
  return lines.length === 0 ? html`` : html`${ctx.heading(ctx.text('getTitle'))} ${list(lines)}`;
}

function header(ctx: RenderContext, id: EntryId): Html {
  const item = itemOf(id);
  return html`${ctx.sprite(itemSprite(item.image()), ctx.title(id))} ${paragraph(item.desc())}`;
}

type WeaponRow = Data['melee'][string]['levels'][number];

// 表只列到最高等级；再往上每级的变化相同，写成一行。
function upToTop<T extends { readonly level: number }>(rows: readonly T[]): readonly T[] {
  return rows.filter(({ level }) => level <= TOP_LEVEL);
}

// 最高两行，用来算每级的变化。
function step<T extends { readonly level: number }>(rows: readonly T[]): readonly [T, T] {
  return [
    must(rows.find(({ level }) => level === TOP_LEVEL - 1)),
    must(rows.find(({ level }) => level === TOP_LEVEL)),
  ];
}

function weaponTable(ctx: RenderContext, rows: readonly WeaponRow[], wears: boolean): Html {
  const priced = rows.some(({ price }) => price > 0);
  const [before, top] = step(rows);
  const words = {
    top: signed(TOP_LEVEL),
    min: top.damage.min - before.damage.min,
    max: top.damage.max - before.damage.max,
  };
  return html`${table(
    [
      ctx.common('level'),
      ctx.text('strengthNeed'),
      ctx.common('damage'),
      wears && ctx.text('hits'),
      priced && ctx.common('price'),
    ].filter((cell) => cell !== false),
    upToTop(rows).map((row) =>
      [
        signed(row.level),
        row.strength,
        span(row.damage),
        wears && (row.durability ?? '—'),
        priced && row.price,
      ].filter((cell) => cell !== false),
    ),
  )}
  ${paragraph(ctx.text('beyondWeapon', words))}
  ${priced && paragraph(ctx.text('beyondPrice', { price: top.price - before.price }))}`;
}

function meleeEntry(data: Data, ctx: RenderContext, id: EntryId): Html {
  const weapon = must(data.melee[id]);
  return ctx.entry(
    id,
    html`${header(ctx, id)}
    ${facts([
      [ctx.text('strengthNeed'), weapon.strength],
      [ctx.text('accuracy'), percent(weapon.accuracy)],
      [ctx.text('attackTime'), ltr(weapon.attackTime)],
    ])}
    ${weaponTable(ctx, weapon.levels, false)} ${sources(data, ctx, id)}`,
  );
}

function missileEntry(data: Data, ctx: RenderContext, id: EntryId): Html {
  const weapon = must(data.missiles[id]);
  const effects: HtmlValue[] = [];
  const lasts = (name: string, turns: number): void => {
    effects.push(ctx.text('lasts', { status: statusLink(ctx, name), turns }), ' ');
  };
  if (weapon.paralysis !== null) {
    lasts('Paralysis', weapon.paralysis);
  }
  if (weapon.cripple !== null) {
    lasts('Cripple', weapon.cripple);
  }
  if (weapon.burning !== null) {
    lasts('Burning', weapon.burning);
  }
  if (weapon.bleedingEqualsDamage !== null) {
    effects.push(ctx.text('bleeds', { status: statusLink(ctx, 'Bleeding') }));
  }
  const rows: [HtmlValue, HtmlValue][] = [
    [ctx.text('strengthNeed'), weapon.strength],
    [ctx.common('damage'), span(weapon.damage)],
    [ctx.text('throwTime'), ltr(weapon.attackTime)],
  ];
  if (effects.length > 0) {
    rows.push([ctx.text('onHit'), effects]);
  }
  // 只有燃烧飞镖在空格上点火。
  if (weapon.burning !== null) {
    rows.push([ctx.text('onEmptyCell'), ctx.text('incendiaryFire')]);
  }
  if (weapon.quantity !== null) {
    rows.push([ctx.text('quantity'), span(weapon.quantity)]);
  }
  if (weapon.price > 0 && weapon.levels === null) {
    rows.push([ctx.text('each'), ltr(weapon.price)]);
  }
  return ctx.entry(
    id,
    html`${header(ctx, id)} ${facts(rows)}
    ${weapon.levels !== null && weaponTable(ctx, weapon.levels, true)} ${sources(data, ctx, id)}`,
  );
}

function statusLink(ctx: RenderContext, name: string): Html {
  return ctx.link(`actors.buffs.${name}`);
}

function durabilityRules(ctx: RenderContext, rows: Data['rules']['weapon']['durability']): Html {
  const last = must(rows.at(-1));
  const floor = must(rows.find(({ hits }) => hits === last.hits));
  const [before, top] = step(rows);
  return html`${table(
    [ctx.common('level'), ctx.text('hits')],
    upToTop(rows).map((row) => [signed(row.level), row.hits]),
  )}
  ${paragraph(
    ctx.text('beyondHits', {
      top: signed(TOP_LEVEL),
      step: before.hits - top.hits,
      floor: floor.hits,
      level: signed(floor.level),
    }),
  )}`;
}

function levelChances(
  ctx: RenderContext,
  levels: Data['rules']['weapon']['found']['levels'],
): Html {
  return html`${table(
    [ctx.common('level'), ctx.common('chance')],
    levels.map((row) => [signed(row.level), percent(row.chance)]),
  )}
  ${paragraph(ctx.text('beforePick'))}`;
}

// 鼠王房间的例外和穿戴时间，两页都写。
function foundNotes(
  data: Data,
  ctx: RenderContext,
  time: { readonly equipTime: number; readonly swapTime: number },
): Html[] {
  return [
    ctx.text('ratKing', {
      king: ctx.link('actors.mobs.npcs.RatKing'),
      lowest: signed(data.rules.ratKingLowest),
    }),
    ctx.text('equipTime', { one: time.equipTime, swap: time.swapTime }),
  ];
}

function loseTable(ctx: RenderContext, loses: Data['rules']['weapon']['loses']): Html {
  return table(
    [ctx.text('fromLevel'), ctx.text('loseChance')],
    loses.map((row) => [signed(row.level), percent(row.chance)]),
  );
}

function weaponRules(data: Data, ctx: RenderContext): Html {
  const rule = data.rules.weapon;
  const scroll = {
    upgrade: ctx.link('items.scrolls.ScrollOfUpgrade'),
    enchant: ctx.link('items.scrolls.ScrollOfEnchantment'),
    stone: ctx.link('items.Weightstone'),
    tempering: ctx.link('items.weapon.enchantments.Tempering'),
  };
  return html`${ctx.heading(ctx.text('strengthTitle'))} ${paragraph(ctx.text('weaponShort'))}
  ${table(
    [ctx.text('missing'), ctx.text('accuracy'), ctx.text('timeFactor')],
    rule.shortOfStrength.map((row) => [
      row.missing,
      percent(row.accuracy),
      percent(row.attackTime),
    ]),
  )}
  ${paragraph(ctx.text('weaponSpare'))}
  ${table(
    [ctx.text('spare'), ctx.text('extraDamage')],
    rule.excessDamage.map((row) => [row.spare, span({ min: 0, max: row.melee.max })]),
  )}
  ${ctx.heading(ctx.text('thrownTitle'))}
  ${list([
    ctx.text('thrownLoss'),
    ctx.text('thrownNeed', {
      warrior: rule.warriorThrownNeed,
      huntress: -rule.huntressThrownNeed,
      speed: -rule.huntressThrownSpeedNeed,
    }),
    ctx.text('adjacent', { factor: percent(rule.adjacentAccuracy) }),
    ctx.text('thrownHeld'),
  ])}
  ${ctx.heading(ctx.text('upgradeTitle'))} ${paragraph(ctx.text('upgradeWeapon'))}
  ${paragraph(ctx.text('losesEnchantment'))} ${loseTable(ctx, rule.loses)}
  ${ctx.heading(ctx.text('wearTitle'))}
  ${list([
    ctx.text('wear'),
    ctx.text('brokenEffect'),
    ctx.text('repair', scroll),
    ctx.text('repairEnchant', scroll),
    ctx.text('repairStone', scroll),
    ctx.text('repairTempering', scroll),
  ])}
  ${durabilityRules(ctx, rule.durability)} ${ctx.heading(ctx.text('changeTitle'))}
  ${list([
    ctx.text('stone', {
      stone: scroll.stone,
      time: percent(rule.speedImbue.attackTime),
      accuracy: percent(rule.accuracyImbue.accuracy),
    }),
    ctx.text('reforge', {
      sword: ctx.link('items.weapon.melee.ShortSword'),
    }),
    ctx.text('smith', { smith: ctx.link('actors.mobs.npcs.Blacksmith') }),
  ])}
  ${ctx.heading(ctx.text('foundTitle'))}
  ${list([
    ctx.text('foundWeapon', { special: percent(Math.round(rule.found.special * 100) / 100) }),
    ...foundNotes(data, ctx, rule),
    ctx.text('statueWeapon', { statue: ctx.link('actors.mobs.Statue') }),
    ctx.text('identifyWeapon', { hits: rule.hitsToIdentify }),
    ctx.text('cursed'),
    ctx.text('shopRule'),
    ctx.text('enchantedPrice', { factor: percent(rule.enchantedPrice) }),
  ])}
  ${levelChances(ctx, rule.found.levels)}`;
}

function armorRules(data: Data, ctx: RenderContext): Html {
  const rule = data.rules.armor;
  return html`${ctx.heading(ctx.text('strengthTitle'))} ${paragraph(ctx.text('armorShort'))}
  ${table(
    [ctx.text('missing'), ctx.text('dodge'), ctx.text('moveSpeed')],
    rule.shortOfStrength.map((row) => [row.missing, percent(row.dodge), percent(row.moveSpeed)]),
  )}
  ${paragraph(ctx.text('rogueSpare', { levels: rule.roguePerPoint }))}
  ${ctx.heading(ctx.text('upgradeTitle'))} ${paragraph(ctx.text('upgradeArmorText'))}
  ${paragraph(ctx.text('losesGlyph'))} ${loseTable(ctx, rule.loses)}
  ${ctx.heading(ctx.text('wearTitle'))}
  ${list([
    ctx.text('wear'),
    ctx.text('brokenEffect'),
    ctx.text('repair', { upgrade: ctx.link('items.scrolls.ScrollOfUpgrade') }),
    ctx.text('repairEnchant', { enchant: ctx.link('items.scrolls.ScrollOfEnchantment') }),
    ctx.text('repairAuto', {
      autoRepair: ctx.link('items.armor.glyphs.AutoRepair'),
      gold: span(rule.repairCost),
    }),
  ])}
  ${durabilityRules(ctx, rule.durability)} ${ctx.heading(ctx.text('foundTitle'))}
  ${list([
    ctx.text('foundArmor', { special: percent(rule.found.special) }),
    ...foundNotes(data, ctx, rule),
    ctx.text('equipSpeed'),
    ctx.text('identifyArmor', { hits: rule.hitsToIdentify }),
    ctx.text('cursed'),
    ctx.text('shopRule'),
    ctx.text('enchantedPrice', { factor: percent(data.rules.weapon.enchantedPrice) }),
  ])}
  ${levelChances(ctx, rule.found.levels)}`;
}

function armorEntry(data: Data, ctx: RenderContext, id: EntryId): Html {
  const armor = must(data.armors[id]);
  const blocks = (max: number): Html => range(0, max);
  const [before, top] = step(armor.levels);
  return ctx.entry(
    id,
    html`${header(ctx, id)} ${facts([[ctx.text('strengthNeed'), armor.strength]])}
    ${table(
      [
        ctx.common('level'),
        ctx.text('strengthNeed'),
        ctx.text('blocks'),
        ctx.text('blocksGlyph'),
        ctx.common('price'),
      ],
      upToTop(armor.levels).map((row) => [
        signed(row.level),
        row.strength,
        blocks(row.blocks),
        blocks(row.blocksWithGlyph),
        row.price,
      ]),
    )}
    ${paragraph(
      ctx.text('beyondArmor', { top: signed(TOP_LEVEL), blocks: top.blocks - before.blocks }),
    )}
    ${paragraph(ctx.text('beyondPrice', { price: top.price - before.price }))}
    ${sources(data, ctx, id)}`,
  );
}

function classRules(data: Data, ctx: RenderContext): Html {
  return html`${ctx.heading(ctx.text('classTitle'))}
  ${paragraph(
    ctx.text('classMade', {
      kit: ctx.link('items.ArmorKit'),
      king: ctx.link('actors.mobs.King'),
    }),
  )}
  ${paragraph(ctx.text('classFixed'))} ${paragraph(ctx.text('classWorn'))}
  ${paragraph(ctx.text('classNpc', { shopkeeper: ctx.link('actors.mobs.npcs.Shopkeeper') }))}
  ${table(
    [ctx.text('source'), ...must(data.madeFrom[0]).levels.map(({ level }) => signed(level))],
    data.madeFrom.map((row) => [
      ctx.link(row.source),
      ...row.levels.map((made) =>
        ctx.text('madeCell', { str: made.strength, blocks: range(0, made.blocks) }),
      ),
    ]),
  )}`;
}

const ABILITY: Readonly<Record<string, string>> = {
  'items.armor.WarriorArmor': 'warriorArmor',
  'items.armor.MageArmor': 'mageArmor',
  'items.armor.RogueArmor': 'rogueArmor',
  'items.armor.HuntressArmor': 'huntressArmor',
};

function classEntry(data: Data, ctx: RenderContext, id: EntryId): Html {
  const armor = must(data.classArmors[id]);
  const words = {
    turns: armor.paralysis ?? armor.roots ?? armor.blindness ?? 0,
    paralysis: statusLink(ctx, 'Paralysis'),
    burning: statusLink(ctx, 'Burning'),
    roots: statusLink(ctx, 'Roots'),
    blindness: statusLink(ctx, 'Blindness'),
    fury: statusLink(ctx, 'Fury'),
    berserker: capitalizeShown(HeroSubClass.title(HeroSubClass.BERSERKER)),
    share: data.rules.furyShare,
  };
  return ctx.entry(
    id,
    html`${header(ctx, id)} ${paragraph(ctx.text(must(ABILITY[id]), words))}
    ${paragraph(ctx.text('healthCost', { minimum: armor.minimumHealth }))}`,
  );
}

export function render(page: PageId, data: Data, ctx: RenderContext): Html {
  if (page === 'weapons') {
    return html`${MELEE_IDS.map((id) => meleeEntry(data, ctx, id))}
    ${MISSILE_IDS.map((id) => missileEntry(data, ctx, id))} ${weaponRules(data, ctx)}`;
  }
  return html`${ARMOR_IDS.map((id) => armorEntry(data, ctx, id))} ${classRules(data, ctx)}
  ${CLASS_ARMORS.map(({ id }) => classEntry(data, ctx, id))} ${armorRules(data, ctx)}`;
}
