import { defineCategory } from '../core/category';
import { collect } from './collect';
import { renderControls } from './controls';
import { draft } from './draft';
import { renderScreen } from './screen';
import { sites } from './sites';
import { renderWindows } from './windows';

export const interfaceGuide = defineCategory({
  name: 'interface',
  pages: ['interface/screen', 'interface/controls', 'interface/windows'],
  implemented: true,
  draft,
  sites,
  collect,
  render: (page, data, ctx) => {
    if (page === 'interface/screen') {
      return renderScreen(data, ctx);
    }
    return page === 'interface/controls' ? renderControls(data, ctx) : renderWindows(data, ctx);
  },
});
