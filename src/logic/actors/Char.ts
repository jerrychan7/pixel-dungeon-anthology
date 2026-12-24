// 对应 [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#Char,TXT_HIT,TXT_KILL,TXT_DEFEAT,TXT_YOU_MISSED,TXT_SMB_MISSED,TXT_OUT_OF_PARALYSIS,pos,sprite,name,HT,HP,baseSpeed,paralysed,rooted,flying,invisible,viewDistance,buffs,act,POS,TAG_HP,TAG_HT,BUFFS,storeInBundle,restoreFromBundle,attack,hit,attackSkill,defenseSkill,defenseVerb,dr,damageRoll,attackProc,defenseProc,speed,damage,destroy,die,isAlive,spend,buff,isCharmedBy,add,remove,onRemove,updateSpriteState,stealth,move,distance,onMotionComplete,onAttackComplete,onOperateComplete,EMPTY,resistances,immunities)。
// buffs(Class) 叫 buffsOf，remove(Class) 叫 removeOf，updateSpriteState 叫 spriteStates，只返回列表。
// attack 里目标死亡、没打中的两段，和 add 里显示文字的一段，各写成一个方法。
// 对应 [Bestiary.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bestiary.java#isBoss)。
// 1.9.2a 的改动见 [Char.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/Char.java#spend,blocking)。挡视线的字段按官方安装包叫 losBlocking。

import { t } from '@logic/actors/i18n';
import { killedByBoss, killedByMob } from '@logic/result-cause';
import type { CharSprite, SpriteOwner } from '@logic/actors/CharSprite';
import type { Hero } from '@logic/actors/hero/Hero';
import type { Mob } from '@logic/actors/mobs/Mob';
import type { Bundle } from '@logic/Bundlable';
import type { CharState, Tone } from '@logic/GameEvent';
import { Assets } from '@content/Assets';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { classOf } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Door } from '@logic/levels/features/Door';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { notify, Random } from '@logic/outside';
import { at, present } from '@shared/at';
import { GameMath } from '@shared/GameMath';

const POS = 'pos';
const TAG_HP = 'HP';
const TAG_HT = 'HT';
const BUFFS = 'buffs';

const EMPTY: ReadonlySet<unknown> = new Set();

const NAME = () => t('Char.name');

type BuffClass = () => abstract new (...args: never[]) => Buff;

// 加上状态时飘的字。先后照原版的判断；这些类互相没有继承关系，所以最多符合一个。
const ADDED_TEXTS: readonly (readonly [BuffClass, Tone, ...(() => string)[]])[] = [
  [() => classOf('Poison'), 'negative', () => t('Char.poisoned')],
  [() => classOf('Amok'), 'negative', () => t('Char.amok')],
  [() => classOf('Slow'), 'negative', () => t('Char.slowed')],
  [() => classOf('MindVision'), 'positive', () => t('Char.mind'), () => t('Char.vision')],
  [() => classOf('Paralysis'), 'negative', () => t('Char.paralysed')],
  [() => classOf('Terror'), 'negative', () => t('Char.frightened')],
  [() => classOf('Roots'), 'negative', () => t('Char.rooted')],
  [() => classOf('Cripple'), 'negative', () => t('Char.crippled')],
  [() => classOf('Bleeding'), 'negative', () => t('Char.bleeding')],
  [() => classOf('Vertigo'), 'negative', () => t('Char.dizzy')],
];

// 带持续效果的状态。照明不在里面：原版只有 updateSpriteState 和英雄处理它。
const STATES: readonly (readonly [BuffClass, CharState])[] = [
  [() => classOf('Burning'), 'burning'],
  [() => classOf('Levitation'), 'levitating'],
  [() => classOf('Invisibility'), 'invisible'],
  [() => classOf('Paralysis'), 'paralysed'],
  [() => classOf('Frost'), 'frozen'],
];

function stateOf(buff: Buff): CharState | null {
  for (const [type, state] of STATES) {
    if (buff instanceof type()) {
      return state;
    }
  }
  return null;
}

export abstract class Char extends Actor implements SpriteOwner {
  pos = 0;

