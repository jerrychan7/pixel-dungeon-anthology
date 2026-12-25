// 第一页：地牢画面。标了编号的图和编号列表、按图标找、地图上的标记、飘字和消息的颜色。新写的。

import { LANGUAGES } from '@shared/languages';
import { Assets } from '@content/Assets';
import { BuffIcon } from '@content/BuffIcon';
import { Icons } from '@content/Icons';
import { MENU_SPRITE, STATUS_GLYPHS } from '@content/interface-values';
import { gridRect } from '@content/sheets';
import { t as hud } from '@ui/hud/i18n';
import { t as windows } from '@ui/windows/i18n';
import type { RenderContext } from '../core/category';
import { html, type Html, type HtmlValue, trustedHtml } from '../core/html';
import type { SpriteRef } from '../core/types';
import { type InterfaceData, LOG_KINDS } from './collect';
import { LISTED, type Listed } from './icons';
import { badges, BADGE, type PartId, STRIP } from './parts';
import { pictureFile, readPictureData } from './picture';

/** 画在文字旁边的小图，读屏软件不念。 */
const icon = (ctx: RenderContext, ref: SpriteRef, scale = 2): Html =>
  html`<span class="mark" aria-hidden="true">${ctx.sprite(ref, '', scale)}</span>`;

const avatar: SpriteRef = { sheet: Assets.WARRIOR, x: 12, y: 0, width: 12, height: 15 };

function glyph(data: InterfaceData, name: Listed['icon']): SpriteRef {
  if (name === 'depth-glyph') {
    return STATUS_GLYPHS.depth;
  }
  if (name === 'key-glyph') {
    return STATUS_GLYPHS.keys;
  }
  if (name === 'menu') {
    return MENU_SPRITE;
  }
  return isTool(data, name) ? data.tools[name] : Icons[name];
}

const isTool = (data: InterfaceData, name: string): name is keyof InterfaceData['tools'] =>
  Object.hasOwn(data.tools, name);

interface Item {
  readonly id: string;
  readonly name: HtmlValue;
  readonly text: HtmlValue;
  readonly icon?: SpriteRef | undefined;
}

// 编号列表的每一条和后面「有时才出现的」几条。
function listItem(ctx: RenderContext, item: Item): Html {
  return html`<li id="${item.id}" data-find>
    ${item.icon !== undefined && icon(ctx, item.icon, item.icon.height > 16 ? 1 : 2)}<strong
      ><bdi>${item.name}</bdi></strong
    >: ${item.text}
  </li>`;
}

function parts(data: InterfaceData): Readonly<Record<PartId, (ctx: RenderContext) => Item>> {
  const part =
    (
      id: PartId,
      name: (ctx: RenderContext) => HtmlValue,
      text: (ctx: RenderContext) => HtmlValue,
      shown?: SpriteRef,
    ) =>
    (ctx: RenderContext): Item => ({ id, name: name(ctx), text: text(ctx), icon: shown });
  const named = (key: string) => (ctx: RenderContext) => ctx.text(key);
  const own = (label: () => string) => (): HtmlValue => label();
  const said = named;
  return {
    hero: part('hero', named('name.hero'), said('part.hero'), avatar),
    compass: part('compass', named('name.compass'), said('part.compass'), Icons.COMPASS),
    level: part('level', named('name.level'), said('part.level')),
    experience: part('experience', named('name.experience'), said('part.experience')),
    health: part(
      'health',
      own(() => hud('StatusPane.health')),
      said('part.health'),
    ),
    'status-icons': part(
      'status-icons',
      named('name.statusIcons'),
      (ctx) => ctx.text('part.statusIcons', { tab: windows('WndHero.buffs') }),
      data.buffSprites[String(BuffIcon.HUNGER)],
    ),
    depth: part('depth', named('name.depth'), said('part.depth'), STATUS_GLYPHS.depth),
    keys: part('keys', named('name.keys'), said('part.keys'), STATUS_GLYPHS.keys),
    menu: part(
      'menu',
      own(() => hud('StatusPane.menu')),
      said('part.menu'),
      MENU_SPRITE,
    ),
    enemies: part('enemies', named('name.enemies'), said('part.enemies'), Icons.SKULL),
    pickup: part('pickup', named('name.pickup'), said('part.pickup')),
    resume: part(
      'resume',
      own(() => hud('ResumeButton.resume')),
      said('part.resume'),
      Icons.RESUME,
    ),
    attack: part('attack', named('name.attack'), said('part.attack')),
    messages: part('messages', named('name.messages'), said('part.messages')),
    wait: part(
      'wait',
      own(() => hud('Toolbar.wait')),
      said('part.wait'),
      data.tools.wait,
    ),
    search: part(
      'search',
      own(() => hud('Toolbar.search')),
      (ctx) => ctx.text('part.search', { n: data.searchTurns }),
      data.tools.search,
    ),
    examine: part(
      'examine',
      own(() => hud('Toolbar.examine')),
      said('part.examine'),
      data.tools.examine,
    ),
    backpack: part('backpack', named('name.backpack'), said('part.backpack'), data.tools.inventory),
    'second-quickslot': part(
      'second-quickslot',
      named('name.secondQuickslot'),
      said('part.secondQuickslot'),
      data.tools.quickslot,
    ),
    quickslot: part(
      'quickslot',
      named('name.quickslot'),
      said('part.quickslot'),
      data.tools.quickslot,
    ),
  };
}

