// 测试里查浏览器画一段字时实际用到的字体。字体里没有某个字时浏览器换用系统字体，只看样式里的
// 样式里写的字体名看不出来。新写的。

import { cdp } from 'vitest/browser';

type PageNode = Awaited<ReturnType<typeof documentNode>>;
const documentNode = async () =>
  (await cdp().send('DOM.getDocument', { depth: -1, pierce: true })).root;

/** 测试页在一个 iframe 里，找出它的文档。 */
function testDocument(node: PageNode): PageNode | undefined {
  if (node.contentDocument?.documentURL === document.URL) {
    return node.contentDocument;
  }
  for (const child of [...(node.children ?? []), ...(node.contentDocument?.children ?? [])]) {
    const found = testDocument(child);
    if (found !== undefined) {
      return found;
    }
  }
  return undefined;
}

/** 选择器选中的每个元素，画它的字时实际用到的字体。custom 为假的是系统字体。 */
export async function fontsUsed(
  selector: string,
): Promise<{ family: string; custom: boolean }[][]> {
  const chrome = cdp();
  await chrome.send('DOM.enable');
  await chrome.send('CSS.enable');
  const own = testDocument(await documentNode());
  if (own === undefined) {
    throw new Error('找不到测试页的文档');
  }
  const { nodeIds } = await chrome.send('DOM.querySelectorAll', { nodeId: own.nodeId, selector });
  return Promise.all(
    nodeIds.map(async (nodeId) => {
      const { fonts } = await chrome.send('CSS.getPlatformFontsForNode', { nodeId });
      return fonts.map(({ familyName, isCustomFont }) => ({
        family: familyName,
        custom: isCustomFont,
      }));
    }),
  );
}
