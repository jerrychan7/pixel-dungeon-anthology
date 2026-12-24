import { beforeAll, describe, expect, it } from 'vitest';
import { type Messages, setLanguage } from '@shared/i18n';
import { enchantmentChances } from '@content/enchantments';
import { glyphChances } from '@content/glyphs';
import { RoomType } from '@logic/levels/RoomType';
import { storedClasses } from '@logic/register-all';
import { buildLanguages } from '../../../scripts/lib/i18n/bundle';
import { ANCHORS, SAME_AS, UNLISTED } from './anchors';
import { anchorOf } from './context';
import { titleOf } from './game';
import { PAGES } from './pages';
import { LANGUAGE_CODES } from '@shared/languages';
import { openScene } from './scene';
import { DEPTHS } from './measure';

const NOT_SPECIAL = ['NULL', 'STANDARD', 'ENTRANCE', 'EXIT', 'BOSS_EXIT', 'TUNNEL', 'PASSAGE'];

const everything = (): string[] => [
  ...storedClasses().map(({ id }) => id),
  ...enchantmentChances.map(({ id }) => id),
  ...glyphChances.map(({ id }) => id),
  ...RoomType.values.filter((type) => !NOT_SPECIAL.includes(type)).map((type) => `rooms.${type}`),
  ...DEPTHS.map((depth) => `floors.${depth}`),
];

const unlisted = (id: string): boolean =>
  Object.keys(UNLISTED).some((key) => (key.endsWith('.') ? id.startsWith(key) : id === key));

describe('锚点表', () => {
  it('类表、附魔、刻印、房间和楼层的每一项都有条目，或者写明为什么不列', () => {
    const missing = everything().filter(
      (id) => ANCHORS[id] === undefined && SAME_AS[id] === undefined && !unlisted(id),
    );
    expect(missing).toEqual([]);
  });

  it('表里没有不存在的编号', () => {
    const known = new Set(everything());
    const listed = [...Object.keys(ANCHORS), ...Object.keys(SAME_AS), ...Object.values(SAME_AS)];
    expect(listed.filter((id) => !known.has(id))).toEqual([]);
  });

  it('同一页里锚点不重复，页面名都在页面表里', () => {
    const seen = new Set<string>();
    for (const [page, anchor] of Object.values(ANCHORS)) {
      expect(Object.hasOwn(PAGES, page)).toBe(true);
      expect(anchor).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(seen.has(`${page}#${anchor}`)).toBe(false);
      seen.add(`${page}#${anchor}`);
    }
  });

  it('各页的条目数和设计里的一样', () => {
    const counts: Record<string, number> = {};
    for (const [page] of Object.values(ANCHORS)) {
      counts[page] = (counts[page] ?? 0) + 1;
    }
    expect(counts).toEqual({
      weapons: 18,
      armor: 9,
      potions: 12,
      scrolls: 13,
      wands: 13,
      rings: 12,
      food: 14,
      'other-items': 26,
      monsters: 28,
      bosses: 9,
      characters: 8,
      effects: 32,
      enchantments: 22,
      floors: 26,
      rooms: 18,
    });
  });

  it('指到没有条目的编号时抛错', () => {
    expect(() => anchorOf('items.Heap')).toThrow('items.Heap');
    expect(anchorOf('actors.mobs.npcs.ImpShopkeeper')).toEqual(anchorOf('actors.mobs.npcs.Imp'));
  });
});

function isMessages(value: unknown): value is Messages {
  return typeof value === 'object' && value !== null;
}

describe('名字', () => {
  let chinese: Messages = {};
  let built: Awaited<ReturnType<typeof buildLanguages>> = [];
  // 打包全部词条在机器忙时要半分钟以上，只打一次。
  beforeAll(async () => {
    built = await buildLanguages(process.cwd());
    const value: unknown = JSON.parse(built.find(({ code }) => code === 'zh-Hans')?.json ?? '{}');
    if (!isMessages(value)) {
      throw new TypeError('词条不是对象。');
    }
    chinese = value;
  }, 300_000);

  it('26 种语言的延迟伤害标题都不带括号', () => {
    const titles = LANGUAGE_CODES.map((code) => {
      const value: unknown = JSON.parse(built.find((one) => one.code === code)?.json ?? '{}');
      openScene();
      setLanguage(code, isMessages(value) ? value : {});
      return titleOf('items.armor.glyphs.Viscosity.DeferedDamage', code);
    });
    setLanguage('en');
    expect(titles.filter((title) => title === '' || /[()（）{}]/.test(title))).toEqual([]);
    expect(titles[LANGUAGE_CODES.indexOf('en')]).toBe('Defered damage');
    expect(titles[LANGUAGE_CODES.indexOf('zh-Hans')]).toBe('延缓伤害');
  });

  it.each(['en', 'zh-Hans'] as const)('%s 下每个条目都取得到名字，不带没填的占位符', (language) => {
    openScene();
    setLanguage(language, language === 'en' ? {} : chinese);
    const bad = Object.keys(ANCHORS).filter((id) => {
      const name = titleOf(id, language);
      return name.trim() === '' || /[{}]|smth/.test(name);
    });
    setLanguage('en');
    expect(bad).toEqual([]);
  });
});
