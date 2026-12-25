// 一种怪的招式：近身和远程攻击各做什么、掉血和死亡时有什么反应。

import { t as levelText } from '@logic/levels/i18n';
import type { JSX } from '@solidjs/web';
import { EntryLink } from '../components/links';
import { Names } from '../components/List';
import { ltr, percent, span } from '../components/numbers';
import type { PageInfo, TextValues } from '../core/page-context';
import type { MonsterRow } from './collect';

type Say = (key: string, params?: TextValues) => void;

// 没有数的几句话，按怪分。
const PLAIN: Readonly<Record<string, readonly string[]>> = {
  Thief: ['steal'],
  Bandit: ['steal'],
  Bat: ['batHeal'],
  Scorpio: ['keepAway'],
  Acidic: ['keepAway', 'splash'],
  FetidRat: ['gas'],
};

// 攻击挂状态的怪说哪一句。术士的虚弱写在远程攻击那一段。
const ON_HIT: Readonly<Record<string, string>> = {
  Albino: 'bleed',
  Bandit: 'blind',
  Spinner: 'poison',
  Elemental: 'burn',
  Senior: 'paralyse',
  Succubus: 'charm',
  Scorpio: 'cripple',
  Acidic: 'cripple',
};

// 只从远处打的怪，它的伤害和打中你的概率都标「远程」。
export function onlyRanged(monster: MonsterRow): boolean {
  return PLAIN[monster.id.replace('actors.mobs.', '')]?.includes('keepAway') ?? false;
}

function attackMoves(monster: MonsterRow, say: Say): void {
  const name = monster.id.replace('actors.mobs.', '');
  const key = ON_HIT[name];
  if (key !== undefined) {
    for (const one of monster.inflicts ?? []) {
      say(key, {
        chance: percent(one.chance),
        turns: one.turns !== null && span(one.turns),
        effect: <EntryLink id={one.buff} />,
        burn: ltr(monster.burnTurns ?? 0),
      });
    }
  }
  if (monster.blink !== undefined) {
    say('blink', { n: ltr(monster.blink.over), steps: ltr(monster.blink.steps) });
  }
  if (monster.gold !== undefined) {
    say('fleeGold', { n: ltr(monster.gold) });
  }
  if (monster.stolenGold !== undefined) {
    const { chance, share } = monster.stolenGold;
    say('mimicGold', { chance: percent(chance), share: ltr(`${share.min}–${share.max}%`) });
  }
}

function otherMoves(monster: MonsterRow, say: Say): void {
  if (monster.frostDamage !== undefined) {
    say('frost', { damage: span(monster.frostDamage) });
  }
  if (monster.enraged !== undefined) {
    const { below, damage } = monster.enraged;
    say('enraged', { health: ltr(below), damage: span(damage) });
  }
  if (monster.explosion !== undefined) {
    say('explosion', { damage: span(monster.explosion) });
  }
  if (monster.regeneration !== undefined) {
    say('curse', {
      n: ltr(monster.regeneration),
      // 走一步花的回合数是速度的倒数。
      turns: ltr(1 / monster.speed),
      ghost: <EntryLink id="actors.mobs.npcs.Ghost" />,
    });
  }
}

// 招式。
export function moves(monster: MonsterRow, ctx: PageInfo): JSX.Element[] {
  const lines: JSX.Element[] = [];
  const say: Say = (key, params) => {
    lines.push(ctx.text(key, params));
  };
  for (const key of PLAIN[monster.id.replace('actors.mobs.', '')] ?? []) {
    say(key);
  }
  if (monster.id === 'actors.mobs.Statue') {
    say('statueHit', {
      terror: <EntryLink id="actors.buffs.Terror" />,
      amok: <EntryLink id="actors.buffs.Amok" />,
      lullaby: <EntryLink id="items.scrolls.ScrollOfLullaby" />,
    });
  }
  if (monster.disarm !== undefined) {
    say('disarm', {
      chance: percent(monster.disarm),
      knuckles: <EntryLink id="items.weapon.melee.Knuckles" />,
    });
  }
  if (monster.splits !== undefined) {
    say('split', {
      burning: <EntryLink id="actors.buffs.Burning" />,
      poison: <EntryLink id="actors.buffs.Poison" />,
    });
  }
  attackMoves(monster, say);
  otherMoves(monster, say);
  return lines;
}

// 远程攻击。
export function rangedLines(monster: MonsterRow, ctx: PageInfo): JSX.Element[] {
  if (monster.zap === undefined) {
    return [];
  }
  const { zap } = monster;
  const key =
    {
      'actors.mobs.Shaman': 'shamanZap',
      'actors.mobs.Warlock': 'warlockZap',
      'actors.mobs.Eye': 'gaze',
    }[monster.id] ?? 'gaze';
  return [
    ctx.text(key, {
      damage: span(zap.damage),
      wet: zap.wetDamage !== null && span(zap.wetDamage),
      time: ltr(zap.attackTime),
      hit: percent(zap.hitsYou),
    }),
    ...(monster.inflicts ?? []).map((one) =>
      ctx.text('weaken', {
        effect: <EntryLink id={one.buff} />,
        chance: percent(one.chance),
        turns: one.turns === null ? '' : span(one.turns),
      }),
    ),
  ];
}

// 电击不只来自一处，逐个列出，读者从别的页能对上。
function electricity(ctx: PageInfo): JSX.Element {
  return ctx.text('source.Electricity', {
    wand: <EntryLink id="items.wands.WandOfLightning" />,
    shock: <EntryLink id="items.weapon.enchantments.Shock" />,
    potential: <EntryLink id="items.armor.glyphs.Potential" />,
    trap: levelText('Level.lightningTrapName'),
  });
}

/** 抗性、免疫里列的几种伤害来源和状态，连成一行。 */
export function sourceNames(sources: readonly string[], ctx: PageInfo): JSX.Element {
  const one = (source: string): JSX.Element => {
    // 写成「某附魔的效果」，免得读成整把武器不起作用。
    if (source.startsWith('items.weapon.enchantments.')) {
      return ctx.text('enchantEffect', { name: <EntryLink id={source} /> });
    }
    if (source === 'Electricity') {
      return electricity(ctx);
    }
    return source.includes('.') ? <EntryLink id={source} /> : ctx.text(`source.${source}`);
  };
  return <Names items={sources.map(one)} />;
}