// 图上的编号方块是叠上去的，位置是图里的坐标，所以用 left 和 top，不随书写方向翻转。
function picture(ctx: RenderContext): Html {
  const image = readPictureData();
  const { direction } = LANGUAGES[ctx.language];
  const size = `--w:${image.width};--h:${image.height};--strip:${STRIP};--badge:${BADGE}`;
  return html`<div class="shot" style="${size}">
    <img
      src="${ctx.picture(pictureFile(direction))}"
      width="${image.width}"
      height="${image.height}"
      alt="${ctx.text('screen.alt')}"
    />
    ${badges(image, direction).map(
      ({ x, y }, index) =>
        html`<span aria-hidden="true" style="--x:${x};--y:${y}">${String(index + 1)}</span>`,
    )}
  </div>`;
}

function numbered(data: InterfaceData, ctx: RenderContext): Html {
  const items = parts(data);
  const image = readPictureData();
  const { direction } = LANGUAGES[ctx.language];
  const extra: readonly Item[] = [
    { id: 'busy', name: ctx.text('name.busy'), text: ctx.text('part.busy'), icon: Icons.BUSY },
    {
      id: 'prompt',
      name: ctx.text('name.prompt'),
      text: ctx.text('part.prompt'),
      icon: Icons.CLOSE,
    },
    { id: 'gold', name: ctx.text('name.gold'), text: ctx.text('part.gold') },
    { id: 'banners', name: ctx.text('name.banners'), text: ctx.text('part.banners') },
  ];
  return html`<section>
    ${ctx.heading(ctx.text('head.parts'), 'parts')}
    <div class="screen">
      ${picture(ctx)}
      <ol>
        ${badges(image, direction).map(({ id }) => listItem(ctx, items[id](ctx)))}
      </ol>
    </div>
    ${ctx.heading(ctx.text('head.more'), 'sometimes', 1)}
    <ul>
      ${extra.map((item) => listItem(ctx, item))}
    </ul>
  </section>`;
}

function findByIcon(data: InterfaceData, ctx: RenderContext): Html {
  const tile = (ref: SpriteRef, link: Html): Html =>
    html`<li>
      <span class="icon" aria-hidden="true">${ctx.sprite(ref, '', ref.width < 10 ? 4 : 2)}</span>
      <span>${link}</span>
    </li>`;
  return html`<section>
    ${ctx.heading(ctx.text('head.icons'), 'icons')}
    <ul class="tiles">
      ${LISTED.map((one) =>
        tile(glyph(data, one.icon), ctx.pageLink(one.page, ctx.text(one.label), one.anchor)),
      )}
      ${data.buffs.map(({ icon: index, id }) =>
        tile(
          gridRect(Assets.BUFFS_SMALL, 7, index),
          // 饥饿的两个图标指同一个条目，饿坏了的那个写自己的名字。
          ctx.link(id, index === STARVING ? ctx.text('name.starving') : undefined),
        ),
      )}
    </ul>
  </section>`;
}

const STARVING = 6;

function marks(data: InterfaceData, ctx: RenderContext): Html {
  const mark = (id: string, name: string, text: string, shown?: SpriteRef | Html): Html => {
    const image = shown === undefined ? false : 'sheet' in shown ? icon(ctx, shown) : shown;
    return html`<li id="${id}" data-find>
      ${image}<strong><bdi>${ctx.text(name)}</bdi></strong
      >: ${ctx.text(text)}
    </li>`;
  };
  const swatch = (kind: string): Html =>
    html`<span class="mark swatch-${trustedHtml(kind)}" aria-hidden="true"></span>`;
  return html`<section>
    ${ctx.heading(ctx.text('head.marks'), 'marks')}
    <ul class="marks">
      ${mark('asleep', 'name.asleep', 'mark.asleep', Icons.SLEEP)}
      ${mark('alert', 'name.alert', 'mark.alert', Icons.ALERT)}
      ${mark('target-health', 'name.targetHealth', 'mark.targetHealth', swatch('health'))}
      ${mark('crosshair', 'name.crosshair', 'mark.crosshair', Icons.TARGET)}
      ${mark('searched', 'name.searched', 'mark.searched', swatch('searched'))}
      ${mark('fog', 'name.fog', 'mark.fog')}
    </ul>
    <p>${ctx.text('mark.noLost', { button: hud('Toolbar.examine') })}</p>
  </section>`;
}

// 例子直接用游戏里的颜色，底色用深色，打印时也看得见。
const sample = (ctx: RenderContext, colour: string, text: string): Html =>
  html`<li><span class="said" style="color:${colour}">${ctx.text(text)}</span></li>`;

function colours(data: InterfaceData, ctx: RenderContext): Html {
  const floating = data.floating;
  return html`<section>
      ${ctx.heading(ctx.text('head.numbers'), 'numbers')}
      <p>${ctx.text('numbers.intro')}</p>
      <ul class="samples">
        ${(['default', 'positive', 'neutral', 'warning', 'negative'] as const).map((kind) =>
          sample(ctx, floating[kind], `floating.${kind}`),
        )}
      </ul>
    </section>
    <section>
      ${ctx.heading(ctx.text('head.messageColors'), 'message-colors')}
      <ul class="samples">
        ${LOG_KINDS.map((kind) => sample(ctx, data.log[kind] ?? '', `log.${kind}`))}
      </ul>
    </section>`;
}

export function renderScreen(data: InterfaceData, ctx: RenderContext): Html {
  return html`<p>${ctx.text('screen.intro')}</p>
    ${numbered(data, ctx)} ${findByIcon(data, ctx)} ${marks(data, ctx)} ${colours(data, ctx)}
    <p>${ctx.text('next.controls', { page: ctx.pageLink('interface/controls') })}</p>`;
}
