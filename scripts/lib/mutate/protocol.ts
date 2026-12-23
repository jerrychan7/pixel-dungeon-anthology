// run.ts 和 host.ts 之间传的消息。
import type { Mutation } from './mutations.ts';

/** 起 host.ts 时作为第一个参数传给它（JSON）。 */
export interface HostSetup {
  readonly repoRoot: string;
  /** 源文件的绝对路径。 */
  readonly file: string;
  readonly tests: readonly string[];
  /** 放测试报告的目录。 */
  readonly dir: string;
  /** 一次运行最多开几个工作进程；不写时用 Vitest 的默认值。 */
  readonly maxWorkers?: number;
}

/** 跑一次测试。 */
export interface HostJob {
  /** 不传时不改。 */
  readonly mutation?: Mutation;
  /** 改法用上以后要写的空文件。 */
  readonly mark: string;
}

export type HostMessage =
  /** 可以接活了。tmpDir 是 Vitest 放临时文件的目录，进程被强行停掉时要替它删。 */
  | { readonly type: 'ready'; readonly tmpDir: string | null }
  | {
      readonly type: 'done';
      /** 相当于 vitest run 的退出码。 */
      readonly code: number;
      /** 这个进程里 Vitest 到现在为止载入过的项目文件。 */
      readonly files: readonly string[];
      /** 跑完以后源文件没有恢复成没改的样子，这个进程不能再用。 */
      readonly dirty: boolean;
      /** 这一次每个测试文件都跑完了（通过、失败或跳过）。 */
      readonly complete: boolean;
    };
