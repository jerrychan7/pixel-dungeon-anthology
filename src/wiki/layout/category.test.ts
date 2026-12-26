import { SPOILER_CALL } from './head-script';
import { beforeAll, describe, expect, it } from 'vitest';
import { buildLanguages } from '../../../scripts/lib/i18n/bundle';
import type { Messages } from '@shared/i18n';
import { LANGUAGE_CODES } from '@shared/languages';
import { defineCategory } from '../core/category';
import { TOPIC_WORDS } from '../core/aliases';
import { generateSite, type Site } from '../core/site';
import { storedCollect, TEST_ATLAS, testCategory } from '../core/testing';
import { elementsOf } from '../core/body';
import { textOfMarkup } from '../core/markup';
import { PAGES } from '../core/pages';
import { layout } from '.';
import { headingFont } from './fonts';
import { LOOKS } from './looks';
import { fold, type SearchEntry, searcher } from './search';
import { frameLooseText, keepUnits, trimIsolates } from './shell';
import { assembledPage } from './shell-file';

testCategory(layout);

describe('从左往右的语言里省掉多余的 <bdi> 和 dir', () => {
  it('单元格里只有一个纯数字时整个标签删掉', () => {
    for (const number of ['3', '80%', '+1', '-2', '−2', '×3', '1.5']) {
      expect(trimIsolates(`<td class="wide"><bdi dir="ltr">${number}</bdi></td>`)).toBe(
        `<td class="wide">${number}</td>`,
      );
    }
    expect(trimIsolates('<th><bdi dir="ltr">3</bdi></th>')).toBe('<th>3</th>');
  });

  it('别的地方只删 dir：能断行的内容、单元格里还有别的东西、单元格外面', () => {
    for (const [from, to] of [
      ['<td><bdi dir="ltr">10–20</bdi></td>', '<td><bdi>10–20</bdi></td>'],
      ['<td><bdi dir="ltr">3</bdi> 层</td>', '<td><bdi>3</bdi> 层</td>'],
      ['<p><bdi dir="ltr">3</bdi></p>', '<p><bdi>3</bdi></p>'],
      ['<td><bdi dir="ltr" class="wraps">3</bdi></td>', '<td><bdi class="wraps">3</bdi></td>'],
      ['<bdi dir="auto">a</bdi>', '<bdi dir="auto">a</bdi>'],
    ] as const) {
      expect(trimIsolates(from)).toBe(to);
    }
  });
});

describe('按名字搜索', () => {
  const find = searcher([
    ['Ring of Haste', 'Ring of Haste', 'a'],
    ['Pierścień łaski', 'War Hammer', 'b'],
    ['Kılıç', 'Sword', 'c'],
    ['治疗药水', 'Potion of Healing', 'd'],
    ['סם ריפוי', 'Potion of Frost', 'e'],
    ['جُرعة الشِّفاء', 'Potion of Might', 'f'],
    ['Đũa phép', 'Wand', 'g'],
    ['ポーション', 'Potion of Purity', 'h'],
  ]);
  const urls = (query: string): string[] => find(query).map((entry: SearchEntry) => entry[2]);

  it('不分变音符号和 ı、ł、đ 这类字母', () => {
    expect(urls('pierscien laski')).toEqual(['b']);
    expect(urls('KILIC')).toEqual(['c']);
    expect(urls('dua phep')).toEqual(['g']);
    expect(urls('جرعه الشفاء')).toEqual(['f']);
    expect(urls('الشفاو')).toEqual([]);
  });

  it('没有空格的语言按一段字找；片假名按平假名比，浊点不忽略', () => {
    expect(urls('药水')).toEqual(['d']);
    expect(urls('ぽーしょん')).toEqual(['h']);
    expect(urls('ほーしょん')).toEqual([]);
    expect(fold('Ａｂ’ｓ-Ｃ')).toBe('abs c');
  });

  it('英文名也能找，几个词可以换次序、可以连着写；名字对上的排在只有英文名对上的前面', () => {
    expect(urls('warhammer')).toEqual(['b']);
    expect(urls('healing potion')).toEqual(['d']);
    expect(urls('ha')).toEqual(['a', 'b']);
    expect(urls(' - ')).toEqual([]);
  });

  it('名字完全相同的排在只是开头相同的前面', () => {
    const swords = searcher([
      ['Miecz długi', 'Longsword', 'long'],
      ['Miecz', 'Sword', 'plain'],
    ]);
    expect(swords('miecz').map((entry) => entry[2])).toEqual(['plain', 'long']);
  });

  it('德语变音字母写成 ae、oe、ue 也能找；看不见的方向符号不算', () => {
    const german = searcher([
      ['Rüstung', 'Armor', 'armor'],
      ['سيف', 'Sword', 'sword'],
    ]);
    expect(german('ruestung')).toHaveLength(1);
    expect(german('rustung')).toHaveLength(1);
    expect(german('\u200Fسيف')).toHaveLength(1);
  });
});

