// 浏览器里运行的脚本，打包成 assets/wiki-client.js：按名字搜索，切换语言时带上锚点。只能引用本目录和
// 浏览器自带的东西，不能引用规则和画面代码。页面要交给它的东西写在 <search> 元素的 data- 属性里。

import { type SearchEntry, searcher } from './search';

// 一次最多列这么多条。
const LIMIT = 30;

function setUpSearch(box: HTMLElement): void {
  const input = box.querySelector('input');
  const list = box.querySelector('ul');
  const status = box.querySelector('p');
  if (input === null || list === null || status === null) {
    return;
  }
  const { url = '', home = '', none = '', count = '', failed = '' } = box.dataset;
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
        link.append(' ', small);
      }
    }
    const li = document.createElement('li');
    li.append(link);
    return li;
  };

  const show = (): void => {
    if (find === null) {
      return;
    }
    const found = find(input.value);
    list.replaceChildren(...found.slice(0, LIMIT).map(item));
    if (input.value.trim() === '') {
      status.textContent = '';
    } else {
      status.textContent = found.length === 0 ? none : count.replace('{n}', String(found.length));
    }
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
      status.textContent = '';
      show();
    } catch {
      status.textContent = failed;
    }
    loading = false;
  };

  const clear = (): void => {
    input.value = '';
    list.replaceChildren();
    status.textContent = '';
  };

  input.addEventListener('focus', () => void load());
  input.addEventListener('input', () => {
    void load();
    show();
  });
  box.addEventListener('keydown', (event) => {
    // 输入法还在组字时，回车和方向键是给输入法的。
    if (event.isComposing) {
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
      links[0]?.click();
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
