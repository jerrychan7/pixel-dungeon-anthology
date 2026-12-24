// 用浏览器把页面上已经载入的字体里的一个字画成像素。新写的。

/**
 * family 是字体名，size 是它的像素字号：按这个字号画，字体的一个像素正好是画布的一个像素。
 * 返回的函数画一个字或一段字，高 height 像素，基线在第 baseLine 行的上边；宽度是步进加描边多出的列。
 * 描边在字体里。side 是左右两边各多留几列，给伸到步进外面的笔画。字体里没有的字浏览器用系统字体画。
 * 书写方向按内容定：含阿拉伯字母或希伯来字母时从右往左，否则从左往右。不设的话画笔继承页面的
 * 方向，从右往左的页面里 +15 会画成 15+。
 */
export function rasterizer(family: string, size: number, side = 0) {
  return (
    text: string,
    height: number,
    baseLine: number,
  ): { width: number; data: Uint8ClampedArray } => {
    const canvas = new OffscreenCanvas(1, height);
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (context === null) {
      throw new Error('画字要用的二维画布建不出来。');
    }
    const font = `${size}px ${family}, system-ui, sans-serif`;
    const direction = /[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(text) ? 'rtl' : 'ltr';
    context.font = font;
    context.direction = direction;
    // 像素字体的描边在字形里，字形右移了一列，右边多 1 列。
    const width = Math.max(1, Math.round(context.measureText(text).width) + 1 + side * 2);
    // 改画布大小会清掉画笔的设置，要重新设。
    canvas.width = width;
    context.font = font;
    context.direction = direction;
    // 默认的 start 在从右往左时是右端，文字会画到画布外面。
    context.textAlign = 'left';
    context.textBaseline = 'alphabetic';
    context.fillStyle = '#fff';
    context.fillText(text, side, baseLine);
    return { width, data: context.getImageData(0, 0, width, height).data };
  };
}
