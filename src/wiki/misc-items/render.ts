import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { Hunger } from '@logic/actors/buffs/Hunger';
import type { PageId } from '../core/pages';
import type { RenderContext } from '../core/category';
import { type Html, type HtmlValue, html, percent, range, table } from '../core/html';
import { itemOf } from '../core/game';
import { itemSprite } from '../core/png';
import { capitalizeShown } from '@shared/i18n';
import { Challenges } from '@content/Challenges';
import { t as levelText } from '@logic/levels/i18n';
import { anchorOf } from '../core/context';
import { type collect, type Effect, type Entry, IDS } from './collect';

type Data = ReturnType<typeof collect>;

const LAST_SHOP = 21;

/** 条目正文里草稿的句子，键是「条目编号末段」。 */
function keyOf(id: string): string {
  return id.replace(/^(items|plants)\./, '').replace(/^(food|bags|keys|quest)\./, '');
}

const paragraph = (text: HtmlValue): Html => html`<p>${text}</p>`;

// 草稿里带链接的句子用的占位符。
const LINKS: Readonly<Record<string, string>> = {
  ghost: 'actors.mobs.npcs.Ghost',
  wandmaker: 'actors.mobs.npcs.Wandmaker',
  blacksmith: 'actors.mobs.npcs.Blacksmith',
  imp: 'actors.mobs.npcs.Imp',
  bee: 'actors.mobs.npcs.Bee',
  fetidRat: 'actors.mobs.FetidRat',
  bat: 'actors.mobs.Bat',
  golem: 'actors.mobs.Golem',
  monk: 'actors.mobs.Monk',
  tengu: 'actors.mobs.Tengu',
  king: 'actors.mobs.King',
  vault: 'rooms.VAULT',
  library: 'rooms.LIBRARY',
  laboratory: 'rooms.LABORATORY',
  crypt: 'rooms.CRYPT',
  treasury: 'rooms.TREASURY',
  statue: 'rooms.STATUE',
  armory: 'rooms.ARMORY',
  pit: 'rooms.PIT',
  garden: 'rooms.GARDEN',
  lastFloor: 'floors.26',
  pickaxe: 'items.quest.Pickaxe',
  meat: 'items.food.MysteryMeat',
  grilled: 'items.food.ChargrilledMeat',
  carpaccio: 'items.food.FrozenCarpaccio',
  vial: 'items.DewVial',
  dewdrop: 'items.Dewdrop',
  burning: 'actors.buffs.Burning',
  frost: 'actors.buffs.Frost',
  poisoned: 'actors.buffs.Poison',
  vertigo: 'actors.buffs.Vertigo',
  roots: 'actors.buffs.Roots',
  barkskin: 'actors.buffs.Barkskin',
  invisibility: 'actors.buffs.Invisibility',
  herbal: 'plants.Sungrass.Health',
  herbalArmor: 'plants.Earthroot.Armor',
  light: 'actors.buffs.Light',
  paralysis: 'actors.buffs.Paralysis',
  rat: 'actors.mobs.Rat',
  gnoll: 'actors.mobs.Gnoll',
  crab: 'actors.mobs.Crab',
  wraith: 'actors.mobs.Wraith',
  shopkeeper: 'actors.mobs.npcs.Shopkeeper',
  keyring: 'items.bags.Keyring',
  ankh: 'items.Ankh',
  rotberry: 'plants.Rotberry.Seed',
  ring: 'items.rings.RingOfHerbalism',
  firstFloor: 'floors.1',
  vialFloor: 'floors.3',
  floor10: 'floors.10',
  floor15: 'floors.15',
  floor20: 'floors.20',
  floor21: 'floors.21',
  floor25: 'floors.25',
};

// 从游戏词条取的名字，跟着当前语言变。
function names(): Record<string, string> {
  const challenge = (mask: number): string => {
    const name = Challenges.NAMES[Challenges.MASKS.indexOf(mask)];
    if (name === undefined) {
      throw new Error(`没有挑战 ${mask}。`);
    }
    return name;
  };
  return {
    warrior: capitalizeShown(HeroClass.title('WARRIOR')),
    mage: capitalizeShown(HeroClass.title('MAGE')),
    rogue: capitalizeShown(HeroClass.title('ROGUE')),
    warden: capitalizeShown(HeroSubClass.title('WARDEN')),
    berserker: capitalizeShown(HeroSubClass.title('BERSERKER')),
    noFood: challenge(Challenges.NO_FOOD),
    noHerbalism: challenge(Challenges.NO_HERBALISM),
    noScrolls: challenge(Challenges.NO_SCROLLS),
    pot: levelText('Level.alchemyName'),
    grass: levelText('Level.highGrassName'),
  };
}

