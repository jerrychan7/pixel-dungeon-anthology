// 状态页：页首折叠着重复挂上和元素之戒的通用规则，再按状态一节一节列数值、提前解除的办法、免疫和来源。

import { Assets } from '@content/Assets';
import { Intro } from '../components/Intro';
import { EntryLink } from '../components/links';
import { EntryLinks } from '../components/List';
import { percent } from '../components/numbers';
import { Entry, Heading, Rules } from '../components/sections';
import { Sprite } from '../components/Sprite';
import { Table } from '../components/Table';
import { must } from '../core/must';
import { usePage } from '../core/page-context';
import type { EntryId } from '../core/types';
import { EndsEarly, Sources } from './causes';
import type { BUFF_IDS } from './collect';
import { type Data, DETAILS } from './details';
import { type AttachSite, attachSites } from './sources';

const ICON = 16;
const ICONS_PER_ROW = 8;

function StatusIcon(props: { icon: number; name: string }) {
  return (
    <Sprite
      of={{
        sheet: Assets.BUFFS_LARGE,
        x: (props.icon % ICONS_PER_ROW) * ICON,
        y: Math.floor(props.icon / ICONS_PER_ROW) * ICON,
        width: ICON,
        height: ICON,
      }}
      name={props.name}
    />
  );
}

/** 页首折叠起来的通用规则：重复挂上时怎样算，元素之戒管什么。 */
function CommonRules(props: { data: Data }) {
  const ctx = usePage();
  return (
    <Rules title={ctx.text('rules.title', { ring: ctx.title('items.rings.RingOfElements') })}>
      <p>
        {ctx.text('rules.repeat')}
        {!ctx.language.startsWith('zh') && ' '}
        {ctx.common('timerRestarts')}
      </p>
      <Heading>
        <EntryLink id="items.rings.RingOfElements" />
      </Heading>
      <p>{ctx.text('ring')}</p>
      <Table
        head={[ctx.common('level'), ctx.text('head.ringDuration'), ctx.text('head.ringResist')]}
        rows={props.data.ring.map((row) => [row.level, percent(row.duration), percent(row.resist)])}
      />
      <p>{ctx.text('ringCursed')}</p>
    </Rules>
  );
}

// 这几个状态的数值句子已经把它是什么说全了，不再另写一句。
const DETAILS_SAY_IT: ReadonlySet<string> = new Set([
  'actors.buffs.Fury',
  'actors.buffs.GasesImmunity',
  'actors.buffs.SnipersMark',
  'actors.buffs.Weakness',
]);

/** 条目编号到草稿里说明句子的键。 */
export function aboutKey(id: (typeof BUFF_IDS)[number]): string {
  return `about.${id.split('.').at(-1) === 'Armor' ? 'HerbalArmor' : (id.split('.').at(-1) ?? id)}`;
}

// 一个状态的一节。
function Status(props: { data: Data; id: EntryId; sites: readonly AttachSite[] }) {
  const ctx = usePage();
  const { data, id } = props;
  const immune = data.buffs[id]?.immune ?? [];
  return (
    <Entry id={id}>
      <Intro picture={<StatusIcon icon={must(data.iconOf[id])} name={ctx.title(id)} />} />
      {!DETAILS_SAY_IT.has(id) && <p>{ctx.text(aboutKey(id))}</p>}
      {DETAILS[id]?.(data, ctx)}
      <EndsEarly id={id} data={data} />
      {immune.length > 0 && (
        <>
          <Heading>{ctx.text('head.immune')}</Heading>
          <p>
            <EntryLinks ids={immune} traditional />
          </p>
        </>
      )}
      <Sources id={id} sites={props.sites} />
    </Entry>
  );
}

export function Effects(props: { data: Data }) {
  const sites = attachSites();
  return (
    <>
      <CommonRules data={props.data} />
      {Object.keys(props.data.buffs).map((id) => (
        <Status data={props.data} id={id} sites={sites} />
      ))}
    </>
  );
}
