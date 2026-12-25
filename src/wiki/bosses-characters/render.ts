// 首领页和角色页。名字和说明向游戏对象取，数值来自取数结果。

import { Challenges } from '@content/Challenges';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { Mob } from '@logic/actors/mobs/Mob';
import { at } from '@shared/at';
import { ANCHORS } from '../core/anchors';
import type { RenderContext } from '../core/category';
import { objectOf } from '../core/game';
import { html, type Html, type HtmlValue, ltr, percent, range, table } from '../core/html';
import type { PageId } from '../core/pages';
import { mobSprite } from '../core/png';
import type { EntryId, Range } from '../core/types';
import { BOSS_IDS, type BossId } from './bosses';
import type { collect } from './collect';

type Data = ReturnType<typeof collect>;
type Characters = Data['characters'];

const span = (value: Range): Html => range(value.min, value.max);

const list = (items: readonly HtmlValue[]): Html =>
  html`<ul>
    ${items.map((item) => html`<li>${item}</li>`)}
  </ul>`;

// 图和游戏里的说明。
function intro(id: EntryId, ctx: RenderContext, described = true): Html {
  const mob = objectOf(id);
  if (!(mob instanceof Mob) || mob.spriteId === null) {
    throw new TypeError(`${id} 没有图。`);
  }
  // 镜像用英雄的图，不在怪物的图里。
  const picture =
    mob.spriteId !== 'MirrorSprite' && ctx.sprite(mobSprite(mob.spriteId), ctx.title(id));
  return html`${picture} ${described && html`<p>${mob.description()}</p>`}`;
}

function dropList(source: EntryId, ctx: RenderContext): Html | false {
  const drops = ctx.shared.drops.filter((drop) => drop.source === source);
  return (
    drops.length > 0 &&
    html`${ctx.heading(ctx.common('drops'))}
    ${list(
      drops.map(
        (drop) =>
          html`${ctx.link(drop.item)}
          ${percent(drop.chance)}${
            drop.condition !== null && html` <small>${ctx.textFrom(drop.condition)}</small>`
          }`,
      ),
    )}`
  );
}

// 抗性和免疫表里的类：有条目的链到条目，毒气和催眠没有条目。
function sourceName(id: string, ctx: RenderContext): Html {
  if (ANCHORS[id] !== undefined) {
    return ctx.link(id);
  }
  if (id === 'actors.blobs.ToxicGas') {
    return ctx.text('toxicGas');
  }
  if (id === 'actors.buffs.Sleep') {
    return ctx.text('sleep');
  }
  throw new Error(`${id} 没有名字。`);
}

function statTable(id: BossId, data: Data, ctx: RenderContext): Html {
  const stats = data.bosses.stats[id];
  const rows: HtmlValue[][] = [
    [ctx.common('depth'), ctx.link(`floors.${stats.depth}`, stats.depth)],
    [ctx.common('health'), stats.health],
    [ctx.common('experience'), stats.experience],
  ];
  if (stats.armorMax > 0) {
    rows.push([ctx.common('armor'), ctx.common('blocked', { min: 0, max: stats.armorMax })]);
  }
  if (stats.damage !== null && stats.hitsYou !== null) {
    rows.push(
      [ctx.common('damage'), span(stats.damage)],
      [ctx.common('hitsYou'), percent(stats.hitsYou)],
    );
  }
  rows.push([ctx.common('youHit'), percent(stats.youHit)]);
  const names = (ids: readonly string[]): HtmlValue =>
    ids.map((one, i) => html`${i > 0 && ' · '}${sourceName(one, ctx)}`);
  if (stats.resists.length > 0) {
    rows.push([ctx.text('resists'), names(stats.resists)]);
  }
  if (stats.immune.length > 0) {
    rows.push([ctx.text('immune'), names(stats.immune)]);
  }
  return table([], rows);
}