function params(ctx: RenderContext): Record<string, HtmlValue> {
  return {
    ...names(),
    ...Object.fromEntries(Object.entries(LINKS).map(([name, target]) => [name, ctx.link(target)])),
  };
}

// 阳春草和地缚根的两个百分数。
function plantNumbers(entry: Entry): Record<string, HtmlValue> {
  const found: Record<string, HtmlValue> = {};
  if (entry.heal !== undefined && !Array.isArray(entry.heal)) {
    found['healPercent'] = percent(entry.heal.healPercent / 100);
    found['every'] = entry.heal.every;
  }
  if (entry.armor !== undefined) {
    found['blockPercent'] = percent(entry.armor.blockPercent / 100);
  }
  if (entry.delay !== undefined && entry.accuracy !== undefined) {
    found['accuracy'] = percent(entry.accuracy - 1);
    found['delay'] = percent(1 - entry.delay);
  }
  if (entry.damage !== undefined && !Array.isArray(entry.damage)) {
    found['damage'] = range(entry.damage.min, entry.damage.max);
  }
  return found;
}

function numbers(entry: Entry): Record<string, HtmlValue> {
  const found: Record<string, HtmlValue> = {};
  for (const [name, value] of Object.entries(entry)) {
    if (typeof value === 'number') {
      found[name] = value;
    }
  }
  if (entry.frostTurns !== undefined) {
    found['frostTurns'] = range(entry.frostTurns.min, entry.frostTurns.max);
  }
  if (entry.quantity !== undefined) {
    found['quantity'] = range(entry.quantity.min, entry.quantity.max);
  }
  if (entry.furyBelow !== undefined) {
    found['furyBelow'] = percent(entry.furyBelow);
  }
  Object.assign(found, plantNumbers(entry));
  for (const name of ['curseDamage', 'inGarden'] as const) {
    const chance = entry[name];
    if (chance !== undefined) {
      found[name] = percent(chance);
    }
  }
  if (entry.classes?.[0] !== undefined) {
    found['turns'] = entry.classes[0].turns;
  }
  return found;
}

/** 说明这一条的几句话。键是条目名，后面接 .1、.2。 */
function sentences(ctx: RenderContext, id: string, entry: Entry, keys: readonly string[]): Html[] {
  const values = { ...params(ctx), ...numbers(entry) };
  return keys
    .filter((key) => key.startsWith(`${keyOf(id)}.`))
    .map((key) => paragraph(ctx.text(key, values)));
}

function turns(ctx: RenderContext, n: number): Html {
  return ctx.common('turns', { n });
}

function effectText(ctx: RenderContext, effect: Effect): HtmlValue {
  if (effect.kind === 'nothing') {
    return ctx.text('effect.nothing');
  }
  if (effect.kind === 'heal') {
    return ctx.text('effect.heal', { percent: percent((effect.heal ?? 0) / 100) });
  }
  if (effect.kind === 'cure') {
    return ctx.text('effect.cure', {
      list: html`${effect.cured.map((id, i) => html`${i > 0 && ', '}${ctx.link(id)}`)}`,
    });
  }
  const buff = ctx.link(effect.buff ?? '');
  if (effect.buff === 'actors.buffs.Barkskin') {
    return html`${buff}
    ${ctx.text('effect.barkskin', { percent: percent((effect.strength ?? 0) / 100) })}`;
  }
  if (effect.buff === 'actors.buffs.Poison') {
    return buff;
  }
  // 燃烧每回合都可能提前熄灭。
  if (effect.buff === 'actors.buffs.Burning') {
    return ctx.text('effect.upTo', { buff, turns: turns(ctx, effect.turns ?? 0) });
  }
  return html`${buff} ${turns(ctx, effect.turns ?? 0)}`;
}

