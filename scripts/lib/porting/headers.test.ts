// 源文件与测试文件文件头里的声明：哪些行算声明，行里的 Java 引用怎么拆，哪些行看到了却不采信。
import { describe, expect, it } from 'vitest';
import { headerOf, isTestFile, type ClaimLine } from './headers.ts';

const HERO = '/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java';
const MOB = '/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java';
const EMITTER = 'pd.ignore/original/PD-classes/com/watabou/noosa/particles/Emitter.java';

function claimsOf(fileName: string, text: string): readonly ClaimLine[] {
  const header = headerOf(fileName, text);
  expect(header.diagnostics).toBe(0);
  expect(header.skipped).toEqual([]);
  return header.claims;
}

/** 只有一行文件头声明的源文件。 */
function source(line: string): string {
  return `${line}\nexport const hero = 1;\n`;
}

describe('isTestFile', () => {
  it('test.ts 与 test.tsx 是测试文件，别的不算', () => {
    expect(isTestFile('Hero.test.ts')).toBe(true);
    expect(isTestFile('Hero.test.tsx')).toBe(true);
    expect(isTestFile('Hero.ts')).toBe(false);
    expect(isTestFile('Hero.spec.ts')).toBe(false);
    expect(isTestFile('latest.ts')).toBe(false);
  });
});

describe('源文件的「对应」行', () => {
  it('链接片段里的方法名拆成各项', () => {
    const [claim] = claimsOf('Hero.ts', source(`// 对应 [Hero.java](${HERO}#ready,actInteract)。`));
    expect(claim?.marker).toBe('对应');
    expect(claim?.line).toBe(1);
    expect(claim?.stray).toBe(false);
    expect(claim?.refs).toEqual([
      {
        form: 'link',
        path: HERO,
        items: ['ready', 'actInteract'],
        names: [],
        range: null,
        // `[` 在这一行的第 7 列：`//` 两列、空格、「对应」、空格。
        col: 7,
      },
    ]);
  });

  it('一行里多个链接用顿号分开，每个链接各有各的片段', () => {
    const [claim] = claimsOf(
      'Hero.ts',
      source(`// 对应 [Hero.java](${HERO}#ready)、[Mob.java](${MOB}#L20-L30)。`),
    );
    expect(claim?.refs.map((ref) => [ref.path, ref.items])).toEqual([
      [HERO, ['ready']],
      [MOB, ['L20-L30']],
    ]);
    // 第二个链接从第一个链接之后开始。
    const first = claim?.refs[0];
    const second = claim?.refs[1];
    if (first === undefined || second === undefined) throw new Error('应该有两个链接');
    expect(second.col).toBeGreaterThan(first.col + first.path.length);
  });

  it('没有片段的链接指整个文件', () => {
    const [claim] = claimsOf('Hero.ts', source(`// 对应 [Hero.java](${HERO})。`));
    expect(claim?.refs[0]?.items).toEqual([]);
  });

  it('「对应关系：」开头的行也算声明', () => {
    const [claim] = claimsOf('Hero.ts', source(`// 对应关系：[Hero.java](${HERO}#ready)。`));
    expect(claim?.marker).toBe('对应');
    expect(claim?.refs[0]?.items).toEqual(['ready']);
  });

  it('块注释里的声明：续行的星号和缩进不影响，行号是文件里的行号', () => {
    const [claim] = claimsOf(
      'Hero.ts',
      `/**\n * 英雄。\n * 对应 [Hero.java](${HERO}#ready)。\n */\nexport const hero = 1;\n`,
    );
    expect(claim?.line).toBe(3);
    expect(claim?.refs[0]?.items).toEqual(['ready']);
  });

  it('文件头里有两行声明就都收', () => {
    const claims = claimsOf(
      'Hero.ts',
      `// 对应 [Hero.java](${HERO}#ready)。\n// 对应 [Mob.java](${MOB}#act)。\nexport const hero = 1;\n`,
    );
    expect(claims.map((claim) => claim.line)).toEqual([1, 2]);
  });

  it('不带标记的说明行不算声明，也不算没采信', () => {
    const header = headerOf(
      'Hero.ts',
      `// 英雄的动作。\n// 对应 [Hero.java](${HERO}#ready)。\nexport const hero = 1;\n`,
    );
    expect(header.claims).toHaveLength(1);
    expect(header.skipped).toEqual([]);
  });
});

