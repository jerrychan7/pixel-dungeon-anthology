// 「开源许可」窗口：按组列出用了别人的什么，点一项看许可原文。原版没有这个窗口。新写的。

import {
  LICENSE_GROUPS,
  type LicenseEntry,
  type LicenseGroup,
  PROJECT_LICENSE,
} from '@shared/license-list';
import { LICENSES_PATH } from '@shared/project-url';
import type { JSX } from '@solidjs/web';
import { For, Show } from 'solid-js';
import { t as uiText } from '../i18n';
import { t as pageText } from '../pages/i18n';
import { Button } from '../widgets/Button';
import { Isolated } from '../widgets/Isolated';
import { ScrollList } from '../widgets/ScrollList';
import { t } from './i18n';
import { licenseUrl } from './license-text';
import { WndLicenseText } from './WndLicenseText';
import type { WindowStack } from './window-stack';

const GROUP_TITLES: Readonly<Record<LicenseGroup['id'], () => string>> = {
  original: () => t('WndLicenses.originalGame'),
  translations: () => t('WndLicenses.translations'),
  languageIcon: () => t('WndLicenses.languageIcon'),
  fonts: () => t('WndLicenses.fonts'),
  libraries: () => t('WndLicenses.libraries'),
};

/** 关于页署名的第一段：代码和美术是谁、音乐是谁。 */
function aboutCredits(): string {
  return pageText('AboutScene.text').split('\n\n')[0] ?? '';
}

export function openLicenses(stack: WindowStack<() => JSX.Element>): void {
  const openText = (entry: LicenseEntry) => {
    const key: number = stack.open({
      label: entry.name,
      // 许可原文一行七十多个字符，比别的窗口宽一些，少折几行。
      width: 250,
      content: () => (
        <WndLicenseText
          name={entry.name}
          file={entry.file}
          onClose={() => {
            stack.close(key);
          }}
        />
      ),
    });
  };
  const key: number = stack.open({
    label: uiText('About.licenses'),
    content: () => (
      <WndLicenses
        onOpen={openText}
        onClose={() => {
          stack.close(key);
        }}
      />
    ),
  });
}

function Entry(props: { entry: LicenseEntry; onOpen: (entry: LicenseEntry) => void }) {
  return (
    <Button
      onClick={() => {
        props.onOpen(props.entry);
      }}
    >
      <span class="pd-license-name">
        <Isolated text={props.entry.name} />
      </span>
      <Show when={props.entry.aboutCredits}>
        <span class="pd-license-meta pd-license-credits">{aboutCredits()}</span>
      </Show>
      <span class="pd-license-meta">
        <Show when={props.entry.authors}>
          {(authors) => (
            <>
              <Isolated text={authors()} />
              {' · '}
            </>
          )}
        </Show>
        <Isolated text={props.entry.license} />
      </span>
    </Button>
  );
}

export function WndLicenses(props: { onOpen: (entry: LicenseEntry) => void; onClose: () => void }) {
  return (
    <>
      <h2 class="pd-title pd-centered">{uiText('About.licenses')}</h2>
      <ScrollList label={uiText('About.licenses')}>
        <div class="pd-licenses">
          <For each={LICENSE_GROUPS}>
            {(group) => (
              <>
                <h3>{GROUP_TITLES[group.id]()}</h3>
                <For each={group.entries}>
                  {(entry) => <Entry entry={entry} onOpen={props.onOpen} />}
                </For>
              </>
            )}
          </For>
          <hr />
          <Entry entry={PROJECT_LICENSE} onOpen={props.onOpen} />
          <a
            class="pd-license-link"
            href={licenseUrl(LICENSES_PATH)}
            target="_blank"
            rel="noopener"
          >
            {t('WndLicenses.fullRecord')}
          </a>
        </div>
      </ScrollList>
      <Button
        onClick={() => {
          props.onClose();
        }}
      >
        {uiText('App.close')}
      </Button>
    </>
  );
}
