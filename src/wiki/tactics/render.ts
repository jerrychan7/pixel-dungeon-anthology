// 每页的正文是 <页名最后一段>.<语言>.md，占位符在这里填。

import { readFileSync } from 'node:fs';
import { capitalizeShown } from '@shared/i18n';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import type { RenderContext } from '../core/category';
import { draftText } from '../core/draft-format';
import { html, type Html, type HtmlValue, range, table } from '../core/html';
import { renderMarkdown, type Values } from '../core/markdown';
import type { PageId } from '../core/pages';
import { draft as levels } from '../levels/draft';
import type { Tactics } from './collect';

const CLASSES = ['WARRIOR', 'MAGE', 'ROGUE', 'HUNTRESS'] as const;
const SUBCLASSES = [
  'GLADIATOR',
  'BERSERKER',
  'BATTLEMAGE',
  'WARLOCK',
  'ASSASSIN',
  'FREERUNNER',
  'SNIPER',
  'WARDEN',
] as const;
// 占位符写条目编号时换成指到那个条目的链接。
const ENTRY = /\{((?:actors|items|plants|rooms)\.[\w.]+)\}/g;

export function source(page: PageId, language: string): string {
  const name = page.slice('tactics/'.length);
  return readFileSync(new URL(`./${name}.${language}.md`, import.meta.url), 'utf8');
}

function works(data: Tactics, ctx: RenderContext): Html {
  const names = (ids: readonly string[]): HtmlValue =>
    ids.length === 0
      ? '—'
      : ids.map((id, i) => [
          i > 0 && (ctx.language === 'zh-Hans' ? '、' : ', '),
          ctx.text(`effect.${id.slice(id.lastIndexOf('.') + 1)}`),
        ]);
  return table(
    [ctx.text('boss'), ctx.text('immune'), ctx.text('resists')],
    data.works.map(({ id, immune, resists }) => [ctx.link(id), names(immune), names(resists)]),
  );
}

function values(text: string, data: Tactics, ctx: RenderContext): Values {
  const floors = ({ min, max }: { min: number; max: number }) => range(min, max);
  return {
    ...Object.fromEntries(
      [...text.matchAll(ENTRY)].map(([, id = '']) => [id, ctx.link(id)] as const),
    ),
    ...Object.fromEntries(
      CLASSES.map((one) => [`class.${one}`, capitalizeShown(HeroClass.title(one))]),
    ),
    ...Object.fromEntries(
      SUBCLASSES.map((one) => [`sub.${one}`, capitalizeShown(HeroSubClass.title(one))]),
    ),
    ...Object.fromEntries(
      ([5, 10, 15, 20, 26] as const).map((end) => [
        `region.${end}`,
        draftText(levels[`region.${end}`], ctx.language),
      ]),
    ),
    regen: data.regen,
    'food.energy': data.food,
    hungry: data.hungry,
    starving: data.starving,
    'enchant.lose': data.enchantLose,
    'food.turns': data.foodTurns,
    'food.heal': data.foodHeals,
    'halls.min': data.hallsMin,
    'halls.boss': data.hallsBoss,
    'halls.torchFloors': range(data.torchFloors[0] ?? 0, data.torchFloors.at(-1) ?? 0),
    'purity.turns': data.purityTurns,
    'caves.view': data.cavesView,
    'goo.heal': data.goo.healing,
    'goo.pumpTurns': data.goo.pumpTurns,
    'goo.reach': data.goo.reach,
    'goo.away': data.goo.away,
    'tengu.attacks': data.tenguAttacks,
    'ghost.floors': floors(data.ghost.floors),
    'ghost.kills': data.ghost.kills,
    'wandmaker.floors': floors(data.wandmaker.floors),
    'blacksmith.floors': floors(data.blacksmith.floors),
    'blacksmith.gold': data.blacksmith.gold,
    'imp.floors': floors(data.imp.floors),
    'imp.golem': data.imp.golem,
    'imp.monk': data.imp.monk,
  };
}

export function render(page: PageId, data: Tactics, ctx: RenderContext): Html {
  const text = source(page, ctx.language);
  const filled = values(text, data, ctx);
  // 单独占一行的 {table.works} 换成首领对状态和气体的免疫、抵抗表。
  const parts = text.split(/^\{table\.works\}$/m);
  const newcomer =
    page === 'tactics/start' &&
    html`<p>
      ${ctx.text('newcomer', {
        screen: ctx.pageLink('interface/screen'),
        controls: ctx.pageLink('interface/controls'),
      })}
    </p>`;
  return html`<p>${ctx.text('intro')}</p>
    ${newcomer}
    ${parts.map((part, i) => [i > 0 && works(data, ctx), renderMarkdown(part, filled, ctx)])}`;
}
