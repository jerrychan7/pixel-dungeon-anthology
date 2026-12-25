// 楼层页上讲地形的几节的锚点。生成页面的 levels/render.ts 和游戏里查看地形窗口的 wiki 链接
// （scripts/wiki-links.plugin.ts）都读这一张表。键是 Terrain 里的名字。发布以后锚点不改。

export const TERRAIN_ANCHORS = {
  TOXIC_TRAP: 'trap-toxic',
  FIRE_TRAP: 'trap-fire',
  PARALYTIC_TRAP: 'trap-paralytic',
  POISON_TRAP: 'trap-poison',
  ALARM_TRAP: 'trap-alarm',
  LIGHTNING_TRAP: 'trap-lightning',
  GRIPPING_TRAP: 'trap-gripping',
  SUMMONING_TRAP: 'trap-summoning',
  CHASM: 'chasm',
  HIGH_GRASS: 'high-grass',
} as const;
