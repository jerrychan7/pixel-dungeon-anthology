// 选职业页开的窗口。
// 对应 [StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#updateClass,startNewGame,onClick,TXT_REALLY,TXT_WARNING,TXT_YES,TXT_NO,TXT_WIN_THE_GAME)
// 对应 [IntroScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/IntroScene.java#create)。介绍只是一个故事窗口，在这一页上开。
// 对应 [IntroScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/IntroScene.java#IntroScene)。

import { INTRO_TEXT } from '@content/story-texts';
import type { HeroClass } from '@logic/actors/hero/HeroClass';
import { GameQueries } from '@logic/GameQueries';
import type { JSX } from '@solidjs/web';
import { WndChallenges } from '../windows/WndChallenges';
import { WndClass } from '../windows/WndClass';
import { WndDialog } from '../windows/WndDialog';
import { WndStory } from '../windows/WndStory';
import type { WindowStack } from '../windows/window-stack';
import { t } from '@ui/pages/i18n';
import { t as windowText } from '@ui/windows/i18n';

type Stack = WindowStack<() => JSX.Element>;

export function openIntro(stack: Stack, start: () => void): void {
  const key: number = stack.open({
    label: windowText('WndStory.label'),
    frame: 'scroll',
    // 按返回键或点外面关掉，也接着开局。
    onDismiss: start,
    content: () => (
      <WndStory
        text={INTRO_TEXT}
        onClose={() => {
          if (stack.close(key)) {
            start();
          }
        }}
      />
    ),
  });
}

export function openConfirm(stack: Stack, onYes: () => void): void {
  const title = t('StartScene.really');
  const key: number = stack.open({
    label: title,
    content: () => (
      <WndDialog
        title={title}
        text={t('StartScene.warning')}
        options={[
          { label: t('StartScene.yes'), enabled: true },
          { label: t('StartScene.no'), enabled: true },
        ]}
        onOption={(index) => {
          // 原版的「No」只关窗口。
          if (stack.close(key) && index === 0) {
            onYes();
          }
        }}
      />
    ),
  });
}

export function openClass(stack: Stack, heroClass: HeroClass): void {
  const info = GameQueries.classInfo(heroClass);
  stack.open({
    label: info.title,
    frame: 'tab-set',
    content: () => (
      <WndClass
        title={info.title}
        perks={info.perks}
        mastery={info.masteryUnlocked ? info.mastery : null}
      />
    ),
  });
}

export function openChallenges(
  stack: Stack,
  checked: number,
  onChange: (checked: number) => void,
): void {
  stack.open({
    label: windowText('WndChallenges.title'),
    content: () => <WndChallenges checked={checked} onChange={onChange} />,
  });
}

export function openLockedChallenges(stack: Stack): void {
  const text = t('StartScene.winTheGame');
  stack.open({ label: text, content: () => <WndDialog title="" text={text} /> });
}
