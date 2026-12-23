// 地牢里的菜单。对应 [WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#WndGame,TXT_CHALLEGES,TXT_START,TXT_MENU,TXT_RETURN,addButton)。
// 设置和排行榜还没做，它们的按钮先不放。网页不能关自己的标签页，没有「Exit Game」。

import { heroIcon } from '@content/Icons';
import type { HeroClass } from '@logic/actors/hero/HeroClass';
import { Show } from 'solid-js';
import { Button } from '../widgets/Button';

export function WndGame(props: {
  heroClass: HeroClass;
  /** 这一局开没开挑战 */
  challenged: boolean;
  alive: boolean;
  onChallenges: () => void;
  onRestart: () => void;
  onMainMenu: () => void;
  onReturn: () => void;
}) {
  return (
    <>
      <Show when={props.challenged}>
        <Button onClick={props.onChallenges}>Challenges</Button>
      </Show>
      <Show when={!props.alive}>
        <Button icon={heroIcon(props.heroClass)} onClick={props.onRestart}>
          Start New Game
        </Button>
      </Show>
      <Button onClick={props.onMainMenu}>Main Menu</Button>
      <Button onClick={props.onReturn}>Return to Game</Button>
    </>
  );
}
