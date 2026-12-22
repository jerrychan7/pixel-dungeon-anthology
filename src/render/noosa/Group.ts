// 对应 [Group.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Group.java#Group,members,length,destroy,update,draw,kill,indexOf,add,addToBack,recycle,erase,remove,replace,getFirstAvailable,countLiving,countDead,random,clear,bringToFront,sendToBack)。
// 原版的组还有从 Gizmo 继承的、不带参数的 remove()，在这里叫 removeSelf()，见 [Gizmo.ts](/src/render/noosa/Gizmo.ts)。
// recycle 和 getFirstAvailable 不接受空的类，原版没有这样调用。

import type { Renderer } from '../Renderer';
import { renderRandom } from '../render-random';
import { Gizmo } from './Gizmo';

export class Group extends Gizmo {
  // 销毁以后是 null。
  private memberList: (Gizmo | null)[] | null = [];

  /** 子节点，空位是 null。销毁以后再读会抛错。 */
  protected get members(): (Gizmo | null)[] {
    if (this.memberList === null) {
      throw new Error('Group：已经销毁，不能再读写子节点。');
    }
    return this.memberList;
  }

  /** 列表长度，空位也算。原版是和列表同步的字段，这里直接读列表；销毁以后是 0。 */
  get length(): number {
    return this.memberList === null ? 0 : this.memberList.length;
  }

  // 和原版一样不调用父类的 destroy，自己的 parent 不清空。
  override destroy(): void {
    for (let i = 0; i < this.length; i += 1) {
      this.members[i]?.destroy();
    }
    this.members.length = 0;
    this.memberList = null;
  }

  // 子节点会在更新途中把自己移走，或者往这个组里加东西，所以用下标循环，每一步重新读 length。
  // 不能换成 for…of，也不能先复制一份，否则这一帧更新到哪些子节点会和原版不同：
  // 加在当前位置后面的，这一帧就更新到；填进当前位置或者前面空位的，下一帧才更新。
  override update(): void {
    for (let i = 0; i < this.length; i += 1) {
      const g = this.members[i];
      if (g?.exists === true && g.active) {
        g.update();
      }
    }
  }

  override draw(renderer: Renderer): void {
    for (let i = 0; i < this.length; i += 1) {
      const g = this.members[i];
      if (g?.exists === true && g.visible) {
        g.draw(renderer);
      }
    }
  }

  override kill(): void {
    for (let i = 0; i < this.length; i += 1) {
      const g = this.members[i];
      if (g?.exists === true) {
        g.kill();
      }
    }
    super.kill();
  }

  indexOf(g: Gizmo): number {
    return this.members.indexOf(g);
  }

  /** 放进第一个空位，没有空位才加在最后。已经在这个组里时位置不变。 */
  add<T extends Gizmo>(g: T): T {
    if (g.parent === this) {
      return g;
    }
    g.parent?.remove(g);

    const empty = this.members.indexOf(null);
    if (empty === -1) {
      this.members.push(g);
    } else {
      this.members[empty] = g;
    }
    g.parent = this;
    return g;
  }

  /** 第 0 位是空位就放进去，不是就插到最前。已经在这个组里时移到最前。组里没有成员时抛错，和原版一样。 */
  addToBack<T extends Gizmo>(g: T): T {
    if (g.parent === this) {
      this.sendToBack(g);
      return g;
    }
    g.parent?.remove(g);

    const first = this.members[0];
    if (first === undefined) {
      throw new RangeError('Group.addToBack：组里还没有成员。');
    }
    if (first === null) {
      this.members[0] = g;
    } else {
      this.members.unshift(g);
    }
    g.parent = this;
    return g;
  }

  /**
   * 找一个不再使用的、类正好是 c 的子节点，没有就新建一个加进来。
   * 找到旧的时，它的 exists 仍然是 false，各个字段也是上一次留下的，由调用方复活和重设。
   */
  // 原版新建失败时打印错误、返回 null，这里让错误直接抛出。
  recycle<T extends Gizmo>(c: new () => T): T {
    return this.getFirstAvailable(c) ?? this.add(new c());
  }

  /** 把位置变成空位，长度不变。不在组里时返回 null。 */
  erase<T extends Gizmo>(g: T): T | null {
    const index = this.members.indexOf(g);
    if (index === -1) {
      return null;
    }
    this.members[index] = null;
    g.parent = null;
    return g;
  }

  /** 从这个组里真正删掉 g，后面的往前移。不在组里时返回 null。 */
  remove<T extends Gizmo>(g: T): T | null {
    const index = this.members.indexOf(g);
    if (index === -1) {
      return null;
    }
    this.members.splice(index, 1);
    g.parent = null;
    return g;
  }

  /** 在原位置换成 newOne。和原版一样，不会把 newOne 从它原来的父节点里移除。 */
  replace<T extends Gizmo>(oldOne: Gizmo, newOne: T): T | null {
    const index = this.members.indexOf(oldOne);
    if (index === -1) {
      return null;
    }
    this.members[index] = newOne;
    // 先后不能换：两个参数是同一个对象时，原版最后 parent 是 null。
    newOne.parent = this;
    oldOne.parent = null;
    return newOne;
  }

  /** 第一个 exists 是 false、并且类正好是 c 的子节点；子类不算。 */
  getFirstAvailable<T extends Gizmo>(c: new () => T): T | null {
    for (let i = 0; i < this.length; i += 1) {
      const g = this.members[i];
      if (g?.exists === false && g.constructor === c && g instanceof c) {
        return g;
      }
    }
    return null;
  }

  countLiving(): number {
    let count = 0;
    for (let i = 0; i < this.length; i += 1) {
      const g = this.members[i];
      if (g?.exists === true && g.alive) {
        count += 1;
      }
    }
    return count;
  }

  countDead(): number {
    let count = 0;
    for (let i = 0; i < this.length; i += 1) {
      if (this.members[i]?.alive === false) {
        count += 1;
      }
    }
    return count;
  }

  /** 随机取一个位置，取到空位时返回 null。 */
  random(): Gizmo | null {
    return this.length > 0 ? (this.members[renderRandom.Int(this.length)] ?? null) : null;
  }

  /** 清空，不销毁子节点。 */
  clear(): void {
    for (const g of this.members) {
      if (g !== null) {
        g.parent = null;
      }
    }
    this.members.length = 0;
  }

  bringToFront<T extends Gizmo>(g: T): T | null {
    const index = this.members.indexOf(g);
    if (index === -1) {
      return null;
    }
    this.members.splice(index, 1);
    this.members.push(g);
    return g;
  }

  sendToBack<T extends Gizmo>(g: T): T | null {
    const index = this.members.indexOf(g);
    if (index === -1) {
      return null;
    }
    this.members.splice(index, 1);
    this.members.unshift(g);
    return g;
  }
}
