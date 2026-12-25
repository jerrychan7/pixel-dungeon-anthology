import { defineCategory } from '../core/category';
import { BossPage } from './BossPage';
import { CharacterPage } from './CharacterPage';
import { collect } from './collect';
import { draft } from './draft';
import { sites } from './sites';

export const bossesCharacters = defineCategory({
  name: 'bosses-characters',
  pages: ['bosses', 'characters'],
  implemented: true,
  spoilers: { bosses: 'spoiler' },
  draft,
  sites,
  collect,
  shared: ({ drops, buffSources }) => ({ drops, buffSources }),
  render: (page, data) => (page === 'bosses' ? BossPage({ data }) : CharacterPage({ data })),
});
