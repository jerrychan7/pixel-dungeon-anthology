// 每页的正文是 <页名最后一段>.<语言>.md，占位符在这里填。

import { readFileSync } from 'node:fs';
import { capitalizeShown } from '@shared/i18n';
import type { LanguageCode } from '@shared/languages';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { EntryLink, PageLink } from '../components/links';
import { Markdown } from '../components/Markdown';
import { Names } from '../components/List';
import { range, span } from '../components/numbers';
import { Table } from '../components/Table';
import { must } from '../core/must';
import { draftText } from '../core/draft-format';
import { type TextValues, usePage } from '../core/page-context';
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

// 首领对状态和气体的免疫、抵抗表。
function BossDefences(props: { data: Tactics }) {
  const ctx = usePage();
  const names = (ids: readonly string[]) =>
    ids.length === 0 ? (
      '—'
    ) : (
      <Names items={ids.map((id) => ctx.text(`effect.${id.slice(id.lastIndexOf('.') + 1)}`))} />
    );
  return (
    <Table
      head={[ctx.text('boss'), ctx.text('immune'), ctx.text('resists')]}
      rows={props.data.works.map(({ id, immune, resists }) => [
        <EntryLink id={id} />,
        names(immune),
        names(resists),
      ])}
    />
  );
}

function values(text: string, data: Tactics, language: LanguageCode): TextValues {
  return {
    ...Object.fromEntries(
      [...text.matchAll(ENTRY)].map(([, id = '']) => [id, <EntryLink id={id} />] as const),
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
        draftText(levels[`region.${end}`], language),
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
    'halls.torchFloors': range(must(data.torchFloors[0]), must(data.torchFloors.at(-1))),
    'purity.turns': data.purityTurns,
    'caves.view': data.cavesView,
    'goo.heal': data.goo.healing,
    'goo.pumpTurns': data.goo.pumpTurns,
    'goo.reach': data.goo.reach,
    'goo.away': data.goo.away,
    'tengu.attacks': data.tenguAttacks,
    'ghost.floors': span(data.ghost.floors),
    'ghost.kills': data.ghost.kills,
    'wandmaker.floors': span(data.wandmaker.floors),
    'blacksmith.floors': span(data.blacksmith.floors),
    'blacksmith.gold': data.blacksmith.gold,
    'imp.floors': span(data.imp.floors),
    'imp.golem': data.imp.golem,
    'imp.monk': data.imp.monk,
  };
}

export function TacticsPage(props: { page: PageId; data: Tactics }) {
  const ctx = usePage();
  const text = source(props.page, ctx.language);
  const filled = values(text, props.data, ctx.language);
  // 单独占一行的 {table.works} 换成首领对状态和气体的免疫、抵抗表。
  const parts = text.split(/^\{table\.works\}$/m);
  return (
    <>
      <p>{ctx.text('intro')}</p>
      {props.page === 'tactics/start' && (
        <p>
          {ctx.text('newcomer', {
            screen: <PageLink page="interface/screen" />,
            controls: <PageLink page="interface/controls" />,
          })}
        </p>
      )}
      {parts.map((part, i) => (
        <>
          {i > 0 && <BossDefences data={props.data} />}
          <Markdown source={part} values={filled} />
        </>
      ))}
    </>
  );
}
