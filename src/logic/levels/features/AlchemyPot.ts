// 对应 [AlchemyPot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/AlchemyPot.java#AlchemyPot,TXT_SELECT_SEED,hero,pos,operate,itemSelector)。
// 原版把英雄和格子记在静态字段里，等选好种子再用；这里由后续函数记住。

import { t } from '@logic/levels/features/i18n';
import type { Hero } from '@logic/actors/hero/Hero';
import { itemOf } from '@logic/item-refs';
import { ask } from '@logic/questions';

export class AlchemyPot {
  static operate(hero: Hero, pos: number): void {
    ask({ kind: 'item', mode: 'seed', title: t('AlchemyPot.selectSeed') }, (answer) => {
      if (answer === null) {
        return;
      }
      if (!('item' in answer)) {
        throw new TypeError('选物品的问题，回答里没有物品。');
      }
      itemOf(answer.item)?.cast(hero, pos);
    });
  }
}
