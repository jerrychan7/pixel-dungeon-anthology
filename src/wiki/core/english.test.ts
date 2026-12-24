import { describe, expect, it } from 'vitest';
import { englishGrammar } from './english';
import { trustedHtml } from './html';

const fixed = (text: string): string => String(englishGrammar(trustedHtml(text)));

describe('英文的单复数和冠词', () => {
  it('恰好一个时用单数，范围、小数和别的数不动', () => {
    expect(fixed('takes 1 turns, <bdi>1</bdi> levels')).toBe('takes 1 turn, <bdi>1</bdi> level');
    expect(fixed('0–1 turns, 1.1 turns, 1–3 turns, 21 turns')).toBe(
      '0–1 turns, 1.1 turns, 1–3 turns, 21 turns',
    );
  });

  it('元音开头的名字前面用 an', () => {
    expect(fixed('When a Animated statue and A <a href="x">Undead dwarf</a>')).toBe(
      'When an Animated statue and An <a href="x">Undead dwarf</a>',
    );
    expect(fixed('a Unique one; When A is at least D; a rat')).toBe(
      'a Unique one; When A is at least D; a rat',
    );
  });
});
