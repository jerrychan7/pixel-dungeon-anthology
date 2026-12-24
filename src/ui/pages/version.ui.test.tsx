// 标题页和关于页写的原版版本号和 upstream.lock.json 的 ported 一致，从右往左时各段次序不乱。新写的。

import { present } from '@shared/at';
import { t } from '@ui/pages/i18n';
import { expect, test, vi } from 'vitest';
import { version } from '../../../package.json';
import lock from '../../../upstream.lock.json';
import { settle, setUp, show } from '../testing/env';
import { loadImages } from '../testing/browser';
import { VIEWPORTS } from '../testing/viewports';
import { AboutScene } from './AboutScene';
import { TitleScene } from './TitleScene';

// 火把画在 WebGL 画布上，要先载好图；这里只查角上的字。
vi.mock('./Torches', () => ({ Torches: () => null }));

const ORIGINAL = lock['original/pixel-dungeon'].ported;

/** 这段文字在页面上从左到右显示成什么样：逐字量位置再按横坐标排。 */
function shownOrder(node: Node): string {
  const range = document.createRange();
  return Array.from(node.textContent ?? '')
    .map((char, index) => {
      range.setStart(node, index);
      range.setEnd(node, index + 1);
      return { char, left: range.getBoundingClientRect().left };
    })
    .toSorted((a, b) => a.left - b.left)
    .map(({ char }) => char)
    .join('')
    .replaceAll(/[\u2066-\u2069]/g, '');
}

const PHONE = present(VIEWPORTS[1], '常见手机竖屏');
// 页面只把它交给画布，画布在这里换掉了。
// oxlint-disable-next-line typescript/consistent-type-assertions, typescript/no-unsafe-type-assertion
const images = {} as Parameters<typeof TitleScene>[0]['images'];
const none = (): void => {};

test.each(['en', 'ar', 'he'] as const)(
  '%s：两处都带 upstream.lock.json 里 ported 的版本',
  async (code) => {
    await setUp(PHONE, code);
    await loadImages();

    show(() => <TitleScene images={images} onOpen={none} />);
    await settle();
    const corner = present(document.querySelector('.pd-version bdi')?.firstChild, '角上的版本号');
    expect(shownOrder(corner)).toBe(`v ${version} (PD ${ORIGINAL})`);

    const about = show(() => <AboutScene onBack={none} />);
    await settle();
    const sentence = t('AboutScene.portedFrom', { game: `Pixel Dungeon ${ORIGINAL}` });
    const line = Array.from(about.querySelectorAll('.pd-about-text p')).find(
      (p) => p.textContent === sentence,
    );
    expect(shownOrder(present(line?.firstChild, '移植自哪一版的那一句'))).toContain(
      `Pixel Dungeon ${ORIGINAL}`,
    );
  },
);
