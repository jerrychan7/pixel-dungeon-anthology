// 对应 [Sign.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Sign.java#Sign,TXT_DEAD_END,TIPS,TXT_BURN,read)。

import { Assets } from '@content/Assets';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { GLog } from '@logic/GLog';
import { DeadEndLevel } from '@logic/levels/DeadEndLevel';
import { Terrain } from '@logic/levels/Terrain';
import { notify } from '@logic/outside';
import { ask } from '@logic/questions';

const TXT_DEAD_END = 'What are you doing here?!';

// 每层一条，第 1 层在最前面。
const TIPS: readonly string[] = [
  "Don't overestimate your strength, use weapons and armor you can handle.",
  'Not all doors in the dungeon are visible at first sight. If you are stuck, search for hidden doors.',
  'Remember, that raising your strength is not the only way to access better equipment. You can go the other way, lowering its strength requirement with Scrolls of Upgrade.',
  'You can spend your gold in shops on deeper levels of the dungeon. The first one is on the 6th level.',
  'Beware of Goo!',
  'Pixel-Mart - all you need for successful adventure!',
  "Identify your potions and scrolls as soon as possible. Don't put it off to the moment when you actually need them.",
  "Being hungry doesn't hurt, but starving does hurt.",
  'Surprise attack has a better chance to hit. For example, you can ambush your enemy behind a closed door when you know it is approaching.',
  "Don't let The Tengu out!",
  'Pixel-Mart. Spend money. Live longer.',
  "When you're attacked by several monsters at the same time, try to retreat behind a door.",
  "If you are burning, you can't put out the fire in the water while levitating.",
  'There is no sense in possessing more than one Ankh at the same time, because you will lose them upon resurrecting.',
  'DANGER! Heavy machinery can cause injury, loss of limbs or death!',
  'Pixel-Mart. A safer life in dungeon.',
  'When you upgrade an enchanted weapon, there is a chance to destroy that enchantment.',
  'Weapons and armors deteriorate faster than wands and rings, but there are more ways to fix them.',
  'The only way to obtain a Scroll of Wipe Out is to receive it as a gift from the dungeon spirits.',
  'No weapons allowed in the presence of His Majesty!',
  'Pixel-Mart. Special prices for demon hunters!',
];

const TXT_BURN = 'As you try to read the sign it bursts into greenish flames.';

// 原版的 WndMessage：只有一段文字，关掉以后什么也不发生。
function showMessage(text: string): void {
  ask({ kind: 'dialog', icon: null, title: '', text, options: [], closable: true }, () => {});
}

export class Sign {
  static read(pos: number): void {
    if (Dungeon.level instanceof DeadEndLevel) {
      showMessage(TXT_DEAD_END);
      return;
    }

    const tip = TIPS[Dungeon.depth - 1];
    if (tip !== undefined) {
      showMessage(tip);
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

    GLog.w(TXT_BURN);
  }
}
