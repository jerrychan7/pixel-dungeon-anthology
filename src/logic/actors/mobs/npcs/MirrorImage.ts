// 对应 [MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#MirrorImage,tier,attack,damage,TIER,ATTACK,DAMAGE,storeInBundle,restoreFromBundle,duplicate,attackSkill,damageRoll,attackProc,chooseEnemy,description,sprite,interact,IMMUNITIES,immunities)。
// 原版的 sprite() 造图，这里叫 look()，只返回查图要用的数据。

import { t } from '@logic/actors/mobs/npcs/i18n';
import type { Hero } from '@logic/actors/hero/Hero';
import type { Mob } from '@logic/actors/mobs/Mob';
import type { Bundle } from '@logic/Bundlable';
import type { Char } from '@logic/actors/Char';
import type { CharLook } from '@logic/GameEvent';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Burning } from '@logic/actors/buffs/Burning';
import { NPC } from '@logic/actors/mobs/npcs/NPC';
import { classSet } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Random } from '@logic/outside';
import { at } from '@shared/at';

const TIER = 'tier';
const ATTACK = 'attack';
const DAMAGE = 'damage';

const IMMUNITIES = classSet(() => [ToxicGas, Burning]);

const NAME = () => t('MirrorImage.name');

export class MirrorImage extends NPC {
  tier = 0;

  private attackValue = 0;
  private damageValue = 0;

  constructor() {
    super();
    this.nameText = NAME;
    this.spriteId = 'MirrorSprite';

    this.state = this.HUNTING;
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(TIER, this.tier);
    bundle.put(ATTACK, this.attackValue);
    bundle.put(DAMAGE, this.damageValue);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.tier = bundle.getInt(TIER);
    this.attackValue = bundle.getInt(ATTACK);
    this.damageValue = bundle.getInt(DAMAGE);
  }

  // 命中和伤害在这时定下，以后每次攻击都一样。
  duplicate(hero: Hero): void {
    this.tier = hero.tier();
    this.attackValue = hero.attackSkill(hero);
    this.damageValue = hero.damageRoll();
  }

  override attackSkill(_target: Char | null): number {
    return this.attackValue;
  }

  override damageRoll(): number {
    return this.damageValue;
  }

  // 打中一次就消失。这时对手还没有受伤，由 Char.attack 接着结算。
  override attackProc(enemy: Char, damage: number): number {
    const dmg = super.attackProc(enemy, damage);

    this.destroy();
    this.sprite.die();

    return dmg;
  }

  protected override chooseEnemy(): Char | null {
    if (this.enemy === null || !this.enemy.isAlive()) {
      const enemies = new Set<Mob>();
      for (const mob of Dungeon.level.mobs) {
        if (mob.hostile && at(LevelGrid.fieldOfView, mob.pos)) {
          enemies.add(mob);
        }
      }

      return enemies.size > 0 ? Random.elementOfCollection(enemies) : null;
    }

    return this.enemy;
  }

  override description(): string {
    return t('MirrorImage.desc');
  }

  override look(): CharLook {
    return { ...super.look(), armorTier: this.tier };
  }

  // 和英雄换位。几行的先后不能换：英雄的 startMove 在英雄改位置之前，更新视野和搜索用的是旧位置。
  override interact(): void {
    const { hero } = Dungeon;
    const curPos = this.pos;

    this.moveSprite(this.pos, hero.pos);
    this.move(hero.pos);

    hero.startMove(hero.pos, curPos);
    hero.move(curPos);

    hero.spend(1 / hero.speed());
    hero.busy();
  }

  override immunities(): ReadonlySet<unknown> {
    return IMMUNITIES();
  }
}
