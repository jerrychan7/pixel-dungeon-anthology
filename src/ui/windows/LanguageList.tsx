// 设置窗口里选语言的列表，只列英文和有译文的语言。原版没有这一项。新写的。

import { For } from 'solid-js';
import { GameInput } from '@logic/GameInput';
import type { LanguageCode } from '@shared/languages';
import { choices, switchLanguage, wantedLanguage } from '../language-session';
import { Button } from '../widgets/Button';
import { languageLabel } from './language-label';

export function LanguageList(props: {
  /** 在地牢里时，换语言前要先存档。 */
  inGame: boolean;
  onBack: () => void;
}) {
  const choose = (code: LanguageCode) => {
    if (code === wantedLanguage()) {
      props.onBack();
      return;
    }
    if (props.inGame) {
      GameInput.save();
    }
    // 存档写不进去时页面不刷新，界面另有「存档没有写成功」的提示。
    switchLanguage(code).catch((error: unknown) => {
      console.error(error);
    });
  };
  return (
    <div class="pd-languages">
      <For each={choices}>
        {(choice) => {
          const { code, percent } = choice;
          return (
            <Button
              tone={code === wantedLanguage() ? 'highlighted' : undefined}
              onClick={() => {
                choose(code);
              }}
            >
              <span lang={code}>{languageLabel(code, percent)}</span>
            </Button>
          );
        }}
      </For>
    </div>
  );
}