function bossNotes(id: BossId, data: Data, ctx: RenderContext): HtmlValue {
  const { special } = data.bosses;
  const effect = (buff: string): Html => ctx.link(buff);
  switch (id) {
    case 'actors.mobs.Goo': {
      const goo = special[id];
      return list([
        ctx.text('gooArena'),
        ctx.text('gooWater', { healing: goo.healing }),
        ctx.text('gooOoze', {
          chance: percent(goo.ooze.chance),
          effect: effect('actors.buffs.Ooze'),
        }),
        ctx.text('gooPump', { chance: percent(goo.pumpChance), turns: goo.pumpTurns }),
        ctx.text('gooBlow', {
          damage: span(goo.pumpedDamage),
          adjacent: percent(goo.pumpedHit),
          leap: percent(goo.jumpHit),
        }),
        ctx.text('gooCancel'),
      ]);
    }
    case 'actors.mobs.Tengu':
      return list([
        ctx.text('tenguArena'),
        ctx.text('tenguRange'),
        ctx.text('tenguJump', { n: special[id].attacksBeforeJump }),
        ctx.text('tenguTraps'),
      ]);
    case 'actors.mobs.DM300':
      return list([
        ctx.text('dmArena'),
        ctx.text('dmGas'),
        ctx.text('dmRocks', {
          chance: percent(special[id].rockChance),
          turns: special[id].rockTurns,
        }),
        ctx.text('dmRepair'),
        ctx.text('dmStay'),
      ]);
    case 'actors.mobs.King':
      return html`${list([
        ctx.text('kingArena'),
        ctx.text('kingSummon'),
        ctx.text('kingBlock'),
        ctx.text('kingArmy'),
        ctx.text('kingAfter'),
      ])}
      ${table(
        [ctx.common('health'), ctx.text('army')],
        special[id].army.map((row) => [range(row.from, row.to), row.count]),
      )}`;
    case 'actors.mobs.King.Undead': {
      const { paralysis } = special[id];
      return list([
        ctx.text('undeadStun', {
          chance: percent(paralysis.chance),
          turns: paralysis.turns ?? 0,
        }),
      ]);
    }
    case 'actors.mobs.Yog':
      return html`${list([
        ctx.text('yogArena'),
        ctx.text('yogStill'),
        ctx.text('yogLarva', { larva: ctx.link('actors.mobs.Yog.Larva') }),
        ctx.text('yogShare'),
      ])}
      ${table(
        [ctx.text('fistsAlive'), ctx.text('damageTaken')],
        special[id].damageShare.map((row) => [row.fists, percent(row.share)]),
      )}
      ${list([
        ctx.text('yogReload', {
          reloaded: percent(special[id].reloadedShare),
          after: percent(special[id].damageShare[0]?.share ?? 0),
        }),
        ctx.text('yogAssassin', {
          assassin: HeroSubClass.title(HeroSubClass.ASSASSIN),
          page: ctx.pageLink('mechanics/combat'),
        }),
      ])}`;
    case 'actors.mobs.Yog.RottingFist': {
      const fist = special[id];
      return list([
        ctx.text('gooOoze', {
          chance: percent(fist.ooze.chance),
          effect: effect('actors.buffs.Ooze'),
        }),
        ctx.text('fistWater', { healing: fist.healing }),
      ]);
    }
    case 'actors.mobs.Yog.BurningFist':
      return list([
        ctx.text('fistFire'),
        ctx.text('fistRanged', { chance: percent(special[id].rangedHit) }),
        ctx.text('noArmorReduce'),
      ]);
    case 'actors.mobs.Yog.Larva':
      return list([ctx.text('larvaBorn', { yog: ctx.link('actors.mobs.Yog') })]);
  }
}

function bossPage(data: Data, ctx: RenderContext): Html {
  return html`${ctx.rules(
    ctx.text('generalRules'),
    html`<p>${ctx.text('bossHitNote')}</p>
      <p>${ctx.text('resistNote')}</p>
      <p>${ctx.text('wipeNote')}</p>`,
  )}
  ${BOSS_IDS.map((id) =>
    ctx.entry(
      id,
      // 两只拳头和幼虫的说明和尤格的是同一段。
      html`${intro(id, ctx, !id.startsWith('actors.mobs.Yog.'))} ${statTable(id, data, ctx)}
      ${ctx.heading(ctx.text('special'))} ${bossNotes(id, data, ctx)} ${dropList(id, ctx)}`,
    ),
  )}`;
}

// 任务角色在哪几层出现：各层概率相同，一句话说完。
function floorLine(
  floors: readonly { readonly depth: number; readonly chance: number }[],
  ctx: RenderContext,
): Html {
  const chances = new Set(floors.map((row) => row.chance));
  const [chance] = chances;
  if (chances.size !== 1 || chance === undefined) {
    throw new Error('各层出现的概率不一样了，这句话要改。');
  }
  const comma = ctx.language === 'zh-Hans' ? '、' : ', ';
  return html`<p>
    ${ctx.text('floorsOnce', { chance: percent(chance) })}${floors.map(
      (row, i) => html`${i > 0 && comma}${ctx.link(`floors.${row.depth}`, row.depth)}`,
    )}
  </p>`;
}

