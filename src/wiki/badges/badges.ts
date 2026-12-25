// 徽章页。

import { Badge } from '@content/Badge';
import { capitalizeShown } from '@shared/i18n';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import type { RenderContext } from '../core/category';
import { html, type Html, type HtmlValue, ltr, table } from '../core/html';
import { badgeSprite } from '../core/png';
import type { EntryId } from '../core/types';
import type { collect } from './collect';

export type Data = ReturnType<typeof collect>;

const BOSS_IDS: readonly EntryId[] = [
  'actors.mobs.Goo',
  'actors.mobs.Tengu',
  'actors.mobs.DM300',
  'actors.mobs.King',
];

export const icon = (ctx: RenderContext, badge: Badge): Html =>
  ctx.sprite(badgeSprite(Badge.image(badge)), Badge.description(badge));

type Scope = 'run' | 'across';

/** 徽章在页面上的锚点，从代码里的名字来，发布以后不改。 */
export function anchorFor(badge: Badge): string {
  return badge.toLowerCase().replaceAll('_', '-');
}

export function paren(ctx: RenderContext, value: HtmlValue): Html {
  return ctx.language.startsWith('zh') ? html`（${value}）` : html` (${value})`;
}

// 图和游戏里的名字做成带锚点的小标题，按名字能搜到。
function title(ctx: RenderContext, badge: Badge): Html {
  return ctx.heading(html`${icon(ctx, badge)} ${Badge.description(badge)}`, anchorFor(badge), 1);
}

/** 每个徽章一个小标题，下面是条件。 */
function rows(
  ctx: RenderContext,
  list: readonly (readonly [Badge, HtmlValue, Scope])[],
): HtmlValue {
  return list.map(
    ([badge, condition, scope]) =>
      html`${title(ctx, badge)}
        <p>${condition}${paren(ctx, ctx.text(scope))}</p>`,
  );
}

/** 一组分级徽章：条件说一次，下面列出每一级的门槛。 */
function tiers(
  ctx: RenderContext,
  condition: HtmlValue,
  scope: Scope,
  list: readonly { readonly badge: Badge; readonly n: number }[],
): Html {
  return html`<p>${condition}${paren(ctx, ctx.text(scope))}</p>
    ${table(
      ['', ctx.text('threshold')],
      list.map(({ badge, n }) => [title(ctx, badge), ltr(n)]),
    )}`;
}

export function links(ctx: RenderContext, ids: readonly EntryId[]): HtmlValue {
  return ids.map((id, i) => html`${i > 0 && ctx.text('comma')}${ctx.link(id)}`);
}

function bossLink(ctx: RenderContext, n: number): Html {
  return ctx.link(BOSS_IDS[n] ?? '');
}

