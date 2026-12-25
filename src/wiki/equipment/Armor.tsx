// 护甲页的正文。

import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { capitalizeShown } from '@shared/i18n';
import { EntryLink, PageLink } from '../components/links';
import { List } from '../components/List';
import { percent, range, signed, span } from '../components/numbers';
import { Entry, Heading } from '../components/sections';
import { Table } from '../components/Table';
import { usePage } from '../core/page-context';
import type { EntryId } from '../core/types';
import { ARMOR_IDS, CLASS_ARMORS } from './collect';
import { type Data, Durability, ItemIntro, LevelChances, must, StatusLink, upToTop } from './parts';
import { PageTop, Sources } from './Sources';

function StrengthAndWearRules(props: { rule: Data['rules']['armor'] }) {
  const ctx = usePage();
  const { rule } = props;
  return (
    <>
      <Heading>{ctx.text('strengthTitle')}</Heading>
      <p>{ctx.text('armorShort')}</p>
      <Table
        head={[ctx.text('missing'), ctx.text('dodge'), ctx.text('moveSpeed')]}
        rows={rule.shortOfStrength.map((row) => [
          row.missing,
          percent(row.dodge),
          percent(row.moveSpeed),
        ])}
      />
      <p>{ctx.text('rogueSpare', { levels: rule.roguePerPoint })}</p>
      <Heading>{ctx.text('upgradeTitle')}</Heading>
      <p>{ctx.text('upgradeArmorText')}</p>
      <p>
        {ctx.text('losesGlyph', {
          page: <PageLink page="mechanics/levelling" anchor="enchantment-loss" />,
        })}
      </p>
      <Heading>{ctx.text('wearTitle')}</Heading>
      <List
        items={[
          ctx.text('wear'),
          ctx.text('brokenEffect'),
          ctx.text('repair', { upgrade: <EntryLink id="items.scrolls.ScrollOfUpgrade" /> }),
          ctx.text('repairEnchant', {
            enchant: <EntryLink id="items.scrolls.ScrollOfEnchantment" />,
          }),
          ctx.text('repairAuto', {
            autoRepair: <EntryLink id="items.armor.glyphs.AutoRepair" />,
            gold: span(rule.repairCost),
          }),
        ]}
      />
      <Durability rows={rule.durability} />
    </>
  );
}

function FoundRules(props: { data: Data }) {
  const ctx = usePage();
  const { rules } = props.data;
  const rule = rules.armor;
  return (
    <>
      <Heading>{ctx.text('foundTitle')}</Heading>
      <List
        items={[
          ctx.text('foundArmor', { special: percent(rule.found.special) }),
          ctx.text('ratKing', {
            king: <EntryLink id="actors.mobs.npcs.RatKing" />,
            lowest: signed(rules.ratKingLowest),
          }),
          ctx.text('equipTime', { one: rule.equipTime, swap: rule.swapTime }),
          ctx.text('equipSpeed'),
          ctx.text('identifyArmor', { hits: rule.hitsToIdentify }),
          ctx.text('cursed'),
          ctx.text('shopRule'),
          ctx.text('enchantedPrice', { factor: percent(rules.weapon.enchantedPrice) }),
        ]}
      />
      <LevelChances levels={rule.found.levels} />
    </>
  );
}

function ArmorEntry(props: { data: Data; id: EntryId }) {
  const ctx = usePage();
  const armor = must(props.data.armors[props.id]);
  return (
    <Entry id={props.id}>
      <ItemIntro id={props.id} />
      <Table rows={[[ctx.text('strengthNeed'), armor.strength]]} />
      <Table
        head={[
          ctx.common('level'),
          ctx.text('strengthNeed'),
          ctx.text('blocks'),
          ctx.text('blocksGlyph'),
          ctx.common('price'),
        ]}
        rows={upToTop(armor.levels).map((row) => [
          signed(row.level),
          row.strength,
          range(0, row.blocks),
          range(0, row.blocksWithGlyph),
          row.price,
        ])}
      />
      <Sources data={props.data} id={props.id} />
    </Entry>
  );
}

// 职业护甲怎样来，和做成以后的数。
function ClassArmorRules(props: { madeFrom: Data['madeFrom'] }) {
  const ctx = usePage();
  const levels = must(props.madeFrom[0]).levels.map(({ level }) => signed(level));
  return (
    <>
      <Heading>{ctx.text('classTitle')}</Heading>
      <p>
        {ctx.text('classMade', {
          kit: <EntryLink id="items.ArmorKit" />,
          king: <EntryLink id="actors.mobs.King" />,
        })}
      </p>
      <p>{ctx.text('classFixed')}</p>
      <p>{ctx.text('classWorn')}</p>
      <p>{ctx.text('classNpc', { shopkeeper: <EntryLink id="actors.mobs.npcs.Shopkeeper" /> })}</p>
      <Table
        head={[ctx.text('source'), ...levels]}
        rows={props.madeFrom.map((row) => [
          <EntryLink id={row.source} />,
          ...row.levels.map((made) =>
            ctx.text('madeCell', { str: made.strength, blocks: range(0, made.blocks) }),
          ),
        ])}
      />
    </>
  );
}

// 职业护甲的条目编号 → 说明它的技能的那句话。
const ABILITY: Readonly<Record<string, string>> = {
  'items.armor.WarriorArmor': 'warriorArmor',
  'items.armor.MageArmor': 'mageArmor',
  'items.armor.RogueArmor': 'rogueArmor',
  'items.armor.HuntressArmor': 'huntressArmor',
};

function ClassArmor(props: { data: Data; id: EntryId }) {
  const ctx = usePage();
  const armor = must(props.data.classArmors[props.id]);
  const words = {
    turns: armor.paralysis ?? armor.roots ?? armor.blindness ?? 0,
    paralysis: <StatusLink name="Paralysis" />,
    burning: <StatusLink name="Burning" />,
    roots: <StatusLink name="Roots" />,
    blindness: <StatusLink name="Blindness" />,
    fury: <StatusLink name="Fury" />,
    berserker: capitalizeShown(HeroSubClass.title(HeroSubClass.BERSERKER)),
    share: props.data.rules.furyShare,
  };
  return (
    <Entry id={props.id}>
      <ItemIntro id={props.id} />
      <p>{ctx.text(must(ABILITY[props.id]), words)}</p>
      <p>{ctx.text('healthCost', { minimum: armor.minimumHealth })}</p>
    </Entry>
  );
}

export function Armor(props: { data: Data }) {
  const { data } = props;
  return (
    <>
      <PageTop data={data} ids={ARMOR_IDS}>
        <StrengthAndWearRules rule={data.rules.armor} />
        <FoundRules data={data} />
      </PageTop>
      {ARMOR_IDS.map((id) => (
        <ArmorEntry data={data} id={id} />
      ))}
      <ClassArmorRules madeFrom={data.madeFrom} />
      {CLASS_ARMORS.map(({ id }) => (
        <ClassArmor data={data} id={id} />
      ))}
    </>
  );
}