// 生成整站慢，下面几组检查共用一次。只生成要看的几种语言。
describe('生成出的整站', () => {
  let built: Site | null = null;
  const site = (): Site => {
    if (built === null) {
      throw new Error('整站还没生成。');
    }
    return built;
  };

  /** 读者看到的页面：页首和页面列表从共用文件插进来。 */
  const shown = (path: string): string => {
    const found = site().pages.find((one) => one.path === path);
    return found === undefined
      ? ''
      : assembledPage(path, found.html, (file) => site().files.get(file));
  };

  // 放在这一组里：layout 的 data.txt 要等上面的快照检查第一次写出来。中文的名字要有打包出的词条
  // 才是中文。
  beforeAll(async () => {
    const languages = await buildLanguages(process.cwd());
    const json = languages.find(({ code }) => code === 'zh-Hans')?.json ?? '{}';
    // 打包出的词条就是 Messages 写成的 JSON。
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    const messages = JSON.parse(json) as Messages;
    built = generateSite({
      languages: [{ code: 'en' }, { code: 'zh-Hans', messages }, { code: 'he' }, { code: 'ar' }],
      siteUrl: 'https://example.test/sub/',
      atlas: TEST_ATLAS,
      collect: storedCollect,
    });
  }, 300_000);

  describe('页面外壳', () => {
    const page = (path: string): string => shown(path);

    it('每一页都有回网站首页的链接，搜索框没有脚本时不显示', () => {
      for (const { path, html } of site().pages) {
        const root = '../'.repeat(path.split('/').length - 1);
        expect(html).toContain(`href="${root}"`);
      }
      expect(page('wiki/original/potions/index.html')).toMatch(/<search\s+hidden/);
    });

    it('从右往左的语言在根元素上写方向，目录页列出各语言版本', () => {
      expect(page('wiki/original/he/potions/index.html')).toContain('<html lang="he" dir="rtl" ');
      // 从右往左的语言保留 dir="ltr"，别的语言一处也没有。
      expect(page('wiki/original/he/potions/index.html')).toContain('<bdi dir="ltr"');
      expect(page('wiki/original/zh-Hans/potions/index.html')).not.toContain('<bdi dir="ltr"');
      for (const code of ['en', 'zh-Hans', 'he']) {
        expect(page('wiki/ar/index.html')).toContain(`hreflang="${code}" data-language`);
      }
    });

    it('数和后面的单位之间不换行', () => {
      const { pages } = generateSite({
        languages: [{ code: 'en' }],
        siteUrl: 'https://example.test/',
        atlas: TEST_ATLAS,
        categories: ['example'],
        collect: storedCollect,
      });
      const example = pages.find((one) => one.path.includes('/example/'))?.html ?? '';
      // 示例页有一句「Blocks 0 to 1 damage per hit」，两个数后面各跟一个词。
      expect(example).toContain('Blocks 0&nbsp;to 1&nbsp;damage');
    });

    it('标签名以数字结尾时，标签里的空格不动', () => {
      const body = '<h2 id="a" title="b">1 turn</h2>';
      expect(keepUnits(body)).toBe('<h2 id="a" title="b">1&nbsp;turn</h2>');
    });

    it('页首目录列出条目和小标题，超过 12 项的文字目录先收起来', () => {
      const combat = page('wiki/original/mechanics/combat/index.html');
      expect(combat).toContain('<li><a href="#attack-order">');
      // 分组的目录二级、三级都写着，夜读的宽屏靠它缩进。
      const heroes = page('wiki/original/heroes/index.html');
      expect(heroes).toContain('<li data-level="2">');
      expect(heroes).toContain('<li data-level="3">');
      expect(combat).toContain('<details open>');
      const weapons = page('wiki/original/weapons/index.html');
      expect(weapons).not.toContain('<details open>');
    });

    it('条目之外的内容各自包一层，条目本身和没有条目的页面不动', () => {
      const section = '<section id="a"><section></section></section>';
      expect(frameLooseText(`<p>x</p>${section} <table></table>`)).toBe(
        `<div class="frame"><p>x</p></div>${section}<div class="frame"> <table></table></div>`,
      );
      expect(frameLooseText('<p>x</p>')).toBe('<p>x</p>');
    });

    it('标题字体每种语言一个，希伯来语 9 像素，阿拉伯语 10 像素', () => {
      expect([headingFont('en').size, headingFont('ja').size]).toEqual([12, 12]);
      expect([headingFont('he').size, headingFont('ar').size]).toEqual([9, 10]);
      const css = site().files.get('assets/wiki-style.css') ?? '';
      for (const code of LANGUAGE_CODES) {
        expect(css).toContain(`url(../fonts/${headingFont(code).name}.woff2)`);
      }
    });
  });

  // 在浏览器里能不能看到内容由 scripts/wiki/spoiler.test.ts 查，这里只查生成出的 HTML。
  describe('含剧透的页面', () => {
    const page = (path: string): string => shown(`wiki/original/${path}index.html`);

    it('提示、脚本、内容按这个次序写，目录和正文都在内容里，标题在外面', () => {
      const html = page('zh-Hans/bosses/');
      const order = [
        '<h1>首领</h1>',
        'class="spoiler-notice',
        `<script>${SPOILER_CALL}</script>`,
        'class="spoiler-content" data-nosnippet',
        'class="contents pack"',
        'id="goo"',
      ].map((part) => html.indexOf(part));
      expect(order).not.toContain(-1);
      expect(order).toEqual(order.toSorted((a, b) => a - b));
      expect(html).toContain('.spoiler-content { display: none; }');
      expect(html).toMatch(/<meta name="description" content="[^"]*本页含剧透/);
    });

    it('声明了不属于本分类的页面时抛错', () => {
      expect(() =>
        defineCategory({
          name: 'layout',
          pages: [''],
          implemented: false,
          draft: {},
          sites: {},
          spoilers: { bosses: 'spoiler' },
          collect: () => null,
          render: () => '',
        }),
      ).toThrow('不属于它的页面');
    });

    it('各语言记在同一个名字下，别的页面没有提示', () => {
      const key = 'data-key="pixel-dungeon-anthology:original:wiki-spoiler:bosses"';
      for (const path of ['bosses/', 'zh-Hans/bosses/', 'ar/bosses/']) {
        expect(page(path)).toContain(key);
      }
      expect(page('characters/')).not.toContain('spoiler-content');
    });

    it('页面列表和 wiki 首页的链接上写明剧透', () => {
      const marked = (path: string) =>
        elementsOf(page(path), 'a').filter(({ inside }) => inside.includes('class="spoiler-tag">'));
      const bosses = (path: string) =>
        marked(path).filter(({ tag }) => {
          const href = /href="([^"]*)"/.exec(tag)?.[1] ?? '';
          const target = new URL(href, `http://x/wiki/original/${path}`).pathname;
          return target === '/wiki/original/zh-Hans/bosses/';
        });
      // 首页有页面列表和格子，别的页只有页面列表。
      expect(bosses('zh-Hans/')).toHaveLength(2);
      expect(bosses('zh-Hans/potions/')).toHaveLength(1);
      // 首领、徽章、挑战和打法里的首领、区域共五页，每页两处。
      expect(marked('zh-Hans/')).toHaveLength(10);
    });

    it('页面列表和首页的格子里，含剧透的页面一律画锁着的门，别的页面各有自己的图', () => {
      const icons = elementsOf(page('zh-Hans/'), 'a', 'li').filter(
        ({ inside }) => /class="(mini|icon)"/.test(inside) && !inside.includes('<li'),
      );
      const doors = new Set<string>();
      for (const { inside } of icons) {
        const picture = /<span class="sprite ([^"]*)"/.exec(inside)?.[1];
        expect(picture, textOfMarkup(inside)).toBeDefined();
        if (inside.includes('class="spoiler-tag"')) {
          doors.add(picture ?? '');
        }
      }
      // 列表里是一倍，格子里是两倍，各是同一扇门。
      expect([...doors].toSorted((a, b) => a.localeCompare(b))).toEqual([
        'terrain-sewers-locked-door',
        'terrain-sewers-locked-door x1',
      ]);
    });

    it('页首画面里先只有一扇门，首领放在要选了才显示的一层里', () => {
      const cast = (path: string) => {
        const html = page(path);
        const from = html.indexOf('<div class="cast"');
        const inside = html.slice(from, html.indexOf('</div>', from));
        return [...inside.matchAll(/class="sprite ([a-z0-9-]+)/g)].map((match) => match[1]);
      };
      expect(page('zh-Hans/bosses/')).toMatch(
        /<div class="cast"[^>]*><span class="sprite terrain-sewers-locked-door x3"><\/span><span class="cast-spoiler" data-nosnippet[^>]*><a href="#goo"/,
      );
      expect(cast('zh-Hans/monsters/').slice(0, 2)).toEqual(['mob-rat', 'mob-albino']);
      expect(cast('zh-Hans/potions/')).toEqual(['hero-warrior', 'item-potion-crimson']);
    });
  });

  // 在浏览器里换外观由 scripts/wiki/looks.test.ts 查，颜色由 style/style.test.ts 查。
  describe('三种外观', () => {
    const page = (path: string): string => shown(`${path}index.html`);

    it('每一页都写着默认的外观，换外观的脚本在样式表前面', () => {
      for (const { path, html } of site().pages) {
        expect(html, path).toMatch(/^<!doctype html>\n<html [^>]*data-look="dungeon"/);
        expect(html, path).toContain('<meta name="theme-color" content="#0b0c0f">');
        // 外部的普通脚本，不带 defer、async、type：第一次画页面以前运行完。
        expect(html, path).toMatch(/<script src="[./]*assets\/wiki-head\.js" data-key=/);
        const [script, style] = [
          'data-key="pixel-dungeon-anthology:wiki-look"',
          '"stylesheet"',
        ].map((part) => html.indexOf(part));
        expect(script, path).toBeGreaterThan(0);
        expect(script, path).toBeLessThan(style ?? 0);
      }
    });

    it('一栏三个选项，默认的那个选中；样式表里每种都有自己的一段', () => {
      const inputs = elementsOf(page('wiki/original/zh-Hans/potions/'), 'label')
        .map(({ inside }) => inside)
        .filter((inside) => inside.includes('name="look"'));
      expect(inputs.map((one) => /value="([^"]*)"/.exec(one)?.[1])).toEqual(
        LOOKS.map(({ name }) => name),
      );
      expect(inputs.map((one) => one.includes(' checked'))).toEqual([true, false, false]);
      const css = site().files.get('assets/wiki-style.css') ?? '';
      for (const { name } of LOOKS) {
        expect(css).toContain(`[data-look='${name}'] {`);
        expect(css).toContain(`.thumb.${name} {`);
      }
    });

    it('页面列表只有一份，每一页都在里面，按首页的分组排', () => {
      const html = page('wiki/original/zh-Hans/tactics/start/');
      const lists = elementsOf(html, 'nav').filter(({ tag }) => tag.includes('class="side"'));
      expect(lists).toHaveLength(1);
      const listed = elementsOf(lists[0]?.inside ?? '', 'a');
      expect(listed).toHaveLength(
        Object.keys(PAGES).filter((one) => !/^$|example/.test(one)).length,
      );
      // 组名写过一次，后面的「打法：」只给读屏器和搜索结果。
      expect(textOfMarkup(listed.at(-4)?.inside ?? '')).toBe('打法：开头几层');
      expect(listed.at(-4)?.inside).toContain('<span class="hidden-text">打法：</span>');
    });

    it('目录里的条目带着自己的图，有总表的页面不放', () => {
      const contents = (path: string) =>
        elementsOf(page(path), 'nav').find(({ tag }) => tag.includes('class="contents'))?.inside;
      expect(contents('wiki/original/bosses/')?.match(/class="slot"/g)).toHaveLength(9);
      expect(contents('wiki/original/weapons/')).not.toContain('class="slot"');
      expect(contents('wiki/original/tactics/start/')).not.toContain('class="slot"');
    });
  });

  describe('整站搜索', () => {
    const entries = (language: 'en' | 'zh-Hans'): SearchEntry[] => {
      const text = site().files.get(`assets/wiki-search-${language}.json`) ?? '[]';
      // 这个文件是 searchData 按 SearchEntry[] 写出的。
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion
      return JSON.parse(text) as SearchEntry[];
    };

    it('徽章的名字就是获得条件，不进搜索数据；分组的小标题和挑战的名字照常能搜到', () => {
      const urls = entries('zh-Hans').map((entry) => entry[2]);
      const badges = urls.filter((url) => url.includes('badges/#'));
      expect(badges.some((url) => url.endsWith('#fighting'))).toBe(true);
      expect(
        badges.filter((url) => /#(piranhas|level-reached-1|death-from-fire)$/.test(url)),
      ).toEqual([]);
      expect(urls.some((url) => url.endsWith('challenges/#no-food'))).toBe(true);
    });

    it('登记了词的小节都在页面上', () => {
      const urls = new Set(entries('zh-Hans').map((entry) => entry[2].replace(/^zh-Hans\//, '')));
      const missing = Object.keys(TOPIC_WORDS).filter((target) => {
        const [page = '', anchor = ''] = target.split('#');
        return !urls.has(`${page}/#${anchor}`);
      });
      expect(missing).toEqual([]);
    });

    it.each([
      ['狂战士', 'heroes/#berserker'],
      ['角斗士', 'heroes/#gladiator'],
      ['术士', 'heroes/#warlock'],
      ['战斗法师', 'heroes/#battlemage'],
      ['刺客', 'heroes/#assassin'],
      ['疾行者', 'heroes/#freerunner'],
      ['狙击手', 'heroes/#sniper'],
      ['守望者', 'heroes/#warden'],
      ['复活', 'other-items/#ankh'],
      ['resurrect', 'other-items/#ankh'],
      ['解除诅咒', 'mechanics/identification/#cursed'],
      ['解除诅咒', 'scrolls/#scroll-of-remove-curse'],
      ['暗门', 'mechanics/levelling/#noticing'],
      ['遗骸', 'mechanics/identification/#cursed'],
      // 译名改成游戏里的叫法以后，旧叫法仍然找得到。
      ['强化', 'mechanics/levelling/#upgrading'],
      ['强化卷轴', 'scrolls/#scroll-of-upgrade'],
      ['箱子怪', 'monsters/#mimic'],
      ['献祭之火', 'rooms/#altar'],
      ['监狱', 'floors/#prison'],
      ['任务', 'characters/#ghost'],
      ['祭坛', 'rooms/#altar'],
      ['城市', 'floors/#city'],
      ['矿洞', 'floors/#caves'],
      ['夜晚', 'floors/#new-monsters'],
      ['夜里', 'floors/#new-monsters'],
      ['刷怪', 'floors/#new-monsters'],
      ['SoU', 'scrolls/#scroll-of-upgrade'],
      ['PoS', 'potions/#potion-of-strength'],
      ['SoMM', 'scrolls/#scroll-of-magic-mapping'],
      ['SoT', 'scrolls/#scroll-of-teleportation'],
      ['SoT', 'scrolls/#scroll-of-terror'],
    ])('中文页搜“%s”找得到 %s', (query, target) => {
      const urls = searcher(entries('zh-Hans'))(query).map((entry) => entry[2]);
      expect(urls.some((url) => url.endsWith(target))).toBe(true);
    });

    it.each([
      ['berserker', 'heroes/#berserker'],
      ['warden', 'heroes/#warden'],
      ['resurrect', 'other-items/#ankh'],
      ['uncurse', 'scrolls/#scroll-of-remove-curse'],
      ['secret door', 'mechanics/levelling/#noticing'],
      ['remains', 'mechanics/identification/#cursed'],
      ['prison', 'floors/#prison'],
      ['night', 'floors/#new-monsters'],
      ['respawn', 'floors/#new-monsters'],
      ['SoU', 'scrolls/#scroll-of-upgrade'],
      ['PoH', 'potions/#potion-of-healing'],
      ['PoP', 'potions/#potion-of-purity'],
      ['PoP', 'potions/#potion-of-paralytic-gas'],
      ['RoH', 'rings/#ring-of-haste'],
      ['RoH', 'rings/#ring-of-herbalism'],
      ['WoF', 'wands/#wand-of-firebolt'],
      ['WoF', 'wands/#wand-of-flock'],
    ])('英文页搜“%s”找得到 %s', (query, target) => {
      const urls = searcher(entries('en'))(query).map((entry) => entry[2]);
      expect(urls.some((url) => url.endsWith(target))).toBe(true);
    });

    it('搜“陷阱”时陷阱的总标题排最前', () => {
      expect(searcher(entries('zh-Hans'))('陷阱')[0]?.[2]).toMatch(/floors\/#traps$/);
    });

    it.each([
      ['指南针', 'interface/screen/#compass'],
      ['继续', 'interface/screen/#resume'],
      ['等待', 'interface/screen/#wait'],
      ['头像', 'interface/screen/#hero'],
      ['层数', 'interface/screen/#depth'],
      ['经验条', 'interface/screen/#experience'],
      ['捡东西', 'interface/screen/#pickup'],
      ['敌人', 'interface/screen/#enemies'],
      ['问号', 'interface/screen/#examine'],
      ['放大镜', 'interface/screen/#search'],
      ['时钟', 'interface/screen/#wait'],
      ['睡着', 'interface/screen/#asleep'],
      ['骷髅', 'interface/screen/#enemies'],
      ['搜索', 'interface/screen/#search'],
      ['小箭头', 'interface/screen/#compass'],
      ['蓝色按钮', 'interface/screen/#pickup'],
      ['重开', 'interface/screen/#banners'],
      ['亮度', 'interface/windows/#settings'],
      ['语言', 'interface/windows/#settings'],
      ['存档', 'interface/windows/#game-menu'],
      ['滚轮', 'interface/controls/#not-available'],
      ['走路', 'interface/controls/#tap'],
      ['没鉴定', 'interface/windows/#item-slot'],
      ['怎么玩', 'interface/controls/#tap'],
    ])('界面的东西：搜“%s”找得到 %s', (query, target) => {
      const urls = searcher(entries('zh-Hans'))(query).map((entry) => entry[2]);
      expect(urls.some((url) => url.endsWith(target))).toBe(true);
    });

    it.each([
      ['英雄', 'heroes/'],
      ['徽章', 'badges/'],
    ])('搜“%s”时同名的页面排最前', (query, target) => {
      expect(searcher(entries('zh-Hans'))(query)[0]?.[2]).toBe(target);
    });

    // 审核时提的十个问题，各用读者会打的词找，前几条里要有讲它的地方。
    it.each([
      ['萨满', 'monsters/#shaman'],
      ['长按', 'interface/controls/#gestures'],
      ['感叹号', 'interface/screen/#marks'],
      ['小地图', 'interface/controls/#not-available'],
      ['没认出的卷轴', 'mechanics/identification/#scrolls'],
      ['商店', 'rooms/#shop'],
      ['附魔', 'mechanics/levelling/#enchantment-loss'],
      ['解毒', 'effects/#poison'],
      ['淤泥', 'effects/#ooze'],
      ['饿', 'mechanics/hunger/#food'],
      ['诅咒', 'mechanics/levelling/#curses'],
      ['泉', 'rooms/#well-health'],
      ['隐身', 'effects/#invisibility'],
      ['火焰陷阱', 'floors/#trap-fire'],
      ['陷阱', 'floors/#traps'],
      ['治疗药水', 'potions/#potion-of-healing'],
      ['隐身药水', 'potions/#potion-of-invisibility'],
      ['尤格', 'bosses/#yog'],
      ['炼金', 'food/#alchemy-pot'],
    ])('搜“%s”', (query, target) => {
      const found = searcher(entries('zh-Hans'))(query)
        .slice(0, 3)
        .map((entry) => entry[2]);
      expect(found.some((url) => url.endsWith(target))).toBe(true);
    });
  });
});
