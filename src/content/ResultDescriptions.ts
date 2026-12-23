// 对应 [ResultDescriptions.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ResultDescriptions.java#ResultDescriptions,L23-L43)。

// 这里是写进排行榜 reason 的英文整句，写法和原版一样（%s、%d）；显示用的译文见 logic/result-cause.ts。

import { en } from '@content/i18n/en';

function javaFormat(template: string): string {
  return template.replaceAll('{depth}', '%d').replaceAll(/\{\w+\}/g, '%s');
}

const text = en.ResultDescriptions;

export class ResultDescriptions {
  // Mobs
  public static readonly MOB = javaFormat(text.mob);
  public static readonly BOSS = javaFormat(text.boss);

  // Items
  public static readonly WAND = javaFormat(text.wand);
  public static readonly GLYPH = javaFormat(text.glyph);
  public static readonly BOMB = javaFormat(text.bomb);

  // Dungeon features
  public static readonly TRAP = javaFormat(text.trap);

  // Debuffs & blobs
  public static readonly BURNING = javaFormat(text.burning);
  public static readonly HUNGER = javaFormat(text.hunger);
  public static readonly POISON = javaFormat(text.poison);
  public static readonly GAS = javaFormat(text.gas);
  public static readonly BLEEDING = javaFormat(text.bleeding);
  public static readonly OOZE = javaFormat(text.ooze);
  public static readonly FALL = javaFormat(text.fall);

  public static readonly WIN: string = text.win;
}
