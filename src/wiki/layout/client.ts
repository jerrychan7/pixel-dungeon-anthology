// 浏览器里运行的脚本，打包成 assets/wiki-client.js：按名字搜索，切换语言时带上锚点。只能引用本目录和
// 浏览器自带的东西，不能引用规则和画面代码。页面要交给它的东西写在 <search> 元素的 data- 属性里。

import { type SearchEntry, searcher } from './search';

// 一次最多列这么多条。
const LIMIT = 30;

function setUpSearch(box: HTMLElement): void {
  const input = box.querySelector('input');
  const list = box.querySelector('ul');
  const status = box.querySelector('p');
  const panel = box.querySelector<HTMLElement>('.panel');
  if (input === null || list === null || status === null || panel === null) {
    return;
  }
  const { url = '', home = '', none = '', count = '', first = '' } = box.dataset;
  const { loading: waiting = '', failed = '' } = box.dataset;
  // 数据到以前按过回车：到了以后跳到第一条。
  let enterPressed = false;
  let find: ((query: string) => SearchEntry[]) | null = null;
  let loading = false;

  // 结果属于哪一页，名字从页面自己的页面列表里取。
  const pageNames = new Map(
    [...document.querySelectorAll<HTMLAnchorElement>('.side a')].map((a) => [
      new URL(a.href).pathname,
      a.textContent.trim(),
    ]),
  );
  const homeUrl = new URL(home, location.href);

  const item = ([name, english, target]: SearchEntry): HTMLLIElement => {
    const link = document.createElement('a');
    link.href = new URL(target, homeUrl).href;
    const title = document.createElement('b');
    title.textContent = name;
    link.append(title);
    const notes = [english === name ? '' : english, pageNames.get(new URL(link.href).pathname)];
    for (const note of notes) {
      if (note !== undefined && note !== '') {
        const small = document.createElement('small');
        small.textContent = note;
        small.dir = 'auto';
        if (note === english) {
          small.lang = 'en';
        }
        link.append(' ', small);
      }
    }
    const li = document.createElement('li');
    li.append(link);
    return li;
  };

  // 结果浮在正文上面，收起只是看不见，不会让正文移动。
  const open = (shown: boolean): void => {
    panel.toggleAttribute('data-closed', !shown);
  };

  const summary = (found: number): string => {
    if (found === 0) {
      return none;
    }
    return (found > LIMIT ? first : count)
      .replace('{n}', String(found))
      .replace('{shown}', String(LIMIT));
  };

  const show = (): void => {
    open(true);
    const typed = input.value.trim() !== '';
    if (find === null) {
      status.textContent = typed ? waiting : '';
      return;
    }
    const found = find(input.value);
    list.replaceChildren(...found.slice(0, LIMIT).map(item));
    status.textContent = typed ? summary(found.length) : '';
  };

  const load = async (): Promise<void> => {
    if (find !== null || loading) {
      return;
    }
    loading = true;
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(String(response.status));
      }
      // 这个文件是打包时按 SearchEntry[] 写出的。
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion
      find = searcher((await response.json()) as SearchEntry[]);
      show();
      if (enterPressed) {
        list.querySelector('a')?.click();
      }
    } catch {
      status.textContent = failed;
    }
    enterPressed = false;
    loading = false;
  };

  const clear = (): void => {
    input.value = '';
    list.replaceChildren();
    status.textContent = '';
  };

  input.addEventListener('focus', () => {
    open(true);
    void load();
  });
  input.addEventListener('input', () => {
    enterPressed = false;
    show();
    void load();
  });
  // 点到或 Tab 到搜索框以外时收起。Safari 点链接时链接不得到焦点，relatedTarget 是空的，
  // 所以只看焦点去了哪个元素不够，点击另外处理。
  box.addEventListener('focusout', (event) => {
    if (event.relatedTarget instanceof Node && !box.contains(event.relatedTarget)) {
      open(false);
    }
  });
  document.addEventListener('pointerdown', (event) => {
    if (event.target instanceof Node && !box.contains(event.target)) {
      open(false);
    }
  });
  box.addEventListener('keydown', (event) => {
    // 输入法还在组字时，回车和方向键是给输入法的。Safari 里上屏的那次回车 isComposing 已经是
    // false，只能靠 keyCode 是 229 认出来。
    // oxlint-disable-next-line typescript/no-deprecated
    if (event.isComposing || event.keyCode === 229) {
      return;
    }
    const links = [...list.querySelectorAll('a')];
    const at = links.findIndex((a) => a === document.activeElement);
    if (event.key === 'Escape') {
      event.preventDefault();
      clear();
      input.focus();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      links[Math.min(at + 1, links.length - 1)]?.focus();
    } else if (event.key === 'ArrowUp' && at >= 0) {
      event.preventDefault();
      (at === 0 ? input : links[at - 1])?.focus();
    } else if (event.key === 'Enter' && at < 0) {
      event.preventDefault();
      if (find === null) {
        enterPressed = input.value.trim() !== '';
        void load();
      } else {
        links[0]?.click();
      }
    }
  });
  list.addEventListener('click', () => {
    // 等链接跳过去以后再收起结果。
    setTimeout(clear);
  });

  box.hidden = false;
  // 浏览器后退回来时输入框可能还留着字。
  if (input.value !== '') {
    void load();
  }
}

// 「回到页首」不改地址里的锚点，换语言时还回得到原来的条目。
document.querySelector('a.top')?.addEventListener('click', (event) => {
  event.preventDefault();
  scrollTo(0, 0);
  document.querySelector<HTMLElement>('.crumbs a')?.focus({ preventScroll: true });
});

const box = document.querySelector<HTMLElement>('search[data-url]');
if (box !== null) {
  setUpSearch(box);
}

// 换语言时停在同一个条目上：各语言的锚点相同。
for (const link of document.querySelectorAll<HTMLAnchorElement>('a[data-language]')) {
  link.addEventListener('click', () => {
    link.hash = location.hash;
  });
}
