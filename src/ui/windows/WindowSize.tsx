// 标出这个窗口按原版的哪一个窗口定大小，windows.css 按它给外框定宽高。新写的。
// 做成一个不显示的元素，是因为同一个外框里的内容会换，例如菜单里点设置。

export type SizedAs =
  | 'WndBadge'
  | 'WndCatalogus'
  | 'WndChallenges'
  | 'WndClass'
  | 'WndError'
  | 'WndGame'
  | 'WndHero'
  | 'WndInfoCell'
  | 'WndInfoItem'
  | 'WndInfoMob'
  | 'WndInfoPlant'
  | 'WndItem'
  | 'WndJournal'
  | 'WndMessage'
  | 'WndOptions'
  | 'WndQuest'
  | 'WndRanking'
  | 'WndSettings';

export function WindowSize(props: { of: SizedAs }) {
  return <span hidden data-window={props.of} />;
}
