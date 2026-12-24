// 页面外壳和样式。这一版只够看内容，版面、样式、搜索和语言切换在这个目录里做。

import { LANGUAGES, type LanguageCode } from '@shared/languages';
import { SOURCE_URL } from '@shared/project-url';
import { common } from '../core/draft';
import { draftText } from '../core/draft-format';
import { html, type Html, trustedHtml } from '../core/html';
import type { ShellInput } from '../core/shell';

/**
 * 样式表里用到的原版图片（assets/original/pixel-dungeon/ 下的文件名，例如 'chrome.png'）。
 * 列在这里的会复制到 assets/wiki-<名字>，样式表里写 url(wiki-<名字>)。
 */
export const STYLE_IMAGES: readonly string[] = [];

export function stylesheet(): string {
  return `body { max-width: 48rem; margin: 0 auto; padding: 0 1rem; overflow-wrap: anywhere; }
.sprite { display: inline-block; image-rendering: pixelated; }
.scroll { overflow-x: auto; }
th, td { text-align: start; padding-block: 0.25rem; padding-inline: 0 1rem; }
`;
}

function document(language: LanguageCode, head: Html, body: Html): string {
  return String(
    html`${trustedHtml('<!doctype html>')}
      <html lang="${language}" dir="${LANGUAGES[language].direction}">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          ${head}
        </head>
        <body>
          ${body}
        </body>
      </html> `,
  );
}

function languageLinks(languages: ShellInput['languages']): Html {
  return html`<ul>
    ${languages.map(
      ({ language, url, current }) =>
        html`<li>
          <a href="${url}" lang="${language}" aria-current="${current ? 'page' : 'false'}">
            ${LANGUAGES[language].name}
          </a>
        </li>`,
    )}
  </ul>`;
}

export function renderPage(input: ShellInput): string {
  const { language } = input;
  const label = (key: keyof typeof common): string => draftText(common[key], language);
  return document(
    language,
    html`<title>${input.title}</title>
      <link rel="canonical" href="${input.canonical}" />
      ${input.alternates.map(
        (one) => html`<link rel="alternate" hreflang="${one.language}" href="${one.url}" />`,
      )}
      ${input.alternates
        .filter((one) => one.language === 'en')
        .map((one) => html`<link rel="alternate" hreflang="x-default" href="${one.url}" />`)}
      <link rel="stylesheet" href="${input.stylesheet}" />
      <script type="module" src="${input.script}"></script>`,
    html`<header>
        <a href="${input.homeUrl}">${label('home')}</a>
        <nav>
          <ul>
            ${input.pages.map(
              (one) =>
                html`<li>
                  <a href="${one.url}" aria-current="${one.current ? 'page' : 'false'}">
                    ${one.title}
                  </a>
                </li>`,
            )}
          </ul>
        </nav>
        <details>
          <summary>${label('languages')}</summary>
          ${languageLinks(input.languages)}
        </details>
      </header>
      <main>
        <h1>${input.title}</h1>
        ${
          input.contents.length > 0 &&
          html`<nav aria-label="${label('contents')}">
            <ul>
              ${input.contents.map((one) => html`<li><a href="#${one.anchor}">${one.title}</a></li>`)}
            </ul>
          </nav>`
        }
        ${input.body}
      </main>
      <footer>
        <p>${label('unofficial')}</p>
        <a href="${SOURCE_URL}">${label('source')}</a>
        <a href="${input.licencesUrl}">${label('licences')}</a>
      </footer>`,
  );
}

export interface DirectoryInput {
  readonly language: LanguageCode;
  readonly title: string;
  readonly canonical: string;
  readonly stylesheet: string;
  readonly siteHomeUrl: string;
  readonly wikis: readonly { readonly url: string; readonly title: string }[];
  readonly languages: ShellInput['languages'];
}

/** /wiki/ 下列出各个 wiki 的小页面。 */
export function renderDirectory(input: DirectoryInput): string {
  return document(
    input.language,
    html`<title>${input.title}</title>
      <link rel="canonical" href="${input.canonical}" />
      <link rel="stylesheet" href="${input.stylesheet}" />`,
    html`<main>
      <a href="${input.siteHomeUrl}">${draftText(common.home, input.language)}</a>
      <h1>${input.title}</h1>
      <ul>
        ${input.wikis.map((one) => html`<li><a href="${one.url}">${one.title}</a></li>`)}
      </ul>
      ${languageLinks(input.languages)}
    </main>`,
  );
}
