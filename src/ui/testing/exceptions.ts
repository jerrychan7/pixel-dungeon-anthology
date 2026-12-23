// 通用检查报出来、但本来就该这样的地方。每一条写清楚原因；是毛病的要修，不往这里加。新写的。

import type { CheckName, Problem } from './checks';

export interface Where {
  readonly screen: string;
  readonly size: string;
  readonly code: string;
}

interface Exception {
  readonly check: CheckName;
  readonly screen: RegExp;
  readonly element: RegExp;
  readonly size?: RegExp;
  readonly code?: RegExp;
  readonly reason: string;
}

const EXCEPTIONS: readonly Exception[] = [
  {
    check: 'covered',
    screen: /选格子的提示/,
    element: /^button\.pd-tag/,
    size: /^(320×568|390×844)/,
    reason:
      '原版 GameScene.prompt 把提示条放在离屏幕底 60 处，最后加进场景，本来就盖在 AttackIndicator 上面。' +
      '手机竖屏上提示条宽到右边时盖住攻击按钮一角。',
  },
  {
    check: 'text',
    screen: /^标题页/,
    element: /^button\.pd-dashboard-item/,
    reason:
      '原版 DashboardItem 的名字居中在图下面，没有外框，比图宽的名字伸到两边。叠到旁边名字上会另外报。',
  },
  {
    check: 'text',
    screen: /^选职业页/,
    element: /^button\.pd-shield/,
    reason:
      '原版 ClassShield 的职业名居中在头像下面，没有外框，长名字伸到两边。叠到旁边名字上会另外报。',
  },
  {
    check: 'covered',
    screen: /^标题页加离开地牢带回的话$/,
    element: /^button\.pd-dashboard-item/,
    size: /^320×568/,
    reason: '最小的屏幕上这句话很高，盖住下面一排图标的上沿。它只在存档失败后出现，可以关掉。',
  },
];

export function unexpected(at: Where, problems: readonly Problem[]): Problem[] {
  return problems.filter(
    (problem) =>
      !EXCEPTIONS.some(
        (e) =>
          e.check === problem.check &&
          e.screen.test(at.screen) &&
          e.element.test(problem.element) &&
          (e.size?.test(at.size) ?? true) &&
          (e.code?.test(at.code) ?? true),
      ),
  );
}
