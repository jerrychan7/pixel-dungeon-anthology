// 编译出的组件代码从这里取 Solid 的函数，由 scripts/wiki/load.ts 指定。只换掉 escape，其余原样转出去。
//
// 每个填进标签里的值都经过 escape。Solid 遇到不认识的对象时什么都不写，也不报：把取数结果里的
// { min, max } 直接写进花括号，那一格就是空的，类型检查也看不出来，因为组件的类型允许任何对象。这里
// 换成抛错，打包、开发服务器、命令行和 wiki:compare 都会停下来。测试由 vite.config.ts 里的插件编译，
// 不经过这里。

import { escape as solidEscape } from '@solidjs/web';

export {
  applyRef,
  createComponent,
  For,
  memo,
  mergeProps,
  scope,
  Show,
  ssr,
  ssrAttribute,
  ssrClassName,
  ssrElement,
  ssrElementAttribute,
  ssrGroup,
  ssrHydrationKey,
  ssrLinkClaim,
  ssrStyle,
  ssrStyleProperties,
  ssrStyleProperty,
} from '@solidjs/web';

/** 原样返回能显示的值，值里有别的对象时抛错。函数是到用时才算的一格，算出来再查。 */
export function shown(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(shown);
  }
  if (typeof value === 'function') {
    return () => shown(Reflect.apply(value, undefined, []));
  }
  // Solid 渲染好的一段带着 $ 这个记号。
  if (typeof value === 'object' && value !== null && !('$' in value)) {
    throw new TypeError(
      `填进页面的不是文字也不是组件：${JSON.stringify(value)}。范围用 span()，别的数据先换成文字。`,
    );
  }
  return value;
}

export function escape(value: unknown, attribute?: boolean): unknown {
  return solidEscape(attribute === true ? value : shown(value), attribute);
}
