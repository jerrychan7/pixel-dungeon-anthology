// 选职业页。打开网页先到这里（标题页还没做，所以没有退出按钮，返回键在没有窗口时不做什么）。
// 背景的拱门和选职业时冒的光还没有画。点击声还没有接。
// 对应 [StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#StartScene,create,updateClass,startNewGame,ClassShield,ChallengeButton,GameButton,TXT_LOAD,TXT_NEW,TXT_ERASE,TXT_UNLOCK)。
// 这一页开的窗口在 start-windows.tsx。

import { Assets } from '@content/Assets';
import { BannerSprites } from '@content/BannerSprites';
import { Icons } from '@content/Icons';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { GameQueries } from '@logic/GameQueries';
import type { Settings } from '@platform/Settings';
import { PixelScene } from '@render/scenes/PixelScene';
import type { JSX } from '@solidjs/web';
import { createSignal, For, onSettled, Show } from 'solid-js';
import { Button } from '../widgets/Button';
import { Icon } from '../widgets/Icon';
import { isGameDamaged } from '../damaged-game';
import { applyUiScale } from '../widgets/scale';
import { WndError } from '../windows/WndError';
import { WindowStack } from '../windows/window-stack';
import { WindowHost } from '../windows/WindowHost';
import type { Launch } from './pages';
import { initialClass, newGameStep, startButtons } from './start-state';
import {
  openChallenges,
  openClass,
  openConfirm,
  openIntro,
  openLockedChallenges,
} from './start-windows';
import '../widgets/widgets.css';
import './pages.css';

const AVATAR_WIDTH = 24;
const AVATAR_HEIGHT = 28;

// 界面的像素和这块窗口上画地牢时默认的一样大。
function fitScale(): () => void {
  const fit = () => {
    const density = window.devicePixelRatio;
    const zoom = PixelScene.defaultZoomFor(
      window.innerWidth * density,
      window.innerHeight * density,
      density,
      false,
    );
    applyUiScale(document.documentElement, zoom, density);
  };
  fit();
  window.addEventListener('resize', fit);
  return () => {
    window.removeEventListener('resize', fit);
  };
}

export function StartScene(props: {
  settings: Settings;
  /** 上一次进地牢没有成功时要告诉玩家的话 */
  error: string | null;
  onLaunch: (launch: Launch) => void;
}) {
  // 这一页自己开的窗口没有逻辑提的问题。
  const stack = new WindowStack<() => JSX.Element>(() => {});

  const [selected, setSelected] = createSignal(initialClass(props.settings.lastClass()));
  const [challenges, setChallenges] = createSignal(props.settings.challenges());
  const bossSlain = GameQueries.isBadgeUnlocked('BOSS_SLAIN_3');
  const victory = GameQueries.isBadgeUnlocked('VICTORY');

  const saved = () => GameQueries.savedGame(selected());
  const buttons = () => startButtons(selected(), bossSlain, saved());
  const summary = () => {
    const current = buttons();
    return current.kind === 'saved' ? current : null;
  };

  const start = () => {
    props.onLaunch({
      kind: 'new',
      heroClass: selected(),
      challenges: challenges(),
      skipFirstStory: false,
    });
  };

  const newGame = (confirmed: boolean) => {
    const step = newGameStep(saved() !== null, confirmed, props.settings.intro());
    if (step === 'intro') {
      props.settings.setIntro(false);
      openIntro(stack, start);
    } else if (step === 'start') {
      start();
    } else {
      openConfirm(stack, () => {
        newGame(true);
      });
    }
  };

  const pick = (heroClass: HeroClass) => {
    if (selected() === heroClass) {
      openClass(stack, heroClass);
    } else {
      setSelected(heroClass);
    }
  };

  onSettled(() => {
    const stopScale = fitScale();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        stack.back();
      }
    };
    window.addEventListener('keydown', onKey);
    if (props.error !== null) {
      const message = props.error;
      stack.open({ label: 'ERROR', content: () => <WndError message={message} /> });
    }
    return () => {
      stopScale();
      window.removeEventListener('keydown', onKey);
      stack.clear();
    };
  });

  return (
    <div class="pd-page pd-start">
      <h1 class="pd-start-title">
        <Icon rect={BannerSprites.SELECT_YOUR_HERO} label="Select Your Hero" />
      </h1>
      <div class="pd-shields">
        <For each={HeroClass.values}>
          {(heroClass, index) => (
            <button
              type="button"
              class={[
                'pd-shield',
                { 'pd-mastery': GameQueries.classInfo(heroClass).masteryUnlocked },
              ]}
              aria-pressed={selected() === heroClass ? 'true' : 'false'}
              // 原版按下就切换。键盘触发的点击 detail 是 0。
              onPointerDown={(event) => {
                if (event.button === 0) {
                  pick(heroClass);
                }
              }}
              onClick={(event) => {
                if (event.detail === 0) {
                  pick(heroClass);
                }
              }}
            >
              <Icon
                class="pd-avatar"
                rect={{
                  sheet: Assets.AVATARS,
                  x: index() * AVATAR_WIDTH,
                  y: 0,
                  width: AVATAR_WIDTH,
                  height: AVATAR_HEIGHT,
                }}
              />
              <span>{HeroClass.title(heroClass)}</span>
            </button>
          )}
        </For>
        <button
          type="button"
          class={['pd-challenge', { 'pd-locked': !victory }]}
          aria-label="Challenges"
          onClick={() => {
            if (victory) {
              openChallenges(stack, challenges(), (value) => {
                setChallenges(value);
                props.settings.setChallenges(value);
              });
            } else {
              openLockedChallenges(stack);
            }
          }}
        >
          <Icon rect={challenges() > 0 ? Icons.CHALLENGE_ON : Icons.CHALLENGE_OFF} />
        </button>
      </div>
      <Show when={isGameDamaged(selected())}>
        <p class="pd-unlock" role="alert">
          这个职业的存档读不出来。开新游戏时会把它另存一份。
        </p>
      </Show>
      <div class="pd-start-actions">
        <Show
          when={buttons().kind !== 'locked'}
          fallback={
            <p class="pd-unlock">
              To unlock this character class, slay the 3rd boss with any other class
            </p>
          }
        >
          <Show when={summary()}>
            {(info) => (
              <Button
                onClick={() => {
                  props.onLaunch({ kind: 'continue', heroClass: selected() });
                }}
              >
                <span class="pd-two-lines">
                  Load Game
                  <small class={{ 'pd-challenged': info().challenges }}>{info().summary}</small>
                </span>
              </Button>
            )}
          </Show>
          <Button
            onClick={() => {
              newGame(false);
            }}
          >
            <span class="pd-two-lines">
              New Game
              <Show when={summary()}>
                <small>Erase current game</small>
              </Show>
            </span>
          </Button>
        </Show>
      </div>
      <WindowHost stack={stack} />
    </div>
  );
}
