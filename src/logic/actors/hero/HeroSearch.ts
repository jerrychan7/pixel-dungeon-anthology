// 对应 [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#search,TXT_NOTICED_SMTH,TXT_SEARCH,TIME_TO_SEARCH)。

import { t } from '@logic/actors/hero/i18n';
import type { Hero } from '@logic/actors/hero/Hero';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { GLog } from '@logic/GLog';
import { HeapType } from '@logic/items/HeapType';
import { Detection } from '@logic/items/rings/RingOfDetection';
import { ScrollOfMagicMapping } from '@logic/items/scrolls/ScrollOfMagicMapping';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { notify, Random } from '@logic/outside';
import { Assets } from '@content/Assets';
import { TIME_TO_SEARCH } from '@content/interface-values';
import { at } from '@shared/at';

// intentional 是真表示玩家主动搜索，是假表示走路和戴上探测戒指时顺便搜索。返回有没有找到东西。
export function search(hero: Hero, intentional: boolean): boolean {
  let smthFound = false;

  let positive = 0;
  let negative = 0;
  for (const buff of hero.buffsOf(Detection)) {
    const bonus = buff.level;
    if (bonus > positive) {
      positive = bonus;
    } else if (bonus < 0) {
      negative += bonus;
    }
  }
  let distance = 1 + positive + negative;

  let level = intentional ? 2 * hero.awareness - hero.awareness * hero.awareness : hero.awareness;
  if (distance <= 0) {
    level /= 2 - distance;
    distance = 1;
  }

  const cx = hero.pos % LevelGrid.WIDTH;
  const cy = Math.trunc(hero.pos / LevelGrid.WIDTH);
  const ax = Math.max(cx - distance, 0);
  const bx = Math.min(cx + distance, LevelGrid.WIDTH - 1);
  const ay = Math.max(cy - distance, 0);
  const by = Math.min(cy + distance, LevelGrid.HEIGHT - 1);

  for (let y = ay; y <= by; y += 1) {
    for (let x = ax; x <= bx; x += 1) {
      const p = x + y * LevelGrid.WIDTH;
      if (at(Dungeon.visible, p) && searchCell(hero, p, intentional, level)) {
        smthFound = true;
      }
    }
  }

  if (intentional) {
    hero.sprite.showStatus('default', t('Hero.search'));
    hero.sprite.operateWithoutWaiting(hero.pos);
    if (smthFound) {
      hero.spendAndNext(Random.Float() < level ? TIME_TO_SEARCH : TIME_TO_SEARCH * 2);
    } else {
      hero.spendAndNext(TIME_TO_SEARCH);
    }
  }

  if (smthFound) {
    GLog.w(() => t('Hero.noticed'));
    notify({ kind: 'sound', name: Assets.SND_SECRET });
    hero.interrupt();
  }

  return smthFound;
}

function searchCell(hero: Hero, p: number, intentional: boolean, level: number): boolean {
  let found = false;

  if (intentional) {
    notify({ kind: 'searched', cell: p });
  }

  if (at(LevelGrid.secret, p) && (intentional || Random.Float() < level)) {
    const oldValue = at(Dungeon.level.map, p);

    GameScene.discoverTile(p, oldValue);

    Dungeon.level.set(p, Terrain.discover(oldValue));

    GameScene.updateMap(p);

    ScrollOfMagicMapping.discover(p);

    found = true;
  }

  if (intentional) {
    const heap = Dungeon.level.heaps.get(p);
    if (heap !== null && heap.type === HeapType.HIDDEN) {
      heap.open(hero);
      found = true;
    }
  }

  return found;
}
