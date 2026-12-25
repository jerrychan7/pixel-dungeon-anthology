// 一种怪掉什么。

import type { JSX } from '@solidjs/web';
import { EntryLink } from '../components/links';
import { joined, marksOf } from '../components/List';
import { ltr, percent, span } from '../components/numbers';
import { Heading } from '../components/sections';
import { type PageInfo, usePage } from '../core/page-context';
import type { Drop } from '../core/types';
import type { Data, MonsterRow } from './collect';
import { ASSUMED_STRENGTH_POTIONS } from './drops';

const CATEGORY_KEYS: Readonly<Record<string, string>> = {
  SCROLL: 'anyScroll',
  POTION: 'anyPotion',
  WEAPON: 'anyWeapon',
};

// 几项掉落连成一段，省得每项占一行。
function dropList(
  drops: readonly Drop[],
  note: (drop: Drop) => JSX.Element,
  ctx: PageInfo,
): JSX.Element {
  return joined(
    drops.map((drop) => [
      <EntryLink id={drop.item} />,
      ' ',
      percent(drop.chance),
      drop.quantity !== null && [
        ' · ',
        ctx.text(drop.item === 'items.Gold' ? 'gold' : 'pieces', { n: span(drop.quantity) }),
      ],
      note(drop),
    ]),
    marksOf(ctx.language).comma,
  );
}

function dropNote(drop: Drop, ctx: PageInfo): JSX.Element {
  const ref = drop.condition;
  // 平常掉落的等级上限在页首说过一次。
  if (ref === null || (typeof ref === 'object' && 'key' in ref && ref.key === 'ifLevel')) {
    return null;
  }
  const [open, close] = marksOf(ctx.language).brackets;
  return [open, ctx.textFrom(ref), close];
}

// 稀有变种掉的和常见种一样时不重复列。
function sameDrops(monster: MonsterRow, data: Data): boolean {
  const list = (id: string): string =>
    JSON.stringify(
      data.drops.filter((drop) => drop.source === id).map((drop) => ({ ...drop, source: '' })),
    );
  return monster.variantOf !== null && list(monster.id) === list(monster.variantOf);
}

function SplitChances(props: { monster: MonsterRow }) {
  const ctx = usePage();
  const generations = props.monster.byGeneration;
  if (generations === undefined) {
    return null;
  }
  const { comma } = marksOf(ctx.language);
  return (
    <p>
      {ctx.text('splitChance', {
        potion: <EntryLink id="items.potions.PotionOfHealing" />,
        times: joined(
          generations.map((row) => ltr(row.generation)),
          comma,
        ),
        list: joined(
          generations.map((row) => percent(row.chance)),
          comma,
        ),
      })}
    </p>
  );
}

export function Loot(props: { monster: MonsterRow; data: Data }) {
  const ctx = usePage();
  const { monster, data } = props;
  const own = data.drops.filter((drop) => drop.source === monster.id);
  if (own.length === 0) {
    return null;
  }
  if (monster.variantOf !== null && sameDrops(monster, data)) {
    return <p>{ctx.text('sameDrops', { base: <EntryLink id={monster.variantOf} /> })}</p>;
  }
  // 雕像掉的是手里那件，各种武器的概率在上面的表里。
  if (monster.id === 'actors.mobs.Statue') {
    return (
      <>
        <Heading>{ctx.common('drops')}</Heading>
        <p>{ctx.text('statueDrop')}</p>
      </>
    );
  }
  const category = own.filter((drop) => drop.viaCategory !== null);
  const single = own.filter((drop) => drop.viaCategory === null);
  const categoryKey = CATEGORY_KEYS[category[0]?.viaCategory ?? ''];
  const total = category.reduce((sum, drop) => sum + drop.chance, 0);
  const [head] = category;
  return (
    <>
      <Heading>{ctx.common('drops')}</Heading>
      {categoryKey !== undefined && head !== undefined && (
        <p>
          {ctx.text(categoryKey)} {percent(total)}
          {dropNote(head, ctx)}
          {marksOf(ctx.language).colon}
          {dropList(category, () => null, ctx)}
        </p>
      )}
      {monster.id === 'actors.mobs.Skeleton' && (
        <p>
          {ctx.text('skeletonWeapon', {
            count: ltr(ASSUMED_STRENGTH_POTIONS.skeleton),
            potion: <EntryLink id="items.potions.PotionOfStrength" />,
          })}
        </p>
      )}
      {single.length > 0 && <p>{dropList(single, (drop) => dropNote(drop, ctx), ctx)}</p>}
      <SplitChances monster={monster} />
    </>
  );
}
