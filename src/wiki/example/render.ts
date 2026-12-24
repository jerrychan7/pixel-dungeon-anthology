import type { RenderContext } from '../core/category';
import { html, type Html, percent, range, table } from '../core/html';
import { itemOf, objectOf } from '../core/game';
import { itemSprite, mobSprite } from '../core/png';
import { Mob } from '@logic/actors/mobs/Mob';
import type { collect } from './collect';

type Data = ReturnType<typeof collect>;

function wandSection(data: Data, ctx: RenderContext): Html {
  const wand = itemOf('items.wands.WandOfLightning');
  return ctx.entry(
    'items.wands.WandOfLightning',
    html`${ctx.sprite(itemSprite(wand.image()), wand.name())}
      <p>${wand.info()}</p>
      <p>${ctx.text('lightning')}</p>
      ${table(
        [ctx.common('level'), ctx.common('damage')],
        data.wand.map((row) => [row.level, range(row.damage.min, row.damage.max)]),
      )}`,
  );
}

function statueSection(data: Data, ctx: RenderContext): Html {
  const statue = objectOf('actors.mobs.Statue');
  if (!(statue instanceof Mob) || statue.spriteId === null) {
    throw new TypeError('雕像没有图。');
  }
  return ctx.entry(
    'actors.mobs.Statue',
    html`${ctx.sprite(mobSprite(statue.spriteId), statue.name)}
      <p>${ctx.text('statue')}</p>
      ${table(
        [ctx.common('depth'), ctx.common('health'), ctx.common('armor')],
        data.statue.map((row) => [
          row.depth,
          row.health,
          ctx.common('blocked', { min: 0, max: row.armorMax }),
        ]),
      )}
      <p>${ctx.common('drops')}</p>
      <ul>
        ${ctx.shared.drops
          .filter((drop) => drop.source === 'actors.mobs.Statue')
          .map((drop) => html`<li>${ctx.link(drop.item)} ${percent(drop.chance)}</li>`)}
      </ul>`,
  );
}

function luckSection(data: Data, ctx: RenderContext): Html {
  return ctx.entry(
    'items.weapon.enchantments.Luck',
    html`<p>${ctx.text('luck')}</p>
      ${table(
        [ctx.common('level'), ctx.common('chance'), ctx.text('extra')],
        data.luck.map((row) => [
          row.level,
          percent(row.chance),
          range(row.extra.min, row.extra.max),
        ]),
      )}
      ${data.luck.some((row) => row.sampled) && html`<p>${ctx.common('sampled')}</p>`}
      <p>${ctx.pageLink('mechanics/combat')}</p>`,
  );
}

export function render(data: Data, ctx: RenderContext): Html {
  return html`${wandSection(data, ctx)} ${statueSection(data, ctx)} ${luckSection(data, ctx)}`;
}