  // null 表示还没有登过场。造过以后一直留着。
  spriteOrNull: CharSprite | null = null;

  // 迁移期间两种写法并存：子类赋给 name 的旧写法照常可用；设了 nameText 的在读的时候调用它取词。全部迁完以后删掉旧字段和写入器。
  private nameValue = '';
  protected nameText: (() => string) | null = NAME;

  get name(): string {
    return this.nameText === null ? this.nameValue : this.nameText();
  }

  set name(value: string) {
    this.nameValue = value;
    this.nameText = null;
  }

  HT = 0;
  HP = 0;

  protected baseSpeed = 1;

  // 站着的这一格挡不挡视线，只有羊是真。由类决定，不写进存档。
  losBlocking = false;

  paralysed = false;
  rooted = false;
  flying = false;
  // 隐身的层数，不是布尔值。
  invisible = 0;

  viewDistance = 8;

  private readonly buffsValue = new Set<Buff>();

  // 没有登过场时抛错，和原版的空指针一样。
  get sprite(): CharSprite {
    return present(this.spriteOrNull, `${this.name} 的 sprite`);
  }

  override isChar(): this is Char {
    return true;
  }

  isHero(): this is Hero {
    return false;
  }

  isMob(): this is Mob {
    return false;
  }

  // 原版是 Bestiary.isBoss(ch)。
  isBoss(): boolean {
    return false;
  }

  override act(): boolean {
    Dungeon.level.updateFieldOfView(this);
    return false;
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);

