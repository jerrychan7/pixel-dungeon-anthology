// 用 html-validate 查一页的结构。新写的。

import { HtmlValidate } from 'html-validate';

/**
 * standard 规则里关掉两条：它们不许勾选框写 autocomplete，而含剧透的页面有意写 autocomplete="off"，
 * 不让浏览器在刷新以后替读者勾上“显示内容”。
 */
const validator = new HtmlValidate({
  extends: ['html-validate:standard'],
  rules: { 'input-attributes': 'off', 'valid-autocomplete': 'off' },
});

export async function validateHtml(html: string): Promise<string[]> {
  const report = await validator.validateString(html);
  return report.results.flatMap((result) =>
    result.messages.map((one) => `${one.line}:${one.column} ${one.ruleId}：${one.message}`),
  );
}
