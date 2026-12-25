// 存档是比现在的代码新的版本写的时，数据库和 localStorage 备份一个字节也不改。新写的代码，没有对应的 Java。

import { afterEach, expect, test, vi } from 'vitest';
import { Bundle } from './Bundle';
import type { LeftoverStore } from './leftovers';
import { SaveOpener } from './SaveOpener';
import {
  isNewerSave,
  SaveNewerError,
  type SaveStorage,
  SAVE_FORMAT_KEY,
  SAVE_FORMAT_VERSION,
} from './SaveStorage';
import { FakeLocks, FakeServer } from './testing/saves';

const NEWER = SAVE_FORMAT_VERSION + 1;
// 游戏、关卡、徽章、排行榜、遗骨文件。
const NAMES = ['warrior.dat', 'depth1.dat', 'badges.dat', 'rankings.dat', 'bones.dat'];
const BACKUP_KEY = 'pixel-dungeon-anthology:original:backup:old';

const file = (value: number, format: unknown = SAVE_FORMAT_VERSION): string =>
  JSON.stringify({ value, [SAVE_FORMAT_KEY]: format });

class FakeStorage implements LeftoverStore {
  readonly items = new Map<string, string>();

  get length(): number {
    return this.items.size;
  }

  key(index: number): string | null {
    return [...this.items.keys()][index] ?? null;
  }

  getItem(key: string): string | null {
    return this.items.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.items.set(key, value);
  }

  removeItem(key: string): void {
    this.items.delete(key);
  }
}

// 一份全部文件的备份，编号接着数据库里记着的编号（null 表示数据库从没写过）。
const backup = (files: [string, string | null][], base: unknown = null): string =>
  JSON.stringify({ stamp: { session: 'old', seq: 9 }, base, full: true, files });

afterEach(() => {
  vi.restoreAllMocks();
});

async function settle(): Promise<void> {
  for (let round = 0; round < 30; round += 1) {
    await new Promise((resolve) => {
      setTimeout(resolve, 0);
    });
  }
}

class Site {
  readonly server = new FakeServer();
  readonly storage = new FakeStorage();
  locks = new FakeLocks();

  constructor(files: Record<string, string> = {}) {
    this.server.exists = true;
    this.server.rows = new Map(Object.entries(files));
  }

  hidden = false;

  opener(): SaveOpener {
    this.locks = new FakeLocks();
    return new SaveOpener({
      game: 'original',
      localStorage: this.storage,
      locks: this.locks,
      indexedDB: this.server,
      hidden: () => this.hidden,
      onOpened: () => {},
    });
  }

  async open(): Promise<{ opener: SaveOpener; saves: SaveStorage }> {
    const opener = this.opener();
    const saves = await opener.open();
    if (saves === null) {
      throw new Error('没有拿到锁');
    }
    await settle();
    return { opener, saves };
  }

  contents(): unknown {
    return [[...this.server.rows], [...this.server.meta], [...this.storage.items]];
  }
}

// 打开应当因为版本太新失败；失败以后、离开页面以后内容都没变，锁放掉了。
async function refused(site: Site): Promise<void> {
  const before = site.contents();
  const opener = site.opener();
  await expect(opener.open()).rejects.toThrow(SaveNewerError);
  await settle();
  expect(site.locks.released).toBe(1);
  expect(site.contents()).toEqual(before);
  opener.leave();
  await settle();
  expect(site.contents()).toEqual(before);
}

test.each([
  [file(1, NEWER), true],
  [file(1, SAVE_FORMAT_VERSION), false],
  [file(1, 0), false],
  [file(1, -NEWER), false],
  [file(1, String(NEWER)), false],
  [file(1, NEWER + 0.5), false],
  [file(1, null), false],
  [`{"${SAVE_FORMAT_KEY}":${NEWER},"value":1}`, true],
  [`{"${SAVE_FORMAT_KEY}": ${NEWER} }`, true],
  ['{"value":1}', false],
  // 只有最外层的那一项算数。
  [`{"inner":{"${SAVE_FORMAT_KEY}":${NEWER}}}`, false],
  [`{"inner":{"${SAVE_FORMAT_KEY}":${NEWER}},"${SAVE_FORMAT_KEY}":1}`, false],
  [`[{"${SAVE_FORMAT_KEY}":${NEWER}}]`, false],
  // 坏文件不算新版本。
  [`{"value":1,"${SAVE_FORMAT_KEY}":${NEWER}`, false],
  [`"${SAVE_FORMAT_KEY}":${NEWER}}`, false],
  ['', false],
])('isNewerSave(%s) 是 %s', (text, newer) => {
  expect(isNewerSave(text)).toBe(newer);
});

