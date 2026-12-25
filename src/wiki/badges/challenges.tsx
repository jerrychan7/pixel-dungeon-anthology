// 挑战页，末尾是排行榜得分。

import { Badge } from '@content/Badge';
import { Challenges } from '@content/Challenges';
import { capitalizeInEnglish } from '@shared/i18n';
import { t } from '@logic/i18n';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import type { JSX } from '@solidjs/web';
import { EntryLink, PageLink } from '../components/links';
import { EntryLinks, List } from '../components/List';
import { ltr, range } from '../components/numbers';
import { Heading, Rules } from '../components/sections';
import { Table } from '../components/Table';
import { type PageInfo, usePage } from '../core/page-context';
import { anchorFor, BadgeIcon, type Data } from './badges';

// 徽章的图和名字，名字链到徽章页。
function BadgeLink(props: { badge: Badge }) {
  return (
    <>
      <BadgeIcon badge={props.badge} />{' '}
      <PageLink page="badges" anchor={anchorFor(props.badge)}>
        {Badge.description(props.badge)}
      </PageLink>
    </>
  );
}

interface Section {
  readonly anchor: string;
  readonly text: (ctx: PageInfo, data: Data) => JSX.Element;
  /** 接在这段说明后面、不能写在段落里的部分，例如表。 */
  readonly table?: (ctx: PageInfo, data: Data) => JSX.Element;
  /** 因为这项挑战而得不到的徽章。 */
  readonly blocks?: (data: Data) => readonly Badge[];
}

// 名字是游戏里的，链到有井的房间。
const well = (): JSX.Element => (
  <EntryLink id="rooms.MAGIC_WELL">{t('Journal.wellOfTransmutation')}</EntryLink>
);

const bags = (): readonly Badge[] => ['ALL_BAGS_BOUGHT'];

// 次序和 Challenges.MASKS 一样。
const SECTIONS: readonly Section[] = [
  {
    anchor: 'no-food',
    text: (ctx) => ctx.text('noFood'),
    blocks: (data) => data.food.map((one) => one.badge),
  },
  {
    anchor: 'no-armor',
    text: (ctx, data) =>
      ctx.text('noArmor', {
        cloth: <EntryLink id="items.armor.ClothArmor" />,
        ghost: <EntryLink id="actors.mobs.npcs.Ghost" />,
        level: ltr(data.ghostArmorLevel),
      }),
  },
  {
    anchor: 'no-healing',
    text: (ctx) =>
      ctx.text('noHealing', {
        well: well(),
        badge: (
          <PageLink page="badges" anchor={anchorFor('ALL_POTIONS_IDENTIFIED')}>
            {Badge.description('ALL_POTIONS_IDENTIFIED')}
          </PageLink>
        ),
      }),
  },
  {
    anchor: 'no-herbalism',
    text: (ctx) =>
      ctx.text('noHerbalism', { warden: capitalizeInEnglish(HeroSubClass.title('WARDEN')) }),
    blocks: bags,
  },
  {
    anchor: 'swarm-intelligence',
    text: (ctx) =>
      ctx.text('swarm', {
        statue: <EntryLink id="actors.mobs.Statue" />,
        yog: <EntryLink id="actors.mobs.Yog" />,
      }),
  },
  {
    anchor: 'darkness',
    text: (ctx, data) =>
      ctx.text('darkness', { torch: <EntryLink id="items.Torch" />, n: data.torchView }),
    table: (ctx, data) => (
      <Table
        head={[ctx.text('floorsHead'), ctx.text('normalHead'), ctx.text('darkHead')]}
        rows={data.darkness
          .filter((row) => row.normal !== row.dark)
          .map((row) => [range(row.from, row.to), ltr(row.normal), ltr(row.dark)])}
      />
    ),
  },
  {
    anchor: 'no-scrolls',
    text: (ctx) =>
      ctx.text('noScrolls', {
        upgrade: <EntryLink id="items.scrolls.ScrollOfUpgrade" />,
        enchant: <EntryLink id="items.scrolls.ScrollOfEnchantment" />,
        wipe: <EntryLink id="items.scrolls.ScrollOfWipeOut" />,
        well: well(),
      }),
    blocks: () => ['ALL_SCROLLS_IDENTIFIED', 'ALL_BAGS_BOUGHT'],
  },
];

// 一项挑战：名字、换成金币的物品、说明和因此得不到的徽章。
function ChallengeSection(props: { data: Data; challenge: Data['challenges'][number] }) {
  const ctx = usePage();
  const { mask, replaced } = props.challenge;
  const index = Challenges.MASKS.indexOf(mask);
  const section = SECTIONS[index];
  if (section === undefined) {
    throw new Error(`挑战 ${mask} 还没有说明。`);
  }
  const blocks = section.blocks?.(props.data) ?? [];
  return (
    <>
      <Heading anchor={section.anchor}>{Challenges.NAMES[index] ?? ''}</Heading>
      {replaced.length > 0 && (
        <p>
          {ctx.text('replaced')}
          {ctx.text('colon')}
          <EntryLinks ids={replaced} />
        </p>
      )}
      <p>{section.text(ctx, props.data)}</p>
      {section.table?.(ctx, props.data)}
      {blocks.length > 0 && (
        <>
          <p>
            {ctx.text('blocks')}
            {ctx.text('colon')}
          </p>
          <List
            items={blocks.map((one) => (
              <BadgeLink badge={one} />
            ))}
          />
        </>
      )}
    </>
  );
}

export function ChallengesPage(props: { data: Data }) {
  const ctx = usePage();
  const { data } = props;
  return (
    <>
      <p>{ctx.text('challengesIntro', { badge: <BadgeLink badge="VICTORY" /> })}</p>
      <p>{ctx.text('effectsOnRecords', { badge: <BadgeLink badge="CHAMPION" /> })}</p>
      <Rules title={ctx.text('goldTitle')}>
        <p>{ctx.text('goldRule')}</p>
      </Rules>
      {data.challenges.map((challenge) => (
        <ChallengeSection data={data} challenge={challenge} />
      ))}
      <Heading anchor="rankings">{ctx.text('rankings')}</Heading>
      <p>{ctx.text('scoreRule', { k: data.score.perLevelAndFloor, win: data.score.win })}</p>
      <p>{ctx.text('rankingKept', { n: data.score.kept })}</p>
    </>
  );
}
