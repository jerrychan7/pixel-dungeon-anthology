// 角色页。名字和说明向游戏对象取，数值来自取数结果。给任务的四个角色写在 QuestGivers.tsx。

import { Challenges } from '@content/Challenges';
import type { JSX } from '@solidjs/web';
import { at } from '@shared/at';
import { EntryLink } from '../components/links';
import { joined, List, marksOf, Names } from '../components/List';
import { percent, span, wholePercent } from '../components/numbers';
import { Entry, Rules } from '../components/sections';
import { Table } from '../components/Table';
import { usePage } from '../core/page-context';
import { type Characters, type Data, Portrait } from './parts';
import { Blacksmith, Ghost, Imp, Wandmaker } from './QuestGivers';

function Shopkeeper(props: { data: Characters['actors.mobs.npcs.Shopkeeper'] }) {
  const ctx = usePage();
  const { data } = props;
  return (
    <>
      <p>
        {ctx.text('shopFloors')}
        <Names
          items={data.floors.map((depth) => (
            <EntryLink id={`floors.${depth}`}>{depth}</EntryLink>
          ))}
        />
      </p>
      <p>{ctx.common('shopFloor21')}</p>
      <List
        items={[
          ctx.text('shopBuy', { ring: <EntryLink id="items.rings.RingOfHaggler" /> }),
          ctx.text('shopSell'),
          ctx.text('shopFlee'),
          ctx.text('shopWipe', { scroll: <EntryLink id="items.scrolls.ScrollOfWipeOut" /> }),
        ]}
      />
      {data.challenges.length > 0 && (
        <>
          <p>{ctx.text('shopChallenge', { price: data.replacedPrice })}</p>
          <List
            items={data.challenges.map((one) => [
              at(Challenges.NAMES, Challenges.MASKS.indexOf(one.mask)),
              marksOf(ctx.language).colon,
              joined(
                one.items.map((id) => <EntryLink id={id} />),
                ' · ',
              ),
            ])}
          />
        </>
      )}
    </>
  );
}

function RatKing(props: { data: Characters['actors.mobs.npcs.RatKing'] }) {
  const ctx = usePage();
  const { data } = props;
  return (
    <List
      items={[
        ctx.text('ratWhere', {
          floor: <EntryLink id={`floors.${data.depth}`}>{data.depth}</EntryLink>,
          chance: wholePercent(data.chance),
          runs: data.runs,
        }),
        ctx.text('ratTalk'),
        ctx.text('ratChests', {
          gold: percent(data.gold),
          min: data.goldRange.min,
          max: data.goldRange.max,
          weapon: percent(data.weapon),
          armor: percent(data.armor),
          mimic: <EntryLink id="actors.mobs.Mimic" />,
        }),
      ]}
    />
  );
}

// 每深一层生命多多少。各层的差不一样时抛错，页面上的那句话就不成立了。
function beeStep(rows: Characters['actors.mobs.npcs.Bee']['depths']): number {
  const steps = new Set(
    rows
      .slice(1)
      .map((row, i) => (row.health - (rows[i]?.health ?? 0)) / (row.depth - (rows[i]?.depth ?? 0))),
  );
  const [step] = steps;
  if (steps.size !== 1 || step === undefined) {
    throw new Error('蜜蜂的生命不是按层数等量增加。');
  }
  return step;
}

function Bee(props: { data: Characters['actors.mobs.npcs.Bee'] }) {
  const ctx = usePage();
  const { data } = props;
  return (
    <>
      <List
        items={[
          ctx.text('beeFrom', { pot: <EntryLink id="items.Honeypot" /> }),
          ctx.text('beeAct', { n: data.drain, view: data.view }),
          ctx.text('swap'),
          ctx.text('beeImmune', { poison: <EntryLink id="actors.buffs.Poison" /> }),
          ctx.text('beeStats', { step: beeStep(data.depths) }),
        ]}
      />
      <Table
        head={[ctx.text('lifeDamage'), ctx.common('health'), ctx.common('damage')]}
        rows={data.depths
          .filter((row) => row.depth === 1 || row.depth % 5 === 0)
          .map((row) => [row.depth, row.health, span(row.damage)])}
      />
    </>
  );
}

function MirrorImage(props: { data: Characters['actors.mobs.npcs.MirrorImage'] }) {
  const ctx = usePage();
  const { data } = props;
  return (
    <List
      items={[
        ctx.text('mirrorFrom', {
          n: data.count,
          scroll: <EntryLink id="items.scrolls.ScrollOfMirrorImage" />,
          glyph: <EntryLink id="items.armor.glyphs.Multiplicity" />,
        }),
        ctx.text('mirrorCopy'),
        ctx.text('mirrorFrail', { health: data.health }),
        ctx.text('mirrorImmune', { burning: <EntryLink id="actors.buffs.Burning" /> }),
        ctx.text('swap'),
      ]}
    />
  );
}

// 一个角色的条目：图和说明在前。
function Character(props: {
  id: keyof Characters | 'actors.mobs.npcs.RatKing';
  children: JSX.Element;
}) {
  return (
    <Entry id={props.id}>
      <Portrait id={props.id} described />
      {props.children}
    </Entry>
  );
}

export function CharacterPage(props: { data: Data }) {
  const ctx = usePage();
  const { characters } = props.data;
  // 小恶魔的店是最后一家。
  const impFloor = characters['actors.mobs.npcs.Shopkeeper'].floors.at(-1) ?? 0;
  return (
    <>
      <Rules title={ctx.text('generalRules')}>
        <p>
          {ctx.text('charactersWipe', {
            scroll: <EntryLink id="items.scrolls.ScrollOfWipeOut" />,
          })}
        </p>
      </Rules>
      <Character id="actors.mobs.npcs.Ghost">
        <Ghost data={characters['actors.mobs.npcs.Ghost']} />
      </Character>
      <Character id="actors.mobs.npcs.Wandmaker">
        <Wandmaker data={characters['actors.mobs.npcs.Wandmaker']} />
      </Character>
      <Character id="actors.mobs.npcs.Blacksmith">
        <Blacksmith data={characters['actors.mobs.npcs.Blacksmith']} />
      </Character>
      <Character id="actors.mobs.npcs.Imp">
        <Imp data={characters['actors.mobs.npcs.Imp']} shopFloor={impFloor} />
      </Character>
      <Character id="actors.mobs.npcs.Shopkeeper">
        <Shopkeeper data={characters['actors.mobs.npcs.Shopkeeper']} />
      </Character>
      <Character id="actors.mobs.npcs.RatKing">
        <RatKing data={characters['actors.mobs.npcs.RatKing']} />
      </Character>
      <Character id="actors.mobs.npcs.Bee">
        <Bee data={characters['actors.mobs.npcs.Bee']} />
      </Character>
      <Character id="actors.mobs.npcs.MirrorImage">
        <MirrorImage data={characters['actors.mobs.npcs.MirrorImage']} />
      </Character>
    </>
  );
}
