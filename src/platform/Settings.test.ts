import { describe, expect, test } from 'vitest';
import { createSettings } from './Settings';

const memory = () => {
  const map = new Map<string, string>();
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
  };
};

describe('设置', () => {
  test('没存过时是原版的默认值，存了以后读回来', () => {
    const store = memory();
    const settings = createSettings(store);
    expect([settings.lastClass(), settings.challenges(), settings.intro()]).toEqual([
      null,
      0,
      true,
    ]);
    settings.setLastClass('MAGE');
    settings.setChallenges(5);
    settings.setIntro(false);
    const again = createSettings(store);
    expect([again.lastClass(), again.challenges(), again.intro()]).toEqual(['MAGE', 5, false]);
  });

  test('存储用不了时不抛错', () => {
    const fail = () => {
      throw new Error('no');
    };
    const settings = createSettings({ getItem: fail, setItem: fail });
    settings.setChallenges(3);
    expect(settings.challenges()).toBe(0);
  });
});
