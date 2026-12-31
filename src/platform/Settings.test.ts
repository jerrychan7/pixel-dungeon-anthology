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
  test('语言全站共用，其余的键带游戏编号', () => {
    const keys: string[] = [];
    const settings = createSettings(
      {
        getItem: () => null,
        setItem: (key) => {
          keys.push(key);
        },
      },
      'original',
    );
    settings.setLanguage('ja');
    settings.setZoom(1);
    expect(keys).toEqual([
      'pixel-dungeon-anthology:language',
      'pixel-dungeon-anthology:original:zoom',
    ]);
  });

  test('没存过时是原版的默认值，存了以后读回来', () => {
    const store = memory();
    const settings = createSettings(store, 'original');
    expect([settings.lastClass(), settings.challenges(), settings.intro()]).toEqual([
      null,
      0,
      true,
    ]);
    settings.setLastClass('MAGE');
    settings.setChallenges(5);
    settings.setIntro(false);
    const again = createSettings(store, 'original');
    expect([again.lastClass(), again.challenges(), again.intro()]).toEqual(['MAGE', 5, false]);
  });

  test('声音、画面的几项：默认值同原版，存了以后读回来', () => {
    const store = memory();
    const settings = createSettings(store, 'original');
    const read = (from: typeof settings) => [
      from.scaleUp(),
      from.zoom(),
      from.music(),
      from.soundFx(),
      from.brightness(),
    ];
    expect(read(settings)).toEqual([true, 0, true, true, false]);
    settings.setScaleUp(false);
    settings.setZoom(-2);
    settings.setMusic(false);
    settings.setSoundFx(false);
    settings.setBrightness(true);
    expect(read(createSettings(store, 'original'))).toEqual([false, -2, false, false, true]);
  });

  test('让 AI 玩游戏的开关默认开、暂停默认没按，改过以后刷新仍在', () => {
    const store = memory();
    const settings = createSettings(store, 'original');
    expect([settings.agent(), settings.agentPaused()]).toEqual([true, false]);
    settings.setAgent(false);
    settings.setAgentPaused(true);
    const reloaded = createSettings(store, 'original');
    expect([reloaded.agent(), reloaded.agentPaused()]).toEqual([false, true]);
  });

  test('开关存着坏值时回到默认值', () => {
    const store = memory();
    for (const key of ['intro', 'scaleup', 'music', 'soundfx', 'brightness']) {
      store.setItem(`pixel-dungeon-anthology:original:${key}`, 'yes');
    }
    const settings = createSettings(store, 'original');
    expect([
      settings.intro(),
      settings.scaleUp(),
      settings.music(),
      settings.soundFx(),
      settings.brightness(),
    ]).toEqual([true, true, true, true, false]);
  });

  test('存不进时读内存里那一份，不读存储里的旧值；以后存进去了就读存储', () => {
    const store = memory();
    store.setItem('pixel-dungeon-anthology:original:zoom', '1');
    let full = true;
    const settings = createSettings(
      {
        getItem: store.getItem,
        setItem: (key, value) => {
          if (full) {
            throw new Error('full');
          }
          store.setItem(key, value);
        },
      },
      'original',
    );
    settings.setZoom(2);
    expect(settings.zoom()).toBe(2);
    full = false;
    settings.setZoom(3);
    store.setItem('pixel-dungeon-anthology:original:zoom', '4');
    expect(settings.zoom()).toBe(4);
  });

  test('没有存储时只存在内存里', () => {
    const settings = createSettings(null, 'original');
    settings.setMusic(false);
    expect(settings.music()).toBe(false);
  });

  test('存储用不了时不抛错', () => {
    const fail = () => {
      throw new Error('no');
    };
    const settings = createSettings({ getItem: fail, setItem: fail }, 'original');
    expect(settings.challenges()).toBe(0);
    settings.setChallenges(3);
    expect(settings.challenges()).toBe(3);
  });
});