// 整局统计出来的比例只写整数百分比。
const rough = (p: number): Html => percent(Math.round(p * 100) / 100);

const links = (ids: readonly string[], ctx: RenderContext): Html =>
  list(ids.map((id) => ctx.link(id)));

// 武器和护甲的强化等级按同一条规则掷，两者不一样时下面那句话就不成立了。
function sameLevels(data: Characters['actors.mobs.npcs.Ghost']) {
  if (JSON.stringify(data.weaponLevels) !== JSON.stringify(data.armorLevels)) {
    throw new Error('幽灵的武器和护甲等级概率不一样了。');
  }
  return data.weaponLevels;
}

function ghost(data: Characters['actors.mobs.npcs.Ghost'], ctx: RenderContext): Html {
  const levels = (rows: readonly { key: number; chance: number }[]): HtmlValue =>
    rows.map(
      (row, i) =>
        html`${i > 0 && ' · '}${ltr(row.key > 0 ? `+${row.key}` : row.key)} ${percent(row.chance)}`,
    );
  const types = (rows: readonly { key: string; chance: number }[]): Html =>
    list(rows.map((row) => html`${ctx.link(row.key)} ${rough(row.chance)}`));
  return html`${floorLine(data.floors, ctx)} ${ctx.heading(ctx.text('quest'))}
    <p>${ctx.text('ghostKinds', { chance: percent(data.questChance) })}</p>
    ${list([
      ctx.text('ghostRose', {
        item: ctx.link('items.quest.DriedRose'),
        chance: percent(data.roseFirstChance),
        max: data.roseKillsMax,
      }),
      ctx.text('ghostRat', {
        item: ctx.link('items.quest.RatSkull'),
        rat: ctx.link('actors.mobs.FetidRat'),
      }),
      ctx.text('ghostCurse', { curse: ctx.link('actors.mobs.CursePersonification') }),
    ])}
    ${ctx.heading(ctx.text('reward'))}
    <p>${ctx.text('ghostReward')}</p>
    <p>
      ${ctx.text('ghostEnchant', {
        weapon: rough(data.enchantedChance),
        armor: rough(data.inscribedChance),
      })}
    </p>
    <p>
      ${ctx.text('ghostNoArmor', {
        challenge: at(Challenges.NAMES, Challenges.MASKS.indexOf(Challenges.NO_ARMOR)),
      })}
    </p>
    <p>${ctx.text('ghostLevels')} ${levels(sameLevels(data))}</p>
    <p>
      ${ctx.text('ghostOdds', {
        potion: ctx.link('items.potions.PotionOfStrength'),
        runs: data.runs,
      })}
    </p>
    ${types(data.weaponTypes)} ${types(data.armorTypes)}`;
}

const levelChances = (rows: readonly { level: number; chance: number }[]): HtmlValue =>
  rows.map((row, i) => html`${i > 0 && ' · '}${ltr(`+${row.level}`)} ${percent(row.chance)}`);

function wmItem(type: string, ctx: RenderContext): Html {
  switch (type) {
    case 'BERRY':
      return ctx.link('plants.Rotberry.Seed');
    case 'DUST':
      return ctx.link('items.quest.CorpseDust');
    case 'FISH':
      return ctx.link('items.quest.PhantomFish');
    default:
      throw new Error(`老杖匠没有 ${type} 这种任务。`);
  }
}

function wandmaker(data: Characters['actors.mobs.npcs.Wandmaker'], ctx: RenderContext): Html {
  return html`${floorLine(data.floors, ctx)} ${ctx.heading(ctx.text('quest'))}
    <p>${ctx.text('wmKinds', { chance: percent(data.questChance) })}</p>
    ${list([
      ctx.text('wmBerry', { item: ctx.link('plants.Rotberry.Seed') }),
      ctx.text('wmDust', { item: ctx.link('items.quest.CorpseDust') }),
      ctx.text('wmFish', {
        item: ctx.link('items.quest.PhantomFish'),
        limit: data.fishWaterLimit,
      }),
    ])}
    <p>${ctx.text('wmShares')}</p>
    ${list(data.types.map((row) => html`${wmItem(row.key, ctx)} ${rough(row.chance)}`))}
    ${ctx.heading(ctx.text('reward'))}
    <p>${ctx.text('wmReward')}</p>
    <p>${ctx.text('wandLevels')} ${levelChances(data.levels)}</p>
    <p>${ctx.text('wmBattle')}</p>
    ${links(data.battle, ctx)}
    <p>${ctx.text('wmOther')}</p>
    ${links(data.other, ctx)}`;
}

