// 带时限的下载：一段时间没有收到新数据就中止，失败以后等一下再试一次。声音包和大图都用它。新写的。

/**
 * 下载时这么久没有收到新数据就当作断了。1 Mbps、300 毫秒延迟下整个声音包 3 到 4 秒下完，
 * 数据一直在来；10 秒一点不来，多半是连接死了。
 */
export const STALL_MS = 10_000;

// 下载失败后隔这么久再试一次。
const RETRY_MS = 2000;

export const waitBeforeRetry = (): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, RETRY_MS));

/** 做一次，失败了等 beforeRetry 完成再做一次。 */
export function retryOnce<T>(work: () => Promise<T>, beforeRetry: () => Promise<void>): Promise<T> {
  return work().catch(async () => {
    await beforeRetry();
    return work();
  });
}

/** 应答的内容，作为流。 */
export async function bodyOf(response: Response): Promise<ReadableStream<Uint8Array>> {
  return response.body ?? new Blob([await response.arrayBuffer()]).stream();
}

export const asError = (error: unknown): Error =>
  error instanceof Error ? error : new Error(String(error));

/** 打开一个下载流。等应答和等下一块数据超过 stallMs 时中止下载，流以错误结束。 */
export async function watched(
  open: (signal: AbortSignal) => Promise<ReadableStream<Uint8Array>>,
  stallMs: number,
): Promise<ReadableStream<Uint8Array>> {
  const controller = new AbortController();
  const inTime = <T>(work: Promise<T>): Promise<T> =>
    new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        // 大图载入失败时这句话直接显示在页面上，所以用英文。
        const error = new Error(`no data for ${stallMs / 1000} s`);
        controller.abort(error);
        reject(error);
      }, stallMs);
      work.then(
        (value) => {
          clearTimeout(timer);
          resolve(value);
        },
        (error: unknown) => {
          clearTimeout(timer);
          reject(asError(error));
        },
      );
    });
  const reader = (await inTime(open(controller.signal))).getReader();
  return new ReadableStream({
    async pull(stream) {
      const { done, value } = await inTime(reader.read());
      if (done) {
        stream.close();
      } else {
        stream.enqueue(value);
      }
    },
    cancel: () => reader.cancel(),
  });
}
