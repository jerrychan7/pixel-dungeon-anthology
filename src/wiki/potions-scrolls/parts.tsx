// 药水页和卷轴页都用的几块：编号的开头、页首的外观列表、价钱、不起作用和减轻的名单。

import { potionLooks, scrollLooks } from '@content/item-looks';
import { t as gameText } from '@logic/i18n';
import { t as potionText } from '@logic/items/potions/i18n';
import { t as scrollText } from '@logic/items/scrolls/i18n';
import type { JSX } from '@solidjs/web';
import { EntryLinks, List } from '../components/List';
import { Heading } from '../components/sections';
import { Sprite } from '../components/Sprite';
import { type PageInfo, usePage } from '../core/page-context';
import { itemSprite } from '../core/png';
import type { EntryId } from '../core/types';
import type { collect } from './collect';
import type { ScrollData } from './scrolls';
import { REGIONS } from './supply';

export type Data = ReturnType<typeof collect>;

/** 药剂的条目编号都以它开头，后面是种类，例如 Healing。 */
export const POTION_PREFIX = 'items.potions.PotionOf';
/** 卷轴的条目编号都以它开头，后面是种类，例如 Upgrade。 */
export const SCROLL_PREFIX = 'items.scrolls.ScrollOf';

// 井和炼金釜没有条目，名字取冒险笔记里的词条。
export const transmutationWell = () => gameText('Journal.wellOfTransmutation');
export const alchemyPot = () => gameText('Journal.alchemy');

/** 这一局里会随机分到的全部外观。 */
export function Looks(props: { page: 'potions' | 'scrolls' }) {
  const ctx = usePage();
  const entries =
    props.page === 'potions'
      ? potionLooks.map(({ label, image }) => ({
          image,
          name: potionText('Potion.unknownName', { color: potionText(`Potion.colors.${label}`) }),
        }))
      : scrollLooks.map(({ label, image }) => ({
          image,
          name: scrollText('Scroll.unknownName', { rune: label }),
        }));
  return (
    <>
      <Heading>{ctx.text(props.page === 'potions' ? 'potionLooks' : 'scrollLooks')}</Heading>
      <List
        items={entries.map(({ image, name }) => (
          <>
            <Sprite of={itemSprite(image)} name={name} /> {name}
          </>
        ))}
      />
    </>
  );
}

type Price = { readonly sell: number; readonly shop: ScrollData['shop'] };

/** 卖价和商店价各一行，放进 Facts。 */
export function priceRows(ctx: PageInfo, price: Price): [JSX.Element, JSX.Element][] {
  const rows: [JSX.Element, JSX.Element][] = [[ctx.common('price'), price.sell]];
  if (price.shop.length === 0) {
    rows.push([ctx.common('shopPrice'), ctx.text('notSold')]);
  } else {
    const floors = price.shop.map(({ depth }) => depth).join(' / ');
    rows.push([
      ctx.text('shopOnFloors', { floors }),
      price.shop.map((one) => one.price).join(' / '),
    ]);
  }
  return rows;
}

/** 常有实验室的层：原版 RegularLevel 在层数除以 5 余 2 时优先放实验室。 */
export const hasLaboratory = (depth: number) => depth % 5 === 2;
export const LAB_FLOORS = REGIONS.flatMap(([from, to]) =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i).filter(hasLaboratory),
);

/** 免疫和伤害打折的名单，空的不写。 */
export function Protection(props: {
  of: { readonly immune?: readonly EntryId[]; readonly resists?: readonly EntryId[] };
}) {
  const ctx = usePage();
  const { immune = [], resists = [] } = props.of;
  return (
    <>
      {immune.length > 0 && <p>{ctx.text('unaffected', { list: <EntryLinks ids={immune} /> })}</p>}
      {resists.length > 0 && <p>{ctx.text('resisted', { list: <EntryLinks ids={resists} /> })}</p>}
    </>
  );
}

export const sum = (values: readonly number[]) => values.reduce((total, value) => total + value, 0);
