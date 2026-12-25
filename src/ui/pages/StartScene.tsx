// 选职业页。背景的拱门由 App.tsx 画。
// 对应 [StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#StartScene,create,updateClass,startNewGame,ClassShield,onTouchDown:438-445,onBackPressed:314-316,ChallengeButton,GameButton,TXT_LOAD,TXT_NEW,TXT_ERASE,TXT_UNLOCK)。
// 这一页开的窗口在 start-windows.tsx。
// 对应 [StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#BUTTON_HEIGHT,GAP,WIDTH_P,WIDTH_L,shields,btnLoad,btnNewGame,huntressUnlocked,unlock,curClass,SECONDARY_COLOR_N,SECONDARY_COLOR_H,secondary,createChildren,layout,MIN_BRIGHTNESS,BASIC_NORMAL,BASIC_HIGHLIGHTED,MASTERY_NORMAL,MASTERY_HIGHLIGHTED,WIDTH,HEIGHT,SCALE,cl,avatar,name,emitter,brightness,normal,highlighted,update,highlight,updateBrightness,image)。

import { upperShown } from '@shared/i18n';
import { t } from '@ui/pages/i18n';
import { t as windowText } from '@ui/windows/i18n';
import { Assets } from '@content/Assets';
import { BannerSprites } from '@content/BannerSprites';
import { Icons } from '@content/Icons';
import { gridRect } from '@content/sheets';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { GameQueries } from '@logic/GameQueries';
import type { Settings } from '@platform/Settings';
import type { JSX } from '@solidjs/web';
import { createSignal, For, onSettled, Show } from 'solid-js';
import { Button } from '../widgets/Button';
import { clickOnPress, playClick, pressSound } from '../widgets/click';
import { Icon } from '../widgets/Icon';
import { isGameDamaged } from '../damaged-game';
import { WndError } from '../windows/WndError';
import { WindowStack } from '../windows/window-stack';
import { WindowHost } from '../windows/WindowHost';
import { ExitButton } from './ExitButton';
import { type LightSpeck, lightSpecks } from './page-data';
import { fitScale, focusPage, listenEscape } from './page-frame';
import type { Launch, NewGame } from './pages';
import { initialClass, newGameStep, startButtons } from './start-state';
import { openChallenges, openClass, openConfirm, openLockedChallenges } from './start-windows';
import { Words } from '../widgets/Words';
import '../widgets/widgets.css';
import './pages.css';
import './scenes.css';

const AVATAR_WIDTH = 24;
const AVATAR_HEIGHT = 28;

function Burst(props: { specks: readonly LightSpeck[] }) {
  return (
    <For each={props.specks}>
      {(speck) => (
        <span
          class="pd-light"
          aria-hidden="true"
          style={{
            left: `calc(var(--px) * ${speck.x * 2})`,
            top: `calc(var(--px) * ${speck.y * 2})`,
            'animation-delay': `${speck.delay}s`,
            '--angle': `${speck.angle}deg`,
          }}
        >
          <Icon rect={gridRect(Assets.SPECKS, 7, 2)} />
        </span>
      )}
    </For>
  );
}

export function StartScene(props: {
  settings: Settings;
  /** 上一次进地牢没有成功时要告诉玩家的话 */
  error: string | null;
  onLaunch: (launch: Launch) => void;
  /** 第一次玩时先去介绍页，介绍页关掉以后照 launch 开局 */
  onIntro: (launch: NewGame) => void;
  onBack: () => void;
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

  const newLaunch = (): NewGame => ({
    kind: 'new',
    heroClass: selected(),
    challenges: challenges(),
    skipFirstStory: false,
  });

  const newGame = (confirmed: boolean) => {
    const step = newGameStep(saved() !== null, confirmed, props.settings.intro());
    if (step === 'intro') {
      props.settings.setIntro(false);
      props.onIntro(newLaunch());
    } else if (step === 'start') {
      props.onLaunch(newLaunch());
    } else {
      openConfirm(stack, () => {
        newGame(true);
      });
    }
  };

  // 每按一次换一个对象，光点重新放一遍。
  const [burst, setBurst] = createSignal<{
    heroClass: HeroClass;
    specks: readonly LightSpeck[];
  } | null>(null);

  const shieldSound = pressSound(() => playClick('shield'));

  const pick = (heroClass: HeroClass) => {
    setBurst({ heroClass, specks: lightSpecks(AVATAR_WIDTH, AVATAR_HEIGHT, Math.random) });
    if (selected() === heroClass) {
      openClass(stack, heroClass);
    } else {
      setSelected(heroClass);
    }
  };

  onSettled(() => {
    focusPage();
    const stopScale = fitScale();
    const stopKeys = listenEscape(() => {
      if (stack.top === null) {
        props.onBack();
      } else {
        stack.back();
      }
    });
    if (props.error !== null) {
      const message = props.error;
      stack.open({
        label: windowText('WndError.title'),
        content: () => <WndError message={message} />,
      });
    }
    return () => {
      stopScale();
      stopKeys();
      stack.clear();
    };
  });

  return (
    <div class="pd-page pd-start">
      <h1 class="pd-start-title">
        <Icon rect={BannerSprites.SELECT_YOUR_HERO} label={t('StartScene.selectHero')} />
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
                  shieldSound.press();
                  pick(heroClass);
                }
              }}
              onClick={(event) => {
                shieldSound.click(event.detail === 0);
                if (event.detail === 0) {
                  pick(heroClass);
                }
              }}
            >
              <span class="pd-shield-image">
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
                <Show when={burst()?.heroClass === heroClass ? burst() : null} keyed>
                  {(current) => <Burst specks={current.specks} />}
                </Show>
              </span>
              {/* 原版显示 cl.name()，是全大写的枚举名。英文里它就是 title() 的大写，别的语言跟着译名走。 */}
              <span>{upperShown(HeroClass.title(heroClass))}</span>
            </button>
          )}
        </For>
        <button
          type="button"
          class={['pd-challenge', { 'pd-locked': !victory }]}
          aria-label={t('StartScene.challenges')}
          {...clickOnPress(() => {
            if (victory) {
              openChallenges(stack, challenges(), (value) => {
                setChallenges(value);
                props.settings.setChallenges(value);
              });
            } else {
              openLockedChallenges(stack);
            }
          })}
        >
          <Icon rect={challenges() > 0 ? Icons.CHALLENGE_ON : Icons.CHALLENGE_OFF} />
        </button>
      </div>
      <Show when={isGameDamaged(selected())}>
        <p class="pd-unlock" role="alert">
          {t('StartScene.damagedSave')}
        </p>
      </Show>
      <div class="pd-start-actions">
        <Show
          when={buttons().kind !== 'locked'}
          fallback={
            <p class="pd-unlock">
              <Words text={t('StartScene.unlock')} />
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
                  {t('StartScene.load')}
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
              {t('StartScene.newGame')}
              <Show when={summary()}>
                <small>{t('StartScene.erase')}</small>
              </Show>
            </span>
          </Button>
        </Show>
      </div>
      <ExitButton
        onClick={() => {
          props.onBack();
        }}
      />
      <WindowHost stack={stack} />
    </div>
  );
}
