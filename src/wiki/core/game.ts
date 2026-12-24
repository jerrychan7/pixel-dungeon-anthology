// 按条目编号造对象、取名字。要在 openScene 之后调用；语言用 setLanguage 决定。

import { capitalizeShown, translator } from '@shared/i18n';
import type { LanguageCode } from '@shared/languages';
import { classOfId } from '@logic/class-ids';
import { Buff } from '@logic/actors/buffs/Buff';
import { Char } from '@logic/actors/Char';
import { en as glyphTexts } from '@logic/items/armor/glyphs/i18n/en';
import { Glyph } from '@logic/items/armor/Armor';
import { Item } from '@logic/items/Item';
import { Enchantment } from '@logic/items/weapon/Weapon';
import { common } from './draft';
import { draftText } from './draft-format';
import type { EntryId } from './types';

const glyphText = translator('logic/items/armor/glyphs', glyphTexts);

/** 这个编号的类造一个新对象。 */
export function objectOf(id: EntryId): object {
  const cl = classOfId(id);
  if (cl === null) {
    throw new Error(`没有编号是 ${id} 的类。`);
  }
  // 登记成可以从存档恢复的类都有无参构造函数；锚点表里的类都是这种。
  const made: unknown = Reflect.construct(cl, []);
  if (typeof made !== 'object' || made === null) {
    throw new TypeError(`${id} 造不出对象。`);
  }
  return made;
}

/** 造一件物品并鉴定好：名字和说明是认识以后的。 */
export function itemOf(id: EntryId): Item {
  const item = objectOf(id);
  if (!(item instanceof Item)) {
    throw new TypeError(`${id} 不是物品。`);
  }
  item.identify();
  return item;
}

/** 条目的名字。楼层和房间的名字是页面自己的标签。 */
export function titleOf(id: EntryId, language: LanguageCode): string {
  const [kind, rest = ''] = id.split('.', 2);
  if (kind === 'floors') {
    return draftText(common.floor, language).replace('{depth}', rest);
  }
  if (kind === 'rooms') {
    const key = `room.${rest}`;
    const entry = Object.entries(common).find(([name]) => name === key)?.[1];
    if (entry === undefined) {
      throw new Error(`房间 ${rest} 还没有名字。`);
    }
    return draftText(entry, language);
  }
  if (id === 'items.armor.glyphs.Viscosity.DeferedDamage') {
    // 游戏里这个状态的名字后面带括号写着还剩多少点伤害，标题只要前面的名字。
    return glyphText('Viscosity.deferred', { damage: '' }).replace(/\s*[(（][^()（）]*[)）]$/, '');
  }
  if (id === 'actors.buffs.Disguise') {
    return draftText(common.disguise, language);
  }
  const object = objectOf(id);
  if (object instanceof Item) {
    object.identify();
    return capitalizeShown(object.name());
  }
  if (object instanceof Char) {
    return capitalizeShown(object.name);
  }
  if (object instanceof Enchantment) {
    return capitalizeShown(object.name(draftText(common.weapon, language)));
  }
  if (object instanceof Glyph) {
    return capitalizeShown(object.name(draftText(common.armorWord, language)));
  }
  if (object instanceof Buff) {
    // Buff 的子类用 toString 返回显示的名字。
    // oxlint-disable-next-line typescript/no-base-to-string
    return capitalizeShown(object.toString());
  }
  throw new TypeError(`不知道怎样取 ${id} 的名字。`);
}
