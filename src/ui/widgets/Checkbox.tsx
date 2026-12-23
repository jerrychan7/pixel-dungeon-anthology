// 对应 [CheckBox.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/CheckBox.java#CheckBox,checked:24-24,layout,checked:47-49,checked:51-56,onClick)。
// 用浏览器自己的勾选框，外观换成图标。按下时放点击声，键盘用空格勾选时同样放。

import { Icons } from '@content/Icons';
import { playClick } from './click';
import { Icon } from './Icon';

export function Checkbox(props: {
  label: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label
      class="pd-checkbox frame--button"
      onPointerDown={(event) => {
        if (event.button === 0 && props.disabled !== true) {
          playClick();
        }
      }}
    >
      <span>{props.label}</span>
      <input
        type="checkbox"
        class="pd-visually-hidden"
        checked={props.checked}
        disabled={props.disabled}
        onKeyDown={(event) => {
          if (event.key === ' ' && !event.repeat) {
            playClick();
          }
        }}
        onChange={(event) => {
          props.onChange(event.currentTarget.checked);
        }}
      />
      <Icon rect={props.checked ? Icons.CHECKED : Icons.UNCHECKED} />
    </label>
  );
}
