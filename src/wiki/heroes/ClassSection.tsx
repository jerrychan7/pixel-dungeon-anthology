// 一个职业的一节：特性、职业护甲和两种专精。

import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import type { JSX } from '@solidjs/web';
import { Description, Intro } from '../components/Intro';
import { EntryLink, PageLink, StatusLink } from '../components/links';
import { EntryLinks, List } from '../components/List';
import { percent } from '../components/numbers';
import { Heading } from '../components/sections';
import { Sprite } from '../components/Sprite';
import { Table } from '../components/Table';
import { must } from '../core/must';
import { type PageInfo, usePage } from '../core/page-context';
import { heroSprite } from '../core/png';
import { anchorOfName, classTitle, type Data, type Way, WAYS, wayTitle } from './parts';

// 指到本页一种专精的链接。
function WayLink(props: { way: Way }) {
  return (
    <PageLink page="heroes" anchor={anchorOfName(props.way)}>
      {wayTitle(props.way)}
    </PageLink>
  );
}

// 每个职业的特性：游戏列出的每一条下面写代码里实际的效果，次序和游戏一样。
function traits(data: Data, ctx: PageInfo, cl: HeroClass): JSX.Element[] {
  const start = must(data.classes.find(({ heroClass }) => heroClass === cl));
  const base = must(data.classes.find(({ heroClass }) => heroClass === HeroClass.MAGE));
  const upgrading = (
    <PageLink page="mechanics/levelling" anchor="upgrading">
      {ctx.text('upgradingSection')}
    </PageLink>
  );
  const noticing = (
    <PageLink page="mechanics/levelling" anchor="noticing">
      {ctx.text('noticingSection')}
    </PageLink>
  );
  const hunger = <PageLink page="mechanics/hunger" anchor="growth" />;
  const { awareness, dew, missile, eating } = data;
  const exact: Readonly<Record<HeroClass, () => JSX.Element[]>> = {
    WARRIOR: () => [
      ctx.text('warrior1', { str: start.strength, base: base.strength }),
      ctx.text('warrior2', { sword: <EntryLink id={start.weapon} />, upgrading }),
      ctx.text('warrior3', { points: missile.warrior }),
      ctx.text('warrior4', { heal: eating.warrior.heal }),
      ctx.text('warrior5', { potion: <EntryLink id={must(start.known[0])} /> }),
    ],
    MAGE: () => [
      ctx.text('mage1', { wand: <EntryLink id={start.quickslot} />, upgrading }),
      <>
        {ctx.text('mage2', { base: must(data.charging[0]).other })}
        <Table
          head={[ctx.text('chargeLevel'), ctx.text('chargeMage'), ctx.text('chargeOther')]}
          rows={data.charging.map((one) => [<bdi>+{one.level}</bdi>, one.mage, one.other])}
        />
      </>,
      ctx.text('mage3', { charge: eating.mage.charge }),
      ctx.text('mage4', { wands: <PageLink page="wands">{ctx.text('wandsLink')}</PageLink> }),
      ctx.text('mage5', { scroll: <EntryLink id={must(start.known[0])} /> }),
    ],
    ROGUE: () => {
      const ring = must(start.ring ?? undefined);
      return [
        ctx.text('rogue1', { ring: <EntryLink id={ring.item} />, level: ring.level }),
        ctx.text('rogue2'),
        ctx.text('rogue3', { bonus: data.rogueEvasion }),
        ctx.text('rogue4', {
          first: 1,
          last: awareness.rogue.last,
          low: percent(awareness.rogue.first),
          high: percent(awareness.rogue.high),
          otherLow: percent(awareness.other.first),
          otherHigh: percent(awareness.other.high),
          noticing,
        }),
        ctx.text('rogue5', { rogue: data.hunger.rogue, other: data.hunger.other, hunger }),
        ctx.text('rogue6', {
          scroll: (
            <EntryLink id={must(start.known.find((id) => id.startsWith('items.scrolls.')))} />
          ),
        }),
      ];
    },
    HUNTRESS: () => [
      ctx.text('huntress1', { health: start.health, base: base.health }),
      ctx.text('huntress2', { boomerang: <EntryLink id={start.quickslot} /> }),
      ctx.text('huntress3', { points: missile.huntress }),
      ctx.text('huntress4', {
        extra: dew.near - dew.otherNear,
        first: 1,
        every: data.subclasses.warlock.every,
        from: data.subclasses.warlock.from,
        near: dew.near,
        far: dew.far,
        otherNear: dew.otherNear,
        otherFar: dew.otherFar,
      }),
      ctx.text('huntress5', { distance: must(data.sensed.huntress[0]) }),
    ],
  };
  return exact[cl]();
}

// 一种职业护甲和它的技能。
function ClassArmorAbility(props: { data: Data; heroClass: HeroClass }) {
  const ctx = usePage();
  const { data, heroClass: cl } = props;
  const ability = must(data.armor.find(({ heroClass }) => heroClass === cl));
  const key = `${cl.toLowerCase()}Armor`;
  const words = {
    turns: ability.turns,
    paralysis: <StatusLink name="Paralysis" />,
    burning: <StatusLink name="Burning" />,
    roots: <StatusLink name="Roots" />,
    blindness: <StatusLink name="Blindness" />,
    fury: <StatusLink name="Fury" />,
    berserker: wayTitle('BERSERKER'),
    share: Math.round(data.subclasses.berserker.share * 100),
  };
  return (
    <>
      <Heading depth={1}>{ctx.text('armorTitle')}</Heading>
      <p>{ctx.text('armorFrom', { armor: <EntryLink id={ability.suit} /> })}</p>
      <p>{ctx.text(key, words)}</p>
    </>
  );
}

