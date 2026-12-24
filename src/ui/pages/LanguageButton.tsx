// 标题页设置按钮旁边的语言按钮，点了打开语言列表。看不懂当前语言的玩家不用先找到设置。
// 照 Easier Sprouted PD 的 [LanguageButton.java](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/LanguageButton.java#LanguageButton,image,createChildren,updateIcon,layout,onTouchDown,onTouchUp,onClick) 写的。
// espd 按译文的状态把图标染红或染橙，这里不染色。

import { ENGLISH_LANGUAGE_WORD } from '@shared/languages';
import { t } from '@ui/windows/i18n';
import icon from 'virtual:language-icon';
import { useSaid } from '../language-said';
import { clickOnPress } from '../widgets/click';

// 看不懂当前语言的玩家也要认得出这个按钮，所以名称里带上英文。
function accessibleName(): string {
  const label = t('Language.label');
  return label === ENGLISH_LANGUAGE_WORD ? label : `${label} (${ENGLISH_LANGUAGE_WORD})`;
}

export function LanguageButton(props: { onClick: () => void }) {
  const said = useSaid();
  return (
    <button
      type="button"
      class="pd-lang"
      aria-label={said(accessibleName)}
      {...clickOnPress(() => {
        props.onClick();
      })}
    >
      {/* 和设置图标一样用背景图：<img> 默认能拖动，按住稍微移动会丢掉点击。 */}
      <span class="pd-sprite" style={{ 'background-image': `url("${icon}")` }} aria-hidden="true" />
    </button>
  );
}
