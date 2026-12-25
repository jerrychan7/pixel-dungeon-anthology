// 房间页里个别房间另外多写的几段。

import { Foliage } from '@logic/actors/blobs/Foliage';
import { SacrificialFire } from '@logic/actors/blobs/SacrificialFire';
import { WaterOfAwareness } from '@logic/actors/blobs/WaterOfAwareness';
import { WaterOfHealth } from '@logic/actors/blobs/WaterOfHealth';
import { WaterOfTransmutation } from '@logic/actors/blobs/WaterOfTransmutation';
import { JournalFeature } from '@logic/Journal';
import { SewerLevel } from '@logic/levels/SewerLevel';
import { Terrain } from '@logic/levels/Terrain';
import { capitalizeShown } from '@shared/i18n';
import type { JSX } from '@solidjs/web';
import { Description } from '../components/Intro';
import { EntryLink } from '../components/links';
import { span } from '../components/numbers';
import { Heading } from '../components/sections';
import { Table } from '../components/Table';
import { usePage } from '../core/page-context';
import type { LevelsData as Data } from './collect';

function Wells(props: { data: Data }) {
  const ctx = usePage();
  const { weaponPairs, disguise } = props.data.rooms['rooms.MAGIC_WELL'];
  const { awareness } = props.data.turns;
  const wells = [
    [
      JournalFeature.WELL_OF_HEALTH,
      new WaterOfHealth(),
      ctx.text('water.health', { vial: <EntryLink id="items.DewVial" /> }),
      'well-health',
    ],
    [
      JournalFeature.WELL_OF_AWARENESS,
      new WaterOfAwareness(),
      ctx.text('water.awareness', { turns: awareness }),
      'well-awareness',
    ],
    [
      JournalFeature.WELL_OF_TRANSMUTATION,
      new WaterOfTransmutation(),
      ctx.text('water.transmutation', { turns: disguise }),
      'well-transmutation',
    ],
  ] as const;
  return (
    <>
      {wells.map(([feature, water, effect, anchor]) => (
        <>
          <Heading anchor={anchor} depth={1}>
            {capitalizeShown(JournalFeature.desc(feature))}
          </Heading>
          <Description>{water.tileDesc()}</Description>
          <p>{effect}</p>
        </>
      ))}
      <Table
        head={[ctx.text('swapColumn'), ctx.text('resultColumn')]}
        rows={weaponPairs.map(({ from, to }) => [<EntryLink id={from} />, <EntryLink id={to} />])}
      />
      <p>
        {ctx.text('swapNote', {
          sword: <EntryLink id="items.weapon.melee.ShortSword" />,
          upgrade: <EntryLink id="items.scrolls.ScrollOfUpgrade" />,
          enchant: <EntryLink id="items.scrolls.ScrollOfEnchantment" />,
          strength: <EntryLink id="items.potions.PotionOfStrength" />,
          might: <EntryLink id="items.potions.PotionOfMight" />,
        })}
      </p>
    </>
  );
}

function Altar(props: { data: Data }) {
  const ctx = usePage();
  const { experience, worth } = props.data.rooms['rooms.ALTAR'];
  const wipeOut = <EntryLink id="items.scrolls.ScrollOfWipeOut" />;
  return (
    <>
      <Description>{new SacrificialFire().tileDesc()}</Description>
      <p>
        {ctx.text('altarWorth', {
          times: span(worth),
          turns: props.data.turns.marked,
        })}
      </p>
      <p>
        {ctx.text('altarMark', { mark: <EntryLink id="actors.blobs.SacrificialFire.Marked" /> })}
      </p>
      <Table
        head={[ctx.common('depth'), ctx.text('altarNeed')]}
        rows={experience.map((row) => [row.depth, row.experience])}
      />
      <p>{ctx.text('altarReward', { item: wipeOut })}</p>
      <p>{ctx.text('altarAfter', { item: wipeOut })}</p>
    </>
  );
}

/** room 是房间类型的名字。没有另外要写的房间什么都不写。 */
export function RoomExtra(props: { data: Data; room: string }): JSX.Element {
  const ctx = usePage();
  switch (props.room) {
    case 'MAGIC_WELL':
      return <Wells data={props.data} />;
    case 'ALTAR':
      return <Altar data={props.data} />;
    case 'GARDEN':
      return (
        <>
          <Description>{new Foliage().tileDesc()}</Description>
          <p>{ctx.text('gardenShadows', { shadows: <EntryLink id="actors.buffs.Shadows" /> })}</p>
        </>
      );
    case 'LABORATORY':
      return <Description>{new SewerLevel().tileDesc(Terrain.ALCHEMY)}</Description>;
    case 'VAULT':
      return <p>{ctx.text('vaultKey', { key: <EntryLink id="items.keys.GoldenKey" /> })}</p>;
    default:
      return false;
  }
}
