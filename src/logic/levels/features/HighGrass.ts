// 对应 [HighGrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/HighGrass.java#HighGrass,trample)。

import type { Char } from '@logic/actors/Char';
import type { Level } from '@logic/levels/Level';
import { Challenges } from '@content/Challenges';
import { Buff } from '@logic/actors/buffs/Buff';
import { classOf } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { Generator } from '@logic/items/Generator';
import { Terrain } from '@logic/levels/Terrain';
import { notify, Random } from '@logic/outside';

function dropFinds(level: Level, pos: number, ch: Char | null): void {
  const herbalism = ch === null ? null : ch.buff(classOf('Herbalism'));
  const herbalismLevel = herbalism === null ? 0 : herbalism.level;

  // 两个随机数，左边先取。等级小于 0 时一个也不取。
  // Seed
  if (herbalismLevel >= 0 && Random.Int(18) <= Random.Int(herbalismLevel + 1)) {
    level.drop(Generator.randomOf('SEED'), pos).dropped();
  }

  // Dew
  if (herbalismLevel >= 0 && Random.Int(6) <= Random.Int(herbalismLevel + 1)) {
    level.drop(new (classOf('Dewdrop'))(), pos).dropped();
  }
}

export class HighGrass {
  // 物品落在上面时 ch 是 null。
  static trample(level: Level, pos: number, ch: Char | null): void {
    // 掉东西会再踩一次这一格，所以先改地形。
    Dungeon.level.set(pos, Terrain.GRASS);
    GameScene.updateMap(pos);

    if (!Dungeon.isChallenged(Challenges.NO_HERBALISM)) {
      dropFinds(level, pos, ch);
    }

    let leaves = 4;

    // Warden's barkskin
    if (ch !== null && ch.isHero() && ch.subClass === 'WARDEN') {
      Buff.affect(ch, classOf('Barkskin')).raiseLevel(Math.trunc(ch.HT / 3));
      leaves = 8;
    }

    notify({
      kind: 'particles',
      at: { cell: pos, part: 'area' },
      name: 'levelLeaf',
      count: leaves,
      interval: 0,
    });
    Dungeon.observe();
  }
}
