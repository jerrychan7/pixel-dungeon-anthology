// 一份许可原文。打开时才去取。原版没有这个窗口。新写的。

import { createSignal, onSettled, Show } from 'solid-js';
import { t as uiText } from '../i18n';
import { Button } from '../widgets/Button';
import { Isolated } from '../widgets/Isolated';
import { ScrollList } from '../widgets/ScrollList';
import { t } from './i18n';
import { licenseUrl, loadLicenseText } from './license-text';

export function WndLicenseText(props: { name: string; file: string; onClose: () => void }) {
  const [text, setText] = createSignal<string | null>(null);
  const [failed, setFailed] = createSignal(false);

  onSettled(() => {
    let open = true;
    loadLicenseText(props.file)
      .then((loaded) => {
        if (open) {
          setText(loaded);
        }
      })
      .catch((error: unknown) => {
        console.error(error);
        if (open) {
          setFailed(true);
        }
      });
    return () => {
      open = false;
    };
  });

  return (
    <>
      <h2 class="pd-title pd-centered">
        <Isolated text={props.name} />
      </h2>
      <ScrollList label={props.name}>
        <Show
          when={text()}
          fallback={
            <Show
              when={failed()}
              fallback={<p class="pd-text pd-centered">{t('WndLicenses.loading')}</p>}
            >
              <p class="pd-text pd-centered" role="alert">
                {t('WndLicenses.loadFailed')}
              </p>
              <a
                class="pd-license-link"
                href={licenseUrl(props.file)}
                target="_blank"
                rel="noopener"
              >
                {t('WndLicenses.openFile')}
              </a>
            </Show>
          }
        >
          {(loaded) => (
            <div class="pd-license-text">
              {/* 原文不翻译，从右往左的界面里也从左往右排。 */}
              <bdi dir="ltr">{loaded()}</bdi>
            </div>
          )}
        </Show>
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
