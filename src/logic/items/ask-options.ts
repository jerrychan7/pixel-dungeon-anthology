// 原版的 [WndOptions.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndOptions.java) 是窗口，画窗口归界面。
// 对应 [WndOptions.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndOptions.java#onSelect)。
// 这里是规则代码那一半：给出标题、正文和几个选项，玩家选了哪一项再继续。

import { ask } from '@logic/questions';

export interface OptionsContent {
  readonly title: string;
  readonly text: string;
  readonly options: readonly string[];
  // 能不能不选就关掉，不写是能。
  readonly closable?: boolean;
}

// then 收到选中的下标，从 0 数。没有选就关掉时不执行，和原版一样。
export function askOptions(content: OptionsContent, then: (index: number) => void): void {
  const { title, text, options, closable = true } = content;
  ask(
    {
      kind: 'dialog',
      icon: null,
      title,
      text,
      options: options.map((label) => ({ label, enabled: true })),
      closable,
    },
    (answer) => {
      if (answer === null) {
        return;
      }
      if (!('option' in answer)) {
        throw new TypeError('几个选项里选一个的问题，回答里没有选项。');
      }
      then(answer.option);
    },
  );
}