test.each(NAMES)('数据库里 %s 是新版本写的：不打开，什么都不改', async (name) => {
  const site = new Site(Object.fromEntries(NAMES.map((n) => [n, file(1)])));
  site.server.rows.set(name, file(2, NEWER));
  await refused(site);
});

test.each(NAMES)('备份里 %s 是新版本写的：不并进数据库，备份留着', async (name) => {
  const site = new Site({ [name]: file(1) });
  site.storage.items.set(
    BACKUP_KEY,
    backup([
      [name, file(2, NEWER)],
      ['gone.dat', null],
    ]),
  );
  await refused(site);
});

test('数据库是新版本的：可以并的旧备份和读不出来的备份都不动', async () => {
  const site = new Site({ 'badges.dat': file(1, NEWER) });
  site.storage.items.set(BACKUP_KEY, backup([['warrior.dat', file(2)]]));
  site.storage.items.set(`${BACKUP_KEY}-2`, '新版本换了备份的写法');
  await refused(site);
});

test('数据库里只有新版本写的备份、库里没有文件：不并', async () => {
  const site = new Site();
  site.storage.items.set(BACKUP_KEY, backup([['warrior.dat', file(2, NEWER)]]));
  await refused(site);
});

test('新版本改过数据库的版本号：当作新版本，不当作打不开', async () => {
  const site = new Site({ 'warrior.dat': file(1) });
  site.server.openError = new DOMException('版本低了', 'VersionError');
  site.storage.items.set(BACKUP_KEY, backup([['warrior.dat', file(2)]]));
  await refused(site);
});

test.each([
  ['一样新', file(1, SAVE_FORMAT_VERSION)],
  ['更旧', file(1, 0)],
  ['没有版本号', '{"value":1}'],
  ['版本号不是整数', file(1, 'x')],
  ['内容坏了', `{"value":1,"${SAVE_FORMAT_KEY}":${NEWER}`],
])('版本号%s：照常打开', async (_name, text) => {
  const site = new Site({ 'warrior.dat': text });
  const { saves } = await site.open();
  expect(site.server.rows.get('warrior.dat')).toBe(text);
  saves.write('badges.dat', new Bundle());
  await saves.flush();
  expect(site.server.rows.has('badges.dat')).toBe(true);
});

test('另存的坏文件是新版本写的：游戏不读它，照常打开', async () => {
  const site = new Site({ 'warrior.dat.damaged-1': file(1, NEWER) });
  await site.open();
});

// 打开着的页面：别处（绕过了独占锁，或者数据库重建过）写进了内容。
function writeElsewhere(site: Site, format: number): void {
  site.server.rows.set('badges.dat', file(7, format));
  site.server.meta.set('writer', { session: 'other', seq: 1 });
}

async function writeRefused(site: Site, opener: SaveOpener, saves: SaveStorage): Promise<void> {
  const failures: (Error | null)[] = [];
  const unwritten: boolean[] = [];
  saves.failure.add({ onSignal: (error) => failures.push(error) });
  saves.unwritten.add({ onSignal: (value) => unwritten.push(value) });
  const before = site.contents();
  const bundle = new Bundle();
  bundle.put('value', 3);
  saves.write('badges.dat', bundle);
  saves.delete('warrior.dat');
  await expect(saves.flush()).rejects.toThrow(SaveNewerError);
  await settle();
  expect(failures.map((error) => error?.name)).toEqual(['SaveNewerError']);
  // 不能让浏览器在刷新以前问玩家。
  expect(unwritten.at(-1)).toBe(false);
  expect(site.locks.released).toBe(1);
  expect(site.contents()).toEqual(before);
  // 以后再写、再离开也一样。
  saves.write('bones.dat', bundle);
  await expect(saves.flush()).rejects.toThrow(SaveNewerError);
  opener.leave();
  await settle();
  expect(site.contents()).toEqual(before);
}

test('打开以后别处写进了新版本的文件：这一次和以后都不写', async () => {
  const site = new Site({ 'warrior.dat': file(1) });
  const { opener, saves } = await site.open();
  writeElsewhere(site, NEWER);
  await writeRefused(site, opener, saves);
});

