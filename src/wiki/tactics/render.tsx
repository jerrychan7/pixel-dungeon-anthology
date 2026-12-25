// 每页的正文是 <页名最后一段>.<语言>.md，占位符在这里填。

import { capitalizeShown } from '@shared/i18n';
import type { LanguageCode } from '@shared/languages';
import { Challenges } from '@content/Challenges';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { readMarkdown } from '../core/markdown';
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
import { VIEWS, Vista } from './Vista';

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
  return readMarkdown(import.meta.url, `${name}.${language}`);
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
    noHerbalism: must(Challenges.NAMES[Challenges.MASKS.indexOf(Challenges.NO_HERBALISM)]),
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
  // 页首说明里提到的栏名和正文里显示的是同一个词条。
  const rules = ctx.text('rules');
  const advice = ctx.text('advice');
  return (
    <>
      <p>{ctx.text('intro', { rules, advice })}</p>
      {props.page === 'tactics/start' && (
        <p>
          {ctx.text('newcomer', {
            screen: <PageLink page="interface/screen" />,
            controls: <PageLink page="interface/controls" />,
          })}
        </p>
      )}
      <Markdown
        source={text}
        values={values(text, props.data, ctx.language)}
        tables={{
          works: <BossDefences data={props.data} />,
          ...Object.fromEntries(
            Object.entries(VIEWS).map(([name, view]) => [name, <Vista view={view} />] as const),
          ),
        }}
        asides={{ fact: rules, advice }}
      />
    </>
  );
}