export function renderBadges(data: Data, ctx: RenderContext): Html {
  const run = (badge: Badge, condition: HtmlValue) => [badge, condition, 'run'] as const;
  const across = (badge: Badge, condition: HtmlValue) => [badge, condition, 'across'] as const;
  const tiered = (key: 'level' | 'monsters' | 'gold' | 'food' | 'cooked') =>
    tiers(ctx, ctx.text(key), 'run', data[key]);
  const one = (list: Data['piranhas'], key: string, params: Record<string, HtmlValue> = {}) =>
    list.map(({ badge, n }) => run(badge, ctx.text(key, { n, ...params })));
  const identified = (badge: Badge, { n, total }: Data['identified']['potions'], key: string) =>
    run(badge, ctx.text(key, { n, total }));
  const found = (id: EntryId): HtmlValue => {
    const floors = ctx.shared.found
      .filter((one) => one.item === id && one.shopChance > 0)
      .map((one) => one.depth);
    return html`<li>
      ${ctx.link(id)}${
        floors.length > 0 && paren(ctx, ctx.text('soldOn', { floors: ltr(floors.join(', ')) }))
      }
    </li>`;
  };
  const ringFrom = (id: EntryId, key: 'haggler' | 'thorns'): HtmlValue => {
    const sources = [
      ...new Set(ctx.shared.drops.filter((drop) => drop.item === id).map((drop) => drop.source)),
    ];
    return html`${ctx.text(key, { ring: ctx.link(id) })}
    ${sources.length > 0 && html`<br />${ctx.text('droppedBy')}${ctx.text('colon')}${links(ctx, sources)}`}`;
  };
  const subclass = (way: Exclude<Parameters<typeof HeroSubClass.title>[0], 'NONE'>) =>
    capitalizeShown(HeroSubClass.title(way));
  const amulet = { amulet: ctx.link('items.Amulet') };

  return html`<p>${ctx.text('intro')}</p>
    ${ctx.rules(ctx.text('listTitle'), html`<p>${ctx.text('listRule')}</p>`)}
    ${ctx.heading(ctx.text('unlocks'), 'unlocks')}
    <ul>
      <li>
        ${ctx.text('unlockHuntress', {
          name: capitalizeShown(HeroClass.title(HeroClass.HUNTRESS)),
        })}${ctx.text('colon')}${ctx.text('needs')}
        ${icon(ctx, 'BOSS_SLAIN_3')} ${Badge.description('BOSS_SLAIN_3')}
      </li>
      <li>
        ${ctx.pageLink('challenges')}${ctx.text('colon')}${ctx.text('needs')}
        ${icon(ctx, 'VICTORY')} ${Badge.description('VICTORY')}
      </li>
      <li>
        ${ctx.text('unlockTome', {
          tome: ctx.link('items.TomeOfMastery'),
          boss: bossLink(ctx, 1),
        })}
      </li>
    </ul>

    ${ctx.heading(ctx.text('groupGrowth'), 'growth')} ${tiered('level')}
    ${tiers(
      ctx,
      ctx.text('strength', {
        a: ctx.link('items.potions.PotionOfStrength'),
        b: ctx.link('items.potions.PotionOfMight'),
      }),
      'run',
      data.strength,
    )}
    ${tiers(ctx, ctx.text('itemLevel'), 'run', data.item)}
    ${ctx.heading(ctx.text('groupKills'), 'fighting')} ${tiered('monsters')}
    ${rows(ctx, [
      ...one(data.piranhas, 'piranhas', { piranha: ctx.link('actors.mobs.Piranha') }),
      ...one(data.night, 'night', { hour: data.nightEnds }),
      run('NO_MONSTERS_SLAIN', ctx.text('noKill', { shop: data.lastShopDepth })),
      ...data.combo.map(({ badge, n }) =>
        run(badge, [
          ctx.text('combo', { n, gladiator: subclass('GLADIATOR') }),
          paren(ctx, ctx.pageLink('mechanics/combat', ctx.text('comboTable'), 'combo')),
        ]),
      ),
      run('GRIM_WEAPON', ctx.text('grim', { death: ctx.link('items.weapon.enchantments.Death') })),
      across('RARE', [
        ctx.text('rare'),
        ctx.language.startsWith('zh') ? '' : ' ',
        links(ctx, [
          'actors.mobs.Albino',
          'actors.mobs.Bandit',
          'actors.mobs.Shielded',
          'actors.mobs.Senior',
          'actors.mobs.Acidic',
        ]),
      ]),
    ])}
    ${ctx.heading(ctx.text('groupBosses'), 'bosses')}
    ${rows(ctx, [
      ...data.bosses.map(({ depth, badge }, i) =>
        run(
          badge,
          ctx.text('boss', { floor: ctx.link(`floors.${depth}`), boss: bossLink(ctx, i) }),
        ),
      ),
      across('BOSS_SLAIN_1_ALL_CLASSES', ctx.text('bossClasses', { boss: bossLink(ctx, 0) })),
      across('BOSS_SLAIN_3_ALL_SUBCLASSES', ctx.text('bossSubclasses', { boss: bossLink(ctx, 2) })),
    ])}
    ${ctx.heading(ctx.text('groupCollect'), 'collecting')} ${tiered('gold')} ${tiered('food')}
    ${tiered('cooked')}
    ${rows(ctx, [
      identified('ALL_POTIONS_IDENTIFIED', data.identified.potions, 'identified'),
      identified('ALL_SCROLLS_IDENTIFIED', data.identified.scrolls, 'identified'),
      identified('ALL_RINGS_IDENTIFIED', data.identified.rings, 'identifiedRings'),
      run(
        'ALL_WANDS_IDENTIFIED',
        ctx.text('identifiedWands', {
          ...data.identified.wands,
          wand: ctx.link('items.wands.WandOfMagicMissile'),
        }),
      ),
      across('ALL_ITEMS_IDENTIFIED', ctx.text('allItems')),
      run(
        'ALL_BAGS_BOUGHT',
        html`${ctx.text('bags')}
          <ul>
            ${['items.bags.SeedPouch', 'items.bags.ScrollHolder', 'items.bags.WandHolster'].map(
              found,
            )}
          </ul>`,
      ),
      run('RING_OF_HAGGLER', ringFrom('items.rings.RingOfHaggler', 'haggler')),
      run('RING_OF_THORNS', ringFrom('items.rings.RingOfThorns', 'thorns')),
    ])}
    ${ctx.heading(ctx.text('groupDeaths'), 'deaths')}
    <p>${ctx.text('deathNote', { ankh: ctx.link('items.Ankh') })}</p>
    ${rows(ctx, [
      run('DEATH_FROM_FIRE', ctx.text('fire', { what: ctx.link('actors.buffs.Burning') })),
      run('DEATH_FROM_POISON', ctx.text('poison', { what: ctx.link('actors.buffs.Poison') })),
      run('DEATH_FROM_GAS', ctx.text('gas')),
      run('DEATH_FROM_HUNGER', ctx.text('hunger')),
      run(
        'DEATH_FROM_GLYPH',
        ctx.text('glyph', {
          list: html`${links(ctx, [
            'items.armor.glyphs.Potential',
            'items.armor.glyphs.Multiplicity',
            'items.armor.glyphs.Viscosity',
          ])}`,
        }),
      ),
      run('DEATH_FROM_FALLING', ctx.text('fall')),
      across('YASD', ctx.text('yasd')),
    ])}
    ${ctx.heading(ctx.text('groupVictory'), 'winning')}
    ${rows(ctx, [
      run('VICTORY', ctx.text('victory', amulet)),
      across('VICTORY_ALL_CLASSES', ctx.text('victoryClasses', amulet)),
      run('HAPPY_END', ctx.text('happyEnd', amulet)),
      run('CHAMPION', ctx.text('champion')),
    ])}
    ${ctx.heading(ctx.text('groupGames'), 'games')}
    ${tiers(ctx, ctx.text('games'), 'across', data.games)}
    ${ctx.heading(ctx.text('hidden'), 'hidden-records')}
    <p>${ctx.text('hiddenText')}</p>
    ${ctx.heading(ctx.text('unobtainable'), 'unobtainable')}
    <p>${ctx.text('unobtainableText')}</p>
    ${title(ctx, 'SUPPORTER')}`;
}
