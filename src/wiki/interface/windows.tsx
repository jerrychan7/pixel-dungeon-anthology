// 第三页：窗口和菜单。背包和物品格、别的窗口、菜单和设置、地牢以外的页面。新写的。

import { WIKI_LABEL } from '@shared/wiki-path';
import { t as pages } from '@ui/pages/i18n';
import { t } from '@ui/windows/i18n';
import type { JSX } from '@solidjs/web';
import { PageLink } from '../components/links';
import { Heading } from '../components/sections';
import { Sprite } from '../components/Sprite';
import { plainText } from '../core/markup';
import { usePage } from '../core/page-context';
import type { PageId } from '../core/pages';
import { type InterfaceData, SLOT_MARKS } from './collect';
import { GAME_MENU, type Option, SETTINGS_IN_GAME, SETTINGS_TITLE, ZOOM_SYMBOLS } from './menus';

/** 放大的物品格例子和四处编号；编号的意思在下面的列表里。 */
function ItemSlotExample(props: { data: InterfaceData }) {
  const ctx = usePage();
  const notes = ['quantity', 'strength', 'level', 'durability'] as const;
  return (
    <>
      <div class="slot-example" role="img" aria-label={plainText(ctx.text('slot.alt'))}>
        <span aria-hidden="true">
          <Sprite of={props.data.exampleWeapon} scale={4} />
        </span>{' '}
        {notes.map((_, index) => (
          <b aria-hidden="true">{String(index + 1)}</b>
        ))}
      </div>
      <ol>
        {notes.map((note) => (
          <li>{ctx.text(`slot.${note}`)}</li>
        ))}
      </ol>
      <ul>
        {SLOT_MARKS.map((mark) => (
          <li>
            <span
              class="mark swatch"
              style={`background:${props.data.slots[mark] ?? ''}`}
              aria-hidden="true"
            >
              {' '}
            </span>{' '}
            {ctx.text(`slot.${mark}`)}
          </li>
        ))}
        <li>{ctx.text('slot.faded')}</li>
      </ul>
    </>
  );
}

// 带锚点的一节。
function Block(props: { anchor: string; head: JSX.Element; children: JSX.Element }) {
  return (
    <section>
      <Heading anchor={props.anchor}>{props.head}</Heading>
      {props.children}
    </section>
  );
}

// 别的页上讲得更细。
function See(props: { page: PageId }) {
  const ctx = usePage();
  return <p>{ctx.text('see', { page: <PageLink page={props.page} /> })}</p>;
}

// 菜单或设置里的每个按钮和它做什么。
function Options(props: { list: readonly Option[] }) {
  const ctx = usePage();
  // 缩放的两个按钮上写的是符号，名字只念给读屏软件听。
  const label = (key: Option[0]): JSX.Element => {
    if (key === WIKI_LABEL) {
      return key;
    }
    const symbol = ZOOM_SYMBOLS[key];
    return symbol === undefined ? t(key) : ctx.text('button.symbol', { symbol, name: t(key) });
  };
  return (
    <dl>
      {props.list.map(([key, text]) => (
        <>
          <dt>{label(key)}</dt>
          <dd>{ctx.text(text)}</dd>
        </>
      ))}
    </dl>
  );
}

export function WindowsPage(props: { data: InterfaceData }) {
  const ctx = usePage();
  return (
    <>
      <p>{ctx.text('windows.intro')}</p>
      <Block anchor="bag" head={ctx.text('head.bag')}>
        <p>{ctx.text('bag.text')}</p>
        <p>{ctx.text('bag.hold')}</p>
      </Block>
      <Block anchor="item-slot" head={ctx.text('head.itemSlot')}>
        <ItemSlotExample data={props.data} />
      </Block>
      <Block anchor="item" head={ctx.text('head.item')}>
        <p>{ctx.text('item.text')}</p>
      </Block>
      <Block anchor="hero-window" head={t('WndHero.hero')}>
        <p>
          {ctx.text('hero.text', {
            catalogue: t('WndHero.catalogus'),
            journal: t('WndHero.journal'),
          })}
        </p>
      </Block>
      <Block anchor="catalogue" head={t('WndCatalogus.title')}>
        <p>{ctx.text('catalogue.text')}</p>
        <p>{ctx.text('catalogue.busy')}</p>
      </Block>
      <Block anchor="journal" head={t('WndJournal.title')}>
        <p>{ctx.text('journal.text')}</p>
      </Block>
      <Block anchor="examine-window" head={ctx.text('name.examine')}>
        <p>{ctx.text('examine.text')}</p>
      </Block>
      <Block anchor="wiki-link" head={ctx.text('head.wikiLink')}>
        <p>{ctx.text('wikiLink.text')}</p>
        <p>{ctx.text('wikiLink.unknown')}</p>
      </Block>
      <Block anchor="game-menu" head={ctx.text('head.gameMenu')}>
        <Options list={GAME_MENU} />
      </Block>
      <Block anchor="settings" head={ctx.text('head.settings')}>
        <p>{ctx.text('settings.inGame')}</p>
        <Options list={SETTINGS_IN_GAME} />
        <p>{ctx.text('settings.title')}</p>
        <Options list={SETTINGS_TITLE} />
      </Block>
      <Block anchor="title" head={ctx.text('head.title')}>
        <p>
          {ctx.text('title.text', {
            play: pages('TitleScene.play'),
            rankings: pages('TitleScene.rankings'),
            badges: pages('TitleScene.badges'),
            about: pages('TitleScene.about'),
            settings: pages('TitleScene.settings'),
            wiki: WIKI_LABEL,
          })}
        </p>
      </Block>
      <Block anchor="choose-hero" head={ctx.text('head.chooseHero')}>
        <p>{ctx.text('choose.text')}</p>
        <See page="heroes" />
        <See page="challenges" />
      </Block>
      <Block anchor="rankings" head={ctx.text('head.rankings')}>
        <p>{ctx.text('rankings.text')}</p>
        <See page="challenges" />
      </Block>
      <Block anchor="badges" head={ctx.text('head.badges')}>
        <p>{ctx.text('badges.text')}</p>
        <See page="badges" />
      </Block>
      <p>{ctx.text('pages.back')}</p>
    </>
  );
}
