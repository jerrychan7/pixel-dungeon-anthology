import { describe, expect, it } from 'vitest';
import { loadLock } from './refs/lock.ts';
import { matchesScope, parseSelection, reposOf, variantOf, VARIANT_IDS } from './variants.ts';

describe('变体与仓库', () => {
  it('每个锁定的仓库恰好归一个变体，原版有两个仓库，gdx 单列', () => {
    expect(reposOf('original')).toEqual(['original/pixel-dungeon', 'original/PD-classes']);
    expect(reposOf('gdx')).toEqual(['pixel-dungeon-gdx']);
    const repos = VARIANT_IDS.flatMap(reposOf);
    expect(repos.sort()).toEqual([...loadLock(process.cwd()).keys()].sort());
    for (const id of VARIANT_IDS) for (const key of reposOf(id)) expect(variantOf(key)).toBe(id);
    expect(variantOf('original/unknown')).toBeUndefined();
    expect(variantOf('sprouted')).toBeUndefined();
  });
});

describe('parseSelection', () => {
  it('只取共用选项，保留其他参数的顺序；范围支持包名', () => {
    expect(
      parseSelection(['--limit', '3', '--variant=espd', '--scope', 'actors.hero', '--json']),
    ).toEqual({
      all: false,
      variant: 'espd',
      scope: 'actors/hero',
      rest: ['--limit', '3', '--json'],
    });
    expect(parseSelection(['--all', '--scope=Hero.java'])).toMatchObject({
      all: true,
      scope: 'Hero.java',
      rest: [],
    });
    expect(parseSelection([])).toMatchObject({
      all: false,
      variant: undefined,
      scope: undefined,
      rest: [],
    });
  });

  it.each([
    '--variant',
    '--variant --json',
    '--variant=',
    '--variant other',
    '--variant constructor',
    '--all --variant original',
    '--variant espd --all',
    '--all --all',
    '--all=true',
    '--variant espd --variant espd',
    '--scope A.java --scope=B.java',
    '--scope',
    '--scope --all',
    '--scope=',
    '--scope ../src',
    '--scope /',
    '--scope .',
    '--scope a..b',
    '--scope a//b',
    '--scope *.java',
    '--scope X.java#f',
  ])('拒绝 %s', (args) => {
    expect(() => parseSelection(args.split(' '))).toThrow(/--variant|--scope|--all/);
  });
});

describe('matchesScope', () => {
  const repo = 'original/pixel-dungeon';
  const file = 'src/com/watabou/pixeldungeon/actors/hero/Hero.java';
  it.each([
    undefined,
    'Hero.java',
    'actors',
    'actors/hero/',
    'actors.hero',
    'actors.hero.Hero.java',
    file,
    `${repo}/${file}`,
    `/pd.ignore/${repo}/${file}`,
    'actors\\hero\\Hero.java',
  ])('匹配连续完整的路径段：%s', (scope) => {
    expect(matchesScope(repo, file, scope)).toBe(true);
  });
  it.each([
    'ero.java',
    'hero.java',
    'actor',
    'actors/Hero.java',
    'espd/src',
    'original/PD-classes',
  ])('不匹配 %s', (scope) => {
    expect(matchesScope(repo, file, scope)).toBe(false);
  });
});
