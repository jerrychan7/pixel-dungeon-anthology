import { defineCategory } from '../core/category';
import { collect } from './collect';
import { ControlsPage } from './controls';
import { draft } from './draft';
import { ScreenPage } from './screen';
import { sites } from './sites';
import { WindowsPage } from './windows';

export const interfaceGuide = defineCategory({
  name: 'interface',
  pages: ['interface/screen', 'interface/controls', 'interface/windows'],
  implemented: true,
  draft,
  sites,
  collect,
  render: (page, data) => {
    if (page === 'interface/screen') {
      return ScreenPage({ data });
    }
    return page === 'interface/controls' ? ControlsPage({ data }) : WindowsPage({ data });
  },
});
