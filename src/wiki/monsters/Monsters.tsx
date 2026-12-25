// 普通怪物页。每种怪一节：图、游戏里的说明、数值、招式、按层列的表、掉落。

import { t } from '@logic/actors/mobs/i18n';
import type { LanguageCode } from '@shared/languages';
import type { JSX } from '@solidjs/web';
import { Intro } from '../components/Intro';
import { EntryLink, PageLink } from '../components/links';
import { List, marksOf } from '../components/List';
import { ltr, percent, span } from '../components/numbers';
import { Entry, Rules } from '../components/sections';
import { mobOf, mobPicture } from '../components/Sprite';
import { Table } from '../components/Table';
import { common } from '../core/draft';
import { draftText } from '../core/draft-format';
import { must } from '../core/must';
import { usePage } from '../core/page-context';
import type { EntryId } from '../core/types';
import type { Data, MonsterRow } from './collect';
import { ASSUMED_STRENGTH_POTIONS } from './drops';
import { Loot } from './Loot';
import { MonsterOverview } from './MonsterOverview';
import { moves, rangedLines } from './Moves';
import { DepthTable, StatFacts } from './StatTables';

/** 游戏里的说明。雕像的说明要填手里武器的名字，这里填「武器」；两边的下划线是游戏里的高亮记号。 */
function description(id: EntryId, language: LanguageCode): string {
  const mob = mobOf(id);
  const text =
    id === 'actors.mobs.Statue'
      ? t('Statue.desc', {
          weapon: draftText(common.weapon, language),
        })
      : mob.description();
  return text.replaceAll('_', '');
}

const WHERE: Readonly<Record<string, string>> = {
  'actors.mobs.Statue': 'whereStatue',
  'actors.mobs.Piranha': 'wherePiranha',
  'actors.mobs.Wraith': 'whereWraith',
  'actors.mobs.Mimic': 'whereMimic',
  'actors.mobs.FetidRat': 'whereFetid',
  'actors.mobs.CursePersonification': 'whereCurse',
};

// 出现位置那句话里要填的名字和层数。
function whereParams(monster: MonsterRow, data: Data): Readonly<Record<string, JSX.Element>> {
  return {
    from: ltr(data.mimicFloors.chests),
    first: ltr(1),
    king: ltr(data.mimicFloors.king),
    ghost: <EntryLink id="actors.mobs.npcs.Ghost" />,
    skull: <EntryLink id="items.quest.RatSkull" />,
    rat: <EntryLink id="actors.mobs.Rat" />,
    gnoll: <EntryLink id="actors.mobs.Gnoll" />,
    crab: <EntryLink id="actors.mobs.Crab" />,
    treasury: <EntryLink id="rooms.TREASURY" />,
    ratKing: <EntryLink id="rooms.RAT_KING" />,
    room: <EntryLink id={monster.id === 'actors.mobs.Piranha' ? 'rooms.POOL' : 'rooms.STATUE'} />,
  };
}

// 活化石像手里各种武器的伤害。
function WeaponTable(props: { monster: MonsterRow; data: Data }) {
  const ctx = usePage();
  const { weapons } = props.monster;
  return (
    weapons !== undefined && (
      <>
        <p>
          {ctx.text('statueTable', {
            chance: percent(props.data.statueUpgraded),
            count: ltr(ASSUMED_STRENGTH_POTIONS.statue),
            potion: <EntryLink id="items.potions.PotionOfStrength" />,
          })}
        </p>
        <Table
          head={[
            ctx.text('weapon'),
            ctx.text('meleeDamage'),
            ctx.text('attackTime'),
            ctx.text('accuracy'),
            ctx.common('chance'),
          ]}
          rows={weapons.map((one) => [
            <EntryLink id={one.weapon} />,
            span(one.damage),
            ltr(one.attackTime),
            ltr(`×${one.accuracy}`),
            percent(one.chance),
          ])}
        />
      </>
    )
  );
}

function Monster(props: { monster: MonsterRow; data: Data }) {
  const ctx = usePage();
  const { monster, data } = props;
  const variant = data.monsters.find((other) => other.variantOf === monster.id);
  const lines = [...moves(monster, ctx), ...rangedLines(monster, ctx)];
  const where = WHERE[monster.id];
  // 变种的游戏内说明和常见种一字不差时不重复。
  const text = description(monster.id, ctx.language);
  const repeated =
    monster.variantOf !== null && text === description(monster.variantOf, ctx.language);
  return (
    <Entry id={monster.id}>
      <Intro picture={mobPicture(monster.id)}>{repeated ? undefined : text}</Intro>
      <StatFacts monster={monster} data={data} />
      {monster.variantOf !== null && (
        <p>
          {ctx.text('variant', {
            base: <EntryLink id={monster.variantOf} />,
            chance: percent(must(monster.variantChance)),
          })}
          {marksOf(ctx.language).space}
          {ctx.text('sameAsBase', { base: <EntryLink id={monster.variantOf} /> })}
        </p>
      )}
      {variant !== undefined && (
        <p>{ctx.text('hasVariant', { variant: <EntryLink id={variant.id} /> })}</p>
      )}
      {where !== undefined && <p>{ctx.text(where, whereParams(monster, data))}</p>}
      {lines.length > 0 && <List items={lines} />}
      <WeaponTable monster={monster} data={data} />
      <DepthTable monster={monster} data={data} />
      <Loot monster={monster} data={data} />
    </Entry>
  );
}

export function Monsters(props: { data: Data }) {
  const ctx = usePage();
  const { data } = props;
  return (
    <>
      <MonsterOverview data={data} />
      <Rules title={ctx.text('aboutFigures')}>
        <p>{ctx.text('introHit')}</p>
        <p>{ctx.text('introResist')}</p>
        <p>{ctx.text('introLevel', { n: ltr(data.lootMargin) })}</p>
        <p>{ctx.text('introDuration', { ring: <EntryLink id="items.rings.RingOfElements" /> })}</p>
      </Rules>
      <p>
        {ctx.text('respawnPointer', { page: <PageLink page="floors" anchor="new-monsters" /> })}
      </p>
      {data.monsters.map((monster) => (
        <Monster monster={monster} data={data} />
      ))}
    </>
  );
}
