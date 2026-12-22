import type { GameEvent, WaitId } from '@logic/GameEvent';
import type { SpriteOwner } from './CharSprite';
import { FakeView } from '@logic/testing/FakeView';
import { resetLogic } from '@logic/testing/reset-logic';
import { finishWait } from '@logic/waits';
import { beforeEach, expect, test } from 'vitest';
import { CharSprite } from './CharSprite';

let view: FakeView;
let done: string[] = [];
let sprite: CharSprite;

const owner: SpriteOwner = {
  pos: 100,
  HT: 20,
  onAttackComplete: () => {
    done.push('attack');
  },
  onOperateComplete: () => {
    done.push('operate');
  },
};

const then = (): void => {
  done.push('then');
};

beforeEach(() => {
  view = new FakeView();
  resetLogic({ seed: 1, output: view });
  done = [];
  sprite = new CharSprite(owner);
});

function lastWait(): WaitId {
  const event = view.events.at(-1);
  if (event === undefined || !('wait' in event) || event.wait === undefined) {
    throw new Error('最后一条事件没有等待编号。');
  }
  return event.wait;
}

// 每一行是一次调用和它应该发出的那一条事件。toStrictEqual 能发现值是 undefined 的多余的键。
function check(cases: readonly (readonly [() => void, GameEvent])[]): void {
  for (const [call, event] of cases) {
    const before = view.events.length;
    call();
    expect(view.events.slice(before)).toStrictEqual([event]);
  }
}

test('每个 sprite 的编号都不同，测试的重置让编号从头数', () => {
  expect(new CharSprite(owner).ref).not.toBe(sprite.ref);
  const first = sprite.ref;
  resetLogic({ seed: 1, output: view });
  expect(new CharSprite(owner).ref).toBe(first);
});

test('不等画面的动作各发一条事件，没有等待编号', () => {
  const char = sprite.ref;
  check([
    [
      () => {
        sprite.operateWithoutWaiting(7);
      },
      { kind: 'act', char, pose: 'operate', cell: 7 },
    ],
    [
      () => {
        sprite.zap(7);
      },
      { kind: 'act', char, pose: 'zap', cell: 7 },
    ],
    [
      () => {
        sprite.pumpUp();
      },
      { kind: 'act', char, pose: 'pumpUp', cell: 100 },
    ],
    [
      () => {
        sprite.place(7);
      },
      { kind: 'place', char, cell: 7 },
    ],
    [
      () => {
        sprite.place(7, 0.4);
      },
      { kind: 'place', char, cell: 7, fadeIn: 0.4 },
    ],
    [
      () => {
        sprite.turnTo(7, 8);
      },
      { kind: 'turn', char, from: 7, to: 8 },
    ],
    [
      () => {
        sprite.idle();
      },
      { kind: 'idle', char },
    ],
    [
      () => {
        sprite.show(true);
      },
      { kind: 'shown', char, on: true },
    ],
    [
      () => {
        sprite.show(false);
      },
      { kind: 'shown', char, on: false },
    ],
    [
      () => {
        sprite.die();
      },
      { kind: 'charRemoved', char, how: 'die' },
    ],
    [
      () => {
        sprite.vanish();
      },
      { kind: 'charRemoved', char, how: 'vanish' },
    ],
    [
      () => {
        sprite.fall();
      },
      { kind: 'charRemoved', char, how: 'fall' },
    ],
  ]);
});

test('样子和持续的状态各发一条事件', () => {
  const char = sprite.ref;
  check([
    [
      () => {
        sprite.showAlert();
      },
      { kind: 'alert', char, on: true },
    ],
    [
      () => {
        sprite.hideAlert();
      },
      { kind: 'alert', char, on: false },
    ],
    [
      () => {
        sprite.updateArmor(2);
      },
      { kind: 'armor', char, tier: 2 },
    ],
    [
      () => {
        sprite.add('burning');
      },
      { kind: 'state', char, state: 'burning', on: true },
    ],
    [
      () => {
        sprite.remove('burning');
      },
      { kind: 'state', char, state: 'burning', on: false },
    ],
    [
      () => {
        sprite.flash();
      },
      { kind: 'flash', char },
    ],
  ]);
});

