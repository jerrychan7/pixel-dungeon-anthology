import { describe, expect, it } from 'vitest';
import { BuffIcon } from '@content/BuffIcon';
import { Icons } from '@content/Icons';
import { openScene } from '../core/scene';
import { testCategory } from '../core/testing';
import { collect } from './collect';
import { LISTED, OMITTED } from './icons';
import { interfaceGuide } from '.';

testCategory(interfaceGuide);

describe('按图标找', () => {
  it('界面图标表里的每一项要么列出来，要么写明为什么不列', () => {
    const listed = new Set<string>(LISTED.map((one) => one.icon));
    const missing = Object.keys(Icons).filter(
      (name) => !listed.has(name) && !Object.hasOwn(OMITTED, name),
    );
    expect(missing).toEqual([]);
    expect(Object.keys(OMITTED).filter((name) => listed.has(name))).toEqual([]);
  });

  it('每个状态图标都有对应的状态', () => {
    openScene();
    const listed = new Set(collect().buffs.map((one) => one.icon));
    const missing = Object.entries(BuffIcon).filter(
      ([, icon]) => typeof icon === 'number' && icon !== BuffIcon.NONE && !listed.has(icon),
    );
    expect(missing).toEqual([]);
  });
});
