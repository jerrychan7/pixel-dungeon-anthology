// 护甲刻印的取数。

import { glyphChances } from '@content/glyphs';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Buff } from '@logic/actors/buffs/Buff';
import { Charm } from '@logic/actors/buffs/Charm';
import { King } from '@logic/actors/mobs/King';
import { Mob } from '@logic/actors/mobs/Mob';
import { CityBossLevel } from '@logic/levels/CityBossLevel';
import { Frost } from '@logic/actors/buffs/Frost';
import { Elemental } from '@logic/actors/mobs/Elemental';
import { ClassArmor } from '@logic/items/armor/ClassArmor';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Dungeon } from '@logic/Dungeon';
import { type Armor, Glyph } from '@logic/items/armor/Armor';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { DeferedDamage } from '@logic/items/armor/glyphs/Viscosity';
import { LeatherArmor } from '@logic/items/armor/LeatherArmor';
import { MailArmor } from '@logic/items/armor/MailArmor';
import { PlateArmor } from '@logic/items/armor/PlateArmor';
import { ScaleArmor } from '@logic/items/armor/ScaleArmor';
import { WarriorArmor } from '@logic/items/armor/WarriorArmor';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { idOfClass } from '@logic/class-ids';
import { objectOf } from '../core/game';
import { buffsOn, cellAt, putTarget, Target, UPGRADE_LEVELS, upgradeTo } from '../core/measure';
import { openScene, place, type Scene } from '../core/scene';
import type { EntryId, Range } from '../core/types';
import { observe, sample } from '../core/walk';
import {
  HIT,
  BIG_HEALTH,
  rounded,
  type GlyphKey,
  glowOf,
  shareOf,
  firstDrawChance,
  against,
  FOES,
} from './shared';

/** 位移刻印按这几种视野里可落脚的格数分别算。 */
export const OPEN_CELLS: readonly number[] = [25, 50, 100];

function glyph(id: GlyphKey): Glyph {
  const made = objectOf(id);
  if (!(made instanceof Glyph)) {
    throw new TypeError(`${id} 不是刻印。`);
  }
  return made;
}

interface Hit {
  readonly scene: Scene;
  readonly armor: Armor;
  readonly attacker: Target;
}

/** 穿布甲的英雄挨身边的角色一下。生命不满、带着饥饿、有金币，几种刻印要这些才生效。 */
export function hitScene(level: number, health = BIG_HEALTH): Hit {
  const scene = openScene();
  const armor = upgradeTo(new ClothArmor(), level);
  scene.hero.belongings.armor = armor;
  scene.hero.HT = health;
  scene.hero.HP = health / 2;
  Buff.affect(scene.hero, Hunger);
  Dungeon.gold = 1000;
  return { scene, armor, attacker: putTarget(scene, 1) };
}

export function wear(id: GlyphKey, { scene, armor, attacker }: Hit): number {
  return glyph(id).proc(armor, attacker, scene.hero, HIT);
}

const turnsOf = (ch: Parameters<typeof buffsOn>[0], id: string): number =>
  buffsOn(ch).find((buff) => buff.id === id)?.turns ?? 0;

// 挨打以后看得见的变化，有一样就算触发。
function happened(id: GlyphKey, at: Hit): boolean {
  const { scene, attacker } = at;
  const { hero } = scene;
  const before = { hp: hero.HP, pos: attacker.pos, buffs: buffsOn(hero).length };
  const left = wear(id, at);
  return (
    left !== HIT ||
    hero.HP !== before.hp ||
    attacker.pos !== before.pos ||
    attacker.taken() > 0 ||
    buffsOn(attacker).length > 0 ||
    buffsOn(hero).length !== before.buffs ||
    Dungeon.level.blobOf(ToxicGas) !== null
  );
}

const glyphChance = (id: GlyphKey, level: number): number =>
  firstDrawChance(
    () => hitScene(level),
    (at) => happened(id, at),
  );

/** 触发那一次对穿戴者和攻击者做了什么。 */
function aftermath(id: GlyphKey, level: number, edge: 'min' | 'max') {
  return observe(
    () => hitScene(level),
    (at) => {
      const { scene, attacker } = at;
      const { hero } = scene;
      const health = hero.HP;
      const pos = hero.pos;
      wear(id, at);
      const gas = Dungeon.level.blobOf(ToxicGas);
      const gained = buffsOn(hero).filter((buff) => buff.id !== 'actors.buffs.Hunger');
      const hunger = buffsOn(hero).find((buff) => buff.id === 'actors.buffs.Hunger');
      const spent = 1000 - Dungeon.gold;
      const lost = Math.max(health - hero.HP, 0);
      // 毒气放在攻击者脚下，让它扩散几回合，看会不会伤到旁边的穿戴者。
      for (let i = 0; gas !== null && i < 3; i += 1) {
        gas.act();
      }
      return {
        selfDamage: lost > 0 || (gas !== null && hero.HP < health),
        selfStatus: gained
          .map((buff) => buff.id)
          .filter((buff) => buff !== 'plants.Earthroot.Armor')
          .filter((buff) => buff !== 'items.armor.glyphs.Viscosity.DeferedDamage'),
        moves: hero.pos !== pos,
        gold: spent,
        hungerTurns: hunger?.strength ?? 0,
        healed: Math.max(hero.HP - health, 0),
        freezes: buffsOn(attacker).some((buff) => buff.id === 'actors.buffs.Frost'),
      };
    },
    edge,
  );
}

