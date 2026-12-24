import type { RenderContext } from '../core/category';
import { html, type Html, type HtmlValue, ltr, percent, range, table } from '../core/html';
import type { CommonKey } from '../core/draft';
import type { BuffSource, EntryId, Range } from '../core/types';
import { collect } from './collect';
import type { Glow } from './shared';
import { draft } from './draft';

type Data = ReturnType<typeof collect>;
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

function glow(ctx: RenderContext, { color, period }: Glow): Html {
  const name = COLORS[color];
  if (name === undefined) {
    throw new Error(`发光颜色 ${color} 还没有名字。`);
  }
  // 比别的闪得快的只有没有自己颜色的白光。
  return html`<span
      aria-hidden="true"
      style="display:inline-block;width:0.9em;height:0.9em;border:1px solid #888;background:#${color}"
    ></span>
    ${ctx.text(name)}${period < 1 && ctx.text('fast')}`;
}

/** 表里单独列出的最高等级，再往上写成一行。 */
const TABLE_TOP = 5;

const levelLabel = (level: number): Html => ltr(level === 0 ? '≤0' : `+${level}`);

/**
 * 每个强化等级一列的表。负的等级和零级一样（测试里核对），合成一列。高于 TABLE_TOP 的等级不进表，
 * 只把最高的那一级写成一行。
 */
function byLevel<Row extends { readonly level: number }>(
  ctx: RenderContext,
  rows: readonly Row[],
  lines: readonly (readonly [HtmlValue, (row: Row) => HtmlValue])[],
): Html {
  const shown = rows.filter(({ level }) => level <= TABLE_TOP);
  const last = rows.at(-1);
  return html`${table(
    [ctx.common('level'), ...shown.map(({ level }) => levelLabel(level))],
    lines.map(([label, cell]) => [label, ...shown.map(cell)]),
  )}
  ${
    last !== undefined &&
    html`<p>
      ${ctx.text('higher', { level: levelLabel(last.level) })}
      ${lines.map(([label, cell], i) => html`${i > 0 && ctx.text('comma')}${label} ${cell(last)}`)}
    </p>`
  }`;
}

const span = (value: Range): Html => range(value.min, value.max);

const chanceLine = <Row extends { level: number; chance: number }>(
  ctx: RenderContext,
): readonly [HtmlValue, (row: Row) => HtmlValue] => [
  ctx.common('chance'),
  (row) => percent(row.chance),
];

function chances(
  ctx: RenderContext,
  rows: readonly { level: number; chance: number }[],
  more: readonly (readonly [HtmlValue, (row: { level: number }) => HtmlValue])[] = [],
): Html {
  return byLevel(ctx, rows, [chanceLine(ctx), ...more]);
}

function list(ctx: RenderContext, ids: readonly EntryId[]): HtmlValue {
  return ids.map((id, i) => html`${i > 0 && ctx.text('comma')}${ctx.link(id)}`);
}

function immunity(
  ctx: RenderContext,
  id: EntryId,
  entry: { readonly immune: readonly EntryId[]; readonly partly: readonly EntryId[] },
): Html {
  return html`${
    entry.immune.length > 0 &&
    html`<p>
      ${ctx.text(BACKFIRES.has(id) ? 'immuneAttacker' : 'immune')} ${list(ctx, entry.immune)}
    </p>`
  }
  ${entry.partly.length > 0 && html`<p>${ctx.text('partly')} ${list(ctx, entry.partly)}</p>`}`;
}

function statuses(ctx: RenderContext, sources: readonly BuffSource[], id: EntryId): Html | false {
  const ids = [...new Set(sources.filter(({ from }) => from === id).map(({ buff }) => buff))];
  return ids.length > 0 && html`<p>${ctx.text('statuses')} ${list(ctx, ids)}</p>`;
}

const sampled = (ctx: RenderContext): Html => html`<p>${ctx.common('sampled')}</p>`;

function luckTables(
  ctx: RenderContext,
  scenes: Data['enchantments']['items.weapon.enchantments.Luck']['scenes'],
): HtmlValue {
  return scenes.map(({ weapon, foe, armor, levels }) => {
    const sword = ctx.link(weapon);
    const [first] = levels;
    const same = levels.every(({ extra }) => extra === first?.extra) ? first?.extra : undefined;
    return html`<p>
        ${
          foe === null
            ? ctx.text('luckBare', { sword })
            : ctx.text('luckArmored', { sword, foe: ctx.link(foe), n: armor })
        }
      </p>
      ${same !== undefined && html`<p>${ctx.text('sameExtra', { n: same })}</p>`}
      ${byLevel(ctx, levels, [
        [ctx.common('chance'), (row) => percent(Math.round(row.chance * 100) / 100)],
        ...(same === undefined
          ? [[ctx.text('averageExtra'), (row: { extra: number }) => row.extra] as const]
          : []),
      ])}`;
  });
}

