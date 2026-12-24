// 覆盖：[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#TXT_HIT,TXT_KILL,TXT_DEFEAT,TXT_YOU_MISSED,TXT_SMB_MISSED,TXT_OUT_OF_PARALYSIS,pos,sprite,name,HT,HP,baseSpeed,invisible,buffs,act,POS,TAG_HP,TAG_HT,BUFFS,storeInBundle,restoreFromBundle,attack,hit,attackSkill,defenseSkill,defenseVerb,dr,damageRoll,attackProc,defenseProc,speed,damage,destroy,die,isAlive,spend,buff,isCharmedBy,add,remove,onRemove,updateSpriteState,stealth,move,distance,onMotionComplete,onAttackComplete,onOperateComplete,resistances,immunities)。
// 1.9.2a 的部分对照 [Char.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/Char.java#spend)。

import type { GameEvent } from '@logic/GameEvent';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { Actor } from '@logic/actors/Actor';
import { Amok } from '@logic/actors/buffs/Amok';
import { Bleeding } from '@logic/actors/buffs/Bleeding';
import { Buff } from '@logic/actors/buffs/Buff';
import { Burning } from '@logic/actors/buffs/Burning';
import { Charm } from '@logic/actors/buffs/Charm';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { Frost } from '@logic/actors/buffs/Frost';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { Levitation } from '@logic/actors/buffs/Levitation';
import { Light } from '@logic/actors/buffs/Light';
import { MindVision } from '@logic/actors/buffs/MindVision';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Poison } from '@logic/actors/buffs/Poison';
import { Roots } from '@logic/actors/buffs/Roots';
import { Shadows } from '@logic/actors/buffs/Shadows';
import { Sleep } from '@logic/actors/buffs/Sleep';
import { Slow } from '@logic/actors/buffs/Slow';
import { Speed } from '@logic/actors/buffs/Speed';
import { Terror } from '@logic/actors/buffs/Terror';
import { Vertigo } from '@logic/actors/buffs/Vertigo';
import { Char } from '@logic/actors/Char';
import { CharSprite } from '@logic/actors/CharSprite';
import { Hero } from '@logic/actors/hero/Hero';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { writableGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { Random } from '@logic/outside';
import { fillCharClasses, OpenLevel } from '@logic/testing/actors';
import { FakeView } from '@logic/testing/FakeView';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { Dart } from '@logic/items/weapon/missiles/Dart';
import { resetLogic } from '@logic/testing/reset-logic';
import { Bundle } from '@platform/Bundle';

let view: FakeView;
let messages: string[] = [];

class Source {}
class SpecialSource extends Source {}

class Fighter extends Char {
  accuracy = 10;
  evasion = 0;
  armor = 0;
  strength = 5;
  resist = new Set<unknown>();
  immune = new Set<unknown>();
  boss = false;

  constructor(name = 'rat', pos = 100, sprite = true) {
    super();
    this.name = name;
    this.pos = pos;
    this.HP = 20;
    this.HT = 20;
    if (sprite) {
      this.spriteOrNull = new CharSprite(this);
    }
  }

  override isBoss(): boolean {
    return this.boss;
  }

  override attackSkill(): number {
    return this.accuracy;
  }

  override defenseSkill(): number {
    return this.evasion;
  }

  override dr(): number {
    return this.armor;
  }

  override damageRoll(): number {
    return this.strength;
  }

  override resistances(): ReadonlySet<unknown> {
    return this.resist;
  }

  override immunities(): ReadonlySet<unknown> {
    return this.immune;
  }
}

class Plain extends Char {}

function eventsOf(kind: GameEvent['kind']): GameEvent[] {
  return view.events.filter((event) => event.kind === kind);
}

function texts(): string[] {
  return view.events.flatMap((event) =>
    event.kind === 'text' ? [`${event.tone}:${event.text}`] : [],
  );
}

beforeEach(() => {
  vi.restoreAllMocks();
  view = new FakeView();
  resetLogic({ seed: 1, output: view });
  fillCharClasses();
  Dungeon.level = new OpenLevel();
  const hero = new Hero();
  hero.pos = 500;
  hero.spriteOrNull = new CharSprite(hero);
  Dungeon.hero = hero;
  Dungeon.visible.fill(true);
  view.events.length = 0;
  messages = [];
  GLog.update.removeAll();
  GLog.update.add({
    onSignal: ({ text }) => {
      messages.push(text);
    },
  });
});

describe('默认值', () => {
  test('没有覆盖时的数值', () => {
    const plain = new Plain();
    expect(plain.name).toBe('mob');
    expect(plain.attackSkill(null)).toBe(0);
    expect(plain.defenseSkill(plain)).toBe(0);
    expect(plain.defenseVerb()).toBe('dodged');
    expect(plain.dr()).toBe(0);
    expect(plain.damageRoll()).toBe(1);
    expect(plain.attackProc(plain, 7)).toBe(7);
    expect(plain.defenseProc(plain, 7)).toBe(7);
    expect(plain.stealth()).toBe(0);
    expect(plain.speed()).toBe(1);
    expect(plain.resistances().size).toBe(0);
    expect(plain.immunities().size).toBe(0);
    expect(plain.isAlive()).toBe(false);
    expect(plain.isChar()).toBe(true);
    expect([plain.isHero(), plain.isMob(), plain.isBoss()]).toEqual([false, false, false]);
    expect(() => plain.sprite).toThrow('sprite');
  });

  test('act 更新视野并停下', () => {
    const update = vi.spyOn(Dungeon.level, 'updateFieldOfView');
    const plain = new Plain();
    expect(plain.act()).toBe(false);
    expect(update).toHaveBeenCalledWith(plain);
  });
});

describe('攻击', () => {
  test('命中的判断：先取攻击者的，再取目标的，相等算命中，魔法翻倍', () => {
    const a = new Fighter();
    const b = new Fighter();
    a.accuracy = 10;
    b.evasion = 20;
    const float = vi.spyOn(Random, 'Float');
    float.mockReturnValueOnce(5).mockReturnValueOnce(5);
    expect(Char.hit(a, b, false)).toBe(true);
    expect(float.mock.calls).toEqual([[10], [20]]);
    float.mockReturnValueOnce(5).mockReturnValueOnce(6);
    expect(Char.hit(a, b, false)).toBe(false);
    float.mockReturnValueOnce(5).mockReturnValueOnce(10);
    expect(Char.hit(a, b, true)).toBe(true);
  });

  test('结算的次序：减免、伤害、双方的效果、扣血、声音、溅血', () => {
    const a = new Fighter('gnoll');
    const b = new Fighter('rat', 101);
    b.armor = 3;
    const order: string[] = [];
    vi.spyOn(Random, 'IntRange').mockImplementation((min, max) => {
      order.push(`dr ${min} ${max}`);
      return 2;
    });
    vi.spyOn(a, 'damageRoll').mockImplementation(() => {
      order.push('roll');
      return 10;
    });
    vi.spyOn(a, 'attackProc').mockImplementation((_enemy, damage) => {
      order.push(`attack ${damage}`);
      return damage + 1;
    });
    vi.spyOn(b, 'defenseProc').mockImplementation((_enemy, damage) => {
      order.push(`defense ${damage}`);
      return damage - 3;
    });
    const damage = vi.spyOn(b, 'damage');
    expect(a.attack(b)).toBe(true);
    expect(order).toEqual(['dr 0 3', 'roll', 'attack 8', 'defense 9']);
    expect(damage).toHaveBeenCalledWith(6, a);
    expect(b.HP).toBe(14);
    expect(view.events).toEqual([
      { kind: 'text', char: b.sprite.ref, text: '6', tone: 'warning' },
      { kind: 'sound', name: 'snd_hit.mp3', rate: { min: 0.8, max: 1.25 } },
      { kind: 'bleed', char: b.sprite.ref, from: a.sprite.ref, damage: 6, maxHp: 20 },
      { kind: 'flash', char: b.sprite.ref },
    ]);
    expect(messages).toEqual(['gnoll hit rat']);
  });

  test('狙击手用远程武器打中时不取护甲减免的随机数', () => {
    const { hero } = Dungeon;
    hero.subClass = HeroSubClass.SNIPER;
    hero.rangedWeapon = new Dart();
    vi.spyOn(Char, 'hit').mockReturnValue(true);
    vi.spyOn(hero, 'attackProc').mockImplementation((_enemy, damage) => damage);
    const enemy = new Fighter('rat', 101);
    enemy.armor = 100;
    const range = vi.spyOn(Random, 'IntRange').mockReturnValue(100);
    vi.spyOn(hero, 'damageRoll').mockReturnValue(5);
    hero.attack(enemy);
    expect(range).not.toHaveBeenCalled();
    expect(enemy.HP).toBe(15);
  });

  test('减免比伤害大时伤害是 0', () => {
    const a = new Fighter();
    const b = new Fighter('rat', 101);
    vi.spyOn(Random, 'IntRange').mockReturnValue(9);
    a.attack(b);
    expect(b.HP).toBe(20);
    expect(texts()).toEqual(['warning:0']);
  });

  test('打死别人时写日志，看不见时没有日志和声音', () => {
    const a = new Fighter('gnoll');
    a.strength = 50;
    a.attack(new Fighter('rat', 101));
    expect(messages).toEqual(['gnoll hit rat', 'gnoll defeated rat']);

    messages = [];
    view.events.length = 0;
    Dungeon.visible.fill(false);
    a.attack(new Fighter('rat', 101));
    expect(messages).toEqual([]);
    expect(eventsOf('sound')).toEqual([]);
    expect(eventsOf('flash')).toHaveLength(1);
  });

  test('只看得见其中一格也算看得见', () => {
    const a = new Fighter('gnoll', 100);
    const b = new Fighter('rat', 101);
    Dungeon.visible.fill(false);
    Dungeon.visible[101] = true;
    a.attack(b);
    Dungeon.visible[101] = false;
    Dungeon.visible[100] = true;
    a.attack(b);
    expect(messages).toEqual(['gnoll hit rat', 'gnoll hit rat']);
  });

  test('没打中时飘字、写日志、放声音', () => {
    const a = new Fighter('gnoll');
    const b = new Fighter('rat', 101);
    a.accuracy = 0;
    b.evasion = 10;
    expect(a.attack(b)).toBe(false);
    expect(b.HP).toBe(20);
    expect(messages).toEqual(["rat dodged gnoll's attack"]);
    expect(texts()).toEqual(['neutral:dodged']);
    expect(eventsOf('sound')).toEqual([{ kind: 'sound', name: 'snd_miss.mp3' }]);
    Dungeon.visible.fill(false);
    view.events.length = 0;
    a.attack(b);
    expect(view.events).toEqual([]);
  });

  test('英雄没打中时日志不同', () => {
    vi.spyOn(Dungeon.hero, 'attackSkill').mockReturnValue(0);
    const b = new Fighter('rat', 501);
    b.evasion = 10;
    Dungeon.hero.attack(b);
    expect(messages).toEqual(['rat dodged your attack']);
  });

  test('打中英雄时打断他，伤害超过四分之一血量上限才震屏', () => {
    const { hero } = Dungeon;
    hero.HT = 23;
    hero.HP = 23;
    vi.spyOn(hero, 'defenseSkill').mockReturnValue(0);
    const interrupt = vi.spyOn(hero, 'interrupt');
    const a = new Fighter('gnoll', 501);
    a.strength = 5;
    a.attack(hero);
    expect(interrupt).toHaveBeenCalledTimes(1);
    expect(eventsOf('shake')).toEqual([]);
    a.strength = 14;
    a.attack(hero);
    expect(eventsOf('shake')).toEqual([{ kind: 'shake', strength: 2, seconds: 0.3 }]);
  });

  test.each([
    [false, 'Killed by a gnoll on level 3'],
    [true, 'Killed by the gnoll on level 3'],
  ])('打死英雄时记下死因，首领是 %s', (boss, reason) => {
    const { hero } = Dungeon;
    Dungeon.depth = 3;
    vi.spyOn(hero, 'die').mockImplementation(() => {});
    vi.spyOn(hero, 'defenseSkill').mockReturnValue(0);
    const fail = vi.spyOn(Dungeon, 'fail').mockImplementation(() => {});
    const a = new Fighter('gnoll', 501);
    a.boss = boss;
    a.strength = 500;
    a.attack(hero);
    expect(fail).toHaveBeenCalledWith(reason);
    expect(messages.at(-1)).toBe('gnoll killed you...');
  });
});

describe('受伤', () => {
  test('已经死了就什么也不做', () => {
    const ch = new Fighter();
    ch.HP = 0;
    ch.damage(5, new Source());
    expect(ch.HP).toBe(0);
    expect(view.events).toEqual([]);
  });

  test('免疫和抗性只看来源自己的类', () => {
    const ch = new Fighter();
    ch.immune = new Set([Source]);
    ch.damage(5, new Source());
    expect(ch.HP).toBe(20);
    expect(view.events).toEqual([]);
    ch.damage(5, new SpecialSource());
    expect(ch.HP).toBe(15);

    ch.resist = new Set([Source, SpecialSource]);
    const range = vi.spyOn(Random, 'IntRange').mockReturnValue(2);
    ch.damage(5, new SpecialSource());
    expect(range.mock.calls).toEqual([[0, 5]]);
    expect(ch.HP).toBe(13);
    ch.damage(5, new Source());
    expect(range).toHaveBeenCalledTimes(1);
  });

  test('来源是角色时，0 伤害也显示', () => {
    const ch = new Fighter();
    ch.damage(0, new Source());
    expect(texts()).toEqual([]);
    ch.damage(0, new Fighter());
    expect(texts()).toEqual(['warning:0']);
  });

  test('颜色按扣血以后是不是超过一半，一半向零截断', () => {
    const ch = new Fighter();
    ch.HT = 21;
    ch.HP = 12;
    ch.damage(1, new Source());
    ch.damage(1, new Source());
    expect(texts()).toEqual(['warning:1', 'negative:1']);
  });

  test('任何伤害都去掉冰冻，免疫的也去掉', () => {
    const ch = new Fighter();
    ch.immune = new Set([Source]);
    Buff.affect(ch, Frost, 5);
    expect(ch.paralysed).toBe(true);
    ch.damage(5, new Source());
    expect(ch.buff(Frost)).toBeNull();
    expect(ch.paralysed).toBe(false);
  });

  test('麻痹时，伤害的随机数不小于血量的就解除', () => {
    const ch = new Fighter();
    Buff.affect(ch, Paralysis, 5);
    const int = vi.spyOn(Random, 'Int');
    int.mockReturnValueOnce(3).mockReturnValueOnce(4);
    ch.damage(6, new Source());
    expect(int.mock.calls).toEqual([[6], [20]]);
    expect(ch.buff(Paralysis)).not.toBeNull();
    int.mockReturnValueOnce(3).mockReturnValueOnce(3);
    ch.damage(6, new Source());
    expect(int.mock.calls.slice(2)).toEqual([[6], [14]]);
    expect(ch.buff(Paralysis)).toBeNull();
    expect(messages).toEqual(['The pain snapped rat out of paralysis']);
  });

  test('看不见时，解除麻痹不写日志', () => {
    const ch = new Fighter();
    Dungeon.visible.fill(false);
    Buff.affect(ch, Paralysis, 5);
    vi.spyOn(Random, 'Int').mockReturnValue(0);
    ch.damage(0, new Source());
    expect(ch.buff(Paralysis)).toBeNull();
    expect(messages).toEqual([]);
  });

  test('血量用完就死：移出回合，清空格子，去掉状态，放死亡动画', () => {
    const ch = new Fighter('rat', 100);
    Actor.add(ch);
    class LastWords extends Buff {
      hp = -1;

      override detach(): void {
        this.hp = this.target.HP;
        super.detach();
      }
    }
    const buff = Buff.affect(ch, LastWords);
    const die = vi.spyOn(ch, 'die');
    const source = new Source();
    ch.damage(25, source);
    expect(die).toHaveBeenCalledWith(source);
    expect(ch.HP).toBe(0);
    expect(buff.hp).toBe(0);
    expect(ch.buffs().size).toBe(0);
    expect(Actor.all().size).toBe(0);
    expect(Actor.findChar(100)).toBeNull();
    expect(view.events.at(-1)).toEqual({ kind: 'charRemoved', char: ch.sprite.ref, how: 'die' });
  });
});

describe('时间和速度', () => {
  test('减速剩得越多花的时间越长，加速花一半', () => {
    const ch = new Fighter();
    Actor.add(ch);
    // 剩 10 回合花 3 倍，剩 5 回合花 2 倍。
    const slow = Buff.affect(ch, Slow, 10);
    ch.spend(3);
    expect(ch.cooldown()).toBeCloseTo(9);
    slow.spend(-5);
    ch.spend(3);
    expect(ch.cooldown()).toBeCloseTo(15);
    Buff.affect(ch, Speed, 9);
    ch.spend(3);
    expect(ch.cooldown()).toBeCloseTo(18);
    slow.detach();
    ch.spend(3);
    expect(ch.cooldown()).toBeCloseTo(19.5);
  });

  test('减速快结束时几乎正常', () => {
    const ch = new Fighter();
    Actor.add(ch);
    Buff.affect(ch, Slow, 0);
    ch.spend(3);
    expect(ch.cooldown()).toBeCloseTo(3);
  });

  test('残废时速度减半', () => {
    const ch = new Fighter();
    Buff.affect(ch, Cripple, 3);
    expect(ch.speed()).toBe(0.5);
  });
});

describe('状态', () => {
  test('按类查，子类也算', () => {
    const ch = new Fighter();
    expect(ch.buff(Invisibility)).toBeNull();
    const shadows = Buff.affect(ch, Shadows);
    expect(ch.buff(Invisibility)).toBe(shadows);
    const second = Buff.append(ch, Invisibility, 3);
    expect(ch.buff(Invisibility)).toBe(shadows);
    expect(ch.buffsOf(Invisibility)).toEqual(new Set([shadows, second]));
    expect(ch.buffsOf(Shadows)).toEqual(new Set([shadows]));
    expect(ch.buffs()).toEqual(new Set([shadows, second]));
    ch.removeOf(Invisibility);
    expect(ch.buffs().size).toBe(0);
  });

  test('魅惑按编号认人', () => {
    const ch = new Fighter();
    const friend = new Fighter();
    const other = new Fighter();
    friend.id();
    Actor.add(friend);
    Actor.add(other);
    Buff.affect(ch, Charm, 5).object = friend.id();
    expect(ch.isCharmedBy(friend)).toBe(true);
    expect(ch.isCharmedBy(other)).toBe(false);
  });

  const shown: [new () => Buff, string[], string[]][] = [
    [Amok, ['negative:amok'], []],
    [Slow, ['negative:slowed'], []],
    [MindVision, ['positive:mind', 'positive:vision'], []],
    [Paralysis, ['negative:paralysed'], ['paralysed']],
    [Terror, ['negative:frightened'], []],
    [Roots, ['negative:rooted'], []],
    [Cripple, ['negative:crippled'], []],
    [Bleeding, ['negative:bleeding'], []],
    [Vertigo, ['negative:dizzy'], []],
    [Burning, [], ['burning']],
    [Levitation, [], ['levitating']],
    [Frost, [], ['frozen']],
    [Invisibility, ['positive:invisible'], ['invisible']],
    [Shadows, [], ['invisible']],
    [Light, [], []],
    [Speed, [], []],
  ];

  test.each(shown)('%o 加上时飘的字和持续效果', (cl, expectedTexts, states) => {
    const ch = new Fighter();
    ch.add(new cl());
    expect(texts()).toEqual(expectedTexts);
    expect(eventsOf('state')).toEqual(
      states.map((state) => ({ kind: 'state', char: ch.sprite.ref, state, on: true })),
    );
  });

  test('中毒时格子上有粒子，睡着时切回站立', () => {
    const ch = new Fighter('rat', 77);
    ch.add(new Poison());
    ch.add(new Sleep());
    expect(view.events).toEqual([
      {
        kind: 'particles',
        at: { cell: 77, part: 'center' },
        name: 'poisonSplash',
        count: 5,
        interval: 0,
      },
      { kind: 'text', char: ch.sprite.ref, text: 'poisoned', tone: 'negative' },
      { kind: 'idle', char: ch.sprite.ref },
    ]);
  });

  test('没有登场时不显示，但带持续效果的去掉时抛错', () => {
    const ch = new Fighter('rat', 100, false);
    Buff.affect(ch, Cripple, 3);
    Buff.affect(ch, Levitation, 3);
    expect(view.events).toEqual([]);
    Buff.detach(ch, Cripple);
    expect(() => {
      Buff.detach(ch, Levitation);
    }).toThrow('sprite');
  });

  test('去掉时关掉持续效果；还有别的隐身时不关', () => {
    const ch = new Fighter();
    for (const cl of [Burning, Levitation, Paralysis, Frost]) {
      ch.add(new cl());
    }
    const first = Buff.append(ch, Invisibility);
    const second = Buff.append(ch, Invisibility);
    expect(ch.invisible).toBe(2);
    view.events.length = 0;
    ch.removeOf(Burning);
    ch.removeOf(Levitation);
    ch.removeOf(Paralysis);
    ch.removeOf(Frost);
    first.detach();
    const off = eventsOf('state').map((event) => (event.kind === 'state' ? event.state : ''));
    expect(off).toEqual(['burning', 'levitating', 'paralysed', 'frozen']);
    second.detach();
    expect(view.events.at(-1)).toEqual({
      kind: 'state',
      char: ch.sprite.ref,
      state: 'invisible',
      on: false,
    });
  });

  test('spriteStates 按挂上的先后列出持续效果，包括照明，不发事件', () => {
    const ch = new Fighter();
    for (const cl of [Light, Cripple, Frost, Shadows, Burning]) {
      ch.add(new cl());
    }
    view.events.length = 0;
    expect(ch.spriteStates()).toEqual(['illuminated', 'frozen', 'invisible', 'burning']);
    expect(view.events).toEqual([]);
  });
});

describe('移动', () => {
  test('改位置，不发事件', () => {
    const ch = new Fighter('rat', 100);
    ch.move(101);
    expect(ch.pos).toBe(101);
    expect(view.events).toEqual([]);
    expect(ch.distance(new Fighter('rat', 101 + 32 * 3))).toBe(3);
  });

  test('眩晕时随机走到旁边，走不了或者有人就不动', () => {
    const ch = new Fighter('rat', 100);
    ch.add(new Vertigo());
    const int = vi.spyOn(Random, 'Int').mockReturnValue(2);
    ch.move(101);
    expect(int.mock.calls).toEqual([[8]]);
    expect(ch.pos).toBe(132);

    writableGrid.passable[164] = false;
    ch.move(133);
    expect(ch.pos).toBe(132);
    writableGrid.avoid[164] = true;
    Actor.occupyCell(new Fighter('rat', 164));
    ch.move(133);
    expect(ch.pos).toBe(132);
    Actor.freeCell(164);
    ch.move(133);
    expect(ch.pos).toBe(164);

    // 目标不相邻时照常走。
    ch.move(300);
    expect(ch.pos).toBe(300);
  });

  test('离开开着的门会关上，飞着进门会打开', () => {
    const { level } = Dungeon;
    level.map[100] = Terrain.OPEN_DOOR;
    level.map[101] = Terrain.DOOR;
    const ch = new Fighter('rat', 100);
    ch.move(101);
    expect(level.map[100]).toBe(Terrain.DOOR);
    expect(level.map[101]).toBe(Terrain.DOOR);
    ch.flying = true;
    ch.move(100);
    expect(level.map[100]).toBe(Terrain.OPEN_DOOR);
  });

  test('startMove 先通知画面，再调用 onMotionComplete，不改位置', () => {
    const ch = new Fighter('rat', 100);
    let movesBefore = -1;
    const done = vi.spyOn(ch, 'onMotionComplete').mockImplementation(() => {
      movesBefore = eventsOf('move').length;
    });
    ch.startMove(100, 101);
    expect(done).toHaveBeenCalledTimes(1);
    expect(movesBefore).toBe(1);
    expect(ch.pos).toBe(100);
    expect(ch.sprite.isMoving).toBe(true);
  });

  test('三个完成的通知都让回合继续', () => {
    const ch = new Fighter();
    const next = vi.spyOn(ch, 'next');
    ch.onMotionComplete();
    ch.onAttackComplete();
    ch.onOperateComplete();
    expect(next).toHaveBeenCalledTimes(3);
  });
});

test('存进存档再恢复：位置、血量和状态，跳过恢复不了的', () => {
  Bundle.addClass(Paralysis, 'actors.buffs.Paralysis');
  Bundle.addClassWithoutRestore(Cripple, 'actors.buffs.Cripple');
  const ch = new Fighter('rat', 77);
  ch.HP = 13;
  Buff.affect(ch, Cripple, 2);
  Buff.affect(ch, Paralysis, 4);
  const bundle = new Bundle();
  ch.storeInBundle(bundle);
  expect(bundle.fields()).toEqual(['time', 'id', 'pos', 'HP', 'HT', 'buffs']);

  Actor.clear();
  const restored = new Fighter('rat', 0, false);
  restored.HT = 0;
  restored.restoreFromBundle(bundle);
  expect([restored.pos, restored.HP, restored.HT]).toEqual([77, 13, 20]);
  expect(restored.buffs().size).toBe(1);
  expect(restored.buff(Paralysis)?.cooldown()).toBe(4);
  expect(restored.paralysed).toBe(true);
});
