// 对应 [Chrome.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Chrome.java#get)。
// CSS 的 border-image 只能用整张图，所以启动时用小画布把每一种外框单独切出来。九种外框的数据和
// 切法在 chrome-patches.ts。

import { Assets } from '@content/Assets';
import { assetUrl } from './assets';
import { loadImage } from './load-image';
import { cutChrome } from './chrome-patches';
import { installMirroredStatus } from './status-rtl';

export { Chrome, chromeCss, type ChromeType, type NinePatch } from './chrome-patches';

/** 切图并装上样式，启动时调用一次，和语言无关。图片读不出来时拒绝。 */
export async function installChrome(document: Document): Promise<void> {
  const image = await loadImage(assetUrl(Assets.CHROME));
  cutChrome(document, image);

  // 从右往左时状态栏另用一张翻过的底图。什么语言都先做好，换语言时不用再切图。
  await installMirroredStatus(document);
}
