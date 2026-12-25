// 第二页三张操作表里有哪些行。新写的。

/** 每一行的编号和「怎样做」的句子；浏览器里的检查按编号一行一行做一次。 */
export const OPERATIONS = {
  gestures: [
    ['touch-walk', 'want.walk', 'how.tapCell'],
    ['touch-pan', 'want.pan', 'how.dragFinger'],
    ['touch-zoom', 'want.zoom', 'how.pinch'],
    ['touch-hold', 'want.hold', 'how.holdFinger'],
    ['touch-stop', 'want.stop', 'how.tapAnywhere'],
    ['touch-close', 'want.close', 'how.tapOutside'],
    ['touch-menu', 'want.menu', 'how.menuButton'],
    ['touch-bag', 'want.bag', 'how.bagButton'],
  ],
  mouse: [
    ['mouse-walk', 'want.walk', 'how.clickCell'],
    ['mouse-pan', 'want.pan', 'how.dragMouse'],
    ['mouse-zoom', 'want.zoom', 'how.zoomButtons'],
    ['mouse-hold', 'want.hold', 'how.holdMouse'],
    ['mouse-stop', 'want.stop', 'how.clickAnywhere'],
    ['mouse-close', 'want.close', 'how.clickOutside'],
    ['mouse-menu', 'want.menu', 'how.clickMenuButton'],
    ['mouse-bag', 'want.bag', 'how.clickBagButton'],
  ],
  keyboard: [
    ['key-walk', 'want.walk', 'how.noKeys'],
    ['key-zoom', 'want.zoom', 'how.zoomButtons'],
    ['key-hold', 'want.hold', 'how.shiftEnter'],
    ['key-stop', 'want.stop', 'how.esc'],
    ['key-close', 'want.close', 'how.esc'],
    ['key-menu', 'want.menu', 'how.escMenu'],
    ['key-bag', 'want.bag', 'how.menuKey'],
    ['key-focus', 'want.focus', 'how.tab'],
  ],
} as const;
