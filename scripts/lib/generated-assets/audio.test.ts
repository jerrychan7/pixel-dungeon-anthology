import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { Assets } from '../../../src/content/Assets.ts';
import { readSoundPack, SOUND_PACK } from '../../../src/shared/sound-pack.ts';
import { looseSounds, soundPack } from './audio.ts';
import { ORIGINAL_ASSETS } from './original.ts';

test('46 个短声音拼成一个包，每一段和源文件逐字节相同', async () => {
  const outputs = await soundPack().generate();

  expect([...outputs.keys()]).toEqual([`original-assets/${SOUND_PACK}`]);
  const pack = outputs.get(`original-assets/${SOUND_PACK}`) ?? Buffer.alloc(0);
  const entries = readSoundPack(Uint8Array.from(pack).buffer);
  expect(entries.size).toBe(46);
  for (const [name, [start, length]] of entries) {
    const source = readFileSync(join(ORIGINAL_ASSETS, name));
    expect(pack.subarray(start, start + length).equals(source), name).toBe(true);
  }
  await expect(soundPack().generate()).resolves.toEqual(outputs);
});

test('只有三首曲子单独复制', async () => {
  const outputs = await looseSounds().generate();

  expect([...outputs.keys()].toSorted()).toEqual(
    [Assets.TUNE, Assets.HAPPY, Assets.THEME].map((name) => `original-assets/${name}`).toSorted(),
  );
});

test('页面内嵌的点击声很小', () => {
  expect(readFileSync(join(ORIGINAL_ASSETS, Assets.SND_CLICK)).length).toBeLessThan(1000);
});