test('打开以后别处写过、版本没变新：照常写', async () => {
  const site = new Site({ 'warrior.dat': file(1) });
  const { saves } = await site.open();
  writeElsewhere(site, SAVE_FORMAT_VERSION);
  saves.write('warrior.dat', new Bundle());
  await saves.flush();
  expect(site.server.rows.get('warrior.dat')).toBe(`{"${SAVE_FORMAT_KEY}":1}`);
});

test.each([true, false])(
  '连接断开（发了事件：%s）以后数据库里换成了新版本的内容：重新打开时不写，不留备份',
  async (notified) => {
    const site = new Site({ 'warrior.dat': file(1) });
    const { opener, saves } = await site.open();
    site.server.disconnect(notified);
    writeElsewhere(site, NEWER);
    await writeRefused(site, opener, saves);
  },
);

test('数据库被删掉、新版本重建过：重新打开时不写回内存里的旧内容', async () => {
  const site = new Site({ 'warrior.dat': file(1) });
  const { opener, saves } = await site.open();
  await site.server.deleteDatabase();
  site.server.exists = true;
  writeElsewhere(site, NEWER);
  await writeRefused(site, opener, saves);
});

test('重新打开时数据库版本号变大了：不写，不留备份', async () => {
  const site = new Site({ 'warrior.dat': file(1) });
  const { opener, saves } = await site.open();
  site.server.disconnect(true);
  site.server.openError = new DOMException('版本低了', 'VersionError');
  await writeRefused(site, opener, saves);
});

const UNKNOWN_SHAPES = [
  // 文件换了写法。
  JSON.stringify({
    stamp: { session: 'new', seq: 1 },
    base: null,
    full: true,
    files: { 'warrior.dat': file(2, NEWER) },
  }),
  JSON.stringify({ version: 2, entries: [] }),
  JSON.stringify([['warrior.dat', file(2, NEWER)]]),
  'null',
];

test.each(UNKNOWN_SHAPES)('备份是完整的 JSON、写法认不出：当作新版本，不删 %s', async (text) => {
  const site = new Site({ 'warrior.dat': file(1) });
  site.storage.items.set(BACKUP_KEY, text);
  await refused(site);
});

test('不完整的备份照旧删掉', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  const site = new Site({ 'warrior.dat': file(1) });
  site.storage.items.set(BACKUP_KEY, backup([['warrior.dat', file(2)]]).slice(0, -5));
  await site.open();
  expect(site.storage.length).toBe(0);
});

test('备份第一次读出错：不会并进没查过版本的备份', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  const site = new Site({ 'warrior.dat': file(1) });
  site.storage.items.set(BACKUP_KEY, backup([['warrior.dat', file(2, NEWER)]]));
  const getItem = site.storage.getItem.bind(site.storage);
  vi.spyOn(site.storage, 'getItem')
    .mockImplementationOnce(() => {
      throw new Error('读不了');
    })
    .mockImplementation(getItem);
  const before = site.contents();
  await site.open();
  expect(site.contents()).toEqual(before);
});

async function until(condition: () => boolean): Promise<void> {
  while (!condition()) {
    await new Promise((resolve) => {
      setTimeout(resolve, 0);
    });
  }
}

test.each([true, false])(
  '连接断过（发了事件：%s）、重新连上后还在检查时离开：离开时不写数据库',
  async (notified) => {
    const site = new Site({ 'warrior.dat': file(1) });
    const { opener, saves } = await site.open();
    site.server.disconnect(notified);
    writeElsewhere(site, NEWER);
    const rows = [...site.server.rows];
    const meta = [...site.server.meta];
    const before = site.server.transactions.length;
    saves.write('warrior.dat', new Bundle());
    await until(() => site.server.transactions.length > before);
    opener.leave();
    await settle();
    expect([[...site.server.rows], [...site.server.meta]]).toEqual([rows, meta]);
  },
);

test.each([
  [true, true],
  [false, false],
])('页面隐藏（%s）时写事务当场提交（%s）', async (hidden, atOnce) => {
  const site = new Site({ 'warrior.dat': file(1) });
  const { saves } = await site.open();
  site.hidden = hidden;
  const before = site.server.transactions.length;
  saves.write('warrior.dat', new Bundle());
  await until(() => site.server.transactions.length > before);
  expect(site.server.transactions.at(-1)?.committed).toBe(atOnce);
  await saves.flush();
});

test('页面隐藏但连接断过：照样先查', async () => {
  const site = new Site({ 'warrior.dat': file(1) });
  const { opener, saves } = await site.open();
  site.hidden = true;
  site.server.disconnect(true);
  writeElsewhere(site, NEWER);
  await writeRefused(site, opener, saves);
});
