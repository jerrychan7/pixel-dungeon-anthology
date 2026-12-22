// 对应 [Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#Type,NULL,STANDARD,ENTRANCE,EXIT,BOSS_EXIT,TUNNEL,PASSAGE,SHOP,BLACKSMITH,TREASURY,ARMORY,LIBRARY,LABORATORY,VAULT,TRAPS,STORAGE,MAGIC_WELL,GARDEN,CRYPT,STATUE,POOL,RAT_KING,WEAK_FLOOR,PIT,ALTAR)。
// 单独一个文件：RegularLevel 在加载时就用到这些名字，这个文件不能引用别的逻辑文件。

const names = {
  NULL: 'NULL',
  STANDARD: 'STANDARD',
  ENTRANCE: 'ENTRANCE',
  EXIT: 'EXIT',
  BOSS_EXIT: 'BOSS_EXIT',
  TUNNEL: 'TUNNEL',
  PASSAGE: 'PASSAGE',
  SHOP: 'SHOP',
  BLACKSMITH: 'BLACKSMITH',
  TREASURY: 'TREASURY',
  ARMORY: 'ARMORY',
  LIBRARY: 'LIBRARY',
  LABORATORY: 'LABORATORY',
  VAULT: 'VAULT',
  TRAPS: 'TRAPS',
  STORAGE: 'STORAGE',
  MAGIC_WELL: 'MAGIC_WELL',
  GARDEN: 'GARDEN',
  CRYPT: 'CRYPT',
  STATUE: 'STATUE',
  POOL: 'POOL',
  RAT_KING: 'RAT_KING',
  WEAK_FLOOR: 'WEAK_FLOOR',
  PIT: 'PIT',
  ALTAR: 'ALTAR',
} as const;

export type RoomType = keyof typeof names;

const values: readonly RoomType[] = Object.values(names);

export const RoomType = { ...names, values };