function entangle(level: number) {
  const { value } = observe(
    () => hitScene(level),
    (at) => {
      wear('items.armor.glyphs.Entanglement', at);
      const buffs = buffsOn(at.scene.hero);
      return {
        rootTurns: turnsOf(at.scene.hero, 'actors.buffs.Roots'),
        shield: buffs.find((buff) => buff.id === 'plants.Earthroot.Armor')?.strength ?? 0,
      };
    },
    'min',
  );
  return value;
}

/** 魅惑的时长：攻击者和穿戴者各自的最小、最大值。时长里有 Float，多跑几次取两端。 */
function charmTurns() {
  const result = sample(
    () => hitScene(0),
    (at) => {
      wear('items.armor.glyphs.Affection', at);
      return {
        attacker: turnsOf(at.attacker, 'actors.buffs.Charm'),
        wearer: turnsOf(at.scene.hero, 'actors.buffs.Charm'),
      };
    },
    { runs: 600 },
  );
  const charmed = result.outcomes.map(({ value }) => value).filter(({ attacker }) => attacker > 0);
  const span = (values: number[]): Range => ({
    min: Math.min(...values),
    max: Math.max(...values),
  });
  return {
    attacker: span(charmed.map((v) => v.attacker)),
    wearer: span(charmed.map((v) => v.wearer)),
  };
}

/** 反熵刻印让穿戴者烧多久。 */
function selfBurnTurns(): number {
  const at = hitScene(0);
  return observe(
    () => at,
    () => {
      wear('items.armor.glyphs.AntiEntropy', at);
      return turnsOf(at.scene.hero, 'actors.buffs.Burning');
    },
    'max',
  ).value;
}

function freezeTurns(): Range {
  const { calls } = observe(
    () => hitScene(0),
    (at) => wear('items.armor.glyphs.AntiEntropy', at),
    'max',
  );
  const [min = 0, max = 0] = calls.find(({ method }) => method === 'Float')?.args ?? [];
  const at = hitScene(0);
  const base = observe(
    () => at,
    () => {
      wear('items.armor.glyphs.AntiEntropy', at);
      return turnsOf(at.attacker, 'actors.buffs.Frost');
    },
    'max',
  ).value;
  // 上一步的 Float 取的是中点。
  const scale = base / ((min + max) / 2);
  return { min: min * scale, max: max * scale };
}

// 每次挨打随机取若干次格子，取到第一个可以落脚的就传送过去。最大值那一格是墙，所以这样
// 执行一次正好把次数用完。
function displacement(level: number) {
  const { calls } = observe(
    () => hitScene(level),
    (at) => wear('items.armor.glyphs.Displacement', at),
    'max',
  );
  const tries = calls.filter(
    ({ method, args }) => method === 'Int' && args[0] === LevelGrid.LENGTH,
  ).length;
  const chances = OPEN_CELLS.map((cells) => ({
    cells,
    chance: rounded(1 - (1 - cells / LevelGrid.LENGTH) ** tries),
  }));
  return { level, tries, chances };
}

// 中了魅惑仍能攻击身边英雄的怪物：给它挂上魅惑，问它还能不能打。
function ignoresCharm(): EntryId[] {
  return FOES.filter((id) => {
    const scene = openScene();
    const foe = objectOf(id);
    if (!(foe instanceof Mob)) {
      throw new TypeError(`${id} 不是怪物。`);
    }
    if (foe.immunities().has(Charm)) {
      return false;
    }
    place(foe, cellAt(scene, 1));
    if (foe instanceof King) {
      // 两个台座都有人站着时国王不召唤，只贴身打。
      for (const left of [true, false]) {
        place(new Target(), CityBossLevel.pedestal(left));
      }
    }
    Buff.affect(foe, Charm, 5).object = scene.hero.id();
    return foe.canAttack(scene.hero);
  });
}

// 火焰元素被冻住时先受伤。
function frozenElemental() {
  const [min = 0, max = 0] = (['min', 'max'] as const).map(
    (edge) =>
      observe(
        () => place(new Elemental(), cellAt(openScene(), 1)),
        (foe) => {
          Buff.affect(foe, Frost);
          return foe.HT - foe.HP;
        },
        edge,
      ).value,
  );
  return { min, max };
}

/** 挤开以后的伤害、镜像扣的血这类按比例的数，取随机数时用的上限。 */
function upperArgument(id: GlyphKey, method: 'Int' | 'IntRange'): number {
  const { calls } = observe(
    () => hitScene(0),
    (at) => wear(id, at),
    'max',
  );
  const call = calls.findLast((one) => one.method === method && one.args.length === 2);
  if (call?.args[1] === undefined) {
    throw new Error(`${id} 没有取 ${method}。`);
  }
  return call.args[1];
}