function enchantmentBodies(ctx: RenderContext, data: Data): Record<EnchantmentKey, Html> {
  const fire = data.enchantments['items.weapon.enchantments.Fire'];
  const poison = data.enchantments['items.weapon.enchantments.Poison'];
  const death = data.enchantments['items.weapon.enchantments.Death'];
  const paralysis = data.enchantments['items.weapon.enchantments.Paralysis'];
  const slowness = data.enchantments['items.weapon.enchantments.Slowness'];
  const leech = data.enchantments['items.weapon.enchantments.Leech'];
  const shock = data.enchantments['items.weapon.enchantments.Shock'];
  const instability = data.enchantments['items.weapon.enchantments.Instability'];
  const horror = data.enchantments['items.weapon.enchantments.Horror'];
  const luck = data.enchantments['items.weapon.enchantments.Luck'];
  const tempering = data.enchantments['items.weapon.enchantments.Tempering'];
  return {
    'items.weapon.enchantments.Fire': html`<p>
        ${ctx.text('fire', { burn: ctx.link('actors.buffs.Burning') })}
      </p>
      ${byLevel(ctx, fire.levels, [
        chanceLine(ctx),
        [ctx.text('extraDamage'), (row) => span(row.damage)],
        [ctx.text('setOnFire'), (row) => percent(row.burnChance)],
      ])}`,
    'items.weapon.enchantments.Poison': html`<p>
        ${ctx.text('poison', { poison: ctx.link('actors.buffs.Poison') })}
      </p>
      ${byLevel(ctx, poison.levels, [
        chanceLine(ctx),
        [ctx.text('durationTurns'), (row) => row.turns],
        [ctx.text('poisonTotal'), (row) => row.total],
      ])}`,
    'items.weapon.enchantments.Death': html`<p>
        ${ctx.text('death', { statue: ctx.link('actors.mobs.Statue') })}
      </p>
      ${chances(ctx, death.levels)}`,
    'items.weapon.enchantments.Paralysis': html`<p>
        ${ctx.text('paralysis', { paralysis: ctx.link('actors.buffs.Paralysis') })}
      </p>
      ${byLevel(ctx, paralysis.levels, [
        chanceLine(ctx),
        [ctx.text('durationTurns'), (row) => span(row.turns)],
      ])}`,
    'items.weapon.enchantments.Slowness': html`<p>
        ${ctx.text('slowness', { slow: ctx.link('actors.buffs.Slow') })}
      </p>
      ${byLevel(ctx, slowness.levels, [
        chanceLine(ctx),
        [ctx.text('durationTurns'), (row) => span(row.turns)],
      ])}`,
    'items.weapon.enchantments.Leech': html`<p>${ctx.text('leech')}</p>
      ${byLevel(ctx, leech.levels, [[ctx.text('healUpTo'), (row) => percent(row.healShare)]])}`,
    'items.weapon.enchantments.Shock': html`<p>${ctx.text('shock')}</p>
      ${chances(ctx, shock.levels)}
      ${table(
        [ctx.text('hitDamage'), ctx.text('extraDamage')],
        shock.examples.map(({ hit, damage }) => [hit, span(damage)]),
      )}`,
    'items.weapon.enchantments.Instability': html`<p>${ctx.text('instability')}</p>
      ${chances(ctx, instability.levels)}
      <p>${ctx.text('instabilityScene', { sword: ctx.link('items.weapon.melee.ShortSword') })}</p>
      ${table(
        [ctx.text('picked'), ctx.text('share')],
        instability.picks.map(({ pick, share }) => [ctx.link(pick), percent(share)]),
      )}`,
    'items.weapon.enchantments.Horror': html`<p>
        ${ctx.text('horror', {
          terror: horror.terrorTurns,
          vertigo: horror.vertigoTurns,
          fear: ctx.link('actors.buffs.Terror'),
          dizzy: ctx.link('actors.buffs.Vertigo'),
          statue: ctx.link('actors.mobs.Statue'),
        })}
      </p>
      ${chances(ctx, horror.levels)}`,
    'items.weapon.enchantments.Luck': html`<p>${ctx.text('luck')}</p>
      <p>${ctx.text('luckStrength')}</p>
      ${luckTables(ctx, luck.scenes)} ${sampled(ctx)}`,
    'items.weapon.enchantments.Tempering': html`<p>
      ${ctx.text('tempering', { restored: Math.max(...tempering.levels.map((row) => row.restored)) })}
    </p>`,
  };
}