    bundle.put(POS, this.pos);
    bundle.put(TAG_HP, this.HP);
    bundle.put(TAG_HT, this.HT);
    bundle.put(BUFFS, this.buffsValue);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);

    this.pos = bundle.getInt(POS);
    this.HP = bundle.getInt(TAG_HP);
    this.HT = bundle.getInt(TAG_HT);

    for (const buff of bundle.getCollection(BUFFS)) {
      if (buff !== null) {
        if (!(buff instanceof Buff)) {
          throw new TypeError('存档里角色的 buffs 有一项不是状态。');
        }
        buff.attachTo(this);
      }
    }
  }

  attack(enemy: Char): boolean {
    const visibleFight = at(Dungeon.visible, this.pos) || at(Dungeon.visible, enemy.pos);

    if (!Char.hit(this, enemy, false)) {
      if (visibleFight) {
        this.showMiss(enemy);
      }
      return false;
    }

    if (visibleFight) {
      GLog.i(() => t('Char.hit', { attacker: this.name, defender: enemy.name }));
    }

    const ignoresArmor =
      this.isHero() && this.rangedWeapon !== null && this.subClass === HeroSubClass.SNIPER;
    const dr = ignoresArmor ? 0 : Random.IntRange(0, enemy.dr());

    const dmg = this.damageRoll();
    let effectiveDamage = Math.max(dmg - dr, 0);

    effectiveDamage = this.attackProc(enemy, effectiveDamage);
    effectiveDamage = enemy.defenseProc(this, effectiveDamage);
    enemy.damage(effectiveDamage, this);

    if (visibleFight) {
      notify({ kind: 'sound', name: Assets.SND_HIT, rate: { min: 0.8, max: 1.25 } });
    }

    if (enemy === Dungeon.hero) {
      Dungeon.hero.interrupt();
      const quarter = Math.trunc(enemy.HT / 4);
      if (effectiveDamage > quarter) {
        const strength = GameMath.gate(1, Math.trunc(effectiveDamage / quarter), 5);
        notify({ kind: 'shake', strength, seconds: 0.3 });
      }
    }

    enemy.sprite.bloodBurstA(this.sprite, effectiveDamage);
    enemy.sprite.flash();

    if (!enemy.isAlive() && visibleFight) {
      this.reportKill(enemy);
    }

    return true;
  }

  private reportKill(enemy: Char): void {
    if (enemy !== Dungeon.hero) {
      GLog.i(() => t('Char.defeat', { attacker: this.name, defender: enemy.name }));
    } else if (Dungeon.hero.killerGlyph === null) {
      Dungeon.fail(
        this.isBoss() ? killedByBoss(this, Dungeon.depth) : killedByMob(this, Dungeon.depth),
      );
      GLog.n(() => t('Char.kill', { name: this.name }));
    }
  }

  private showMiss(enemy: Char): void {
    const defense = enemy.defenseVerb();
    enemy.sprite.showStatus('neutral', defense);
    if ((this as Char) === Dungeon.hero) {
      GLog.i(() => t('Char.youMissed', { enemy: enemy.name, verb: enemy.defenseVerb() }));
    } else {
      GLog.i(() =>
        t('Char.smbMissed', { enemy: enemy.name, verb: enemy.defenseVerb(), attacker: this.name }),
      );
    }

    notify({ kind: 'sound', name: Assets.SND_MISS });
  }

  static hit(attacker: Char, defender: Char, magic: boolean): boolean {
    const acuRoll = Random.Float(attacker.attackSkill(defender));
    const defRoll = Random.Float(defender.defenseSkill(attacker));
    return (magic ? acuRoll * 2 : acuRoll) >= defRoll;
  }

  attackSkill(_target: Char | null): number {
    return 0;
  }

  defenseSkill(_enemy: Char): number {
    return 0;
  }

  defenseVerb(): string {
    return t('Char.dodged');
  }

  dr(): number {
    return 0;
  }

  damageRoll(): number {
    return 1;
  }

  attackProc(enemy: Char, damage: number): number {
    return damage;
  }

  defenseProc(enemy: Char, damage: number): number {
    return damage;
  }

  speed(): number {
    return this.buff(classOf('Cripple')) === null ? this.baseSpeed : this.baseSpeed * 0.5;
  }

  // src 是伤害的来源，按它自己的类查免疫和抗性。
  damage(dmg: number, src: object): void {
    if (this.HP <= 0) {
      return;
    }

    Buff.detach(this, classOf('Frost'));

    // 只比较来源自己的类，父类和子类都不算。
    let taken = dmg;
    if (this.immunities().has(src.constructor)) {
      taken = 0;
    } else if (this.resistances().has(src.constructor)) {
      taken = Random.IntRange(0, dmg);
    }

    if (this.buff(classOf('Paralysis')) !== null && Random.Int(taken) >= Random.Int(this.HP)) {
      Buff.detach(this, classOf('Paralysis'));
      if (at(Dungeon.visible, this.pos)) {
        GLog.i(() => t('Char.outOfParalysis', { name: this.name }));
      }
    }

    this.HP -= taken;
    if (taken > 0 || src instanceof Char) {
      this.sprite.showStatus(
        this.HP > Math.trunc(this.HT / 2) ? 'warning' : 'negative',
        String(taken),
      );
    }
    if (this.HP <= 0) {
      this.die(src);
    }
  }

  destroy(): void {
    // 先清血量再移除：去掉状态时，有的状态靠它判断目标是不是死了。
    this.HP = 0;
    Actor.remove(this);
    Actor.freeCell(this.pos);
  }

  die(_src: object | null): void {
    this.destroy();
    this.sprite.die();
  }

  isAlive(): boolean {
    return this.HP > 0;
  }

  override spend(time: number): void {
    let timeScale = 1;
    const slow = this.buff(classOf('Slow'));
    if (slow !== null) {
      timeScale *= slow.timeScale();
    }
    if (this.buff(classOf('Speed')) !== null) {
      timeScale *= 2;
    }

    super.spend(time / timeScale);
  }

  buffs(): ReadonlySet<Buff> {
    return this.buffsValue;
  }

  // 每次返回新的集合，可以一边遍历一边去掉。子类也算。
  buffsOf<T extends Buff>(c: abstract new (...args: never[]) => T): Set<T> {
    const filtered = new Set<T>();
    for (const buff of this.buffsValue) {
      if (buff instanceof c) {
        filtered.add(buff);
      }
    }
    return filtered;
  }

  // 返回第一个，子类也算。
  buff<T extends Buff>(c: abstract new (...args: never[]) => T): T | null {
    for (const buff of this.buffsValue) {
      if (buff instanceof c) {
        return buff;
      }
    }
    return null;
  }

  isCharmedBy(ch: Char): boolean {
    // 会给 ch 分配编号，和原版一样，没有状态时也分配。
    const chID = ch.id();
    for (const charm of this.buffsOf(classOf('Charm'))) {
      if (charm.object === chID) {
        return true;
      }
    }
    return false;
  }

  add(buff: Buff): void {
    this.buffsValue.add(buff);
    Actor.add(buff);

    if (this.spriteOrNull !== null) {
      this.showAdded(buff, this.spriteOrNull);
    }
  }

  private showAdded(buff: Buff, sprite: CharSprite): void {
    if (buff instanceof classOf('Poison')) {
      const at = { cell: this.pos, part: 'center' } as const;
      notify({ kind: 'particles', at, name: 'poisonSplash', count: 5, interval: 0 });
    } else if (buff instanceof classOf('Sleep')) {
      sprite.idle();
    } else if (buff instanceof classOf('Invisibility') && !(buff instanceof classOf('Shadows'))) {
      sprite.showStatus('positive', t('Char.invisible'));
    }

    const state = stateOf(buff);
    if (state !== null) {
      sprite.add(state);
    }

    const row = ADDED_TEXTS.find(([type]) => buff instanceof type());
    if (row !== undefined) {
      const [, tone, ...texts] = row;
      for (const text of texts) {
        sprite.showStatus(tone, text());
      }
    }
  }

  remove(buff: Buff): void {
    this.buffsValue.delete(buff);
    Actor.remove(buff);

    // 还有别的隐身时，不关隐身的效果。
    const state = stateOf(buff);
    if (state !== null && !(state === 'invisible' && this.invisible > 0)) {
      this.sprite.remove(state);
    }
  }

  // 原版的 remove(Class)。
  removeOf(c: abstract new (...args: never[]) => Buff): void {
    for (const buff of this.buffsOf(c)) {
      this.remove(buff);
    }
  }

  override onRemove(): void {
    // detach 会从 buffsValue 里删，先复制。
    const buffs = [...this.buffsValue];
    for (const buff of buffs) {
      buff.detach();
    }
  }

  // 身上的状态现在要显示的持续效果，次序照状态挂上的先后。对应原版的 updateSpriteState，但只返回，不发事件。
  spriteStates(): CharState[] {
    const states: CharState[] = [];
    for (const buff of this.buffsValue) {
      const state = stateOf(buff) ?? (buff instanceof classOf('Light') ? 'illuminated' : null);
      if (state !== null) {
        states.push(state);
      }
    }
    return states;
  }

  stealth(): number {
    return 0;
  }

  move(step: number): void {
    let target = step;
    if (LevelGrid.adjacent(step, this.pos) && this.buff(classOf('Vertigo')) !== null) {
      target = this.pos + at(LevelGrid.NEIGHBOURS8, Random.Int(8));
      const walkable = at(LevelGrid.passable, target) || at(LevelGrid.avoid, target);
      if (!walkable || Actor.findChar(target) !== null) {
        return;
      }
    }

    if (at(Dungeon.level.map, this.pos) === Terrain.OPEN_DOOR) {
      Door.leave(this.pos);
    }

    this.pos = target;

    if (this.flying && at(Dungeon.level.map, this.pos) === Terrain.DOOR) {
      Door.enter(this.pos);
    }
  }

  distance(other: Char): number {
    return LevelGrid.distance(this.pos, other.pos);
  }

  // 通知画面移动，再马上调用 onMotionComplete()。不改 pos。原版直接调用 sprite.move 的地方都用它。
  startMove(from: number, to: number): void {
    this.sprite.move(from, to);
    this.onMotionComplete();
  }

  // 只由 startMove 调用，这时移动的动画刚开始。
  onMotionComplete(): void {
    this.next();
  }

  onAttackComplete(): void {
    this.next();
  }

  onOperateComplete(): void {
    this.next();
  }

  resistances(): ReadonlySet<unknown> {
    return EMPTY;
  }

  immunities(): ReadonlySet<unknown> {
    return EMPTY;
  }
}
