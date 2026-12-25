// 选职业页开的窗口。
// 对应 [StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#updateClass,startNewGame,onClick,TXT_REALLY,TXT_WARNING,TXT_YES,TXT_NO,TXT_WIN_THE_GAME)

import type { HeroClass } from '@logic/actors/hero/HeroClass';
import { GameQueries } from '@logic/GameQueries';
import type { JSX } from '@solidjs/web';
import { WndChallenges } from '../windows/WndChallenges';
import { WndClass } from '../windows/WndClass';
import { WndDialog } from '../windows/WndDialog';
import type { WindowStack } from '../windows/window-stack';
import { t } from '@ui/pages/i18n';
import { t as windowText } from '@ui/windows/i18n';

type Stack = WindowStack<() => JSX.Element>;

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