/** 概率从哪一级起不再提高。 */
function capLevel(rows: readonly { level: number; chance: number }[]): number {
  const top = Math.max(...rows.map(({ chance }) => chance));
  return rows.find(({ chance }) => chance === top)?.level ?? 0;
}

function glyphBodies(ctx: RenderContext, data: Data): Record<GlyphKey, Html> {
  const affection = data.glyphs['items.armor.glyphs.Affection'];
  const antiEntropy = data.glyphs['items.armor.glyphs.AntiEntropy'];
  const bounce = data.glyphs['items.armor.glyphs.Bounce'];
  const displacement = data.glyphs['items.armor.glyphs.Displacement'];
  const entanglement = data.glyphs['items.armor.glyphs.Entanglement'];
  const metabolism = data.glyphs['items.armor.glyphs.Metabolism'];
  const multiplicity = data.glyphs['items.armor.glyphs.Multiplicity'];
  const potential = data.glyphs['items.armor.glyphs.Potential'];
  const stench = data.glyphs['items.armor.glyphs.Stench'];
  const viscosity = data.glyphs['items.armor.glyphs.Viscosity'];
  return {
    'items.armor.glyphs.Affection': html`<p>
        ${ctx.text('affection', {
          charm: ctx.link('actors.buffs.Charm'),
          level: levelLabel(capLevel(affection.levels)),
        })}
      </p>
      <p>${ctx.text('ignoresCharm')} ${list(ctx, affection.ignores)}</p>
      <p>${ctx.text('pumped', { goo: ctx.link('actors.mobs.Goo') })}</p>
      ${chances(ctx, affection.levels)}
      ${table(
        [],
        [
          [
            ctx.text('attackerCharmed', { charm: ctx.link('actors.buffs.Charm') }),
            ctx.common('turns', { n: span(affection.charm.attacker) }),
          ],
          [
            ctx.text('youCharmed', { charm: ctx.link('actors.buffs.Charm') }),
            ctx.common('turns', { n: span(affection.charm.wearer) }),
          ],
        ],
      )}`,
    'items.armor.glyphs.AntiEntropy': html`<p>
        ${ctx.text('antiEntropy', {
          freeze: ctx.link('actors.buffs.Frost'),
          burn: ctx.link('actors.buffs.Burning'),
        })}
      </p>
      <p>
        ${ctx.text('frozenElemental', {
          elemental: ctx.link('actors.mobs.Elemental'),
          damage: span(antiEntropy.elemental),
        })}
      </p>
      ${chances(ctx, antiEntropy.levels)}
      ${table(
        [],
        [
          [
            ctx.text('attackerFrozen', { freeze: ctx.link('actors.buffs.Frost') }),
            ctx.common('turns', { n: span(antiEntropy.freeze) }),
          ],
          [
            ctx.text('youBurn', { burn: ctx.link('actors.buffs.Burning') }),
            ctx.common('turns', { n: antiEntropy.burnTurns }),
          ],
        ],
      )}`,
    'items.armor.glyphs.AutoRepair': html`<p>${ctx.text('autoRepair')}</p>
      ${table(
        [ctx.common('armor'), ctx.text('goldPerHit')],
        data.armors.map(({ armor, gold }) => [ctx.link(armor), gold]),
      )}
      <p>${ctx.text('classGold', { gold: data.classArmor.gold })}</p>`,
    'items.armor.glyphs.Bounce': html`<p>${ctx.text('bounce')}</p>
      ${chances(ctx, bounce.levels)}`,
    'items.armor.glyphs.Displacement': html`<p>${ctx.text('displacement')}</p>
      ${byLevel(
        ctx,
        displacement.levels,
        (displacement.levels[0]?.chances ?? []).map(({ cells }, i) => [
          ctx.text('openCells', { cells }),
          (row) => percent(row.chances[i]?.chance ?? 0),
        ]),
      )}`,
    'items.armor.glyphs.Entanglement': html`<p>
        ${ctx.text('entanglement', {
          roots: ctx.link('actors.buffs.Roots'),
          shield: ctx.link('plants.Earthroot.Armor'),
        })}
      </p>
      <p>${ctx.text('always', { chance: percent(entanglement.levels[0]?.chance ?? 0) })}</p>
      ${byLevel(ctx, entanglement.levels, [
        [ctx.text('rooted', { roots: ctx.link('actors.buffs.Roots') }), (row) => row.rootTurns],
        [ctx.text('shield'), (row) => row.shield],
      ])}`,
    'items.armor.glyphs.Metabolism': html`<p>
        ${ctx.text('metabolism', {
          share: percent(metabolism.healShare),
          turns: metabolism.harm.hungerTurns,
        })}
      </p>
      ${chances(ctx, metabolism.levels)}`,
    'items.armor.glyphs.Multiplicity': html`<p>
        ${ctx.text('multiplicity', {
          share: percent(multiplicity.damageShare),
          image: ctx.link('actors.mobs.npcs.MirrorImage'),
        })}
      </p>
      ${chances(ctx, multiplicity.levels)}`,
    'items.armor.glyphs.Potential': html`<p>${ctx.text('potential')}</p>
      ${chances(ctx, potential.levels)}`,
    'items.armor.glyphs.Stench': html`<p>${ctx.text('stench')}</p>
      ${chances(ctx, stench.levels)}`,
    'items.armor.glyphs.Viscosity': html`<p>${ctx.text('viscosity', { n: viscosity.perTurn })}</p>
      ${chances(ctx, viscosity.levels)}`,
  };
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

function summary(ctx: RenderContext, data: Data): Html {
  const head = (kind: CommonKey): HtmlValue[] => [ctx.common(kind), ctx.text('glow')];
  const glyphShare = Object.values(data.glyphs)[0]?.share ?? 0;
  return html`${ctx.heading(ctx.text('weaponList'))}
    ${table(
      [...head('weapon'), ctx.text('share')],
      keys(data.enchantments).map((id) => [
        ctx.link(id),
        glow(ctx, data.enchantments[id].glow),
        percent(data.enchantments[id].share),
      ]),
    )}
    ${ctx.heading(ctx.text('glyphList'))}
    <p>${ctx.text('glyphShare', { share: percent(glyphShare) })}</p>
    ${table(
      [...head('armorWord'), ctx.text('harmsYou')],
      keys(data.glyphs).map((id) => [
        ctx.link(id),
        glow(ctx, data.glyphs[id].glow),
        harmful(data.glyphs[id]) ? ctx.text('yes') : '–',
      ]),
    )}`;
}

function rules(ctx: RenderContext, data: Data): Html {
  return ctx.rules(
    ctx.text('rulesTitle'),
    html` <p>${ctx.text('broken')}</p>
      <p>${ctx.text('classLevel', { level: levelLabel(data.classArmor.level) })}</p>
      <p>${ctx.text('glyphTrigger')}</p>
      <p>${ctx.text('weaponSelf')}</p>
      <p>
        ${ctx.text('sources', {
          scroll: ctx.link('items.scrolls.ScrollOfEnchantment'),
          weapon: percent(data.found.weapon),
          armor: percent(data.found.armor),
          statue: ctx.link('actors.mobs.Statue'),
          boomerang: ctx.link('items.weapon.missiles.Boomerang'),
        })}
      </p>
      <p>${ctx.text('transmutation', { sword: ctx.link('items.weapon.melee.ShortSword') })}</p>
      <p>${ctx.text('price', { percent: percent(data.priceFactor - 1) })}</p>
      <p>
        ${ctx.text('loss', { page: ctx.pageLink('mechanics/levelling', undefined, 'enchantment-loss') })}
      </p>
      ${ctx.heading(ctx.text('blockTitle'))}
      <p>${ctx.text('block')}</p>
      ${table(
        [ctx.common('armor'), ctx.text('extraBlock')],
        data.armors.map(({ armor, extraBlock }) => [ctx.link(armor), ltr(`+${extraBlock}`)]),
      )}`,
  );
}

// 对攻击者起作用的刻印：攻击者免疫时穿戴者照样可能中招。
const BACKFIRES: ReadonlySet<EntryId> = new Set([
  'items.armor.glyphs.Affection',
  'items.armor.glyphs.AntiEntropy',
  'items.armor.glyphs.Stench',
]);

function section(
  ctx: RenderContext,
  sources: readonly BuffSource[],
  [id, entry]: readonly [EnchantmentKey | GlyphKey, Omit<Head, 'harm'>],
  body: Html,
): Html {
  return ctx.entry(id, html`${body} ${statuses(ctx, sources, id)} ${immunity(ctx, id, entry)}`);
}

export function render(data: Data, ctx: RenderContext): Html {
  const weapons = enchantmentBodies(ctx, data);
  const armors = glyphBodies(ctx, data);
  return html`<p>${ctx.text('intro')}</p>
    ${rules(ctx, data)} ${summary(ctx, data)}
    ${keys(data.enchantments).map((id) =>
      section(ctx, data.buffSources, [id, data.enchantments[id]], weapons[id]),
    )}
    ${keys(data.glyphs).map((id) =>
      section(ctx, data.buffSources, [id, data.glyphs[id]], armors[id]),
    )}`;
}