function blacksmith(data: Characters['actors.mobs.npcs.Blacksmith'], ctx: RenderContext): Html {
  return html`${floorLine(data.floors, ctx)}
    <p>${ctx.text('bsRoom')}</p>
    ${ctx.heading(ctx.text('quest'))}
    <p>
      ${ctx.text('bsKinds', {
        chance: percent(data.questChance),
        pickaxe: ctx.link('items.quest.Pickaxe'),
      })}
    </p>
    ${list([
      ctx.text('bsGold', { n: data.gold, item: ctx.link('items.quest.DarkGold') }),
      ctx.text('bsMine', {
        turns: data.mining.turns,
        hunger: data.mining.hunger,
        page: ctx.pageLink('mechanics/hunger'),
      }),
      ctx.text('bsBlood', { bat: ctx.link('actors.mobs.Bat') }),
    ])}
    ${ctx.heading(ctx.text('reward'))}
    <p>${ctx.text('bsReward', { turns: data.reforgeTurns })}</p>`;
}

function imp(
  data: Characters['actors.mobs.npcs.Imp'],
  shopFloor: number,
  ctx: RenderContext,
): Html {
  const token = ctx.link('items.quest.DwarfToken');
  const rings = ctx.shared.drops.filter((drop) => drop.source === 'actors.mobs.npcs.Imp');
  return html`${floorLine(data.floors, ctx)} ${ctx.heading(ctx.text('quest'))}
    <p>${ctx.text('impKinds', { chance: percent(data.questChance) })}</p>
    ${list([
      ctx.text('impGolems', { n: data.golemTokens, item: token }),
      ctx.text('impMonks', { n: data.monkTokens, item: token }),
      ctx.text('impTake', { n: data.tokensTaken, price: data.tokenPrice }),
    ])}
    ${ctx.heading(ctx.text('reward'))}
    <p>${ctx.text('impReward', { chance: percent(ringChance(rings)) })}</p>
    <p>${rings.map((drop, i) => html`${i > 0 && ' · '}${ctx.link(drop.item)}`)}</p>
    <p>${ctx.text('ringLevels')} ${levelChances(data.ringLevels)}</p>
    <p>${ctx.common('shopFloor21')}</p>
    <p>${ctx.text('impShop', { shop: ctx.link(`floors.${shopFloor}`, ctx.text('shopLink')) })}</p>`;
}

function ringChance(rings: readonly { readonly chance: number }[]): number {
  const chances = new Set(rings.map((drop) => drop.chance));
  const [chance] = chances;
  if (chances.size !== 1 || chance === undefined) {
    throw new Error('各种戒指的概率不一样了，这句话要改。');
  }
  return chance;
}

function shopkeeper(data: Characters['actors.mobs.npcs.Shopkeeper'], ctx: RenderContext): Html {
  const comma = ctx.language === 'zh-Hans' ? '、' : ', ';
  return html`<p>
      ${ctx.text('shopFloors')}${data.floors.map(
        (depth, i) => html`${i > 0 && comma}${ctx.link(`floors.${depth}`, depth)}`,
      )}
    </p>
    <p>${ctx.common('shopFloor21')}</p>
    ${list([
      ctx.text('shopBuy', { ring: ctx.link('items.rings.RingOfHaggler') }),
      ctx.text('shopSell'),
      ctx.text('shopFlee'),
      ctx.text('shopWipe', { scroll: ctx.link('items.scrolls.ScrollOfWipeOut') }),
    ])}
    ${
      data.challenges.length > 0 &&
      html`<p>${ctx.text('shopChallenge', { price: data.replacedPrice })}</p>
        ${list(
          data.challenges.map(
            (one) =>
              html`${at(Challenges.NAMES, Challenges.MASKS.indexOf(one.mask))}${
                ctx.language === 'zh-Hans' ? '：' : ': '
              }${one.items.map((id, i) => html`${i > 0 && ' · '}${ctx.link(id)}`)}`,
          ),
        )}`
    }`;
}

