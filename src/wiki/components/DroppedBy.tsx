import { usePage } from '../core/page-context';
import type { EntryId } from '../core/types';
import { EntryLink } from './links';
import { List } from './List';
import { percent } from './numbers';

/** 一件物品由谁掉落：来源、概率和条件，一行一个。没有掉落来源时什么都不写。 */
export function DroppedBy(props: { id: EntryId }) {
  const ctx = usePage();
  const drops = ctx.shared.drops.filter((drop) => drop.item === props.id);
  return (
    drops.length > 0 && (
      <>
        <p>{ctx.common('droppedBy')}</p>
        <List
          items={drops.map((drop) => (
            <>
              <EntryLink id={drop.source} /> {percent(drop.chance)}{' '}
              {drop.condition !== null && ctx.textFrom(drop.condition)}
            </>
          ))}
        />
      </>
    )
  );
}
