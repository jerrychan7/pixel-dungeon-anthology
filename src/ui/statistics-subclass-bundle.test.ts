// 覆盖：[Statistics.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Statistics.java#goldCollected,deepestFloor,enemiesSlain,foodEaten,potionsCooked,piranhasKilled,nightHunt,ankhsUsed,duration,qualifiedForNoKilling,completedWithNoKilling,amuletObtained,GOLD,DEEPEST,SLAIN,FOOD,ALCHEMY,PIRANHAS,NIGHT,ANKHS,DURATION,AMULET,storeInBundle,restoreFromBundle)、[HeroSubClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroSubClass.java#SUBCLASS,storeInBundle,restoreInBundle)。
// 逻辑的测试不能 import 平台服务，所以用真的存档容器测存取的部分放在这里。

import { beforeEach, describe, expect, test } from 'vitest';
import { Statistics } from '@logic/Statistics';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { Bundle } from '@platform/Bundle';

// 直接传类的话，toMatchObject 不比较静态字段。
function current(): Record<string, unknown> {
  return Object.fromEntries<unknown>(Object.entries(Statistics));
}

const ZERO = {
  goldCollected: 0,
  deepestFloor: 0,
  enemiesSlain: 0,
  foodEaten: 0,
  potionsCooked: 0,
  piranhasKilled: 0,
  nightHunt: 0,
  ankhsUsed: 0,
  duration: 0,
  qualifiedForNoKilling: false,
  completedWithNoKilling: false,
  amuletObtained: false,
};

const PLAYED = {
  goldCollected: 1,
  deepestFloor: 2,
  enemiesSlain: 3,
  foodEaten: 4,
  potionsCooked: 5,
  piranhasKilled: 6,
  nightHunt: 7,
  ankhsUsed: 8,
  duration: 9.5,
  amuletObtained: true,
};

const SAVED = {
  score: 1,
  maxDepth: 2,
  enemiesSlain: 3,
  foodEaten: 4,
  potionsCooked: 5,
  priranhas: 6,
  nightHunt: 7,
  ankhsUsed: 8,
  duration: 9.5,
  amuletObtained: true,
};

describe('Statistics', () => {
  test('刚加载时全部是 0 和 false', () => {
    // 这条要排在最前面，别的测试会改这些全局的值。
    expect(current()).toMatchObject(ZERO);
  });

  describe('存取', () => {
    beforeEach(() => {
      Object.assign(Statistics, ZERO);
    });

    test('存的键名和原版一样，不存两个不杀怪的标记', () => {
      Object.assign(Statistics, PLAYED, {
        qualifiedForNoKilling: true,
        completedWithNoKilling: true,
      });
      const bundle = new Bundle();
      Statistics.storeInBundle(bundle);
      expect(JSON.parse(bundle.toString())).toEqual(SAVED);
    });

    test('读回每一项，两个不杀怪的标记保持内存里的值', () => {
      Object.assign(Statistics, { qualifiedForNoKilling: true, completedWithNoKilling: true });
      const bundle = new Bundle();
      for (const [key, value] of Object.entries(SAVED)) {
        bundle.put(key, value);
      }
      Statistics.restoreFromBundle(bundle);
      expect(current()).toMatchObject({
        ...PLAYED,
        qualifiedForNoKilling: true,
        completedWithNoKilling: true,
      });
    });

    test('容器是空的（isNull 为真）时，读和写都抛错', () => {
      const empty = new Bundle().getBundle('none');
      expect(() => {
        Statistics.storeInBundle(empty);
      }).toThrow(TypeError);
      expect(() => {
        Statistics.restoreFromBundle(empty);
      }).toThrow(TypeError);
    });

    test('键不存在时整数是 0，布尔是 false，duration 是 NaN', () => {
      Object.assign(Statistics, PLAYED);
      Statistics.restoreFromBundle(new Bundle());
      expect(current()).toMatchObject({ ...ZERO, duration: NaN });
    });
  });
});

describe('HeroSubClass', () => {
  test('存进去的是名字，每个都能读回来', () => {
    for (const subClass of HeroSubClass.values) {
      const bundle = new Bundle();
      HeroSubClass.storeInBundle(subClass, bundle);
      expect(JSON.parse(bundle.toString())).toEqual({ subClass });
      expect(HeroSubClass.restoreInBundle(bundle)).toBe(subClass);
    }
  });

  test('键不存在时是 NONE', () => {
    expect(HeroSubClass.restoreInBundle(new Bundle())).toBe('NONE');
  });

  test.each(['', 'UNKNOWN', 'gladiator', 'GLADIATOR ', 'title', 'values', 'toString'])(
    '名字是「%s」、不认识时是 NONE，不抛错',
    (name) => {
      const bundle = new Bundle();
      bundle.put('subClass', name);
      expect(HeroSubClass.restoreInBundle(bundle)).toBe('NONE');
    },
  );

  test('容器是空的（isNull 为真）时，读和写都抛错，不当成 NONE', () => {
    expect(() => {
      HeroSubClass.storeInBundle('WARDEN', new Bundle().getBundle('hero'));
    }).toThrow(TypeError);
    expect(() => HeroSubClass.restoreInBundle(new Bundle().getBundle('hero'))).toThrow(TypeError);
  });
});
