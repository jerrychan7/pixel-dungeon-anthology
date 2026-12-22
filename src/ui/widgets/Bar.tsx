// 对应 [HealthBar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/HealthBar.java#HealthBar,COLOR_BG,COLOR_LVL,HEIGHT,hpBg,hpLvl,level:33-33,createChildren,layout,level:58-61)。
// 红底绿条。

export function Bar(props: { level: number; label: string }) {
  const level = () => Math.min(1, Math.max(0, props.level));
  return (
    <div
      class="pd-bar"
      role="meter"
      aria-label={props.label}
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow={Math.round(level() * 100)}
    >
      <div style={{ width: `${level() * 100}%` }} />
    </div>
  );
}
