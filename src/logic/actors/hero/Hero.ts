// 对应 [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#Hero,TXT_LEVEL_UP,TXT_NEW_LEVEL,TXT_YOU_NOW_HAVE,TXT_WAIT,STARTING_STR,TIME_TO_REST,heroClass,subClass,attackSkill,defenseSkill,ready,curAction,lastAction,enemy,killerGlyph,theKey,restoreHealth,rangedWeapon,belongings,STR,weakened,awareness,lvl,exp,visibleEnemies,ATTACK,DEFENSE,STRENGTH,LEVEL,EXPERIENCE,storeInBundle,restoreFromBundle,preview,className,live,tier,shoot,dr,damageRoll,speed,attackDelay,spend,spendAndNext,act,busy,interrupt,resume,rest,attackProc,defenseProc,damage,checkVisibleMobs,visibleEnemy,getCloser,earnExp,maxExp,updateAwareness,isStarving,add,remove,stealth,die,move,onMotionComplete,onAttackComplete,onOperateComplete,resurrect,resistances,immunities)。
// 拆出去的部分：玩家的操作和各种动作在 HeroActions.ts，搜索在 HeroSearch.ts，死亡和复活在 HeroDeath.ts。
// 字段和方法同名的，字段加 Value；ready 反过来，字段保留原名，方法叫 becomeReady。原版的 next 只是调用父类的，不用再写。
// 1.9.2a 的改动见 [Hero.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackDelay,attackProc)。

import { t } from '@logic/actors/hero/i18n';
import type { HeroAction } from '@logic/actors/hero/HeroAction';
import type { Mob } from '@logic/actors/mobs/Mob';
import type { Bundle } from '@logic/Bundlable';
import type { GamesInProgressInfo } from '@logic/GamesInProgress';
import type { Glyph } from '@logic/items/armor/Armor';
import type { Item } from '@logic/items/Item';
import type { KindOfWeapon } from '@logic/items/KindOfWeapon';
import type { MissileWeapon } from '@logic/items/weapon/missiles/MissileWeapon';
import { Actor } from '@logic/actors/Actor';
import { Marked } from '@logic/actors/blobs/SacrificialFire';
import { Barkskin } from '@logic/actors/buffs/Barkskin';
import { Bleeding } from '@logic/actors/buffs/Bleeding';
import { Blindness } from '@logic/actors/buffs/Blindness';
import { Buff } from '@logic/actors/buffs/Buff';
import { Burning } from '@logic/actors/buffs/Burning';
import { Charm } from '@logic/actors/buffs/Charm';
import { Combo } from '@logic/actors/buffs/Combo';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { Fury } from '@logic/actors/buffs/Fury';
import { GasesImmunity } from '@logic/actors/buffs/GasesImmunity';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { Light } from '@logic/actors/buffs/Light';
import { Ooze } from '@logic/actors/buffs/Ooze';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Poison } from '@logic/actors/buffs/Poison';
import { Regeneration } from '@logic/actors/buffs/Regeneration';
import { Roots } from '@logic/actors/buffs/Roots';
import { SnipersMark } from '@logic/actors/buffs/SnipersMark';
import { Vertigo } from '@logic/actors/buffs/Vertigo';
import { Weakness } from '@logic/actors/buffs/Weakness';
import { Char } from '@logic/actors/Char';
import { Belongings } from '@logic/actors/hero/Belongings';
import { HeroActionOpenChest, HeroActionUnlock } from '@logic/actors/hero/HeroAction';
import { handle, perform } from '@logic/actors/hero/HeroActions';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { askToResurrect, reallyDie } from '@logic/actors/hero/HeroDeath';
import { search } from '@logic/actors/hero/HeroSearch';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { DungeonSaves } from '@logic/DungeonSaves';
import { GameScene } from '@logic/GameScene';
import { GLog } from '@logic/GLog';
import { Ankh } from '@logic/items/Ankh';
import { DewVial } from '@logic/items/DewVial';
import { HeapType } from '@logic/items/HeapType';
import { Accuracy } from '@logic/items/rings/RingOfAccuracy';
import { Resistance } from '@logic/items/rings/RingOfElements';
import { Evasion } from '@logic/items/rings/RingOfEvasion';
import { Haste } from '@logic/items/rings/RingOfHaste';
import { RingShadows } from '@logic/items/rings/RingOfShadows';
import { Thorns } from '@logic/items/rings/RingOfThorns';
import { ScrollOfRecharging } from '@logic/items/scrolls/ScrollOfRecharging';
import { Wand } from '@logic/items/wands/Wand';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';
import { Chasm } from '@logic/levels/features/Chasm';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { notify, Random } from '@logic/outside';
import { EarthrootArmor } from '@logic/plants/Earthroot';
import { withdrawCellQuestion } from '@logic/questions';
import { QuickSlot } from '@logic/QuickSlot';
import { Assets } from '@content/Assets';
import { at, present } from '@shared/at';

