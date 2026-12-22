// 测试角色和状态用的关卡，和规则代码要从登记表里取的状态类。

import { actorsBuffs } from '@logic/register/actors-buffs';
import { fillClasses } from '@logic/classes';
import { Heap } from '@logic/items/Heap';
import { Level } from '@logic/levels/Level';
import { LevelGrid, writableGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';

export function fillCharClasses(): void {
  fillClasses({ ...actorsBuffs.classes(), Heap });
}

// 没有墙、没有怪物的关卡，每一格都能走。
export class OpenLevel extends Level {
  constructor() {
    super();
    this.map = Array.from({ length: LevelGrid.LENGTH }, () => Terrain.EMPTY);
    this.visited = this.map.map(() => false);
    this.mapped = this.map.map(() => false);
    writableGrid.passable.fill(true);
  }

  protected override build(): boolean {
    return true;
  }

  protected override decorate(): void {}

  protected override createMobs(): void {}

  protected override createItems(): void {}
}
