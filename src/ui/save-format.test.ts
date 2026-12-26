// 各种存档文件写进存储以后都带格式版本号，见 [格式版本号](/docs/research/original/dungeon-and-badges.md#格式版本号)。
// 要同时用逻辑和平台服务，所以放在这里。

import { expect, test } from 'vitest';
import { Badges } from '@logic/Badges';
import { Bones } from '@logic/Bones';
import { connect } from '@logic/outside';
import { Rankings } from '@logic/Rankings';
import { DungeonSaves } from '@logic/DungeonSaves';
import { Play } from '@logic/testing/play';
import { Bundle } from '@platform/Bundle';
import { Random } from '@platform/Random';
import { SaveStorage } from '@platform/SaveStorage';

test('游戏、关卡、徽章、排行榜、遗骨文件都带格式版本号，其余内容不变', async () => {
  const play = new Play();
  play.start();

  let stored = new Map<string, string | null>();
  const saves = new SaveStorage({
    loadAll: () => Promise.resolve(new Map()),
    leave: () => {},
    commit: (changes) => {
      stored = new Map([...stored, ...changes]);
      return Promise.resolve();
    },
  });
  await saves.loadAll();
  // 逻辑交给 write 的内容。
  const given = new Map<string, string>();
  connect({
    random: new Random(),
    clock: { now: () => 0, hour: () => 12 },
    files: {
      newBundle: () => saves.newBundle(),
      read: (name) => saves.read(name),
      write: (name, bundle) => {
        if (!(bundle instanceof Bundle)) {
          throw new TypeError(name);
        }
        saves.write(name, bundle);
        // 写完以后再取，顺带确认 write 没有改调用方的容器。
        given.set(name, Bundle.write(bundle));
      },
      delete: (name) => saves.delete(name),
      setAside: (name) => {
        saves.setAside(name);
      },
    },
    output: play.view,
  });

  DungeonSaves.saveAll();
  Badges.validateDeathFromFire();
  Badges.saveGlobal();
  Rankings.submit(false);
  Bones.leave();
  await saves.flush();

  expect([...stored.keys()].toSorted((a, b) => a.localeCompare(b))).toEqual([
    'badges.dat',
    'bones.dat',
    'game_0.dat',
    'rankings.dat',
    'warrior.dat',
    'warrior1.dat',
  ]);
  for (const [name, text] of stored) {
    const before: unknown = JSON.parse(given.get(name) ?? 'null');
    // 版本号的键不和逻辑写的任何键重名。
    expect(before).not.toHaveProperty('saveFormat');
    expect(JSON.parse(text ?? 'null')).toEqual(Object.assign({ saveFormat: 1 }, before));
  }
});
