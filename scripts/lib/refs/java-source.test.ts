// 从 Java 文本里找类声明的结束行：类体左花括号所在的那一行，注解参数、注释、字符串里的花括号都不算。
// 也找字段、常量、枚举常量紧挨在前面的注解从哪一行开始：连续注解、跨行注解都算，空行、Javadoc、普通注释不算。
import { describe, expect, it } from 'vitest';
import { annotationStartLine, declEndLine, hasMethodBody } from './java-source.ts';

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

describe('annotationStartLine', () => {
  it('没有注解、或者声明上面是空行、Javadoc、普通注释时返回声明行', () => {
    expect(annotationStartLine(['public int x;'], 1)).toBe(1);
    expect(annotationStartLine(['public int x;', 'private int y;'], 2)).toBe(2);
    expect(annotationStartLine(['@Deprecated', '', 'public int x;'], 3)).toBe(3);
    expect(annotationStartLine(['@Deprecated', '/** doc */', 'public int x;'], 3)).toBe(3);
    expect(annotationStartLine(['@Deprecated', '// note', 'public int x;'], 3)).toBe(3);
    expect(annotationStartLine(['@Deprecated', '/* note */', 'public int x;'], 3)).toBe(3);
  });

  it('紧挨在前面的单个注解算进去；Javadoc、注释在注解上面时不并入', () => {
    expect(annotationStartLine(['@Deprecated', 'public int x;'], 2)).toBe(1);
    expect(annotationStartLine(['package p;', '', '@Deprecated', '\tpublic int x;'], 4)).toBe(3);
    expect(annotationStartLine(['/** doc */', '// note', '@Deprecated', 'public int x;'], 4)).toBe(
      3,
    );
  });

  it('连续多个注解从最上面那一行算起', () => {
    expect(
      annotationStartLine(
        ['@Getter', '@Setter', '@Packable(defaultValue = "x")', 'public int x;'],
        4,
      ),
    ).toBe(1);
    expect(
      annotationStartLine(['@SuppressLint("UseSparseArrays")', '@NotNull', 'int[] x;'], 3),
    ).toBe(1);
  });

  it('跨行注解从注解开头算起，参数里的括号、花括号、字符串、字符和注释不打断它', () => {
    expect(
      annotationStartLine(
        ['@SuppressWarnings({', '    "unchecked",', '    "rawtypes"', '})', 'public int x;'],
        5,
      ),
    ).toBe(1);
    expect(
      annotationStartLine(['@Anno(', '    value = "(",', "    other = ')',", ')', 'int x;'], 5),
    ).toBe(1);
    expect(
      annotationStartLine(['@Anno( // open', '    value = ")"', '    /* ) */', ')', 'int x;'], 5),
    ).toBe(1);
    expect(
      annotationStartLine(['@Anno(', '    value = { "a", "b" }', ') // done', 'int x;'], 4),
    ).toBe(1);
  });

  it('跨行注解上面还有连续注解时一起算进去', () => {
    expect(
      annotationStartLine(['@Deprecated', '@Anno(', '    value = 1', ')', 'public int x;'], 5),
    ).toBe(1);
  });

  it('注解行末尾的行注释不算进注解，结束引号后面只跟注释仍算这一行', () => {
    expect(annotationStartLine(['@Deprecated // old', 'public int x;'], 2)).toBe(1);
    expect(annotationStartLine(['@Anno("x") // note', 'public int x;'], 2)).toBe(1);
  });

  it('不是注解的圆括号行不会把上面的注解连进来', () => {
    expect(annotationStartLine(['foo(1)', 'bar)', 'private int x;'], 3)).toBe(3);
    expect(annotationStartLine(['@Override', 'public void m() {', '}', 'int x;'], 4)).toBe(4);
    expect(annotationStartLine(['@Anno(', '    value = 1)', 'int x;'], 3)).toBe(1);
    expect(annotationStartLine(['class A {', '    void m() {', '    }', '    int x;'], 4)).toBe(4);
  });

  it('带包名的注解和前后有空白的注解写法', () => {
    expect(annotationStartLine(['@java.lang.Deprecated', 'int x;'], 2)).toBe(1);
    expect(annotationStartLine(['    @Deprecated   ', 'int x;'], 2)).toBe(1);
  });
});

describe('hasMethodBody', () => {
  it.each([
    ['有花括号', ['void a() {', '}'], true],
    ['抽象方法', ['public abstract void a();'], false],
    ['接口方法，参数折行', ['void a( int x,', '\tint y );'], false],
    ['注解参数里的花括号和分号不算', ['@SuppressWarnings({";"})', 'void a() {}'], true],
    ['注释里的花括号不算', ['abstract void a() /* { */ // {', ';'], false],
  ])('%s', (_, lines, expected) => {
    expect(hasMethodBody(lines, 1)).toBe(expected);
  });
});
