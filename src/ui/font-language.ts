// 选字体用哪种语言。语言由定语言的代码在定下来以后告诉这里，选字体的函数只从参数接收语言代码，
// 不读 src/shared/i18n.ts 的全局语言：语言要异步载入时，读得早了读到的是默认的英文。新写的。

let code = 'en';

/** 语言定下来以后、载入字体和画任何文字之前调用。 */
export function setFontLanguage(language: string): void {
  code = language;
}

export function fontLanguage(): string {
  return code;
}
