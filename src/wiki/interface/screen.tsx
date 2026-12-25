// 第一页：地牢画面。标了编号的图和编号列表、按图标找、地图上的标记、飘字和消息的颜色。新写的。

import { LANGUAGES } from '@shared/languages';
import { Assets } from '@content/Assets';
import { BuffIcon } from '@content/BuffIcon';
import { MENU_SPRITE, STATUS_GLYPHS } from '@content/interface-values';
import { t as hud } from '@ui/hud/i18n';
import { t as windows } from '@ui/windows/i18n';
import type { JSX } from '@solidjs/web';
import { EntryLink, PageLink } from '../components/links';
import { Heading, Section } from '../components/sections';
import { Sprite } from '../components/Sprite';
import { marksOf } from '../components/List';
import { plainText } from '../core/markup';
import type { SpriteScale } from '../core/sprite-atlas';
import { type PageInfo, usePage } from '../core/page-context';
import { buffSprite, iconSprite, named, toolSprite } from '../core/png';
import type { SpriteRef } from '../core/types';
import { type InterfaceData, LOG_KINDS } from './collect';
import { LISTED, type Listed } from './icons';
import { areas, badges, BADGE, type PartId, STRIP } from './parts';
import { pictureFile, readPictureData } from './picture';

/** 画在文字旁边的小图，读屏软件不念。 */
function Mark(props: { of: SpriteRef; scale?: SpriteScale }) {
  return (
    <span class="mark" aria-hidden="true">
      <Sprite of={props.of} scale={props.scale ?? 2} />
    </span>
  );
}

// 状态栏上画的英雄：战士图里站着的另一帧。
const avatar = named('status-hero', { sheet: Assets.WARRIOR, x: 12, y: 0, width: 12, height: 15 });
const depthGlyph = named('glyph-depth', STATUS_GLYPHS.depth);
const keyGlyph = named('glyph-keys', STATUS_GLYPHS.keys);
const menuButton = named('menu-button', MENU_SPRITE);

function glyph(data: InterfaceData, name: Listed['icon']): SpriteRef {
  if (name === 'depth-glyph') {
    return depthGlyph;
  }
  if (name === 'key-glyph') {
    return keyGlyph;
  }
  if (name === 'menu') {
    return menuButton;
  }
  return isTool(data, name) ? toolSprite(name) : iconSprite(name);
}

const isTool = (data: InterfaceData, name: string): name is keyof InterfaceData['tools'] =>
  Object.hasOwn(data.tools, name);

interface Item {
  readonly id: string;
  readonly name: JSX.Element;
  readonly text: JSX.Element;
  readonly icon?: SpriteRef | undefined;
}

// 编号方块，图上和列表里各一个。点了以后说明和图上的那个部分一起亮起来，见 layout/client.ts。两边写着
// 同样的东西，所以键盘和读屏软件不走这些方块。
function Number(props: { id: string; n: number; name: JSX.Element; style?: string }) {
  return (
    <a
      class="number"
      href={`#${props.id}`}
      data-part={props.id}
      title={plainText(props.name)}
      tabindex={-1}
      aria-hidden="true"
      style={props.style}
    >
      {String(props.n)}
    </a>
  );
}

