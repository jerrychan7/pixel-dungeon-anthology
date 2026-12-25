// wiki 首页：按类别列出各页，每页配一个游戏里的图和条目数。

import { BuffIcon } from '@content/BuffIcon';
import { GAME_INFO } from '@content/game-info';
import { Char } from '@logic/actors/Char';
import { Terrain } from '@logic/levels/Terrain';
import { PageLink } from '../components/links';
import { Section } from '../components/sections';
import { Sprite } from '../components/Sprite';
import { ANCHORS } from '../core/anchors';
import { itemOf, objectOf } from '../core/game';
import { usePage } from '../core/page-context';
import type { PageId } from '../core/pages';
import {
  buffSprite,
  heroSprite,
  iconSprite,
  itemSprite,
  mobSprite,
  terrainSprite,
  toolSprite,
} from '../core/png';
import type { SpriteRef } from '../core/types';
import { GROUPS } from './groups';
import { pageIcon } from './Scene';

const item = (id: string): SpriteRef => itemSprite(itemOf(id).image());

function creature(id: string): SpriteRef {
  const made = objectOf(id);
  if (!(made instanceof Char) || !('spriteId' in made) || typeof made.spriteId !== 'string') {
    throw new TypeError(`${id} 没有图。`);
  }
  return mobSprite(made.spriteId);
}

/** 各页用哪个图代表。含剧透的页面不列，用锁着的门，见 Scene.tsx 的 pageIcon。 */
export function collect(): Partial<Record<PageId, SpriteRef>> {
  return {
    'interface/screen': toolSprite('examine'),
    'interface/controls': iconSprite('TARGET'),
    'interface/windows': iconSprite('BACKPACK'),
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
    characters: creature('actors.mobs.npcs.Shopkeeper'),
    // 原版 buffs.png 里中毒的图标。
    effects: buffSprite(BuffIcon.POISON),
    enchantments: item('items.scrolls.ScrollOfEnchantment'),
    // 原版地形图里向下的楼梯和门。
    floors: terrainSprite(Terrain.EXIT),
    rooms: terrainSprite(Terrain.DOOR),
    'mechanics/combat': item('items.weapon.melee.Dagger'),
    'mechanics/hunger': item('items.food.Pasty'),
    'mechanics/levelling': item('items.potions.PotionOfExperience'),
    'mechanics/identification': item('items.scrolls.ScrollOfIdentify'),
    'tactics/start': item('items.DewVial'),
    'tactics/classes': item('items.TomeOfMastery'),
  };
}

// 一页的格子：图、名字、条目数。count 不给时不写条目数。
function Tile(props: { page: PageId; count: number | undefined }) {
  const ctx = usePage();
  const { page } = props;
  const icon = pageIcon(ctx, page);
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
              <Tile page={page} count={counts.get(page)} />
            ))}
          </ul>
        </Section>
      ))}
    </>
  );
}
