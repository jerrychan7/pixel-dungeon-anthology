// 对应 [Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#Pickaxe,AC_MINE,TIME_TO_MINE,TXT_NO_VEIN,BLOODY,bloodStained,min,max,actions,execute,isUpgradable,isIdentified,proc,BLOODSTAINED,storeInBundle,restoreFromBundle,glowing,info)。

import { t as heroText } from '@logic/actors/hero/i18n';
import type { Char } from '@logic/actors/Char';
import type { Bundle } from '@logic/Bundlable';
import type { Glowing } from '@logic/items/Item';
import { Assets } from '@content/Assets';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Bat } from '@logic/actors/mobs/Bat';
import { Hero } from '@logic/actors/hero/Hero';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { GLog } from '@logic/GLog';
import { DarkGold } from '@logic/items/quest/DarkGold';
import { Weapon } from '@logic/items/weapon/Weapon';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { notify } from '@logic/outside';
import { at } from '@shared/at';

const TXT_NO_VEIN = 'There is no dark gold vein near you to mine';

const BLOODY: Glowing = { color: 0x550000, period: 1 };

const BLOODSTAINED = 'bloodStained';

export class Pickaxe extends Weapon {
  static readonly AC_MINE: string = 'MINE';

  static readonly TIME_TO_MINE: number = 2;

  bloodStained = false;

  constructor() {
    super();
    this.nameValue = 'pickaxe';
    this.imageValue = ItemSpriteSheet.PICKAXE;

    this.unique = true;

    this.defaultAction = Pickaxe.AC_MINE;

    this.STR = 14;
  }

  override min(): number {
    return 3;
  }

  override max(): number {
    return 12;
  }

  override actions(hero: Hero): string[] {
    const actions = super.actions(hero);
    actions.push(Pickaxe.AC_MINE);
    return actions;
  }

  override execute(hero: Hero, action: string): void {
    if (action !== Pickaxe.AC_MINE) {
      super.execute(hero, action);
      return;
    }

    // 矿脉只在矿洞那几层。
    const inCaves = Dungeon.depth >= 11 && Dungeon.depth <= 15;
    const vein = LevelGrid.NEIGHBOURS8.map((offset) => hero.pos + offset).find(
      (cell) => inCaves && at(Dungeon.level.map, cell) === Terrain.WALL_DECO,
    );
    if (vein === undefined) {
      GLog.w(TXT_NO_VEIN);
      return;
    }

    hero.spend(Pickaxe.TIME_TO_MINE);
    hero.busy();

    hero.sprite.attack(vein, () => {
      Pickaxe.dig(hero, vein);
    });
  }

  // 挖的动作放完以后。
  private static dig(hero: Hero, pos: number): void {
    notify({
      kind: 'particles',
      at: { cell: pos, part: 'center' },
      name: 'star',
      count: 7,
      interval: 0,
    });
    notify({ kind: 'sound', name: Assets.SND_EVOKE });

    Dungeon.level.set(pos, Terrain.WALL);
    GameScene.updateMap(pos);

    // 收进背包时又花一次捡东西的时间，放不下时没有。
    const gold = new DarkGold();
    if (gold.doPickUp(Dungeon.hero)) {
      GLog.i(heroText('Hero.youNowHave', { item: gold.name() }));
    } else {
      Dungeon.level.drop(gold, hero.pos).dropped();
    }

    const hunger = hero.buff(Hunger);
    if (hunger !== null && !hunger.isStarving()) {
      // satisfy 自己会通知界面刷新状态图标。
      hunger.satisfy(-Hunger.STARVING / 10);
    }

    hero.onOperateComplete();
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return true;
  }

  // 不调用父类：没有附魔效果，不累计鉴定，不耗耐久。这时伤害还没有扣。
  override proc(_attacker: Char, defender: Char, damage: number): void {
    if (!this.bloodStained && defender instanceof Bat && defender.HP <= damage) {
      this.bloodStained = true;
      this.updateQuickslot();
    }
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);

    bundle.put(BLOODSTAINED, this.bloodStained);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);

    this.bloodStained = bundle.getBoolean(BLOODSTAINED);
  }

  override glowing(): Glowing | null {
    return this.bloodStained ? BLOODY : null;
  }

  override info(): string {
    return 'This is a large and sturdy tool for breaking rocks. Probably it can be used as a weapon.';
  }
}
