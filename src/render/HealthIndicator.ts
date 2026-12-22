// 对应 [HealthIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/HealthIndicator.java#HealthIndicator,HEIGHT,target,bg,level,createChildren,update)。
// 原版继承界面的 Component，这里继承 Group，两个子节点在构造里建。
// 静态字段 instance 不移植，对象由画面的 GameScene 拿着。
// 原版的目标是角色，精灵从角色上读；这里画布的精灵和角色对象分开存，所以目标是两者的组合。

import { Group } from './noosa/Group';
import { Image } from './noosa/Image';
import type { Visual } from './noosa/Visual';
import { TextureCache } from './textures/TextureCache';

const HEIGHT = 2;

/** 血条要读的数据。 */
export interface HealthTarget {
  readonly char: {
    isAlive(): boolean;
    readonly HP: number;
    readonly HT: number;
  };
  /** 画布上的精灵。 */
  readonly sprite: Visual;
}

/** 目标头上的血条。 */
export class HealthIndicator<T extends HealthTarget = HealthTarget> extends Group {
  private currentTarget: T | null = null;

  private readonly bg = new Image(TextureCache.createSolid(0xffcc0000));
  private readonly level = new Image(TextureCache.createSolid(0xff00cc00));

  constructor() {
    super();
    this.bg.scale.y = HEIGHT;
    this.add(this.bg);
    this.level.scale.y = HEIGHT;
    this.add(this.level);
  }

  override update(): void {
    super.update();

    const target = this.currentTarget;
    if (target !== null && target.char.isAlive() && target.sprite.visible) {
      const { sprite, char } = target;
      this.bg.scale.x = sprite.width;
      this.level.scale.x = (sprite.width * char.HP) / char.HT;
      this.bg.x = this.level.x = sprite.x;
      this.bg.y = this.level.y = sprite.y - HEIGHT - 1;

      this.visible = true;
    } else {
      this.visible = false;
    }
  }

  /** 不带参数时返回现在的目标。带参数时换目标，死了的角色当作没有目标。 */
  target(): T | null;
  target(value: T | null): void;
  target(value?: T | null): T | null | undefined {
    if (value === undefined) {
      return this.currentTarget;
    }
    this.currentTarget = value?.char.isAlive() === true ? value : null;
    return undefined;
  }
}
