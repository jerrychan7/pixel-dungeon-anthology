import { Intro } from '../components/Intro';
import { EntryLink, PageLink } from '../components/links';
import { List } from '../components/List';
import { percent, span } from '../components/numbers';
import { Entry } from '../components/sections';
import { ItemSprite, mobOf, MobSprite } from '../components/Sprite';
import { Table } from '../components/Table';
import { itemOf } from '../core/game';
import { usePage } from '../core/page-context';
import type { collect } from './collect';

type Data = ReturnType<typeof collect>;

function Wand(props: { rows: Data['wand'] }) {
  const ctx = usePage();
  const id = 'items.wands.WandOfLightning';
  const wand = itemOf(id);
  return (
    <Entry id={id}>
      <Intro picture={<ItemSprite id={id} name={wand.name()} />}>{wand.info()}</Intro>
      <p>{ctx.text('lightning')}</p>
      <Table
        head={[ctx.common('level'), ctx.common('damage')]}
        rows={props.rows.map((row) => [row.level, span(row.damage)])}
      />
    </Entry>
  );
}

function Statue(props: { rows: Data['statue'] }) {
  const ctx = usePage();
  const id = 'actors.mobs.Statue';
  const drops = ctx.shared.drops.filter((drop) => drop.source === id);
  return (
    <Entry id={id}>
      <MobSprite id={id} name={mobOf(id).name} />
      <p>{ctx.text('statue')}</p>
      <Table
        head={[ctx.common('depth'), ctx.common('health'), ctx.common('armor')]}
        rows={props.rows.map((row) => [
          row.depth,
          row.health,
          ctx.common('blocked', { min: 0, max: row.armorMax }),
        ])}
      />
      <p>{ctx.common('drops')}</p>
      <List
        items={drops.map((drop) => (
          <>
            <EntryLink id={drop.item} /> {percent(drop.chance)}
          </>
        ))}
      />
    </Entry>
  );
}

function Luck(props: { rows: Data['luck'] }) {
  const ctx = usePage();
  return (
    <Entry id="items.weapon.enchantments.Luck">
      <p>{ctx.text('luck')}</p>
      <Table
        head={[ctx.common('level'), ctx.common('chance'), ctx.text('extra')]}
        rows={props.rows.map((row) => [row.level, percent(row.chance), span(row.extra)])}
      />
      {props.rows.some((row) => row.sampled) && <p>{ctx.common('sampled')}</p>}
      <p>
        <PageLink page="mechanics/combat" />
      </p>
    </Entry>
  );
}

export function Example(props: { data: Data }) {
  return (
    <>
      <Wand rows={props.data.wand} />
      <Statue rows={props.data.statue} />
      <Luck rows={props.data.luck} />
    </>
  );
}
