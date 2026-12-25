// 第一页：地牢画面。标了编号的图和编号列表、按图标找、地图上的标记、飘字和消息的颜色。新写的。

import { LANGUAGES } from '@shared/languages';
import { Assets } from '@content/Assets';
import { BuffIcon } from '@content/BuffIcon';
import { Icons } from '@content/Icons';
import { MENU_SPRITE, STATUS_GLYPHS } from '@content/interface-values';
import { gridRect } from '@content/sheets';
import { t as hud } from '@ui/hud/i18n';
import { t as windows } from '@ui/windows/i18n';
import type { JSX } from '@solidjs/web';
import { EntryLink, PageLink } from '../components/links';
import { Heading } from '../components/sections';
import { Sprite } from '../components/Sprite';
import { plainText } from '../core/markup';
import { type PageInfo, usePage } from '../core/page-context';
import type { SpriteRef } from '../core/types';
import { type InterfaceData, LOG_KINDS } from './collect';
import { LISTED, type Listed } from './icons';
import { badges, BADGE, type PartId, STRIP } from './parts';
import { pictureFile, readPictureData } from './picture';

/** 画在文字旁边的小图，读屏软件不念。 */
function Mark(props: { of: SpriteRef; scale?: number }) {
  return (
    <span class="mark" aria-hidden="true">
      <Sprite of={props.of} scale={props.scale ?? 2} />
    </span>
  );
}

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
  readonly name: JSX.Element;
  readonly text: JSX.Element;
  readonly icon?: SpriteRef | undefined;
}

// 编号列表的每一条和后面「有时才出现的」几条。能搜到的条目 id 要写在 data-find 前面。
function ListItem(props: { item: Item }) {
  const { item } = props;
  return (
    <li id={item.id} data-find>
      {item.icon !== undefined && <Mark of={item.icon} scale={item.icon.height > 16 ? 1 : 2} />}
      <strong>
        <bdi>{item.name}</bdi>
      </strong>
      : {item.text}
    </li>
  );
}

