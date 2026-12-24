// 通用检查报出来、但本来就该这样的地方。是毛病的要修，不往这里加。
// 每一条写到具体的屏、尺寸、语言、元素，被盖住的还要写盖住它的是什么。新写的。

import type { CheckName, Problem } from './checks';
import { RTL_LANGUAGES, type TestedLanguage } from './env';

export interface Where {
  readonly screen: string;
  readonly size: string;
  readonly code: TestedLanguage;
}

interface Exception {
  readonly check: CheckName;
  readonly screens: readonly string[];
  readonly sizes: readonly string[];
  /** 'any' 只给和文字无关的装饰图 */
  readonly codes: readonly TestedLanguage[] | 'any';
  /** 出问题的元素要匹配的 CSS 选择器 */
  readonly element: string;
  /** 元素上的文字 */
  readonly text?: RegExp;
  /** 被盖住时：盖住它的元素要匹配的选择器 */
  readonly by?: string;
  /** 横向放不下时：伸出去的是什么，整个匹配 */
  readonly sticking?: string;
  readonly reason: string;
}

const PHONES = ['320×568@2', '390×844@3'];
const TITLE_SCREENS = ['标题页', '标题页加语言没载到的提示', '标题页加离开地牢带回的话'];

const EXCEPTIONS: readonly Exception[] = [
  {
    check: 'text',
    screens: ['排行榜里的数据页', '排行榜里的物品页', '排行榜里的徽章页'],
    sizes: PHONES,
    codes: ['mirror-rtl'],
    element: 'button.pd-tab',
    reason:
      '测试语言在英文两边加方括号，长出四个字符，标签放不下；从左往右排也一样伸出去，和方向无关。',
  },
  {
    check: 'covered',
    screens: ['地牢界面加选格子的提示', '地牢界面加投掷的提示', '地牢界面加法杖的提示'],
    sizes: PHONES,
    codes: [
      'ar',
      'be',
      'cs',
      'de',
      'el',
      'en',
      'eo',
      'es',
      'fr',
      'he',
      'hu',
      'id',
      'it',
      'ko',
      'ms',
      'nl',
      'pl',
      'pt-BR',
      'ru',
      'sv',
      'tr',
      'uk',
      'vi',
      'zh-Hans',
      // 从右往左时两者一起换到左边。
      ...RTL_LANGUAGES,
    ],
    element: 'button.pd-tag:has(.pd-tag-target)',
    by: '.pd-toast',
    reason:
      '原版 GameScene.prompt 把提示条放在离屏幕底 60 处，最后加进场景，本来就盖在 AttackIndicator 上面。' +
      '手机竖屏上提示条宽到右边时盖住攻击按钮一角。',
  },
  {
    check: 'text',
    screens: TITLE_SCREENS,
    sizes: ['390×844@3', '844×390@3'],
    codes: ['es', 'pt-BR'],
    element: 'button.pd-dashboard-item',
    text: /^(Clasificación|Classificação)$/,
    reason: '原版 DashboardItem 的名字居中在图下面，没有外框，比图宽的名字伸到两边。',
  },
  {
    check: 'text',
    screens: ['选职业页，没有存档', '选职业页，有存档', '选职业页，职业没解锁'],
    sizes: ['390×844@3'],
    codes: ['fr'],
    element: 'button.pd-shield',
    text: /^CHASSERESSE$/,
    reason: '原版 ClassShield 的职业名居中在头像下面，没有外框，长名字伸到两边。',
  },
  {
    check: 'covered',
    screens: ['标题页加离开地牢带回的话'],
    sizes: ['320×568@2'],
    codes: ['de', 'fr'],
    element: 'button.pd-dashboard-item',
    by: 'p.save-warning',
    reason: '最小的屏幕上这句话很高，盖住下面一排图标的上沿。它只在存档失败后出现，可以关掉。',
  },
  {
    check: 'scroll',
    screens: [
      ...TITLE_SCREENS,
      '标题页的设置',
      '语言列表',
      '语言按钮打开的语言列表',
      '正在换语言的语言列表',
      '换语言失败的窗口',
    ],
    sizes: PHONES,
    codes: 'any',
    element: '.pd-title-page',
    sticking: 'span.pd-torches>canvas.pd-torch-canvas',
    reason: '画火焰的画布比火把大一圈，让火星飞出去；窄屏上画布伸出屏幕两边，页面裁掉它。',
  },
  {
    check: 'scroll',
    screens: ['排行榜', '排行榜里的数据页', '排行榜里的物品页', '排行榜里的徽章页'],
    sizes: PHONES,
    codes: 'any',
    element: '.pd-page',
    sticking: 'span.pd-record-shield>span.pd-flare.pd-flare-record',
    reason: '原版排行榜在每一行的盾牌后面转一圈光芒，靠屏幕左边的那部分在屏幕外面。',
  },
];

function matches(e: Exception, at: Where, problem: Problem): boolean {
  return (
    e.check === problem.check &&
    e.screens.includes(at.screen) &&
    e.sizes.includes(at.size) &&
    (e.codes === 'any' || e.codes.includes(at.code)) &&
    problem.target.matches(e.element) &&
    (e.text?.test(problem.target.textContent) ?? true) &&
    (e.by === undefined || problem.by?.closest(e.by) != null) &&
    (e.sticking === undefined || problem.sticking === e.sticking)
  );
}

export const unexpected = (at: Where, problems: readonly Problem[]): Problem[] =>
  problems.filter((problem) => !EXCEPTIONS.some((e) => matches(e, at, problem)));