function tables(ctx: RenderContext, entry: Entry): Html[] {
  const out: Html[] = [];
  if (entry.effects !== undefined) {
    out.push(
      table(
        [ctx.text('head.effect'), ctx.common('chance')],
        entry.effects.map((effect) => [effectText(ctx, effect), percent(effect.chance)]),
      ),
    );
  }
  const poison = entry.poison;
  if (poison !== undefined) {
    const byDepth = poison[0]?.depth !== undefined;
    out.push(
      paragraph(ctx.text(byDepth ? 'poisonByDepth' : 'poisonByHealth')),
      table(
        [
          byDepth ? ctx.common('depth') : ctx.text('head.maxHealth'),
          ctx.common('duration'),
          ctx.common('damage'),
        ],
        poison.map((row) => [row.depth ?? row.maxHealth ?? 0, turns(ctx, row.turns), row.damage]),
      ),
    );
  }
  if (Array.isArray(entry.damage)) {
    out.push(
      table(
        [ctx.common('depth'), ctx.common('damage')],
        entry.damage.map((row) => [row.depth, range(row.damage.min, row.damage.max)]),
      ),
    );
  }
  if (entry.amount !== undefined) {
    out.push(
      table(
        [ctx.common('depth'), ctx.text('head.pile')],
        entry.amount.map((row) => [row.depth, range(row.amount.min, row.amount.max)]),
      ),
    );
  }
  if (Array.isArray(entry.heal)) {
    out.push(
      table(
        [
          ctx.common('depth'),
          ctx.text('head.healed'),
          capitalizeShown(HeroClass.title('HUNTRESS')),
        ],
        entry.heal.map((row) => [row.depth, row.heal, row.huntress]),
      ),
    );
  }
  if (entry.drink !== undefined) {
    out.push(
      table(
        [ctx.text('head.drops'), ctx.text('head.healedShare')],
        entry.drink.map((row) => [row.drops, percent(row.percent / 100)]),
      ),
    );
  }
  if (entry.bee !== undefined) {
    out.push(
      table(
        [ctx.common('depth'), ctx.common('health'), ctx.common('damage')],
        entry.bee.map((row) => [row.depth, row.health, range(row.damage.min, row.damage.max)]),
      ),
    );
  }
  if (entry.classes !== undefined) {
    out.push(
      table(
        [ctx.text('head.class'), ctx.text('head.ways')],
        entry.classes.map((row) => [
          capitalizeShown(HeroClass.title(row.heroClass)),
          html`${row.ways.map((way, i) => html`${i > 0 && ' / '}${way === 'NONE' ? '' : capitalizeShown(HeroSubClass.title(way))}`)}`,
        ]),
      ),
    );
  }
  return out;
}

// 袋子装哪些东西。整页都能装的只链到那一页。
function holds(ctx: RenderContext, entry: Entry): Html | false {
  if (entry.holds === undefined) {
    return false;
  }
  const pages = new Map<PageId, string[]>();
  for (const id of entry.holds) {
    const { page } = anchorOf(id);
    pages.set(page, [...(pages.get(page) ?? []), id]);
  }
  const parts = [...pages].map(([page, ids]) => {
    if (page === 'wands' || page === 'scrolls') {
      return ctx.pageLink(page);
    }
    return html`${ids.map((id, i) => html`${i > 0 && ', '}${ctx.link(id)}`)}`;
  });
  return paragraph(
    ctx.text('holds', {
      size: entry.size ?? 0,
      list: html`${parts.map((part, i) => html`${i > 0 && ', '}${part}`)}`,
    }),
  );
}

function hungerLine(ctx: RenderContext, entry: Entry): Html | false {
  return entry.restores !== undefined && paragraph(ctx.text('restores', { n: entry.restores }));
}

function shopFacts(ctx: RenderContext, entry: Entry): Html[] {
  const out: Html[] = [];
  if (entry.shop.length > 0) {
    out.push(
      table(
        [ctx.common('depth'), ctx.common('shopPrice')],
        entry.shop.map((row) => [row.depth, row.price]),
      ),
    );
    // 最后一家是小恶魔的，任务做完才开。
    const last = entry.shop.find((row) => row.depth === LAST_SHOP);
    if (last !== undefined) {
      const imp = ctx.link('actors.mobs.npcs.Imp');
      out.push(paragraph(ctx.text('lastShop', { depth: last.depth, imp })));
    }
  }
  return out;
}

