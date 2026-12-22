// 对应 [Highlighter.java](/pd.ignore/original/PD-classes/com/watabou/utils/Highlighter.java#Highlighter,HIGHLIGHTER,STRIPPER,text,isHighlighted)。
// 一对下划线括起来的部分要强调。原版另算一个按字的遮罩，HTML 里不需要，只要切开。

export interface TextPart {
  readonly text: string;
  readonly highlighted: boolean;
}

export function splitHighlighted(text: string): TextPart[] {
  // 捕获组让 split 把括号里的内容放在奇数位置。
  return text
    .split(/_(.*?)_/)
    .map((part, i) => ({ text: part, highlighted: i % 2 === 1 }))
    .filter((part) => part.text !== '');
}
