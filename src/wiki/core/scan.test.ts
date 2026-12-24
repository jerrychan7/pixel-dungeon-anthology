import { describe, expect, it } from 'vitest';
import { SCAN_TABLE } from './scan-table';
import {
  fieldsOf,
  findSites,
  ownerOf,
  ruleFiles,
  siteProblems,
  sitesFor,
  unownedFiles,
} from './scan';

const SOURCE = `
export class Rat extends Mob {
  constructor() {
    this.HT = 8;
  }
  grow(level: number): void {
    this.HT = level + Random.Int(3);
    const gas = Random.Int(3);
    Buff.affect<Poison>(this, Poison);
    new Charger(this).attachTo(this);
    this.enemy.damage(1, this);
    notify({ kind: 'damage' });
  }
}
`;

describe('findSites', () => {
  it('认出随机数、伤害、挂状态和造出来以后的赋值，按类和方法命名', () => {
    expect(findSites('a.ts', SOURCE)).toEqual([
      { key: 'Rat.grow: this.HT = level + Random.Int(3)', kind: 'value' },
      { key: 'Rat.grow: Random.Int(3)', kind: 'random' },
      { key: 'Rat.grow: Random.Int(3) #2', kind: 'random' },
      { key: 'Rat.grow: Buff.affect<Poison>(this, Poison)', kind: 'attach' },
      { key: 'Rat.grow: new Charger(this).attachTo(this)', kind: 'attach' },
      { key: 'Rat.grow: this.enemy.damage(1, this)', kind: 'damage' },
    ]);
  });
});

describe('扫描分工表', () => {
  it('有随机数、伤害或状态的规则文件都归到了某个分类', () => {
    expect(unownedFiles()).toEqual([]);
  });

  it('表里每一行都匹配到文件', () => {
    const files = ruleFiles();
    const dead = SCAN_TABLE.filter((row) => !files.some((file) => ownerOf(file) === row));
    expect(dead.map(([path]) => path)).toEqual([]);
  });

  it('父类归到设计里写的分类', () => {
    expect(ownerOf('actors/mobs/Mob.ts')?.[1]).toBe('monsters');
    expect(ownerOf('items/weapon/Weapon.ts')?.[1]).toBe('equipment');
    expect(ownerOf('items/wands/Wand.ts')?.[1]).toBe('wands-rings');
    expect(ownerOf('items/Item.ts')?.[1]).toBe('misc-items');
    expect(ownerOf('actors/Char.ts')?.[1]).toBe('effects');
    expect(ownerOf('actors/blobs/Fire.ts')?.[1]).toBe('levels');
  });

  it('关卡生成里的随机数不用逐处说明', () => {
    const keys = sitesFor('levels')['levels/RegularLevel.ts'] ?? [];
    expect(keys.filter((key) => key.includes('Random.'))).toEqual([]);
  });
});

describe('siteProblems', () => {
  const required = { 'a.ts': ['A.f: Random.Int(2)', 'A.g: x.damage(1)'] };
  const fields = fieldsOf({ rows: [{ damage: 1 }] });

  it('缺说明、字段不存在、没写原因、说明多余都报', () => {
    const problems = siteProblems(
      required,
      { 'a.ts': { 'A.f: Random.Int(2)': { read: 'speed' }, 'A.h: gone': { skip: 'x' } } },
      fields,
    );
    expect(problems).toHaveLength(3);
    expect(
      siteProblems(
        required,
        { 'a.ts': { 'A.f: Random.Int(2)': { skip: '' }, 'A.g: x.damage(1)': { read: 'damage' } } },
        fields,
      ),
    ).toEqual(['a.ts A.f: Random.Int(2)：skip 没写原因']);
  });
});