describe('旧写法：反引号里的路径加名字或行号', () => {
  it('反引号路径后面「含 a()、b()」的名字归这个引用', () => {
    const [claim] = claimsOf('Emitter.ts', source(`// 对应 \`${EMITTER}\`，含 burst()、pour()。`));
    expect(claim?.refs[0]).toEqual({
      form: 'code',
      path: EMITTER,
      items: [],
      names: ['burst', 'pour'],
      range: null,
      col: 7,
    });
  });

  it('「的 a()」也当名字，逗号分隔也认', () => {
    const [claim] = claimsOf('Hero.ts', source(`// 对应 \`${EMITTER}\` 的 burst(), pour()。`));
    expect(claim?.refs[0]?.names).toEqual(['burst', 'pour']);
  });

  it('调用写法 obj.emit() 不算名字', () => {
    const [claim] = claimsOf(
      'Emitter.ts',
      source(`// 对应 \`${EMITTER}\`，写法照原来的 emitter.emit()。`),
    );
    expect(claim?.refs[0]?.names).toEqual([]);
  });

  it('只写反引号路径时是整个文件，没有名字也没有行号段', () => {
    const [claim] = claimsOf('Emitter.ts', source(`// 对应 \`${EMITTER}\`。`));
    expect(claim?.refs[0]).toEqual({
      form: 'code',
      path: EMITTER,
      items: [],
      names: [],
      range: null,
      col: 7,
    });
  });

  it('「第 N–M 行」记成行号段，只写「第 N 行」时起止相同', () => {
    const [first] = claimsOf('Emitter.ts', source(`// 对应 \`${EMITTER}\` 第 12–20 行。`));
    expect(first?.refs[0]?.range).toEqual([12, 20]);
    const [second] = claimsOf('Emitter.ts', source(`// 对应 \`${EMITTER}\` 第 7 行。`));
    expect(second?.refs[0]?.range).toEqual([7, 7]);
  });

  it('裸路径：写成 pd.ignore/<仓库> 的 <路径> 时接成完整路径，「的 a()」当名字', () => {
    const [claim] = claimsOf(
      'Hero.ts',
      source(
        `// 对应 pd.ignore/original/Pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java 的 ready()。`,
      ),
    );
    // 裸路径照写的样子记，不加开头的斜杠。
    expect(claim?.refs[0]).toEqual({
      form: 'plain',
      path: 'pd.ignore/original/Pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java',
      items: [],
      names: ['ready'],
      range: null,
      col: 7,
    });
  });

  it('名字或行号段前面没有 Java 引用时算游离写法', () => {
    const header = headerOf('Emitter.ts', source('// 对应 含 burst()、pour()。'));
    expect(header.claims[0]?.stray).toBe(true);
    expect(header.claims[0]?.refs).toEqual([]);
    const ranged = headerOf('Emitter.ts', source('// 对应 第 12–20 行。'));
    expect(ranged.claims[0]?.stray).toBe(true);
  });

  it('名字写在引用前面、引用在后面时也是游离写法', () => {
    const [claim] = claimsOf('Emitter.ts', source(`// 对应 含 burst()，另见 \`${EMITTER}\`。`));
    expect(claim?.stray).toBe(true);
    expect(claim?.refs[0]?.names).toEqual([]);
  });
});

describe('测试文件的「覆盖：」行', () => {
  it('全角冒号', () => {
    const [claim] = claimsOf('Hero.test.ts', source(`// 覆盖：[Hero.java](${HERO}#ready)。`));
    expect(claim?.marker).toBe('覆盖');
    expect(claim?.refs[0]?.items).toEqual(['ready']);
  });

  it('半角冒号，多个链接用顿号分隔', () => {
    const [claim] = claimsOf(
      'Hero.test.ts',
      source(`// 覆盖: [Hero.java](${HERO}#ready)、[Mob.java](${MOB}#act)。`),
    );
    expect(claim?.marker).toBe('覆盖');
    expect(claim?.refs.map((ref) => ref.items)).toEqual([['ready'], ['act']]);
  });

  it('测试文件里以「对应」开头的行不采信，并说明原因', () => {
    const header = headerOf('Hero.test.ts', source(`// 对应 [Hero.java](${HERO}#ready)。`));
    expect(header.claims).toEqual([]);
    expect(header.skipped).toHaveLength(1);
    expect(header.skipped[0]?.reason).toContain('测试文件只认「覆盖：」');
  });
});

describe('看到了 Java 引用却不采信的行', () => {
  it('源文件里以「覆盖：」开头的行不采信', () => {
    const header = headerOf('Hero.ts', source(`// 覆盖：[Hero.java](${HERO}#ready)。`));
    expect(header.claims).toEqual([]);
    expect(header.skipped[0]?.reason).toContain('源文件只认「对应」');
  });

  it('文件头里不以标记开头的行（例如「参考」）不采信', () => {
    const header = headerOf(
      'Hero.ts',
      `// 参考 [Hero.java](${HERO}#ready) 的写法。\nexport const hero = 1;\n`,
    );
    expect(header.claims).toEqual([]);
    expect(header.skipped).toHaveLength(1);
    expect(header.skipped[0]?.line).toBe(1);
    expect(header.skipped[0]?.reason).toContain('不是以「对应」开头');
  });

  it('声明写在文件头之外时不采信，行号照报', () => {
    const header = headerOf(
      'Hero.ts',
      `import { x } from './x.ts';\n\n// 对应 [Hero.java](${HERO}#ready)。\nexport const hero = x;\n`,
    );
    expect(header.claims).toEqual([]);
    expect(header.skipped).toHaveLength(1);
    expect(header.skipped[0]?.line).toBe(3);
    expect(header.skipped[0]?.reason).toContain('声明不在文件头');
  });

  it('文件头之外不带标记的 Java 引用不报，那是普通的引用', () => {
    const header = headerOf(
      'Hero.ts',
      `// 英雄。\nexport const hero = 1;\n// 写法照 [Hero.java](${HERO}#ready)。\n`,
    );
    expect(header.claims).toEqual([]);
    expect(header.skipped).toEqual([]);
  });
});

describe('解析失败与没有文件头', () => {
  it('源码解析失败时 diagnostics 大于 0，不能当成没有声明', () => {
    const header = headerOf(
      'Hero.ts',
      `// 对应 [Hero.java](${HERO}#ready)。\nexport const hero = ;\n`,
    );
    expect(header.diagnostics).toBeGreaterThan(0);
    expect(header.claims).toEqual([]);
    expect(header.skipped).toEqual([]);
  });

  it('文件开头没有注释时没有声明', () => {
    const header = headerOf('Hero.ts', "import { x } from './x.ts';\nexport const hero = x;\n");
    expect(header).toEqual({ claims: [], skipped: [], diagnostics: 0 });
  });

  it('不是 Java 文件的链接不算引用', () => {
    const [claim] = claimsOf(
      'Hero.ts',
      source(`// 对应 [文档](../roadmap.md)、[Hero.java](${HERO}#ready)。`),
    );
    expect(claim?.refs).toHaveLength(1);
    expect(claim?.refs[0]?.path).toBe(HERO);
  });
});
