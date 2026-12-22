// 启动时该登记的类漏登记了，这是程序写错，不是数据坏了。
// 单独一个类，是为了让读档时捕获错误的代码认得它，继续往外抛，不当成一个恢复不了的对象悄悄丢掉。
export class NotRegisteredError extends Error {
  override readonly name = 'NotRegisteredError';
}
