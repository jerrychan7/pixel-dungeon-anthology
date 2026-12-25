// 面包屑的结构化数据。新写的。

import type { PageUrl } from '@shared/project-url';
import type { BreadcrumbList, WithContext } from 'schema-dts';

/** items 从网站首页到本页。item 和 url 写同一个网址：谷歌读 item，Yandex 的文档写的是 url。 */
export function breadcrumbList(
  items: readonly { readonly name: string; readonly url: PageUrl }[],
): WithContext<BreadcrumbList> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(({ name, url }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: url,
      url,
    })),
  };
}
