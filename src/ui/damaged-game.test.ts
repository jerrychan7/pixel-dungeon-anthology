import { connect } from '@logic/outside';
import { DungeonSaves } from '@logic/DungeonSaves';
import { Random } from '@platform/Random';
import { SaveStorage } from '@platform/SaveStorage';
import { expect, test, vi } from 'vitest';
import { isGameDamaged, setAsideDamagedGame } from './damaged-game';

async function open(files: ReadonlyMap<string, string>) {
  const saves = new SaveStorage({
    loadAll: () => Promise.resolve(files),
    leave: () => {},
    commit: () => Promise.resolve(),
  });
  await saves.loadAll();
  connect({
    random: new Random(),
    clock: { now: () => 0, hour: () => 0 },
    files: saves,
    output: { notify: () => {}, ask: () => {}, withdraw: () => {} },
  });
  return saves;
}

const name = DungeonSaves.gameFile('WARRIOR');

test('读不出来的游戏文件另存一份', async () => {
  const saves = await open(new Map([[name, '{坏的']]));
  vi.spyOn(console, 'error').mockImplementation(() => {});
  const setAside = vi.spyOn(saves, 'setAside');
  expect(isGameDamaged('WARRIOR')).toBe(true);
  setAsideDamagedGame('WARRIOR');
  expect(setAside).toHaveBeenCalledWith(name);
  expect(saves.read(name)).toBeNull();
  expect(isGameDamaged('WARRIOR')).toBe(false);
});

test('没有文件和读得出来的文件不动', async () => {
  const saves = await open(new Map([[name, '{"depth":1,"hero":{"lvl":1}}']]));
  const setAside = vi.spyOn(saves, 'setAside');
  setAsideDamagedGame('WARRIOR');
  setAsideDamagedGame('MAGE');
  expect(setAside).not.toHaveBeenCalled();
});
