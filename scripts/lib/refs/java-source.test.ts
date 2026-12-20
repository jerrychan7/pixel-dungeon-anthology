// 从 Java 文本里找类声明的结束行：类体左花括号所在的那一行，注解参数、注释、字符串里的花括号都不算。
import { describe, expect, it } from 'vitest';
import { declEndLine } from './java-source.ts';

describe('declEndLine', () => {
  it('左花括号和声明在同一行时就是这一行', () => {
    expect(declEndLine(['public class Hero {', '}'], 1)).toBe(1);
    expect(declEndLine(['package p;', '', 'class Hero {'], 3)).toBe(3);
  });

  it('注解参数里的花括号不算，圆括号里的花括号也不算', () => {
    expect(
      declEndLine(
        [
          '@SuppressWarnings({"unchecked", "rawtypes"})',
          'public class Hero implements Char {',
          '}',
        ],
        1,
      ),
    ).toBe(2);
    expect(declEndLine(['@Anno(values = foo(new String[] { "a" }))', 'class A {', '}'], 1)).toBe(2);
  });

  it('注解参数里括住字符串或字符的圆括号不改变圆括号的深度，注解参数跨行时也一样', () => {
    expect(declEndLine(['@Anno(value = "(")', 'class A {', '}'], 1)).toBe(2);
    expect(declEndLine(["@Anno(ch = '(')", 'class A {', '}'], 1)).toBe(2);
    expect(declEndLine(['@Anno(', '\tvalue = { "a" }', ')', 'class A {', '}'], 1)).toBe(4);
  });

  it('注释里的花括号不算：行注释、同一行的块注释、跨行的块注释', () => {
    expect(declEndLine(['// { 不是它', 'public class A { // { 也不是', '}'], 1)).toBe(2);
    expect(declEndLine(['/* { 不是它 */ class A {', '}'], 1)).toBe(1);
    expect(
      declEndLine(
        ['/* 注释从这一行开始，{ 在这里', '还在注释里 }', '到这里才结束 */ class A {', '}'],
        1,
      ),
    ).toBe(3);
    expect(declEndLine(['/*', ' * 见 {@link Foo}', ' */', 'class A {', '}'], 1)).toBe(4);
    expect(declEndLine(['/* 注释从这一行开始', '还在注释里', 'class A {', '}'], 1)).toBeNull();
  });

  it('字符串和字符字面量里的花括号不算，转义的引号也不提前结束字符串', () => {
    expect(declEndLine(['@Anno(value = "{", other = \'" { "\')', 'class A {', '}'], 1)).toBe(2);
    expect(declEndLine(['@Anno("\\" { ")', 'class A {', '}'], 1)).toBe(2);
  });

  it('从起始行开始找，起始行之前的行不看', () => {
    expect(declEndLine(['class Before {', '@Anno("x")', 'class After {', '}'], 2)).toBe(3);
  });

  it('到文件末尾都没有找到时是 null', () => {
    expect(declEndLine(['public class A'], 1)).toBeNull();
    expect(declEndLine(['@Anno({"a"})', 'class A'], 2)).toBeNull();
  });
});