/** 延迟伤害每回合扣多少。 */
function deferredPerTurn(): number {
  const at = hitScene(0);
  return observe(
    () => at,
    () => {
      wear('items.armor.glyphs.Viscosity', at);
      const { hero } = at.scene;
      const health = hero.HP;
      hero.buff(DeferedDamage)?.act();
      return health - hero.HP;
    },
    'max',
  ).value;
}

const ARMORS = [ClothArmor, LeatherArmor, MailArmor, ScaleArmor, PlateArmor] as const;

export function armorRows() {
  openScene();
  return ARMORS.map((Kind) => {
    const armor = new Kind();
    const plain = armor.DR();
    armor.inscribeWith(glyph('items.armor.glyphs.AutoRepair'));
    const extra = armor.DR() - plain;
    const at = hitScene(0);
    wear('items.armor.glyphs.AutoRepair', { ...at, armor });
    return { armor: idOfClass(Kind), extraBlock: extra, gold: 1000 - Dungeon.gold };
  });
}

// 职业护甲的减伤在改造时抄下来，之后加刻印不再变。
export function classArmor() {
  openScene();
  const armor = new WarriorArmor();
  const plain = armor.DR();
  armor.inscribeWith(glyph('items.armor.glyphs.AutoRepair'));
  const extra = armor.DR() - plain;
  const at = hitScene(0);
  wear('items.armor.glyphs.AutoRepair', { ...at, armor });
  const gold = 1000 - Dungeon.gold;
  // 改造前的护甲强化过，看改造出来的职业护甲按几级算。
  const { hero } = openScene();
  const level = ClassArmor.upgrade(hero, upgradeTo(new ClothArmor(), 8)).effectiveLevel();
  return { extraBlock: extra, gold, level };
}

/** 刻印另外记触发一次对穿戴者做了什么。 */
function glyphHead(id: GlyphKey) {
  openScene();
  const harm = aftermath(id, 0, id === 'items.armor.glyphs.Entanglement' ? 'min' : 'max').value;
  return { share: shareOf(glyphChances, id), glow: glowOf(glyph(id)), ...against(id), harm };
}

const glyphLevels = (id: GlyphKey) =>
  UPGRADE_LEVELS.map((level) => ({ level, chance: glyphChance(id, level) }));

export function glyphData() {
  const displaced = UPGRADE_LEVELS.map(displacement);
  const displacementHead = glyphHead('items.armor.glyphs.Displacement');
  // 取最大值时落点在墙上，看不到被挪走，按取格子的次数判断。
  displacementHead.harm.moves = displaced.some(({ tries }) => tries > 0);
  return {
    'items.armor.glyphs.Bounce': {
      ...glyphHead('items.armor.glyphs.Bounce'),
      levels: glyphLevels('items.armor.glyphs.Bounce'),
    },
    'items.armor.glyphs.Affection': {
      ...glyphHead('items.armor.glyphs.Affection'),
      levels: glyphLevels('items.armor.glyphs.Affection'),
      charm: charmTurns(),
      ignores: ignoresCharm(),
    },
    'items.armor.glyphs.AntiEntropy': {
      ...glyphHead('items.armor.glyphs.AntiEntropy'),
      levels: glyphLevels('items.armor.glyphs.AntiEntropy'),
      freeze: freezeTurns(),
      burnTurns: selfBurnTurns(),
      elemental: frozenElemental(),
    },
    'items.armor.glyphs.Multiplicity': {
      ...glyphHead('items.armor.glyphs.Multiplicity'),
      levels: glyphLevels('items.armor.glyphs.Multiplicity'),
      damageShare: upperArgument('items.armor.glyphs.Multiplicity', 'IntRange') / BIG_HEALTH,
    },
    'items.armor.glyphs.Potential': {
      ...glyphHead('items.armor.glyphs.Potential'),
      levels: glyphLevels('items.armor.glyphs.Potential'),
    },
    'items.armor.glyphs.Metabolism': {
      ...glyphHead('items.armor.glyphs.Metabolism'),
      levels: glyphLevels('items.armor.glyphs.Metabolism'),
      healShare: upperArgument('items.armor.glyphs.Metabolism', 'Int') / BIG_HEALTH,
    },
    'items.armor.glyphs.Stench': {
      ...glyphHead('items.armor.glyphs.Stench'),
      levels: glyphLevels('items.armor.glyphs.Stench'),
    },
    'items.armor.glyphs.Viscosity': {
      ...glyphHead('items.armor.glyphs.Viscosity'),
      levels: glyphLevels('items.armor.glyphs.Viscosity'),
      perTurn: deferredPerTurn(),
    },
    'items.armor.glyphs.Displacement': {
      ...displacementHead,
      levels: displaced,
    },
    'items.armor.glyphs.Entanglement': {
      ...glyphHead('items.armor.glyphs.Entanglement'),
      levels: UPGRADE_LEVELS.map((level) => ({
        level,
        chance: glyphChance('items.armor.glyphs.Entanglement', level),
        ...entangle(level),
      })),
    },
    'items.armor.glyphs.AutoRepair': glyphHead('items.armor.glyphs.AutoRepair'),
  } satisfies Record<GlyphKey, unknown>;
}
