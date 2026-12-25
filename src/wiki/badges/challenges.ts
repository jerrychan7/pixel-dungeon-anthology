// 挑战页，末尾是排行榜得分。

import { Badge } from '@content/Badge';
import { Challenges } from '@content/Challenges';
import { capitalizeShown } from '@shared/i18n';
import { t } from '@logic/i18n';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import type { RenderContext } from '../core/category';
import { html, type Html, type HtmlValue, ltr, range, table } from '../core/html';
import { anchorFor, type Data, icon, links } from './badges';

const badge = (ctx: RenderContext, one: Badge): Html =>
  html`${icon(ctx, one)} ${ctx.pageLink('badges', Badge.description(one), anchorFor(one))}`;

interface Section {
  readonly anchor: string;
  readonly text: (ctx: RenderContext, data: Data) => HtmlValue;
  /** 因为这项挑战而得不到的徽章。 */
  readonly blocks?: (data: Data) => readonly Badge[];
}

// 名字是游戏里的，链到有井的房间。
const well = (ctx: RenderContext): Html =>
  ctx.link('rooms.MAGIC_WELL', t('Journal.wellOfTransmutation'));

const bags = (): readonly Badge[] => ['ALL_BAGS_BOUGHT'];

// 次序和 Challenges.MASKS 一样。
const SECTIONS: readonly Section[] = [
  {
    anchor: 'no-food',
    text: (ctx) => ctx.text('noFood'),
    blocks: (data) => data.food.map((one) => one.badge),
  },
  {
    anchor: 'no-armor',
    text: (ctx, data) =>
      ctx.text('noArmor', {
        cloth: ctx.link('items.armor.ClothArmor'),
        ghost: ctx.link('actors.mobs.npcs.Ghost'),
        level: ltr(data.ghostArmorLevel),
      }),
  },
  {
    anchor: 'no-healing',
    text: (ctx) =>
      ctx.text('noHealing', {
        well: well(ctx),
        badge: ctx.pageLink(
          'badges',
          Badge.description('ALL_POTIONS_IDENTIFIED'),
          anchorFor('ALL_POTIONS_IDENTIFIED'),
        ),
      }),
  },
  {
    anchor: 'no-herbalism',
    text: (ctx) =>
      ctx.text('noHerbalism', { warden: capitalizeShown(HeroSubClass.title('WARDEN')) }),
    blocks: bags,
  },
  {
    anchor: 'swarm-intelligence',
    text: (ctx) =>
      ctx.text('swarm', {
        statue: ctx.link('actors.mobs.Statue'),
        yog: ctx.link('actors.mobs.Yog'),
      }),
  },
  {
    anchor: 'darkness',
    text: (ctx, data) =>
      html`${ctx.text('darkness', { torch: ctx.link('items.Torch'), n: data.torchView })}
      ${table(
        [ctx.text('floorsHead'), ctx.text('normalHead'), ctx.text('darkHead')],
        data.darkness
          .filter((row) => row.normal !== row.dark)
          .map((row) => [range(row.from, row.to), ltr(row.normal), ltr(row.dark)]),
      )}`,
  },
  {
    anchor: 'no-scrolls',
    text: (ctx) =>
      ctx.text('noScrolls', {
        upgrade: ctx.link('items.scrolls.ScrollOfUpgrade'),
        enchant: ctx.link('items.scrolls.ScrollOfEnchantment'),
        wipe: ctx.link('items.scrolls.ScrollOfWipeOut'),
        well: well(ctx),
      }),
    blocks: () => ['ALL_SCROLLS_IDENTIFIED', 'ALL_BAGS_BOUGHT'],
  },
];

export function renderChallenges(data: Data, ctx: RenderContext): Html {
  return html`<p>${ctx.text('challengesIntro', { badge: badge(ctx, 'VICTORY') })}</p>
    <p>${ctx.text('effectsOnRecords', { badge: badge(ctx, 'CHAMPION') })}</p>
    ${ctx.rules(ctx.text('goldTitle'), html`<p>${ctx.text('goldRule')}</p>`)}
    ${data.challenges.map(({ mask, replaced }) => {
      const index = Challenges.MASKS.indexOf(mask);
      const section = SECTIONS[index];
      if (section === undefined) {
        throw new Error(`挑战 ${mask} 还没有说明。`);
      }
      const blocks = section.blocks?.(data) ?? [];
      return html`${ctx.heading(Challenges.NAMES[index] ?? '', section.anchor)}
        ${replaced.length > 0 && html`<p>${ctx.text('replaced')}${ctx.text('colon')}${links(ctx, replaced)}</p>`}
        <p>${section.text(ctx, data)}</p>
        ${
          blocks.length > 0 &&
          html`<p>${ctx.text('blocks')}${ctx.text('colon')}</p>
            <ul>
              ${blocks.map((one) => html`<li>${badge(ctx, one)}</li>`)}
            </ul>`
        }`;
    })}
    ${ctx.heading(ctx.text('rankings'), 'rankings')}
    <p>${ctx.text('scoreRule', { k: data.score.perLevelAndFloor, win: data.score.win })}</p>
    <p>${ctx.text('rankingKept', { n: data.score.kept })}</p>`;
}