function parts(data: InterfaceData): Readonly<Record<PartId, (ctx: PageInfo) => Item>> {
  const part =
    (
      id: PartId,
      name: (ctx: PageInfo) => JSX.Element,
      text: (ctx: PageInfo) => JSX.Element,
      shown?: SpriteRef,
    ) =>
    (ctx: PageInfo): Item => ({ id, name: name(ctx), text: text(ctx), icon: shown });
  const named = (key: string) => (ctx: PageInfo) => ctx.text(key);
  const own = (label: () => string) => (): JSX.Element => label();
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
function Shot() {
  const ctx = usePage();
  const image = readPictureData();
  const { direction } = LANGUAGES[ctx.language];
  const size = `--w:${image.width};--h:${image.height};--strip:${STRIP};--badge:${BADGE}`;
  return (
    <div class="shot" style={size}>
      <img
        src={ctx.picture(pictureFile(direction))}
        width={image.width}
        height={image.height}
        alt={plainText(ctx.text('screen.alt'))}
      />{' '}
      {badges(image, direction).map(({ x, y }, index) => (
        <span aria-hidden="true" style={`--x:${x};--y:${y}`}>
          {String(index + 1)}
        </span>
      ))}
    </div>
  );
}

function Numbered(props: { data: InterfaceData }) {
  const ctx = usePage();
  const items = parts(props.data);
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
  return (
    <section>
      <Heading anchor="parts">{ctx.text('head.parts')}</Heading>
      <div class="screen">
        <Shot />
        <ol>
          {badges(image, direction).map(({ id }) => (
            <ListItem item={items[id](ctx)} />
          ))}
        </ol>
      </div>
      <Heading anchor="sometimes" depth={1}>
        {ctx.text('head.more')}
      </Heading>
      <ul>
        {extra.map((item) => (
          <ListItem item={item} />
        ))}
      </ul>
    </section>
  );
}

// 「按图标找」的一格。
function Tile(props: { of: SpriteRef; children: JSX.Element }) {
  return (
    <li>
      <span class="icon" aria-hidden="true">
        <Sprite of={props.of} scale={props.of.width < 10 ? 4 : 2} />
      </span>{' '}
      <span>{props.children}</span>
    </li>
  );
}

const STARVING = 6;

function FindByIcon(props: { data: InterfaceData }) {
  const ctx = usePage();
  return (
    <section>
      <Heading anchor="icons">{ctx.text('head.icons')}</Heading>
      <ul class="tiles">
        {LISTED.map((one) => (
          <Tile of={glyph(props.data, one.icon)}>
            <PageLink page={one.page} anchor={one.anchor}>
              {ctx.text(one.label)}
            </PageLink>
          </Tile>
        ))}
        {props.data.buffs.map(({ icon, id }) => (
          <Tile of={gridRect(Assets.BUFFS_SMALL, 7, icon)}>
            {/* 饥饿的两个图标指同一个条目，饿坏了的那个写自己的名字。 */}
            <EntryLink id={id}>
              {icon === STARVING ? ctx.text('name.starving') : undefined}
            </EntryLink>
          </Tile>
        ))}
      </ul>
    </section>
  );
}

// 地图上的一种标记。shown 是标记旁边画的图或色块。
function MapMark(props: { id: string; name: string; text: string; shown?: JSX.Element }) {
  const ctx = usePage();
  return (
    <li id={props.id} data-find>
      {props.shown}
      <strong>
        <bdi>{ctx.text(props.name)}</bdi>
      </strong>
      : {ctx.text(props.text)}
    </li>
  );
}

function Swatch(props: { kind: string }) {
  return <span class={`mark swatch-${props.kind}`} aria-hidden="true" />;
}

function Marks() {
  const ctx = usePage();
  return (
    <section>
      <Heading anchor="marks">{ctx.text('head.marks')}</Heading>
      <ul class="marks">
        <MapMark
          id="asleep"
          name="name.asleep"
          text="mark.asleep"
          shown={<Mark of={Icons.SLEEP} />}
        />
        <MapMark id="alert" name="name.alert" text="mark.alert" shown={<Mark of={Icons.ALERT} />} />
        <MapMark
          id="target-health"
          name="name.targetHealth"
          text="mark.targetHealth"
          shown={<Swatch kind="health" />}
        />
        <MapMark
          id="crosshair"
          name="name.crosshair"
          text="mark.crosshair"
          shown={<Mark of={Icons.TARGET} />}
        />
        <MapMark
          id="searched"
          name="name.searched"
          text="mark.searched"
          shown={<Swatch kind="searched" />}
        />
        <MapMark id="fog" name="name.fog" text="mark.fog" />
      </ul>
      <p>{ctx.text('mark.noLost', { button: hud('Toolbar.examine') })}</p>
    </section>
  );
}

// 例子直接用游戏里的颜色，底色用深色，打印时也看得见。
function ColourSample(props: { colour: string; text: string }) {
  const ctx = usePage();
  return (
    <li>
      <span class="said" style={`color:${props.colour}`}>
        {ctx.text(props.text)}
      </span>
    </li>
  );
}

function Colours(props: { data: InterfaceData }) {
  const ctx = usePage();
  const { floating, log } = props.data;
  return (
    <>
      <section>
        <Heading anchor="numbers">{ctx.text('head.numbers')}</Heading>
        <p>{ctx.text('numbers.intro')}</p>
        <ul class="samples">
          {(['default', 'positive', 'neutral', 'warning', 'negative'] as const).map((kind) => (
            <ColourSample colour={floating[kind]} text={`floating.${kind}`} />
          ))}
        </ul>
      </section>
      <section>
        <Heading anchor="message-colors">{ctx.text('head.messageColors')}</Heading>
        <ul class="samples">
          {LOG_KINDS.map((kind) => (
            <ColourSample colour={log[kind] ?? ''} text={`log.${kind}`} />
          ))}
        </ul>
      </section>
    </>
  );
}

export function ScreenPage(props: { data: InterfaceData }) {
  const ctx = usePage();
  return (
    <>
      <p>{ctx.text('screen.intro')}</p>
      <Numbered data={props.data} />
      <FindByIcon data={props.data} />
      <Marks />
      <Colours data={props.data} />
      <p>{ctx.text('next.controls', { page: <PageLink page="interface/controls" /> })}</p>
    </>
  );
}