function ratKing(data: Characters['actors.mobs.npcs.RatKing'], ctx: RenderContext): Html {
  return list([
    ctx.text('ratWhere', {
      floor: ctx.link(`floors.${data.depth}`, data.depth),
      chance: rough(data.chance),
      runs: data.runs,
    }),
    ctx.text('ratTalk'),
    ctx.text('ratChests', {
      gold: percent(data.gold),
      min: data.goldRange.min,
      max: data.goldRange.max,
      weapon: percent(data.weapon),
      armor: percent(data.armor),
      mimic: ctx.link('actors.mobs.Mimic'),
    }),
  ]);
}

// 每深一层生命多多少。各层的差不一样时抛错，页面上的那句话就不成立了。
function beeStep(rows: Characters['actors.mobs.npcs.Bee']['depths']): number {
  const steps = new Set(
    rows
      .slice(1)
      .map((row, i) => (row.health - (rows[i]?.health ?? 0)) / (row.depth - (rows[i]?.depth ?? 0))),
  );
  const [step] = steps;
  if (steps.size !== 1 || step === undefined) {
    throw new Error('蜜蜂的生命不是按层数等量增加。');
  }
  return step;
}

function bee(data: Characters['actors.mobs.npcs.Bee'], ctx: RenderContext): Html {
  return html`${list([
    ctx.text('beeFrom', { pot: ctx.link('items.Honeypot') }),
    ctx.text('beeAct', { n: data.drain, view: data.view }),
    ctx.text('swap'),
    ctx.text('beeImmune', { poison: ctx.link('actors.buffs.Poison') }),
    ctx.text('beeStats', { step: beeStep(data.depths) }),
  ])}
  ${table(
    [ctx.text('lifeDamage'), ctx.common('health'), ctx.common('damage')],
    data.depths
      .filter((row) => row.depth === 1 || row.depth % 5 === 0)
      .map((row) => [row.depth, row.health, span(row.damage)]),
  )}`;
}

function mirrorImage(data: Characters['actors.mobs.npcs.MirrorImage'], ctx: RenderContext): Html {
  return list([
    ctx.text('mirrorFrom', {
      n: data.count,
      scroll: ctx.link('items.scrolls.ScrollOfMirrorImage'),
      glyph: ctx.link('items.armor.glyphs.Multiplicity'),
    }),
    ctx.text('mirrorCopy'),
    ctx.text('mirrorFrail', { health: data.health }),
    ctx.text('mirrorImmune', { burning: ctx.link('actors.buffs.Burning') }),
    ctx.text('swap'),
  ]);
}

function characterPage({ characters }: Data, ctx: RenderContext): Html {
  // 小恶魔的店是最后一家。
  const impFloor = characters['actors.mobs.npcs.Shopkeeper'].floors.at(-1) ?? 0;
  const section = (id: keyof Characters | 'actors.mobs.npcs.RatKing', body: Html): Html =>
    ctx.entry(id, html`${intro(id, ctx)} ${body}`);
  return html`${ctx.rules(
    ctx.text('generalRules'),
    html`<p>
      ${ctx.text('charactersWipe', { scroll: ctx.link('items.scrolls.ScrollOfWipeOut') })}
    </p>`,
  )}
  ${section('actors.mobs.npcs.Ghost', ghost(characters['actors.mobs.npcs.Ghost'], ctx))}
  ${section('actors.mobs.npcs.Wandmaker', wandmaker(characters['actors.mobs.npcs.Wandmaker'], ctx))}
  ${section(
    'actors.mobs.npcs.Blacksmith',
    blacksmith(characters['actors.mobs.npcs.Blacksmith'], ctx),
  )}
  ${section('actors.mobs.npcs.Imp', imp(characters['actors.mobs.npcs.Imp'], impFloor, ctx))}
  ${section(
    'actors.mobs.npcs.Shopkeeper',
    shopkeeper(characters['actors.mobs.npcs.Shopkeeper'], ctx),
  )}
  ${section('actors.mobs.npcs.RatKing', ratKing(characters['actors.mobs.npcs.RatKing'], ctx))}
  ${section('actors.mobs.npcs.Bee', bee(characters['actors.mobs.npcs.Bee'], ctx))}
  ${section(
    'actors.mobs.npcs.MirrorImage',
    mirrorImage(characters['actors.mobs.npcs.MirrorImage'], ctx),
  )}`;
}

export function render(page: PageId, data: Data, ctx: RenderContext): Html {
  return page === 'bosses' ? bossPage(data, ctx) : characterPage(data, ctx);
}