// 编号列表的每一条和后面「有时才出现的」几条。有编号的给 n。
function ListItem(props: { item: Item; n?: number }) {
  const { item, n } = props;
  return (
    <li id={item.id} data-find>
      {n !== undefined && <Number id={item.id} n={n} name={item.name} />}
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
  const words = (key: string) => (ctx: PageInfo) => ctx.text(key);
  const own = (label: () => string) => (): JSX.Element => label();
  return {
    hero: part('hero', words('name.hero'), words('part.hero'), avatar),
    compass: part('compass', words('name.compass'), words('part.compass'), iconSprite('COMPASS')),
    level: part('level', words('name.level'), words('part.level')),
    experience: part('experience', words('name.experience'), words('part.experience')),
    health: part(
      'health',
      own(() => hud('StatusPane.health')),
      words('part.health'),
    ),
    'status-icons': part(
      'status-icons',
      words('name.statusIcons'),
      (ctx) => ctx.text('part.statusIcons', { tab: windows('WndHero.buffs') }),
      data.buffSprites[String(BuffIcon.HUNGER)],
    ),
    depth: part('depth', words('name.depth'), words('part.depth'), depthGlyph),
    keys: part('keys', words('name.keys'), words('part.keys'), keyGlyph),
    menu: part(
      'menu',
      own(() => hud('StatusPane.menu')),
      words('part.menu'),
      menuButton,
    ),
    enemies: part('enemies', words('name.enemies'), words('part.enemies'), iconSprite('SKULL')),
    pickup: part('pickup', words('name.pickup'), words('part.pickup')),
    resume: part(
      'resume',
      own(() => hud('ResumeButton.resume')),
      words('part.resume'),
      iconSprite('RESUME'),
    ),
    attack: part('attack', words('name.attack'), words('part.attack')),
    messages: part('messages', words('name.messages'), words('part.messages')),
    wait: part(
      'wait',
      own(() => hud('Toolbar.wait')),
      words('part.wait'),
      toolSprite('wait'),
    ),
    search: part(
      'search',
      own(() => hud('Toolbar.search')),
      (ctx) => ctx.text('part.search', { n: data.searchTurns }),
      toolSprite('search'),
    ),
    examine: part(
      'examine',
      own(() => hud('Toolbar.examine')),
      words('part.examine'),
      toolSprite('examine'),
    ),
    backpack: part(
      'backpack',
      words('name.backpack'),
      words('part.backpack'),
      toolSprite('inventory'),
    ),
    'second-quickslot': part(
      'second-quickslot',
      words('name.secondQuickslot'),
      words('part.secondQuickslot'),
      toolSprite('quickslot'),
    ),
    quickslot: part(
      'quickslot',
      words('name.quickslot'),
      words('part.quickslot'),
      toolSprite('quickslot'),
    ),
  };
}

// 图上的编号方块是叠上去的，位置是图里的坐标，所以用 left 和 top，不随书写方向翻转。area 盖在
// 每个部分上，点它和点编号一样，选中时描一圈框。
function Shot(props: { items: ReturnType<typeof parts> }) {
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
      {badges(image, direction).map(({ id, x, y }, index) => (
        <Number
          id={id}
          n={index + 1}
          name={props.items[id](ctx).name}
          style={`--x:${x};--y:${y}`}
        />
      ))}
      {areas(image, direction).map(({ id, rect: [x, y, width, height] }) => (
        <a
          class="area"
          href={`#${id}`}
          data-part={id}
          title={plainText(props.items[id](ctx).name)}
          tabindex={-1}
          aria-hidden="true"
          style={`--x:${x};--y:${y};--width:${width};--height:${height}`}
        />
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
    {
      id: 'busy',
      name: ctx.text('name.busy'),
      text: ctx.text('part.busy'),
      icon: iconSprite('BUSY'),
    },
    {
      id: 'prompt',
      name: ctx.text('name.prompt'),
      text: ctx.text('part.prompt'),
      icon: iconSprite('CLOSE'),
    },
    { id: 'gold', name: ctx.text('name.gold'), text: ctx.text('part.gold') },
    { id: 'banners', name: ctx.text('name.banners'), text: ctx.text('part.banners') },
  ];
  return (
    <Section anchor="parts" title={ctx.text('head.parts')}>
      <div class="screen">
        <Shot items={items} />
        <ol>
          {badges(image, direction).map(({ id }, index) => (
            <ListItem item={items[id](ctx)} n={index + 1} />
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
    </Section>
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
    <Section anchor="icons" title={ctx.text('head.icons')}>
      <ul class="tiles">
        {LISTED.map((one) => (
          <Tile of={glyph(props.data, one.icon)}>
            <PageLink page={one.page} anchor={one.anchor}>
              {ctx.text(one.label)}
            </PageLink>
          </Tile>
        ))}
        {props.data.buffs.map(({ icon, id }) => (
          <Tile of={buffSprite(icon)}>
            {/* 饥饿的两个图标指同一个条目，饿坏了的那个写自己的名字。 */}
            <EntryLink id={id}>
              {icon === STARVING ? ctx.text('name.starving') : undefined}
            </EntryLink>
          </Tile>
        ))}
      </ul>
    </Section>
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
      {marksOf(ctx.language).colon}
      {ctx.text(props.text)}
    </li>
  );
}

function Swatch(props: { kind: string }) {
  return <span class={`mark swatch-${props.kind}`} aria-hidden="true" />;
}

function Marks() {
  const ctx = usePage();
  return (
    <Section anchor="marks" title={ctx.text('head.marks')}>
      <ul class="marks">
        <MapMark
          id="asleep"
          name="name.asleep"
          text="mark.asleep"
          shown={<Mark of={iconSprite('SLEEP')} />}
        />
        <MapMark
          id="alert"
          name="name.alert"
          text="mark.alert"
          shown={<Mark of={iconSprite('ALERT')} />}
        />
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
          shown={<Mark of={iconSprite('TARGET')} />}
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
    </Section>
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
      <Section anchor="numbers" title={ctx.text('head.numbers')}>
        <p>{ctx.text('numbers.intro')}</p>
        <ul class="samples">
          {(['default', 'positive', 'neutral', 'warning', 'negative'] as const).map((kind) => (
            <ColourSample colour={floating[kind]} text={`floating.${kind}`} />
          ))}
        </ul>
      </Section>
      <Section anchor="message-colors" title={ctx.text('head.messageColors')}>
        <ul class="samples">
          {LOG_KINDS.map((kind) => (
            <ColourSample colour={log[kind] ?? ''} text={`log.${kind}`} />
          ))}
        </ul>
      </Section>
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
