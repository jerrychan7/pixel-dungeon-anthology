// 对应 [ResultDescriptions.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ResultDescriptions.java#ResultDescriptions,L23-L43)。

export class ResultDescriptions {
  // Mobs
  public static readonly MOB = 'Killed by %s on level %d';
  public static readonly BOSS = 'Killed by the %s on level %d';

  // Items
  public static readonly WAND = 'Killed by your own %s on level %d';
  public static readonly GLYPH = 'Killed by the %s on level %d';
  public static readonly BOMB = 'Killed by an explosion of a bomb on level %d';

  // Dungeon features
  public static readonly TRAP = 'Killed by discharge of %s on level %d';

  // Debuffs & blobs
  public static readonly BURNING = 'Burned to death on level %d';
  public static readonly HUNGER = 'Starved to death on level %d';
  public static readonly POISON = 'Died from poison on level %d';
  public static readonly GAS = 'Died from toxic gas on level %d';
  public static readonly BLEEDING = 'Bled to death on level %d';
  public static readonly OOZE = 'Killed by a caustic ooze on level %d';
  public static readonly FALL = 'Fell to death on level %d';

  public static readonly WIN = 'Obtained the Amulet of Yendor';
}
