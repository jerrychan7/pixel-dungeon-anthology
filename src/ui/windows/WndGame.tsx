// 地牢里的菜单。
// 对应 [WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#WndGame,TXT_SETTINGS,TXT_CHALLEGES,TXT_START,TXT_RANKINGS,TXT_MENU,TXT_RETURN,addButton)。
// 「Settings」在菜单自己的窗口里换成设置的内容，和原版关掉菜单再开设置看起来一样。
// 网页不能关自己的标签页，没有「Exit Game」。多一个到内置 wiki 的链接，原版没有。

import { t } from '@ui/windows/i18n';
import { heroIcon } from '@content/Icons';
import type { HeroClass } from '@logic/actors/hero/HeroClass';
import { createSignal, Show } from 'solid-js';
import { Button } from '../widgets/Button';
import { WikiLink } from '../widgets/WikiLink';
import { wikiUrl } from '../wiki-href';
import { settingsGame } from './settings-game';
import { WndSettings } from './WndSettings';
import { WindowSize } from './WindowSize';

export function WndGame(props: {
  heroClass: HeroClass;
  /** 这一局开没开挑战 */
  challenged: boolean;
  alive: boolean;
  onChallenges: () => void;
  onRestart: () => void;
  onRankings: () => void;
  onMainMenu: () => void;
  onReturn: () => void;
}) {
  const game = settingsGame();
  const [settings, setSettings] = createSignal(false);
  const menu = () => (
    <>
      <WindowSize of="WndGame" />
      <Show when={game !== null}>
        <Button
          onClick={() => {
            setSettings(true);
          }}
        >
          {t('WndGame.settings')}
        </Button>
      </Show>
      <Show when={props.challenged}>
        <Button onClick={props.onChallenges}>{t('WndGame.challenges')}</Button>
      </Show>
      {/* 原版没有内置 wiki。 */}
      <Show when={wikiUrl()}>{(href) => <WikiLink href={href()} inMenu />}</Show>
      <Show when={!props.alive}>
        <Button icon={heroIcon(props.heroClass)} onClick={props.onRestart}>
          {t('WndGame.start')}
        </Button>
        <Button onClick={props.onRankings}>{t('WndGame.rankings')}</Button>
      </Show>
      <Button onClick={props.onMainMenu}>{t('WndGame.mainMenu')}</Button>
      <Button onClick={props.onReturn}>{t('WndGame.return')}</Button>
    </>
  );
  return (
    <Show when={settings() ? game : null} fallback={menu()}>
      {(current) => <WndSettings game={current()} />}
    </Show>
  );
}
