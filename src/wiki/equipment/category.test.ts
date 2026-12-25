import { describe, expect, it } from 'vitest';
import { setLanguage } from '@shared/i18n';
import { anchorOf } from '../core/anchors';
import { contentsOf } from '../core/body';
import { createContext } from '../core/context';
import { textOfMarkup } from '../core/markup';
import { openScene } from '../core/scene';
import { TEST_ATLAS, testCategory } from '../core/testing';
import { collect } from './collect';
import { equipment } from '.';
import { MELEE_IDS, MISSILE_IDS } from './collect';
import { draft } from './draft';
import { render } from './render';

testCategory(equipment);

describe('句子里用文字写的数', () => {
  const data = collect();

  // 页面上写的是「三分之一」。
  it('职业护甲技能消耗当前生命的三分之一', () => {
    for (const armor of Object.values(data.classArmors)) {
      expect(armor.healthCost).toBeCloseTo(1 / 3);
    }
  });

  // 原版 ShopPainter：6、11、16 层的武器两种取一种，21 层三件取一件。
  it('商店随机卖的东西按候选件数算概率', () => {
    const choices = data.shops.map(({ depth, outOf }) => `${depth}:${outOf}`);
    expect(choices.toSorted((a, b) => a.localeCompare(b, 'en'))).toEqual(
      [
        '6:1',
        '6:2',
        '6:2',
        '11:1',
        '11:2',
        '11:2',
        '16:1',
        '16:2',
        '16:2',
        '21:3',
        '21:3',
        '21:3',
      ].toSorted((a, b) => a.localeCompare(b, 'en')),
    );
  });
});

// 一行里各格显示出来的文字。
const cellsOf = (row: string): string[] =>
  [...row.matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/g)].map((cell) =>
    textOfMarkup((cell[1] ?? '').replaceAll(/\s+/g, ' ')),
  );
const rowsOf = (html: string): string[] =>
  [...html.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((row) => row[1] ?? '');

describe('武器页的总表', () => {
  openScene();
  setLanguage('en');
  const data = collect();
  const ctx = createContext({
    language: 'en',
    page: 'weapons',
    shared: { drops: [], found: [], foundRuns: 0, buffSources: [] },
    category: 'equipment',
    drafts: new Map([['equipment', draft]]),
    atlas: TEST_ATLAS,
  });
  const html = String(render('weapons', data, ctx));
  const [top = ''] = /<details class="overview"[\s\S]*?<\/details>/.exec(html) ?? [];
  const row = (id: string): string[] =>
    cellsOf(rowsOf(top).find((one) => one.includes(`href="#${anchorOf(id).anchor}"`)) ?? '');
  const entry = (id: string): string[][] => {
    const from = html.indexOf(`<section id="${anchorOf(id).anchor}">`);
    return rowsOf(html.slice(from, html.indexOf('</section>', from))).map(cellsOf);
  };
  const fact = (id: string, label: string): string | undefined =>
    entry(id).find(([first]) => first === label)?.[1];
  const order = [...top.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);

  it('每件武器一行', () => {
    const ids = [...MELEE_IDS, ...MISSILE_IDS];
    expect(order.toSorted((a, b) => String(a).localeCompare(String(b), 'en'))).toEqual(
      ids.map((id) => anchorOf(id).anchor).toSorted((a, b) => a.localeCompare(b, 'en')),
    );
  });

  it.each(MELEE_IDS)('%s 的数和条目里的一样', (id) => {
    // 条目的等级表里 0 级那一行：等级、力量需求、伤害。
    const plain = entry(id).find(([level]) => level === '0');
    expect(row(id).slice(1)).toEqual([
      fact(id, 'Strength need'),
      plain?.[2],
      fact(id, 'Turns per attack'),
      fact(id, 'Accuracy'),
    ]);
  });

  it.each(MISSILE_IDS)('%s 的数和条目里的一样', (id) => {
    const damage =
      fact(id, 'Damage') ?? entry(id).find(([level]) => level === '0')?.[2] ?? 'missing';
    expect(row(id).slice(1, 4)).toEqual([
      fact(id, 'Strength need'),
      damage,
      fact(id, 'Turns per throw'),
    ]);
    // 条目「命中时」一行里指到的状态，和总表这一格的相同。
    const statuses = (source: string): string[] =>
      [...source.matchAll(/href="([^"]*effects[^"]*)"/g)].map((match) => match[1] ?? '');
    const from = html.indexOf(`<section id="${anchorOf(id).anchor}">`);
    const section = html.slice(from, html.indexOf('</section>', from));
    const hit = rowsOf(section).find((one) => cellsOf(one)[0] === 'On a hit') ?? '';
    const cell = rowsOf(top).find((one) => one.includes(`href="#${anchorOf(id).anchor}"`)) ?? '';
    expect(statuses(cell)).toEqual(statuses(hit));
  });

  it('页首目录里的每个锚点总表里都有，藏起目录不丢跳转', () => {
    const anchors = contentsOf(html).map((item) => item.anchor);
    expect(anchors.filter((name) => !order.includes(name))).toEqual([]);
  });

  it('各组按力量需求从低到高', () => {
    for (const body of top.split('<tbody>').slice(1)) {
      const strengths = rowsOf(body.split('</tbody>')[0] ?? '').map((one) =>
        Number(cellsOf(one)[1]),
      );
      expect(strengths).toEqual(strengths.toSorted((a, b) => a - b));
    }
  });
});
