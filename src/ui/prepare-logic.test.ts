import { expect, test, vi } from 'vitest';
import { Badges } from '@logic/Badges';
import { DungeonSaves } from '@logic/DungeonSaves';
import { files, Random } from '@logic/outside';
import { SaveStorage } from '@platform/SaveStorage';
import { version } from '../../package.json';
import { prepareLogic } from './prepare-logic';

// 登记整个页面只能做一次，所以这个文件只有一个用例。
test('接好外部能力、写版本号；坏掉的徽章文件另存一份再从空的开始', async () => {
  const written = new Map<string, string | null>();
  const saves = new SaveStorage({
    loadAll: () => Promise.resolve(new Map([['badges.dat', '不是存档']])),
    leave: () => {},
    commit: (changes) => {
      for (const [name, text] of changes) {
        written.set(name, text);
      }
      return Promise.resolve();
    },
  });
  await saves.loadAll();
  const logged = vi.spyOn(console, 'error').mockImplementation(() => {});

  prepareLogic(saves);

  expect(files).toBe(saves);
  expect(Random.Int(1)).toBe(0);
  expect(DungeonSaves.version).toBe(version);
  expect(logged).toHaveBeenCalledOnce();
  expect(saves.read('badges.dat')).toBeNull();
  await saves.flush();
  // 另存的那一份和原文一个字不差。
  expect(written.get('badges.dat.damaged-1')).toBe('不是存档');
  expect(saves.delete('badges.dat.damaged-1')).toBe(true);
  expect(() => {
    Badges.saveGlobal();
  }).not.toThrow();
});
