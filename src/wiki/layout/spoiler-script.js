// wiki-head.js 的后一半（head-script.ts 拼出）：含剧透的页面在提示后面、内容前面写一行调用，同步运行它，
// 选过“显示内容”的读者在内容一解析出来就看得到，不会先看到提示再跳成内容。正文里不能引用外部脚本：
// 提示会先画出来。页面的结构和没有脚本时的做法见 spoiler.tsx。
const wiki = /** @type {Window & { wikiSpoiler?: (root: HTMLElement) => void }} */ (window);
wiki.wikiSpoiler = (root) => {
  // Navigation API 里这里用到的部分。类型检查带的浏览器类型里没有它。
  /** @typedef {{ key: string, url: string | null, index: number }} Entry */
  /** @typedef {{ currentEntry: Entry | null, entries: () => Entry[], traverseTo: (key: string) => unknown }} Nav */

  // 这几个元素都写在调用前面，一定找得到。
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

  // 焦点移到内容上。地址带锚点、那一节已经解析出来时，移到那一节并滚过去：点按钮以前它没有显示，
  // 浏览器滚不到。内容还一点没解析出来时什么也不做。
  const arrive = () => {
    const found = root.querySelector('.spoiler-content');
    const content = /** @type {HTMLElement | null} */ (found);
    if (content === null) {
      return;
    }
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

  const choose = () => {
    reveal();
    store(true);
    arrive();
    if (document.readyState === 'loading') {
      // 页面还没传完：传完以后再去一次锚点。读者这期间滚动过或者移动过焦点就不动。
      const { activeElement } = document;
      const top = scrollY;
      addEventListener(
        'DOMContentLoaded',
        () => {
          const focus = document.activeElement;
          if (scrollY === top && (focus === activeElement || focus === document.body)) {
            arrive();
          }
        },
        { once: true },
      );
    }
  };

  // 下面是“返回”。上一页指本页以外的页面，只差锚点的历史记录不算。
  const nav = /** @type {{ navigation?: Nav }} */ (/** @type {unknown} */ (window)).navigation;
  const home = back.textContent;
  let timer = 0;
  // 浏览器没说清楚能不能后退时为 true：后退以后页面还在，就去 wiki 首页。
  let leaving = false;
  const stay = () => {
    clearTimeout(timer);
  };
  const goHome = () => {
    leaving = false;
    location.assign(back.href);
  };
  const attempt = (/** @type {() => void} */ go) => {
    leaving = true;
    stay();
    // 后退已经开始、只是上一页载入得慢时，不能改去首页。
    addEventListener('beforeunload', stay);
    addEventListener('pagehide', stay);
    go();
    timer = setTimeout(goHome, 1000);
  };
  const withoutHash = (/** @type {string} */ url) => url.split('#')[0];
  /** 有上一页时返回后退的办法，没有时返回 null。 */
  const wayBack = () => {
    const current = nav?.currentEntry;
    if (nav === undefined || current === null || current === undefined) {
      return history.length > 1
        ? () => {
            attempt(() => {
              history.back();
            });
          }
        : null;
    }
    const { index } = current;
    const here = withoutHash(location.href);
    // entries() 只列本站的记录。
    const earlier = nav
      .entries()
      .slice(0, index)
      .filter((entry) => withoutHash(entry.url ?? '') !== here)
      .pop();
    if (earlier !== undefined) {
      return () => {
        nav.traverseTo(earlier.key);
      };
    }
    // 从别的网站（例如搜索引擎）过来的：那一页在本页最早的一条记录前面。
    const { referrer } = document;
    const outside = referrer !== '' && new URL(referrer).origin !== location.origin;
    return outside && history.length > index + 1
      ? () => {
          attempt(() => {
            history.go(-(index + 1));
          });
        }
      : null;
  };
  const relabel = () => {
    back.textContent = wayBack() === null ? home : (back.dataset['back'] ?? home);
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
  relabel();

  root.addEventListener('click', (event) => {
    const clicked = /** @type {Element} */ (event.target).closest(
      '.spoiler-show, .spoiler-again, .spoiler-back',
    );
    if (clicked === show) {
      leaving = false;
      stay();
      choose();
    } else if (clicked === back) {
      // 没有上一页时照链接本身去 wiki 首页。
      const go = wayBack();
      if (go !== null && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
        event.preventDefault();
        go();
      }
    } else if (clicked !== null) {
      store(false);
      delete root.dataset.shown;
      box.checked = false;
      scrollTo(0, 0);
      show.focus();
    }
  });
  // 没有 Navigation API 时一次只能退一条：退到的还是本页就接着退。
  addEventListener('popstate', () => {
    if (leaving) {
      stay();
      const go = wayBack();
      if (go === null) {
        goHome();
      } else {
        go();
      }
    }
  });
  // 停在提示上时地址换了锚点（例如点了本页的搜索结果）：内容看不到，把读者带到提示上。
  addEventListener('hashchange', () => {
    relabel();
    if (root.dataset.shown === undefined) {
      find('.spoiler-notice').scrollIntoView();
      show.focus({ preventScroll: true });
    }
  });
  // 后退、前进时浏览器可能原样恢复页面，这期间读者可能已经在别处选过“显示内容”。
  addEventListener('pageshow', (event) => {
    leaving = false;
    stay();
    removeEventListener('beforeunload', stay);
    relabel();
    if (event.persisted && stored() === true) {
      reveal();
    }
  });
};
