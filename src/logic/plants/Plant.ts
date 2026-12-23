// 对应 [Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#Plant,plantName,image,pos,activate,wither,POS,restoreFromBundle,storeInBundle,desc,Seed,AC_PLANT,TXT_INFO,TIME_TO_PLANT,plantClass,alchemyClass,actions,onThrow,execute,couch,isUpgradable,isIdentified,price,info)。
// 原版的 Plant.Seed 在这里叫 PlantSeed。

import { indefinite } from '@shared/i18n';
import { t } from '@logic/plants/i18n';
import type { ItemCategory } from '@content/ItemCategory';
import type { Char } from '@logic/actors/Char';
import type { Hero } from '@logic/actors/hero/Hero';
import type { Bundlable, Bundle } from '@logic/Bundlable';
import { Assets } from '@content/Assets';
import { Buff } from '@logic/actors/buffs/Buff';
import { classOf } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { Generator } from '@logic/items/Generator';
import { Item } from '@logic/items/Item';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { notify, Random } from '@logic/outside';
import { at, present } from '@shared/at';

const POS = 'pos';

export abstract class Plant implements Bundlable {
  // 和 Char 的名字一样：plantNameText 不是 null 时读的时候调用它取词。
  private plantNameValue = '';
  protected plantNameText: (() => string) | null = null;

  get plantName(): string {
    return this.plantNameText === null ? this.plantNameValue : this.plantNameText();
  }

  set plantName(value: string) {
    this.plantNameValue = value;
    this.plantNameText = null;
  }

  // 图标编号。
  image = 0;
  pos = 0;

  // 物品落在上面时，ch 是 null。
  activate(ch: Char | null): void {
    if (ch !== null && ch.isHero() && ch.subClass === 'WARDEN') {
      Buff.affect(ch, classOf('Barkskin')).raiseLevel(Math.trunc(ch.HT / 3));
    }

    this.wither();
  }

  wither(): void {
    // 要先拿掉自己：下面掉东西会再踩一次这一格。
    Dungeon.level.uproot(this.pos);

    if (GameScene.isOpen) {
      notify({ kind: 'plantRemoved', cell: this.pos });
    }

    // 看的是当前的英雄，不管是谁踩的。
    if (Dungeon.hero.subClass === 'WARDEN') {
      if (Random.Int(5) === 0) {
        Dungeon.level.drop(Generator.randomOf('SEED'), this.pos).dropped();
      }
      if (Random.Int(5) === 0) {
        Dungeon.level.drop(new (classOf('Dewdrop'))(), this.pos).dropped();
      }
    }
  }

  restoreFromBundle(bundle: Bundle): void {
    this.pos = bundle.getInt(POS);
  }

  storeInBundle(bundle: Bundle): void {
    bundle.put(POS, this.pos);
  }

  desc(): string | null {
    return null;
  }
}

const TIME_TO_PLANT = 1;

export abstract class PlantSeed extends Item {
  static readonly AC_PLANT = 'PLANT';

  protected plantClass: (new () => Plant) | null = null;
  // 同 Plant。
  private plantNameValue = '';
  protected plantNameText: (() => string) | null = null;

  protected get plantName(): string {
    return this.plantNameText === null ? this.plantNameValue : this.plantNameText();
  }

  protected set plantName(value: string) {
    this.plantNameValue = value;
    this.plantNameText = null;
  }

  // 炼金得到的药水。null 表示随机一种。
  alchemyClass: (new () => Item) | null = null;

  constructor() {
    super();
    this.stackable = true;
    this.defaultAction = Item.AC_THROW;
  }

  override category(): ItemCategory {
    return 'SEED';
  }

  override actions(hero: Hero): string[] {
    const actions = super.actions(hero);
    actions.push(PlantSeed.AC_PLANT);
    return actions;
  }

  override onThrow(cell: number): void {
    if (at(Dungeon.level.map, cell) === Terrain.ALCHEMY || at(LevelGrid.pit, cell)) {
      super.onThrow(cell);
    } else {
      Dungeon.level.plant(this, cell);
    }
  }

  override execute(hero: Hero, action: string): void {
    if (action === PlantSeed.AC_PLANT) {
      hero.spend(TIME_TO_PLANT);
      hero.busy();
      present(this.detach(hero.belongings.backpack), '分出来的种子').onThrow(hero.pos);

      hero.sprite.operate(hero.pos);
    } else {
      super.execute(hero, action);
    }
  }

  // 造出植物。格子不在地图里、没有写 plantClass 时抛错；原版返回 null，关卡紧接着抛空指针。
  couch(pos: number): Plant {
    if (at(Dungeon.visible, pos)) {
      notify({ kind: 'sound', name: Assets.SND_PLANT });
    }
    const plant = new (present(this.plantClass, '种子的 plantClass'))();
    plant.pos = pos;
    return plant;
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return true;
  }

  override price(): number {
    return 10 * this.quantity();
  }

  override info(): string {
    return t('Plant.info', { plant: indefinite(this.plantName), desc: String(this.desc()) });
  }
}
