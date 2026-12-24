import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ANCHORS } from './anchors';
import { MAKERS } from './makers';
import { ruleFiles } from './scan';

const LOGIC = new URL('../../logic/', import.meta.url);

// 造出这几种气体和火的规则文件。
function seeding(blob: string): string[] {
  const call = new RegExp(`Blob\\.seed\\([^;]*\\b${blob}\\)`);
  return ruleFiles().filter((file) => call.test(readFileSync(new URL(file, LOGIC), 'utf8')));
}

// 烧着的角色把脚下引燃，是火的蔓延，不算一种来源。
const NOT_LISTED = new Set(['actors/buffs/Burning.ts']);

const BLOBS = { fire: 'Fire', paralyticGas: 'ParalyticGas', confusionGas: 'ConfusionGas' };

describe('气体和火由什么造成', () => {
  it.each(Object.entries(BLOBS))('%s 的每一处来源都列了', (key, blob) => {
    const files = seeding(blob).filter((file) => !NOT_LISTED.has(file));
    expect(MAKERS[`levels:from.${key}`]).toHaveLength(files.length);
  });

  it('列出的条目都有自己的一节', () => {
    const ids = Object.values(MAKERS)
      .flat()
      .filter((maker) => typeof maker === 'string');
    const unknown = ids.filter((id) => ANCHORS[id] === undefined);
    expect(unknown).toEqual([]);
  });
});
