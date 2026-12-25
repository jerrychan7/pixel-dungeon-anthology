// 第三页：窗口和菜单。背包和物品格、别的窗口、菜单和设置、地牢以外的页面。新写的。

import { WIKI_LABEL } from '@shared/wiki-path';
import { t as pages } from '@ui/pages/i18n';
import { t } from '@ui/windows/i18n';
import type { RenderContext } from '../core/category';
import type { PageId } from '../core/pages';
import { html, type Html, type HtmlValue } from '../core/html';
import { type InterfaceData, SLOT_MARKS } from './collect';
import { GAME_MENU, type Option, SETTINGS_IN_GAME, SETTINGS_TITLE, ZOOM_SYMBOLS } from './menus';

/** 放大的物品格例子和四处编号；编号的意思在下面的列表里。 */
function itemSlot(data: InterfaceData, ctx: RenderContext): Html {
  const notes = ['quantity', 'strength', 'level', 'durability'] as const;
  return html`<div class="slot-example" role="img" aria-label="${ctx.text('slot.alt')}">
      <span aria-hidden="true">${ctx.sprite(data.exampleWeapon, '', 4)}</span>
      ${notes.map((_, index) => html`<b aria-hidden="true">${String(index + 1)}</b>`)}
    </div>
    <ol>
      ${notes.map((note) => html`<li>${ctx.text(`slot.${note}`)}</li>`)}
    </ol>
    <ul>
      ${SLOT_MARKS.map(
        (mark) =>
          html`<li>
            <span
              class="mark swatch"
              style="background:${data.slots[mark] ?? ''}"
              aria-hidden="true"
            >
            </span>
            ${ctx.text(`slot.${mark}`)}
          </li>`,
      )}
      <li>${ctx.text('slot.faded')}</li>
    </ul>`;
}

export function renderWindows(data: InterfaceData, ctx: RenderContext): Html {
  const block = (anchor: string, head: Html | string, ...body: Html[]): Html =>
    html`<section>${ctx.heading(head, anchor)} ${body}</section>`;
  const p = (content: Html): Html => html`<p>${content}</p>`;
  const see = (page: PageId): Html => p(ctx.text('see', { page: ctx.pageLink(page) }));
  // 缩放的两个按钮上写的是符号，名字只念给读屏软件听。
  const label = (key: Option[0]): HtmlValue => {
    if (key === WIKI_LABEL) {
      return key;
    }
    const symbol = ZOOM_SYMBOLS[key];
    return symbol === undefined ? t(key) : ctx.text('button.symbol', { symbol, name: t(key) });
  };
  const options = (list: readonly Option[]): Html =>
    html`<dl>
      ${list.map(
        ([key, text]) =>
          html`<dt>${label(key)}</dt>
            <dd>${ctx.text(text)}</dd>`,
      )}
    </dl>`;
  return html`<p>${ctx.text('windows.intro')}</p>
    ${block('bag', ctx.text('head.bag'), p(ctx.text('bag.text')), p(ctx.text('bag.hold')))}
    ${block('item-slot', ctx.text('head.itemSlot'), itemSlot(data, ctx))}
    ${block('item', ctx.text('head.item'), p(ctx.text('item.text')))}
    ${block(
      'hero-window',
      t('WndHero.hero'),
      p(
        ctx.text('hero.text', {
          catalogue: t('WndHero.catalogus'),
          journal: t('WndHero.journal'),
        }),
      ),
    )}
    ${block(
      'catalogue',
      t('WndCatalogus.title'),
      p(ctx.text('catalogue.text')),
      p(ctx.text('catalogue.busy')),
    )}
    ${block('journal', t('WndJournal.title'), p(ctx.text('journal.text')))}
    ${block('examine-window', ctx.text('name.examine'), p(ctx.text('examine.text')))}
    ${block('wiki-link', ctx.text('head.wikiLink'), p(ctx.text('wikiLink.text')), p(ctx.text('wikiLink.unknown')))}
    ${block('game-menu', ctx.text('head.gameMenu'), options(GAME_MENU))}
    ${block(
      'settings',
      ctx.text('head.settings'),
      p(ctx.text('settings.inGame')),
      options(SETTINGS_IN_GAME),
      p(ctx.text('settings.title')),
      options(SETTINGS_TITLE),
    )}
    ${block(
      'title',
      ctx.text('head.title'),
      p(
        ctx.text('title.text', {
          play: pages('TitleScene.play'),
          rankings: pages('TitleScene.rankings'),
          badges: pages('TitleScene.badges'),
          about: pages('TitleScene.about'),
          settings: pages('TitleScene.settings'),
          wiki: WIKI_LABEL,
        }),
      ),
    )}
    ${block('choose-hero', ctx.text('head.chooseHero'), p(ctx.text('choose.text')), see('heroes'), see('challenges'))}
    ${block('rankings', ctx.text('head.rankings'), p(ctx.text('rankings.text')), see('challenges'))}
    ${block('badges', ctx.text('head.badges'), p(ctx.text('badges.text')), see('badges'))}
    <p>${ctx.text('pages.back')}</p>`;
}
