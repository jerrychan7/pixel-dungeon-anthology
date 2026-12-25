// wiki-head.js 的前一半（head-script.ts 拼出）。它在 <head> 里、样式表前面同步运行：第一次画页面以前就换成
// 读者选过的样子，不会先闪一下默认的样子。选外观的那一栏也由它管，不等别的脚本。
// 取参数靠 document.currentScript，只在开头读得到。
// 没有脚本时 <html> 上写着默认的样子，选外观的按钮不出现。做法见 docs/architecture/wiki-looks.md。
(() => {
  const root = document.documentElement;
  const script = /** @type {HTMLScriptElement} */ (document.currentScript);
  const { key = '', colors = '' } = script.dataset;
  // 样子的名字 → 浏览器工具栏的颜色。第一个是默认的样子。
  /** @type {Map<string, string>} */
  const known = new Map();
  for (const one of colors.split(' ')) {
    const [name = '', color = ''] = one.split('=');
    known.set(name, color);
  }
  const [fallback = ''] = known.keys();

  // 读者禁止网站存数据时，访问 localStorage 会抛错：返回 undefined，页面保持现在的样子。
  const stored = () => {
    try {
      return localStorage.getItem(key);
    } catch {
      return undefined;
    }
  };

  const show = (/** @type {string | null | undefined} */ wanted) => {
    const look = known.has(wanted ?? '') ? (wanted ?? '') : fallback;
    root.dataset.look = look;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', known.get(look) ?? '');
    /** @type {NodeListOf<HTMLInputElement>} */
    const choices = document.querySelectorAll('input[name="look"]');
    for (const choice of choices) {
      choice.checked = choice.value === look;
      // 打开那一栏时焦点落在选中的一项上。
      choice.autofocus = choice.checked;
    }
  };

  // 换样子以后各处的高度都变了：让屏幕最上面的那一段正文留在原处。只在正文里找：目录在夜读的宽屏上停在
  // 旁边，一直在屏幕里。有的浏览器自己也会挪，先关掉，免得挪两次。
  const keepPlace = (/** @type {() => void} */ change) => {
    const top = 72;
    const scrolled = scrollY > 0;
    // 收起的一栏里的东西没有显示，却仍有位置，要跳过。
    const mark = [...document.querySelectorAll('h1, .body :is(h2, h3, p, li, tr)')].find(
      (one) => one.getBoundingClientRect().bottom > top && one.checkVisibility(),
    );
    const before = mark?.getBoundingClientRect().top ?? 0;
    root.style.overflowAnchor = 'none';
    change();
    // 换完以后不显示了，就没有地方可对，不动。
    if (scrolled && mark?.checkVisibility() === true) {
      scrollBy(0, mark.getBoundingClientRect().top - before);
    }
    requestAnimationFrame(() => {
      setTimeout(() => {
        root.style.overflowAnchor = '';
      });
    });
  };

  show(stored());
  // 有了它，选外观的按钮才显示。
  root.dataset.switchable = '';
  addEventListener('DOMContentLoaded', () => {
    show(root.dataset.look);
  });
  document.addEventListener('change', ({ target }) => {
    if (!(target instanceof HTMLInputElement) || target.name !== 'look') {
      return;
    }
    keepPlace(() => {
      show(target.value);
    });
    try {
      localStorage.setItem(key, target.value);
    } catch {
      // 存不进去时只有这一页换了样子。
    }
  });
  // 别的标签页里换了样子，或者清掉了网站存的数据。
  addEventListener('storage', (event) => {
    if (event.key === key || event.key === null) {
      keepPlace(() => {
        show(stored());
      });
    }
  });
  // 后退、前进时浏览器可能原样恢复页面，这期间读者可能已经在别的页面换过。
  addEventListener('pageshow', (event) => {
    const look = stored();
    if (event.persisted && look !== undefined) {
      keepPlace(() => {
        show(look);
      });
    }
  });
})();
