import { Assets } from '@content/Assets';

/** 进游戏以前要载入的全部图片。声音另外处理。 */
export function imageNames(): string[] {
  return Object.values(Assets).filter(
    (value): value is string => typeof value === 'string' && value.endsWith('.png'),
  );
}
