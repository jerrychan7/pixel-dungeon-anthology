// 对应 [HeroAction.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroAction.java#HeroAction,dst,Move,PickUp,OpenChest,Buy,Interact,npc,Unlock,Descend,Ascend,Cook,Attack,target)。
// 原版的内部类在这里写成前面加 HeroAction 的类。

import type { Char } from '@logic/actors/Char';
import type { NPC } from '@logic/actors/mobs/npcs/NPC';

export abstract class HeroAction {
  // 交谈和攻击没有给它赋值，是 0。Hero.interrupt 拿它和英雄的格子比较。
  readonly dst: number;

  constructor(dst = 0) {
    this.dst = dst;
  }
}

export class HeroActionMove extends HeroAction {}

export class HeroActionPickUp extends HeroAction {}

export class HeroActionOpenChest extends HeroAction {}

export class HeroActionBuy extends HeroAction {}

export class HeroActionInteract extends HeroAction {
  readonly npc: NPC;

  constructor(npc: NPC) {
    super();
    this.npc = npc;
  }
}

export class HeroActionUnlock extends HeroAction {}

export class HeroActionDescend extends HeroAction {}

export class HeroActionAscend extends HeroAction {}

export class HeroActionCook extends HeroAction {}

export class HeroActionAttack extends HeroAction {
  readonly target: Char;

  constructor(target: Char) {
    super();
    this.target = target;
  }
}