const TXT_WAIT = '...';

const TIME_TO_REST = 1;

const ATTACK = 'attackSkill';
const DEFENSE = 'defenseSkill';
const STRENGTH = 'STR';
const LEVEL = 'lvl';
const EXPERIENCE = 'exp';

function totalLevel(buffs: Iterable<{ readonly level: number }>): number {
  let total = 0;
  for (const buff of buffs) {
    total += buff.level;
  }
  return total;
}

// 加上某种状态时报告的话，interrupts 是真的还会打断正在做的事。按原版判断的先后排列。
function reportFor(
  buff: Buff,
): { readonly text: () => string; readonly interrupts: boolean } | null {
  if (buff instanceof Burning) {
    return { text: () => t('Hero.catchFire'), interrupts: true };
  }
  if (buff instanceof Paralysis) {
    return { text: () => t('Hero.paralysed'), interrupts: true };
  }
  if (buff instanceof Poison) {
    return { text: () => t('Hero.poisoned'), interrupts: true };
  }
  if (buff instanceof Ooze) {
    return { text: () => t('Hero.ooze'), interrupts: false };
  }
  if (buff instanceof Roots) {
    return { text: () => t('Hero.cantMove'), interrupts: false };
  }
  if (buff instanceof Weakness) {
    return { text: () => t('Hero.weakened'), interrupts: false };
  }
  if (buff instanceof Blindness) {
    return { text: () => t('Hero.blinded'), interrupts: false };
  }
  if (buff instanceof Fury) {
    return { text: () => t('Hero.furious'), interrupts: false };
  }
  if (buff instanceof Charm) {
    return { text: () => t('Hero.charmed'), interrupts: false };
  }
  if (buff instanceof Cripple) {
    return { text: () => t('Hero.crippled'), interrupts: false };
  }
  if (buff instanceof Bleeding) {
    return { text: () => t('Hero.bleeding'), interrupts: false };
  }
  if (buff instanceof Vertigo) {
    return { text: () => t('Hero.spinning'), interrupts: true };
  }
  return null;
}

const NAME = () => t('Hero.name');

export class Hero extends Char {
  static readonly STARTING_STR = 10;

  heroClass: HeroClass = HeroClass.ROGUE;
  subClass: HeroSubClass = HeroSubClass.NONE;

  private attackSkillValue = 10;
  private defenseSkillValue = 5;

  // 能不能接受玩家的操作。
  ready = false;

  curAction: HeroAction | null = null;
  // 被打断的动作，可以接着做。
  lastAction: HeroAction | null = null;

  // 正在攻击的对象，攻击动画放完再用。只给 Hero.ts 和 HeroActions.ts 用。
  enemy: Char | null = null;

  killerGlyph: Glyph | null = null;

  // 开锁用的钥匙，操作动画放完再消耗。只给 Hero.ts 和 HeroActions.ts 用。
  theKey: Item | null = null;

  restoreHealth = false;

  // 只在 shoot 期间不是 null。
  rangedWeapon: MissileWeapon | null = null;
  readonly belongings: Belongings;

  // 本来的力量；算上虚弱的用 STR()。
  STRValue: number;
  weakened = false;

  awareness: number;

  lvl = 1;
  exp = 0;

  private visibleEnemiesValue: readonly Mob[] = [];

  constructor() {
    super();
    this.nameText = NAME;

    this.HP = this.HT = 20;
    this.STRValue = Hero.STARTING_STR;
    this.awareness = 0.1;

    this.belongings = new Belongings(this);
  }

  override isHero(): this is Hero {
    return true;
  }

  STR(): number {
    return this.weakened ? this.STRValue - 2 : this.STRValue;
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);

