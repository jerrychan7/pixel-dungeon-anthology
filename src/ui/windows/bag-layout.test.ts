import type { ItemView } from '@logic/queries/item-view';
import type { BagsView, BagView } from '@logic/queries/windows';
import { describe, expect, test } from 'vitest';
import { bagSlots, bagTabs, inBag, shownBag } from './bag-layout';

const item = (name: string): ItemView => ({
  ref: 1,
  look: { image: 0, glowing: null },
  name,
  plainName: name,
  topLeft: null,
  strength: null,
  level: null,
  equipped: false,
  broken: false,
  mark: null,
  durability: 0.5,
  hasDefaultAction: false,
});

const bag = (kind: BagView['kind'], size: number, items: ItemView[]): BagView => ({
  kind,
  ref: 1,
  title: kind,
  size,
  items,
});

const view: BagsView = {
  equipped: [item('sword'), null, null, null],
  bags: [bag('backpack', 19, [item('a')]), bag('keyring', 3, [])],
  gold: 1,
  goldDetails: {
    item: item('gold'),
    title: 'Gold',
    titleTone: 'normal',
    info: '',
    actions: [],
    subject: 'items.Gold',
    defaultAction: null,
  },
  ownerAlive: true,
};

describe('背包格子的排法', () => {
  test('背包：四件装备、容量个格子、最后是金币', () => {
    const slots = bagSlots(view, 'backpack');
    expect(slots).toHaveLength(4 + 19 + 1);
    expect(slots[0]).toMatchObject({ item: { name: 'sword' } });
    expect(slots[1]).toMatchObject({ item: null, label: 'no armor' });
    expect(slots[4]).toMatchObject({ item: { name: 'a' } });
    expect(slots[5]).toMatchObject({ item: null });
    expect(slots.at(-1)).toMatchObject({ type: 'gold' });
    expect(slots.some((slot) => slot.type === 'item' && slot.newRow === true)).toBe(false);
  });

  test('小包：装备后另起一行，没有金币', () => {
    const slots = bagSlots(view, 'keyring');
    expect(slots).toHaveLength(4 + 3);
    expect(slots[4]).toMatchObject({ newRow: true });
    expect(slots.every((slot) => slot.type === 'item')).toBe(true);
  });

  test('要看的包不在身上时看背包', () => {
    expect(shownBag(view, 'seedPouch').kind).toBe('backpack');
    expect(bagTabs(view).map((tab) => tab.label)).toEqual(['backpack', 'keyring']);
  });

  test('主人死了不画耐久', () => {
    expect(inBag(item('a'), false).durability).toBeNull();
    expect(inBag(item('a'), true).durability).toBe(0.5);
  });
});
