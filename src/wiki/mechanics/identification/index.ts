import { defineCategory } from '../../core/category';
import { collect } from './collect';
import { draft } from './draft';
import { IdentificationPage } from './render';
import { sites } from './sites';

export const identification = defineCategory({
  name: 'mechanics/identification',
  pages: ['mechanics/identification'],
  implemented: true,
  draft,
  sites,
  collect,
  render: (_page, data) => IdentificationPage({ data }),
});
