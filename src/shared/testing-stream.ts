// 只给测试用：把一段字节按固定大小分块做成流。

export function chunked(content: Uint8Array, size: number): ReadableStream<Uint8Array> {
  let at = 0;
  return new ReadableStream({
    pull(controller) {
      if (at >= content.length) {
        controller.close();
        return;
      }
      controller.enqueue(content.slice(at, at + size));
      at += size;
    },
  });
}
