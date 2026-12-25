// wiki 首页：按类别列出各页，每页配一个游戏里的图和条目数。

import { GAME_INFO } from '@content/game-info';
import { Icons } from '@content/Icons';
import { TOOLBAR_SPRITES } from '@content/interface-values';
import { Badge } from '@content/Badge';
import { Char } from '@logic/actors/Char';
import { PageLink } from '../components/links';
import { Section } from '../components/sections';
import { Sprite } from '../components/Sprite';
import { ANCHORS } from '../core/anchors';
import { itemOf, objectOf } from '../core/game';
import { usePage } from '../core/page-context';
import type { PageId } from '../core/pages';
import { badgeSprite, heroSprite, itemSprite, mobSprite } from '../core/png';
import type { SpriteRef } from '../core/types';
import { GROUPS } from './groups';

const item = (id: string): SpriteRef => itemSprite(itemOf(id).image());

function creature(id: string): SpriteRef {
  const made = objectOf(id);
  if (!(made instanceof Char) || !('spriteId' in made) || typeof made.spriteId !== 'string') {
    throw new TypeError(`${id} 没有图。`);
  }
  return mobSprite(made.spriteId);
}

/** 整张图第一行里的第几格。 */
const tile = (sheet: string, column: number, size: number): SpriteRef => ({
  sheet,
  x: column * size,
  y: 0,
  width: size,
  height: size,
});

/** 各页用哪个图代表。首页的格子、页面列表和页首画面都用它。 */
export function collect(): Partial<Record<PageId, SpriteRef>> {
  return {
    'interface/screen': TOOLBAR_SPRITES.examine,
    'interface/controls': Icons.TARGET,
    'interface/windows': Icons.BACKPACK,
    heroes: heroSprite('WARRIOR'),
    weapons: item('items.weapon.melee.Sword'),
    armor: item('items.armor.PlateArmor'),
    potions: item('items.potions.PotionOfHealing'),
    scrolls: item('items.scrolls.ScrollOfUpgrade'),
    wands: item('items.wands.WandOfMagicMissile'),
    rings: item('items.rings.RingOfPower'),
    food: item('items.food.Food'),
    'other-items': item('items.keys.IronKey'),
    monsters: creature('actors.mobs.Rat'),
    bosses: creature('actors.mobs.Goo'),
    characters: creature('actors.mobs.npcs.Shopkeeper'),
    // 原版 buffs.png 里中毒的图标。
    effects: tile('buffs.png', 3, 7),
    enchantments: item('items.scrolls.ScrollOfEnchantment'),
    // 原版地形图里向下的楼梯和门。
    badges: badgeSprite(Badge.image('VICTORY')),
    challenges: badgeSprite(Badge.image('CHAMPION')),
    floors: tile('tiles0.png', 8, 16),
    rooms: tile('tiles0.png', 5, 16),
    'mechanics/combat': item('items.weapon.melee.Dagger'),
    'mechanics/hunger': item('items.food.Pasty'),
    'mechanics/levelling': item('items.potions.PotionOfExperience'),
    'mechanics/identification': item('items.scrolls.ScrollOfIdentify'),
    'tactics/start': item('items.DewVial'),
    'tactics/regions': item('items.Torch'),
    'tactics/bosses': item('items.keys.SkeletonKey'),
    'tactics/classes': item('items.TomeOfMastery'),
  };
}

// 一页的格子：图、名字、条目数。count 不给时不写条目数。
function Tile(props: { page: PageId; icon: SpriteRef | undefined; count: number | undefined }) {
  const ctx = usePage();
  const { icon, page } = props;
  return (
    <li>
      <span class="icon" aria-hidden="true">
        {icon !== undefined && <Sprite of={icon} scale={icon.width < 10 ? 4 : 2} />}
      </span>
      <span>
        {ctx.spoils(page) ? (
          <PageLink page={page}>
            {ctx.common(`page.${page === '' ? 'home' : page}`)}{' '}
            <small class="spoiler-tag">{ctx.text('spoilerTag')}</small>
          </PageLink>
        ) : (
          <PageLink page={page} />
        )}
      </span>
      {props.count !== undefined && (
        <small>
          <bdi>{props.count}</bdi>
        </small>
      )}
    </li>
  );
}

export function Home() {
  const ctx = usePage();
  const counts = new Map<PageId, number>();
  for (const [page] of Object.values(ANCHORS)) {
    counts.set(page, (counts.get(page) ?? 0) + 1);
  }
  return (
    <>
      <p>{ctx.text('version', { game: GAME_INFO.name, version: GAME_INFO.originalVersion })}</p>
      <p>{ctx.text('intro')}</p>
      {GROUPS.map(([name, pages]) => (
        <Section title={ctx.text(name)}>
          <ul class="tiles">
            {pages.map((page) => (
              <Tile page={page} icon={ctx.shared.pageIcons[page]} count={counts.get(page)} />
            ))}
          </ul>
        </Section>
      ))}
    </>
  );
}