/** 四种职业护甲都一样的规则，整页只说一次。 */
export function ArmorRules(props: { data: Data }) {
  const ctx = usePage();
  const { data } = props;
  return (
    <>
      <Heading depth={1}>{ctx.text('armorShared')}</Heading>
      <List
        items={[
          ctx.text('armorKit', {
            kit: <EntryLink id="items.ArmorKit" />,
            king: <EntryLink id="actors.mobs.King" />,
            depth: data.kingDepth,
          }),
          ctx.text('healthCost', { minimum: must(data.armor[0]).minimum }),
          ctx.text('classWorn'),
          ctx.text('classNpc', { shopkeeper: <EntryLink id="actors.mobs.npcs.Shopkeeper" /> }),
        ]}
      />
    </>
  );
}

// 每种专精在代码里实际的效果。
function effects(data: Data, ctx: PageInfo, way: Way): JSX.Element[] {
  const s = data.subclasses;
  const exact: Readonly<Record<Way, () => JSX.Element[]>> = {
    GLADIATOR: () => [
      ctx.text('gladiator', {
        from: s.gladiator.from,
        bonus: percent(s.gladiator.bonus),
        step: percent(s.gladiator.step),
        combo: (
          <PageLink page="mechanics/combat" anchor="combo">
            {ctx.text('comboLink')}
          </PageLink>
        ),
      }),
    ],
    BERSERKER: () => [
      ctx.text('berserkerFury', {
        share: percent(s.berserker.share),
        factor: s.berserker.factor,
        fury: <StatusLink name="Fury" />,
      }),
      ctx.text('berserkerSpeed', {
        each: percent(s.berserker.each),
        speed: <PageLink page="mechanics/combat" anchor="attack-speed" />,
        from: s.berserker.from,
        two: percent(s.berserker.fewer),
        eight: percent(s.berserker.most),
      }),
    ],
    WARLOCK: () => [
      ctx.text('warlock', {
        experience: <EntryLink id={data.experiencePotion} />,
        ...s.warlock,
        first: 1,
      }),
    ],
    BATTLEMAGE: () => [
      ctx.text('battlemage', s.battlemage),
      ctx.text('battlemageMark', { sniper: <WayLink way="SNIPER" /> }),
    ],
    ASSASSIN: () => [
      ctx.text('assassin', {
        ...s.assassin,
        exempt: <EntryLinks ids={data.assassinExempt} />,
        surprise: <PageLink page="mechanics/combat" anchor="surprise" />,
      }),
    ],
    FREERUNNER: () => [
      ctx.text('freerunnerSpeed', { speed: s.freerunner.speed }),
      ctx.text('freerunnerEvasion', { evasion: s.freerunner.evasion }),
    ],
    SNIPER: () => [ctx.text('sniper', { mark: s.sniper.mark, half: percent(s.sniper.half) })],
    WARDEN: () => [
      ctx.text('wardenBark', { barkskin: <StatusLink name="Barkskin" /> }),
      ctx.text('wardenLoot', { seed: percent(s.warden.seed), dew: percent(s.warden.dew) }),
    ],
  };
  return exact[way]();
}

function Subclass(props: { data: Data; way: Way }) {
  const ctx = usePage();
  const { way } = props;
  return (
    <>
      <Heading anchor={anchorOfName(way)} depth={1}>
        {wayTitle(way)}
      </Heading>
      <Description>{ctx.text('quoted', { text: HeroSubClass.desc(way) })}</Description>
      <List items={effects(props.data, ctx, way)} />
    </>
  );
}

export function ClassSection(props: { data: Data; heroClass: HeroClass }) {
  const ctx = usePage();
  const { data, heroClass: cl } = props;
  const [first, second] = WAYS[cl];
  const perks = HeroClass.perks(cl);
  const exact = traits(data, ctx, cl);
  if (perks.length !== exact.length) {
    throw new Error(`${cl} 的特性有 ${perks.length} 条，页面上写了 ${exact.length} 条。`);
  }
  const equipThrown = cl === HeroClass.ROGUE || cl === HeroClass.HUNTRESS;
  return (
    <section>
      <Heading anchor={anchorOfName(cl)}>{classTitle(cl)}</Heading>
      <Intro picture={<Sprite of={heroSprite(cl)} name={classTitle(cl)} scale={3} />} />
      <p>
        {ctx.text('choices', {
          first: <WayLink way={first} />,
          second: <WayLink way={second} />,
        })}
      </p>
      {cl === HeroClass.HUNTRESS && (
        <p>
          {ctx.text('unlockHuntress', {
            huntress: classTitle(cl),
            boss: <EntryLink id="actors.mobs.DM300" />,
            depth: data.unlockDepth,
          })}
        </p>
      )}
      <Heading depth={1}>{ctx.text('traits')}</Heading>
      <List
        items={perks.map((perk, i) => (
          <>
            {ctx.text('quoted', { text: perk })}
            <div>{exact[i]}</div>
          </>
        ))}
      />
      {equipThrown && (
        <p>
          {ctx.text('throwEquip', {
            rogue: classTitle(HeroClass.ROGUE),
            huntress: classTitle(HeroClass.HUNTRESS),
          })}
        </p>
      )}
      <ClassArmorAbility data={data} heroClass={cl} />
      <Subclass data={data} way={first} />
      <Subclass data={data} way={second} />
    </section>
  );
}
