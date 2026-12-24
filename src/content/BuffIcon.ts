// 对应 [BuffIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/BuffIndicator.java#NONE,MIND_VISION,LEVITATION,FIRE,POISON,PARALYSIS,HUNGER,STARVATION,SLOW,OOZE,AMOK,TERROR,ROOTS,INVISIBLE,SHADOWS,WEAKNESS,FROST,BLINDNESS,COMBO,FURY,HEALING,ARMOR,HEART,LIGHT,CRIPPLE,BARKSKIN,IMMUNITY,BLEEDING,MARK,DEFERRED,VERTIGO,RAGE,SACRIFICE)。
// 1.9.2a 的改动见 [BuffIndicator.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/ui/BuffIndicator.java#DISGUISE)。
// 这里只有状态图标的编号，也就是图标在图片里的序号。画图标的那一半在界面。

export class BuffIcon {
  // 没有图标，界面不显示。
  static readonly NONE = -1;

  static readonly MIND_VISION = 0;
  static readonly LEVITATION = 1;
  static readonly FIRE = 2;
  static readonly POISON = 3;
  static readonly PARALYSIS = 4;
  static readonly HUNGER = 5;
  static readonly STARVATION = 6;
  static readonly SLOW = 7;
  static readonly OOZE = 8;
  static readonly AMOK = 9;
  static readonly TERROR = 10;
  static readonly ROOTS = 11;
  static readonly INVISIBLE = 12;
  static readonly SHADOWS = 13;
  static readonly WEAKNESS = 14;
  static readonly FROST = 15;
  static readonly BLINDNESS = 16;
  static readonly COMBO = 17;
  static readonly FURY = 18;
  static readonly HEALING = 19;
  static readonly ARMOR = 20;
  static readonly HEART = 21;
  static readonly LIGHT = 22;
  static readonly CRIPPLE = 23;
  static readonly BARKSKIN = 24;
  static readonly IMMUNITY = 25;
  static readonly BLEEDING = 26;
  static readonly MARK = 27;
  static readonly DEFERRED = 28;
  static readonly VERTIGO = 29;
  static readonly RAGE = 30;
  static readonly SACRIFICE = 31;
  static readonly DISGUISE = 32;
}