function facts(ctx: RenderContext, id: string, entry: Entry, data: Data): Html[] {
  const out: Html[] = [];
  if (entry.perFloor !== undefined) {
    out.push(paragraph(ctx.text('perFloor', { ...names(), chance: percent(entry.perFloor) })));
  }
  if (entry.alchemy !== undefined) {
    out.push(
      paragraph(
        ctx.text(id === 'plants.Rotberry.Seed' ? 'alchemyRotberry' : 'alchemy', {
          ...names(),
          potion: ctx.link(entry.alchemy.potion),
          chance: percent(entry.alchemy.chance),
        }),
      ),
    );
  }
  if (entry.amongSeeds !== undefined && entry.amongSeeds > 0) {
    out.push(paragraph(ctx.text('amongSeeds', { chance: percent(entry.amongSeeds) })));
  }
  if (entry.startsWith.length === Object.keys(HeroClass).filter((k) => /^[A-Z]+$/.test(k)).length) {
    out.push(paragraph(ctx.text('startsWith')));
  }
  out.push(
    paragraph(
      entry.price > 0
        ? html`${ctx.common('price')}: ${entry.price}`
        : id === 'items.Gold'
          ? ''
          : ctx.text('unsellable'),
    ),
  );
  out.push(...shopFacts(ctx, entry));
  if (entry.keptOnResurrect && !id.startsWith('items.keys.')) {
    out.push(paragraph(ctx.text('kept', params(ctx))));
  }
  const drops = ctx.shared.drops.filter((drop) => drop.item === id);
  if (drops.length > 0) {
    out.push(
      paragraph(
        html`${ctx.common('droppedBy')}:
        ${drops.map(
          (drop, i) =>
            html`${i > 0 && '; '}${ctx.link(drop.source)}
            ${percent(drop.chance)}${drop.condition !== null && html` (${ctx.textFrom(drop.condition)})`}`,
        )}`,
      ),
    );
  }
  const found = ctx.shared.found.filter((row) => row.item === id);
  if (found.length > 0) {
    out.push(
      paragraph(ctx.common('foundOn')),
      table(
        [ctx.common('depth'), ctx.common('chance')],
        found.map((row) => [row.depth, percent(row.chance)]),
      ),
    );
    out.push(paragraph(ctx.common('sampled')));
  }
  if (id === 'items.Dewdrop') {
    const values = { ...params(ctx), chance: percent(data.grass.dew) };
    out.push(paragraph(ctx.text('grassDew', values)));
  }
  return out;
}

export function render(
  page: PageId,
  data: Data,
  ctx: RenderContext,
  keys: readonly string[],
): Html {
  const section = (id: string): Html => {
    const entry = data.entries[id];
    if (entry === undefined) {
      throw new Error(`取数结果里没有 ${id}。`);
    }
    const item = itemOf(id);
    // 金币的说明按数量变，数量是 0 时只讲它的用处。
    if (id === 'items.Gold') {
      item.setQuantity(0);
    }
    return ctx.entry(
      id,
      html`${ctx.sprite(itemSprite(item.image()), ctx.title(id))} ${paragraph(item.info())}
      ${hungerLine(ctx, entry)} ${sentences(ctx, id, entry, keys)} ${holds(ctx, entry)}
      ${tables(ctx, entry)} ${facts(ctx, id, entry, data)}`,
    );
  };
  const onPage = IDS.filter((id) => anchorOf(id).page === page);
  if (page !== 'food') {
    return html`${onPage.map(section)}`;
  }
  const { plants, grass, hunger } = data;
  const seed = { ...params(ctx), chance: percent(grass.seed) };
  const seedIntro = html`${ctx.heading(ctx.text('seeds'))}
  ${paragraph(ctx.text('seeds.use', { turns: plants.plantTurns }))}
  ${paragraph(ctx.text('seeds.alchemy', { ...names(), random: percent(plants.randomPotion) }))}
  ${paragraph(ctx.text('seeds.grass', seed))} ${paragraph(ctx.text('seeds.shop', params(ctx)))}
  ${paragraph(
    ctx.text('seeds.warden', {
      ...params(ctx),
      percent: percent(plants.wardenBarkskin),
      grassPercent: percent(plants.wardenGrass),
      seed: percent(plants.wardenSeed),
      dew: percent(plants.wardenDew),
    }),
  )}`;
  const food = data.entries['items.food.Food'];
  return html`${paragraph(
    ctx.text('hunger', {
      ...names(),
      interval: hunger.full.interval,
      rogueInterval: hunger.rogue.interval,
      step: hunger.full.step,
      hungry: Hunger.HUNGRY,
      starving: Hunger.STARVING,
      chance: percent(hunger.full.chance),
      damage: hunger.full.damage,
    }),
  )}
  ${paragraph(ctx.text('eating', { eat: food?.eatTurns ?? 0 }))}
  ${paragraph(ctx.text('warriorMage', { ...names(), heal: food?.warriorHeal ?? 0 }))}
  ${onPage.filter((id) => !id.startsWith('plants.')).map(section)} ${seedIntro}
  ${onPage.filter((id) => id.startsWith('plants.')).map(section)}`;
}
