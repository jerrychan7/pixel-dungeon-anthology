// 对应 [Challenges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Challenges.java#Challenges,L22-L42)。

export class Challenges {
  public static readonly NO_FOOD = 1;
  public static readonly NO_ARMOR = 2;
  public static readonly NO_HEALING = 4;
  public static readonly NO_HERBALISM = 8;
  public static readonly SWARM_INTELLIGENCE = 16;
  public static readonly DARKNESS = 32;
  public static readonly NO_SCROLLS = 64;

  public static readonly NAMES: readonly string[] = [
    'On diet',
    'Faith is my armor',
    'Pharmacophobia',
    'Barren land',
    'Swarm intelligence',
    'Into darkness',
    'Forbidden runes',
  ];

  public static readonly MASKS: readonly number[] = [
    Challenges.NO_FOOD,
    Challenges.NO_ARMOR,
    Challenges.NO_HEALING,
    Challenges.NO_HERBALISM,
    Challenges.SWARM_INTELLIGENCE,
    Challenges.DARKNESS,
    Challenges.NO_SCROLLS,
  ];
}
