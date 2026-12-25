// 含剧透的页面上直接写在页面里的脚本。它紧跟在提示后面、内容前面同步运行：选过“显示内容”的读者，
// 内容一解析出来就看得到，不会先看到提示再跳成内容。页面的结构和没有脚本时的做法见 spoiler.ts。
(() => {
  // 这几个元素都写在脚本前面，一定找得到。
  const root = /** @type {HTMLElement} */ (document.currentScript?.parentElement);
  const { key = '' } = root.dataset;
  const find = (/** @type {string} */ selector) =>
    /** @type {HTMLElement} */ (root.querySelector(selector));
  const box = /** @type {HTMLInputElement} */ (find('.spoiler-check'));
  const label = find('label');
  const show = find('.spoiler-show');
  const back = /** @type {HTMLAnchorElement} */ (find('.spoiler-back'));

  // 读者禁止网站存数据时，访问 localStorage 会抛错。这时返回 null，页面照常用，只是不记。
  const stored = () => {
    try {
      return localStorage.getItem(key) === '1';
    } catch {
      return null;
    }
  };
  const store = (/** @type {boolean} */ shown) => {
    try {
      if (shown) {
        localStorage.setItem(key, '1');
      } else {
        localStorage.removeItem(key);
      }
    } catch {
      // 存不进去时下次再提示一遍。
    }
  };
  const reveal = () => {
    root.dataset.shown = '';
  };

  // 焦点移到内容上。地址里带锚点时移到那一节并滚过去：点按钮以前它没有显示，浏览器滚不到。
  const arrive = () => {
    const content = find('.spoiler-content');
    /** @type {HTMLElement | null} */
    let target = null;
    try {
      target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    } catch {
      // 地址里的 % 写法不完整。
    }
    const to = target !== null && content.contains(target) ? target : content;
    to.tabIndex = -1;
    to.focus({ preventScroll: true });
    if (to !== content) {
      to.scrollIntoView();
    }
  };

  box.hidden = true;
  label.hidden = true;
  show.hidden = false;
  if (stored() !== null) {
    root.dataset.remembers = '';
    find('.spoiler-remember').hidden = false;
  }
  if (stored() === true) {
    reveal();
  }

  let leaving = false;
  if (history.length > 1) {
    back.textContent = back.dataset['back'] ?? back.textContent;
  }
  root.addEventListener('click', (event) => {
    const clicked = /** @type {Element} */ (event.target).closest(
      '.spoiler-show, .spoiler-again, .spoiler-back',
    );
    if (clicked === show) {
      reveal();
      store(true);
      // 页面还没读完时内容可能不全，读完再移焦点。
      if (document.readyState === 'loading') {
        addEventListener('DOMContentLoaded', arrive, { once: true });
      } else {
        arrive();
      }
    } else if (clicked === back) {
      // 没有上一页时照链接本身去 wiki 首页。
      if (history.length > 1 && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
        event.preventDefault();
        leaving = true;
        history.back();
      }
    } else if (clicked !== null) {
      store(false);
      delete root.dataset.shown;
      box.checked = false;
      scrollTo(0, 0);
      show.focus();
    }
  });
  // 上一条历史记录是本页的另一个锚点时，后退一次页面还是这一页，继续后退。
  addEventListener('popstate', () => {
    if (leaving) {
      history.back();
    }
  });
  // 后退、前进时浏览器可能原样恢复页面，这期间读者可能已经在别处选过“显示内容”。
  addEventListener('pageshow', (event) => {
    leaving = false;
    if (event.persisted && stored() === true) {
      reveal();
    }
  });
})();
