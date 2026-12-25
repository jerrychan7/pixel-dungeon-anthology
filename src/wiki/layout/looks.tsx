// 三种外观：名字、浏览器工具栏的颜色、写在 <head> 里的脚本，和选外观的一栏。
// 三种用同一份 HTML，差别只在样式表（style/）。设计见 docs/architecture/wiki-looks.md。

import { readFileSync } from 'node:fs';
import type { LanguageCode } from '@shared/languages';
import { siteKey } from '@shared/storage-names';
import { draftText } from '../core/draft-format';
import { scriptCode } from '../core/markup';
import { draft } from './draft';

/**
 * 第一个是默认的外观。name 存在读者的浏览器里，发布以后不改。color 是这种外观页首的底色，手机浏览器
 * 用它画工具栏；和样式表里的 --bar 相同，由测试核对。
 */
export const LOOKS = [
  { name: 'dungeon', color: '#0b0c0f', title: 'lookDungeon', note: 'lookDungeonNote' },
  { name: 'night', color: '#1b1b1d', title: 'lookNight', note: 'lookNightNote' },
  { name: 'parchment', color: '#191714', title: 'lookParchment', note: 'lookParchmentNote' },
] as const;

export const DEFAULT_LOOK = LOOKS[0];

/** 选过的外观存在这个名字下，全部语言共用。 */
export const LOOK_KEY = siteKey('wiki-look');

// 每一页都带着这段脚本，去掉整行的注释和缩进。
const SCRIPT = scriptCode(
  readFileSync(new URL('./look-inline.js', import.meta.url), 'utf8')
    .replaceAll(/^ *\/\/.*\n/gm, '')
    .replaceAll(/^ +/gm, ''),
);

/** 放进 <head>，在样式表前面。 */
export function LookHead() {
  return (
    <>
      <meta name="theme-color" content={DEFAULT_LOOK.color} />
      <script
        data-key={LOOK_KEY}
        data-colors={LOOKS.map(({ name, color }) => `${name}=${color}`).join(' ')}
        innerHTML={SCRIPT}
      />
    </>
  );
}

/** 选外观的一栏里的内容。没有脚本时打开它的按钮不显示。 */
export function LookChoices(props: { language: LanguageCode }) {
  const own = (key: keyof typeof draft): string => draftText(draft[key], props.language);
  return (
    <fieldset>
      <legend>{own('look')}</legend>
      {LOOKS.map(({ name, title, note }) => (
        <label>
          {/* 不让浏览器刷新以后填回上次的选择，选中哪个由脚本按存下的定。 */}
          <input
            type="radio"
            name="look"
            value={name}
            checked={name === DEFAULT_LOOK.name}
            autocomplete="off"
          />
          <span class={`thumb ${name}`} aria-hidden="true" />
          <span>
            <b>{own(title)}</b>
            <small>{own(note)}</small>
          </span>
        </label>
      ))}
    </fieldset>
  );
}