test('特效各发一条事件', () => {
  const char = sprite.ref;
  const other = new CharSprite(owner);
  const look = { image: 3, glowing: null };
  check([
    [
      () => {
        sprite.burst('healing', 1);
      },
      { kind: 'particles', at: { char, part: 'area' }, name: 'healing', count: 1, interval: 0 },
    ],
    [
      () => {
        sprite.burst('spark', 3, 'center');
      },
      { kind: 'particles', at: { char, part: 'center' }, name: 'spark', count: 3, interval: 0 },
    ],
    [
      () => {
        sprite.start('up', 0.2, 3);
      },
      { kind: 'particles', at: { char, part: 'area' }, name: 'up', count: 3, interval: 0.2 },
    ],
    [
      () => {
        sprite.start('heart', 0.2, 5, 'center');
      },
      { kind: 'particles', at: { char, part: 'center' }, name: 'heart', count: 5, interval: 0.2 },
    ],
    [
      () => {
        sprite.splash(0xff, 5);
      },
      { kind: 'splash', at: { char, part: 'center' }, count: 5, color: 0xff },
    ],
    [
      () => {
        sprite.splash({ bloodOf: char }, 5, true);
      },
      {
        kind: 'splash',
        at: { char, part: 'center' },
        count: 5,
        color: { bloodOf: char },
        narrow: true,
      },
    ],
    [
      () => {
        sprite.bloodBurstA(other, 4);
      },
      { kind: 'bleed', char, from: other.ref, damage: 4, maxHp: 20 },
    ],
    [
      () => {
        sprite.rays(6, 0xff, true);
      },
      { kind: 'rays', at: { char, part: 'center' }, count: 6, color: 0xff, additive: true },
    ],
    [
      () => {
        sprite.spellIcon('map');
      },
      { kind: 'spellIcon', char, icon: 'map' },
    ],
    [
      () => {
        sprite.enchanting(look);
      },
      { kind: 'enchanting', char, look },
    ],
    [
      () => {
        sprite.deathRay(9);
      },
      { kind: 'deathRay', char, to: 9 },
    ],
  ]);
});

test('sprint 发事件，并把参数原样返回', () => {
  expect(sprite.sprint(true)).toBe(true);
  expect(sprite.sprint(false)).toBe(false);
  expect(view.events).toEqual([
    { kind: 'sprint', char: sprite.ref, on: true },
    { kind: 'sprint', char: sprite.ref, on: false },
  ]);
});

test('要等的动作，交还编号以后才执行各自的后续规则，期间不算在移动', () => {
  const char = sprite.ref;
  const act = (pose: string, cell: number) => ({ kind: 'act', char, pose, cell });
  const cases: [() => void, object, string][] = [
    [
      () => {
        sprite.attack(7);
      },
      act('attack', 7),
      'attack',
    ],
    [
      () => {
        sprite.attack(7, then);
      },
      act('attack', 7),
      'then',
    ],
    [
      () => {
        sprite.operate(7);
      },
      act('operate', 7),
      'operate',
    ],
    [
      () => {
        sprite.read();
      },
      act('read', 100),
      'operate',
    ],
    [
      () => {
        sprite.zap(7, then);
      },
      act('zap', 7),
      'then',
    ],
    [
      () => {
        sprite.jump(7, 9, then);
      },
      { kind: 'jump', char, from: 7, to: 9 },
      'then',
    ],
    [
      () => {
        sprite.slide(7, 9, 0.15, then);
      },
      { kind: 'slide', char, from: 7, to: 9, seconds: 0.15 },
      'then',
    ],
  ];
  for (const [call, event, result] of cases) {
    done = [];
    call();
    const wait = lastWait();
    expect(view.events.at(-1)).toStrictEqual({ ...event, wait });
    expect(done).toEqual([]);
    expect(sprite.isMoving).toBe(false);
    finishWait(wait);
    expect(done).toEqual([result]);
  }
});

test('移动从发出事件到交还编号之间算在移动', () => {
  expect(sprite.isMoving).toBe(false);
  sprite.move(7, 8);
  expect(view.events).toStrictEqual([
    { kind: 'move', char: sprite.ref, from: 7, to: 8, wait: lastWait() },
  ]);
  expect(sprite.isMoving).toBe(true);
  finishWait(lastWait());
  expect(sprite.isMoving).toBe(false);
});

test('中断移动以后马上不算在移动，不另外发事件', () => {
  sprite.move(7, 8);
  sprite.interruptMotion();
  expect(sprite.isMoving).toBe(false);
  expect(view.events).toHaveLength(1);
});

test('飘字有参数时填进去，没有参数时百分号原样保留', () => {
  sprite.showStatus('positive', '%+dEXP', 5);
  sprite.showStatus('default', '100%');
  expect(view.events).toEqual([
    { kind: 'text', char: sprite.ref, text: '+5EXP', tone: 'positive' },
    { kind: 'text', char: sprite.ref, text: '100%', tone: 'default' },
  ]);
});