    HeroClass.storeInBundle(this.heroClass, bundle);
    HeroSubClass.storeInBundle(this.subClass, bundle);

    bundle.put(ATTACK, this.attackSkillValue);
    bundle.put(DEFENSE, this.defenseSkillValue);

    bundle.put(STRENGTH, this.STRValue);

    bundle.put(LEVEL, this.lvl);
    bundle.put(EXPERIENCE, this.exp);

    this.belongings.storeInBundle(bundle);
  }

  // 先后照原版，不能换：父类恢复状态时背包还是空的，否则虚弱状态每次读档都会放掉法杖的充能；
  // 察觉在恢复等级之前算，所以读档以后总是按 1 级算。
  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);

    this.heroClass = HeroClass.restoreInBundle(bundle);
    this.subClass = HeroSubClass.restoreInBundle(bundle);

    this.attackSkillValue = bundle.getInt(ATTACK);
    this.defenseSkillValue = bundle.getInt(DEFENSE);

    this.STRValue = bundle.getInt(STRENGTH);
    this.updateAwareness();

    this.lvl = bundle.getInt(LEVEL);
    this.exp = bundle.getInt(EXPERIENCE);

    this.belongings.restoreFromBundle(bundle);
  }

  static preview(info: GamesInProgressInfo, bundle: Bundle): void {
    info.level = bundle.getInt(LEVEL);
  }

  className(): string {
    return this.subClass === HeroSubClass.NONE
      ? HeroClass.title(this.heroClass)
      : HeroSubClass.title(this.subClass);
  }

  live(): void {
    Buff.affect(this, Regeneration);
    Buff.affect(this, Hunger);
  }

  tier(): number {
    return this.belongings.armor === null ? 0 : this.belongings.armor.tier;
  }

  // 投掷武器优先于手里的武器。
  private activeWeapon(): KindOfWeapon | null {
    return this.rangedWeapon ?? this.belongings.weapon;
  }

  // 护甲的力量要求超出多少，是负数表示力量有富余。
  private armorEncumbrance(): number {
    const { armor } = this.belongings;
    return armor === null ? 0 : armor.STR - this.STR();
  }

  shoot(enemy: Char, wep: MissileWeapon): boolean {
    this.rangedWeapon = wep;
    const result = this.attack(enemy);
    this.rangedWeapon = null;

    return result;
  }

  override attackSkill(target: Char | null): number {
    const bonus = totalLevel(this.buffsOf(Accuracy));
    let accuracy = bonus === 0 ? 1 : 1.4 ** bonus;
    if (
      this.rangedWeapon !== null &&
      LevelGrid.distance(this.pos, present(target, '投掷的目标').pos) === 1
    ) {
      accuracy *= 0.5;
    }

    const wep = this.activeWeapon();
    return Math.trunc(
      wep === null
        ? this.attackSkillValue * accuracy
        : this.attackSkillValue * accuracy * wep.acuracyFactor(this),
    );
  }

  override defenseSkill(_enemy: Char): number {
    const bonus = totalLevel(this.buffsOf(Evasion));
    let evasion = bonus === 0 ? 1 : 1.2 ** bonus;
    if (this.paralysed) {
      evasion /= 2;
    }

    const aEnc = this.armorEncumbrance();

    if (aEnc > 0) {
      return Math.trunc((this.defenseSkillValue * evasion) / 1.5 ** aEnc);
    }

    if (this.heroClass === HeroClass.ROGUE) {
      if (
        this.curAction !== null &&
        this.subClass === HeroSubClass.FREERUNNER &&
        !this.isStarving()
      ) {
        evasion *= 2;
      }

      return Math.trunc((this.defenseSkillValue - aEnc) * evasion);
    }
    return Math.trunc(this.defenseSkillValue * evasion);
  }

  override dr(): number {
    const { armor } = this.belongings;
    let dr = armor === null ? 0 : Math.max(armor.DR(), 0);
    const barkskin = this.buff(Barkskin);
    if (barkskin !== null) {
      dr += barkskin.level();
    }
    return dr;
  }

  override damageRoll(): number {
    const wep = this.activeWeapon();
    let dmg: number;
    if (wep === null) {
      dmg = this.STR() > 10 ? Random.IntRange(1, this.STR() - 9) : 1;
    } else {
      dmg = wep.damageRoll(this);
    }
    return this.buff(Fury) === null ? dmg : Math.trunc(dmg * 1.5);
  }

  override speed(): number {
    const aEnc = this.armorEncumbrance();
    if (aEnc > 0) {
      return super.speed() * 1.3 ** -aEnc;
    }

    const speed = super.speed();
    return this.sprite.sprint(this.subClass === HeroSubClass.FREERUNNER && !this.isStarving())
      ? 1.6 * speed
      : speed;
  }

  attackDelay(): number {
    const wep = this.activeWeapon();
    let delay = wep === null ? 1 : wep.speedFactor(this);
    // 八格里的角色都算，不分敌友，两个起才减。官方如此，和说明文字里的 enemies 不完全相符。
    if (this.subClass === HeroSubClass.BERSERKER) {
      let count = 0;
      for (const offset of LevelGrid.NEIGHBOURS8) {
        if (Actor.findChar(this.pos + offset) !== null) {
          count += 1;
        }
      }
      if (count > 1) {
        delay *= 1 - count / 16;
      }
    }
    return delay;
  }

  override spend(time: number): void {
    const hasteLevel = totalLevel(this.buffsOf(Haste));
    super.spend(hasteLevel === 0 ? time : time * 1.1 ** -hasteLevel);
  }

  spendAndNext(time: number): void {
    this.busy();
    this.spend(time);
    this.next();
  }

  override act(): boolean {
    super.act();

    if (this.paralysed) {
      this.curAction = null;

      this.spendAndNext(Actor.TICK);
      return false;
    }

    this.checkVisibleMobs();
    // 界面这时给攻击按钮重新挑目标。
    notify({ kind: 'heroTurn' });

    if (this.curAction === null) {
      if (this.restoreHealth) {
        if (this.isStarving() || this.HP >= this.HT) {
          this.restoreHealth = false;
        } else {
          this.spend(TIME_TO_REST);
          this.next();
          return false;
        }
      }

      this.becomeReady();
      return false;
    }

    this.restoreHealth = false;

    this.ready = false;

    return perform(this, this.curAction);
  }

  busy(): void {
    this.ready = false;
  }

  // 等玩家操作。不调用 next()，所以英雄仍是当前行动者，回合停在这里。只给 Hero.ts 和 HeroActions.ts 用。
  becomeReady(): void {
    this.sprite.idle();
    this.curAction = null;
    this.ready = true;

    // 下面两行是原版的 GameScene.ready()。
    withdrawCellQuestion();
    QuickSlot.cancel();
  }

  interrupt(): void {
    if (this.isAlive() && this.curAction !== null && this.curAction.dst !== this.pos) {
      this.lastAction = this.curAction;
    }
    this.curAction = null;
  }

  resume(): void {
    this.curAction = this.lastAction;
    this.lastAction = null;
    this.act();
  }

  rest(tillHealthy: boolean): void {
    this.spendAndNext(TIME_TO_REST);
    if (!tillHealthy) {
      this.sprite.showStatus('default', TXT_WAIT);
    }
    this.restoreHealth = tillHealthy;
  }

  override attackProc(enemy: Char, damage: number): number {
    // 带着献祭标记时把目标也标记上，空手也算。
    if (this.buff(Marked) !== null) {
      Buff.prolong(enemy, Marked, Marked.DURATION);
    }

    const wep = this.activeWeapon();
    if (wep === null) {
      return damage;
    }
    let result = damage;

    wep.proc(this, enemy, damage);

    if (this.subClass === HeroSubClass.GLADIATOR && wep instanceof MeleeWeapon) {
      result += Buff.affect(this, Combo).hit(enemy, damage);
    }

    if (this.subClass === HeroSubClass.BATTLEMAGE && wep instanceof Wand) {
      if (wep.curCharges >= wep.maxCharges) {
        wep.use();
      } else if (damage > 0) {
        wep.curCharges += 1;
        wep.updateQuickslot();

        ScrollOfRecharging.charge(this);
      }
      result += wep.curCharges;
    }

    // 原版的 switch 里战斗法师那一支没有 break，会接着执行狙击手的，所以战斗法师投掷时也做标记。
    if (
      (this.subClass === HeroSubClass.BATTLEMAGE || this.subClass === HeroSubClass.SNIPER) &&
      this.rangedWeapon !== null
    ) {
      Buff.prolong(this, SnipersMark, this.attackDelay() * 1.1).object = enemy.id();
    }

    return result;
  }

  override defenseProc(enemy: Char, damage: number): number {
    let result = damage;

    const thorns = this.buff(Thorns);
    if (thorns !== null) {
      const dmg = Random.IntRange(0, result);
      if (dmg > 0) {
        enemy.damage(dmg, thorns);
      }
    }

    const earthroot = this.buff(EarthrootArmor);
    if (earthroot !== null) {
      result = earthroot.absorb(result);
    }

    if (this.belongings.armor !== null) {
      result = this.belongings.armor.proc(enemy, this, result);
    }

    return result;
  }

  override damage(dmg: number, src: object): void {
    this.restoreHealth = false;
    super.damage(dmg, src);

    if (
      this.subClass === HeroSubClass.BERSERKER &&
      this.HP > 0 &&
      this.HP <= this.HT * Fury.LEVEL
    ) {
      Buff.affect(this, Fury);
    }
  }

  private checkVisibleMobs(): void {
    const visible: Mob[] = [];

    let newMob = false;

    for (const m of Dungeon.level.mobs) {
      if (at(LevelGrid.fieldOfView, m.pos) && m.hostile) {
        visible.push(m);
        if (!this.visibleEnemiesValue.includes(m)) {
          newMob = true;
        }
      }
    }

    if (newMob) {
      this.interrupt();
      this.restoreHealth = false;
    }

    this.visibleEnemiesValue = visible;
  }

  visibleEnemies(): number {
    return this.visibleEnemiesValue.length;
  }

  // 没有敌人时抛错。
  visibleEnemy(index: number): Mob {
    return at(this.visibleEnemiesValue, index % this.visibleEnemiesValue.length);
  }

  // 走近一步，返回走没走。只给 Hero.ts 和 HeroActions.ts 用。
  getCloser(target: number): boolean {
    if (this.rooted) {
      notify({ kind: 'shake', strength: 1, seconds: 1 });
      return false;
    }

    let step = -1;

    if (LevelGrid.adjacent(this.pos, target)) {
      if (Actor.findChar(target) === null) {
        if (at(LevelGrid.pit, target) && !this.flying && !Chasm.jumpConfirmed) {
          Chasm.heroJump(this);
          this.interrupt();
          return false;
        }
        if (at(LevelGrid.passable, target) || at(LevelGrid.avoid, target)) {
          step = target;
        }
      }
    } else {
      const { visited, mapped } = Dungeon.level;
      const passable = LevelGrid.passable.map((p, i) => p && (at(visited, i) || at(mapped, i)));

      step = Dungeon.findPath(this, this.pos, target, passable, LevelGrid.fieldOfView);
    }

    if (step === -1) {
      return false;
    }

    const oldPos = this.pos;
    this.move(step);
    this.startMove(oldPos, this.pos);
    // 在走完以后算速度，踩到陷阱变慢马上起作用。
    this.spend(1 / this.speed());

    return true;
  }

  // 点了一格。返回真表示走了一步。
  handle(cell: number): boolean {
    return handle(this, cell);
  }

  earnExp(exp: number): void {
    this.exp += exp;

    let levelUp = false;
    while (this.exp >= this.maxExp()) {
      this.exp -= this.maxExp();
      this.lvl += 1;

      this.HT += 5;
      this.HP += 5;
      this.attackSkillValue += 1;
      this.defenseSkillValue += 1;

      if (this.lvl < 10) {
        this.updateAwareness();
      }

      levelUp = true;
    }

    if (levelUp) {
      GLog.p(() => t('Hero.newLevel', { level: this.lvl }));
      this.sprite.showStatus('positive', t('Hero.levelUp'));
      notify({ kind: 'sound', name: Assets.SND_LEVELUP });

      Badges.validateLevelReached();
    }

    if (this.subClass === HeroSubClass.WARLOCK) {
      const value = Math.min(this.HT - this.HP, 1 + Math.trunc((Dungeon.depth - 1) / 5));
      if (value > 0) {
        this.HP += value;
        this.sprite.burst('healing', 1);
      }

      this.hunger().satisfy(10);
    }
  }

  maxExp(): number {
    return 5 + this.lvl * 5;
  }

  // 外面只有 init-hero.ts 用。
  updateAwareness(): void {
    this.awareness =
      1 - (this.heroClass === HeroClass.ROGUE ? 0.85 : 0.9) ** ((1 + Math.min(this.lvl, 9)) * 0.5);
  }

  private hunger(): Hunger {
    return present(this.buff(Hunger), '英雄的饥饿状态');
  }

  isStarving(): boolean {
    return this.hunger().isStarving();
  }

  override add(buff: Buff): void {
    super.add(buff);

    if (this.spriteOrNull !== null) {
      const report = reportFor(buff);
      if (report !== null) {
        GLog.w(report.text);
        if (buff instanceof Fury) {
          this.sprite.showStatus('positive', t('Hero.furiousStatus'));
        }
        if (report.interrupts) {
          this.interrupt();
        }
      } else if (buff instanceof Light) {
        this.sprite.add('illuminated');
      }
    }

    notify({ kind: 'heroBuffsChanged' });
  }

  override remove(buff: Buff): void {
    super.remove(buff);

    if (buff instanceof Light) {
      this.sprite.remove('illuminated');
    }

    notify({ kind: 'heroBuffsChanged' });
  }

  override stealth(): number {
    return super.stealth() + totalLevel(this.buffsOf(RingShadows));
  }

  override die(cause: object | null): void {
    this.curAction = null;

    DewVial.autoDrink(this);
    if (this.isAlive()) {
      this.sprite.rays(8, 0xffff66, true);
      return;
    }

    // 要在父类把英雄移出行动者之前。
    Actor.fixTime();
    super.die(cause);

    const ankh = this.belongings.getItem(Ankh);
    if (ankh === null) {
      reallyDie(cause);
    } else {
      DungeonSaves.deleteGame(Dungeon.hero.heroClass, false);
      askToResurrect(ankh, cause);
    }
  }

  override move(step: number): void {
    super.move(step);

    if (!this.flying) {
      if (at(LevelGrid.water, this.pos)) {
        notify({
          kind: 'sound',
          name: Assets.SND_WATER,
          volume: 1,
          rate: { min: 0.8, max: 1.25 },
        });
      } else {
        notify({ kind: 'sound', name: Assets.SND_STEP });
      }
      Dungeon.level.press(this.pos, this);
    }
  }

  override onMotionComplete(): void {
    Dungeon.observe();
    this.search(false);

    super.onMotionComplete();
  }

  override onAttackComplete(): void {
    const enemy = present(this.enemy, '英雄正在攻击的对象');
    notify({ kind: 'target', char: enemy.sprite.ref, by: 'attack' });

    this.attack(enemy);
    this.curAction = null;

    Invisibility.dispel();

    super.onAttackComplete();
  }

  // 消耗开锁用的钥匙。
  private useKey(): void {
    if (this.theKey !== null) {
      this.theKey.detach(this.belongings.backpack);
      this.theKey = null;
    }
  }

  // 吃东西、喝药这些操作也走到这里，那时 curAction 是 null，只结束回合。
  override onOperateComplete(): void {
    if (this.curAction instanceof HeroActionUnlock) {
      this.useKey();

      const doorCell = this.curAction.dst;
      const door = at(Dungeon.level.map, doorCell);

      Dungeon.level.set(
        doorCell,
        door === Terrain.LOCKED_DOOR ? Terrain.DOOR : Terrain.UNLOCKED_EXIT,
      );
      GameScene.updateMap(doorCell);
    } else if (this.curAction instanceof HeroActionOpenChest) {
      this.useKey();

      const heap = present(Dungeon.level.heaps.get(this.curAction.dst), '要打开的物品堆');
      if (heap.type === HeapType.SKELETON) {
        notify({ kind: 'sound', name: Assets.SND_BONES });
      }
      heap.open(this);
    }
    this.curAction = null;

    super.onOperateComplete();
  }

  search(intentional: boolean): boolean {
    return search(this, intentional);
  }

  // resetLevel 是要丢掉哪一层的钥匙。
  resurrect(resetLevel: number): void {
    this.HP = this.HT;
    Dungeon.gold = 0;
    this.exp = 0;

    this.belongings.resurrect(resetLevel);

    this.live();
  }

  override resistances(): ReadonlySet<unknown> {
    const r = this.buff(Resistance);
    return r === null ? super.resistances() : r.resistances();
  }

  override immunities(): ReadonlySet<unknown> {
    return this.buff(GasesImmunity) === null ? super.immunities() : GasesImmunity.IMMUNITIES();
  }
}
