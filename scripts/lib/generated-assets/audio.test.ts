import { readFileSync } from 'node:fs';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { Assets } from '../../../src/content/Assets.ts';
import { hashedPaths } from '../../generated-assets.plugin.ts';
import { PACK_ORDER, readSoundPack, SOUND_PACK } from '../../../src/shared/sound-pack.ts';
import { looseSounds, soundPack } from './audio.ts';
import { ORIGINAL_ASSETS } from './original.ts';

test('46 个短声音拼成一个包，每一段和源文件逐字节相同', async () => {
  const outputs = await soundPack().generate();

  expect([...outputs.keys()]).toEqual([`original-assets/${SOUND_PACK}`]);
  const pack = outputs.get(`original-assets/${SOUND_PACK}`) ?? Buffer.alloc(0);
  const names: string[] = [];
  await readSoundPack(new Blob([Uint8Array.from(pack)]).stream(), (name, content) => {
    names.push(name);
    const source = readFileSync(join(ORIGINAL_ASSETS, name));
    expect(Buffer.from(content).equals(source), name).toBe(true);
  });
  expect(names).toHaveLength(46);
  expect(names.slice(0, PACK_ORDER.length)).toEqual(PACK_ORDER);
  await expect(soundPack().generate()).resolves.toEqual(outputs);
});

test('PACK_ORDER 里有目录里没有的文件时生成器抛错', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'sounds-'));
  await writeFile(join(directory, 'snd_step.mp3'), 'x');
  await expect(soundPack(directory).generate()).rejects.toThrow(/PACK_ORDER.*snd_click\.mp3/);
  await rm(directory, { recursive: true });
});

test('只有三首曲子单独复制', async () => {
  const outputs = await looseSounds().generate();

  expect([...outputs.keys()].toSorted()).toEqual(
    [Assets.TUNE, Assets.HAPPY, Assets.THEME].map((name) => `original-assets/${name}`).toSorted(),
  );
});

test('声音包和三首曲子的网址带内容哈希', () => {
  const paths = Object.keys(hashedPaths([soundPack(), looseSounds()]));
  expect(paths.toSorted()).toEqual(
    [SOUND_PACK, Assets.TUNE, Assets.HAPPY, Assets.THEME]
      .map((name) => `original-assets/${name}`)
      .toSorted(),
  );
});

test('页面内嵌的点击声很小', () => {
  expect(readFileSync(join(ORIGINAL_ASSETS, Assets.SND_CLICK)).length).toBeLessThan(1000);
});
