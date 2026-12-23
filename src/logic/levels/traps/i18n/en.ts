// 对应 [AlarmTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/AlarmTrap.java#trigger)。
// 对应 [LightningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/LightningTrap.java#name,trigger)。

export const en = {
  AlarmTrap: { trigger: 'The trap emits a piercing sound that echoes throughout the dungeon!' },
  LightningTrap: {
    name: 'lightning trap',
    onDeath: 'You were killed by a discharge of a lightning trap...',
  },
} as const;
