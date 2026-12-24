// 对应 [Sign.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Sign.java#Sign,TXT_DEAD_END,TIPS,TXT_BURN,read)。

import { t } from '@logic/levels/features/i18n';
import { Assets } from '@content/Assets';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { GLog } from '@logic/GLog';
import { DeadEndLevel } from '@logic/levels/DeadEndLevel';
import { Terrain } from '@logic/levels/Terrain';
import { notify } from '@logic/outside';
import { ask } from '@logic/questions';

// 每层一条，第 1 层在最前面。
const TIPS: readonly (() => string)[] = [
  () => t('Sign.tip1'),
  () => t('Sign.tip2'),
  () => t('Sign.tip3'),
  () => t('Sign.tip4'),
  () => t('Sign.tip5'),
  () => t('Sign.tip6'),
  () => t('Sign.tip7'),
  () => t('Sign.tip8'),
  () => t('Sign.tip9'),
  () => t('Sign.tip10'),
  () => t('Sign.tip11'),
  () => t('Sign.tip12'),
  () => t('Sign.tip13'),
  () => t('Sign.tip14'),
  () => t('Sign.tip15'),
  () => t('Sign.tip16'),
  () => t('Sign.tip17'),
  () => t('Sign.tip18'),
  () => t('Sign.tip19'),
  () => t('Sign.tip20'),
  () => t('Sign.tip21'),
];

// 原版的 WndMessage：只有一段文字，关掉以后什么也不发生。
function showMessage(text: string): void {
  ask({ kind: 'dialog', icon: null, title: '', text, options: [], closable: true }, () => {});
}

export class Sign {
  static read(pos: number): void {
    if (Dungeon.level instanceof DeadEndLevel) {
      showMessage(t('Sign.deadEnd'));
      return;
    }

    const tip = TIPS[Dungeon.depth - 1];
    if (tip !== undefined) {
      showMessage(tip());
      return;
    }

    // 比提示还深的几层，告示牌自己烧掉。
    Dungeon.level.destroy(pos);
    GameScene.updateMap(pos);
    GameScene.discoverTile(pos, Terrain.SIGN);

    notify({
      kind: 'particles',
      at: { cell: pos, part: 'area' },
      name: 'elmo',
      count: 6,
      interval: 0,
    });
    notify({ kind: 'sound', name: Assets.SND_BURNING });

    GLog.w(() => t('Sign.burn'));
  }
}
