// 对应 [GameMath.java](/pd.ignore/original/PD-classes/com/watabou/utils/GameMath.java#GameMath,speed,gate)。

export class GameMath {
  // elapsed 是本帧经过的秒数。原版直接读 Game.elapsed，公共小工具不能 import 平台服务，所以由调用方传入。
  static speed(speed: number, acc: number, elapsed: number): number {
    return acc !== 0 ? speed + acc * elapsed : speed;
  }

  static gate(min: number, value: number, max: number): number {
    if (value < min) {
      return min;
    }
    if (value > max) {
      return max;
    }
    return value;
  }
}
