// 标签按下以后中途变得能点了，松手时算不算：原版只有捡东西的格子不算。

import type { CharLook } from '@logic/GameEvent';
import { present } from '@shared/at';
import { type JSX, renderToString } from '@solidjs/web';
import { expect, test, vi } from 'vitest';
import { AttackIndicator } from './AttackIndicator';
import { LootIndicator } from './LootIndicator';
import { ResumeButton } from './ResumeButton';
import { tagHandlers, type TagPress } from './Tag';

const tags = vi.hoisted((): TagPress[] => []);
vi.mock('./Tag', async (original) => ({
  ...(await original<typeof import('./Tag')>()),
  Tag: (props: TagPress) => {
    tags.push(props);
    return null;
  },
}));

// 测试在 Node 里跑，没有 PointerEvent；处理函数只读这两个字段。
// oxlint-disable-next-line typescript/no-unsafe-type-assertion, typescript/consistent-type-assertions
const event = { button: 0, detail: 1 } as PointerEvent;

/** 不能点时按下，能点了松手，返回这一次点了几下；再完整按一次，返回又点了几下。 */
function pressAcross(make: (state: { disabled: boolean; onClick: () => void }) => JSX.Element) {
  let disabled = true;
  let clicks = 0;
  renderToString(() =>
    make({
      get disabled() {
        return disabled;
      },
      onClick: () => {
        clicks += 1;
      },
    }),
  );
  const handlers = tagHandlers(present(tags.at(-1), '标签'));
  const tap = (between: () => void) => {
    handlers.onPointerDown(event);
    between();
    handlers.onPointerUp();
    handlers.onClick(event);
  };
  tap(() => {
    disabled = false;
  });
  const across = clicks;
  tap(() => {});
  return [across, clicks - across];
}

test('捡东西：不能点时按下的整次不算', () => {
  const loot = { key: 'k', topLeft: null, look: { image: 0, glowing: null } };
  expect(pressAcross((state) => LootIndicator(Object.assign(state, { loot })))).toEqual([0, 1]);
});

test('攻击：松手时能点就算', () => {
  const look: CharLook = { kind: 'RatSprite' };
  expect(
    pressAcross((state) => AttackIndicator(Object.assign(state, { look, flashKey: 1 }))),
  ).toEqual([1, 1]);
});

test('继续：松手时判断', () => {
  expect(pressAcross((state) => ResumeButton(state))).toEqual([1, 1]);
});
