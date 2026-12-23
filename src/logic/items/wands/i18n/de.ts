// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Wand: {
    wood: 'Dieser {wood} Zauberstab fühlt sich warm an. Was wohl passiert wenn man ihn benutzt?',
    damage:
      'Wenn dieser Zauberstab im Nahkampf benutzt wird, beträgt der durchschnittliche Schaden {damage} Punkte pro Treffer.',
    weapon: 'Du kannst diesen Zauberstab als Nahkampfwaffe benutzen.',
    fizzles: 'Dein Zauberstab funkelt nur, seine Ladungen sind wohl verbraucht.',
    selfTarget: 'Du kannst dich selber nicht als Ziel bestimmen.',
    prompt: 'Entscheide wohin du schießen möchtest',
    unknownName: '{wood} Zauberstab',
    woods: {
      holly: 'Stechpalmen',
      yew: 'Eiben',
      ebony: 'Ebenholz',
      cherry: 'Kirschen',
      teak: 'Teak',
      rowan: 'Vogelbeere',
      willow: 'Weiden',
      mahogany: 'Mahagoni',
      bamboo: 'Bambus',
      purpleheart: 'Purpurherz',
      oak: 'Eichen',
      birch: 'Birken',
    },
  },
  WandOfAmok: {
    name: 'Zauberstab des Amoklaufs',
    nothing: 'nichts ist geschehen',
  },
  WandOfAvalanche: {
    name: 'Zauberstab der Lawine',
    info: 'Wenn eine Ladung dieses Zauberstabs auf eine Wand trifft (oder ein anderes Hinderniss), entsteht eine Felslawine die allen Kreaturen im Effektbereich Schaden zufügt und betäubt.',
  },
  WandOfBlink: {
    name: 'Zauberstab des Blinzelns',
    info: 'Dieser Zauberstab erlaubt es dir, dich in eine gewünschte Richtung zu teleportieren. Kreaturen und Hindernisse blockieren die Teleportation.',
  },
  WandOfDisintegration: {
    name: 'Zauberstab des Zerfalls',
    info: 'Dieser Zauberstab erzeugt einen Strahl destruktiver Energie, welcher alle Kreaturen durchdringt. Je mehr Ziele vom Strahl getroffen werden, umso größer ist der verursachte Schaden.',
  },
  WandOfFirebolt: {
    name: 'Zauberstab des Feuerballs',
    info: 'Der Zauberstab entfesselt Stöße magischen Feuers. Er setzt entflammbares Gelände in Brand, und verletzt und verbrennt getroffene Kreaturen.',
  },
  WandOfFlock: {
    baa1: 'Bäh!',
    baa2: 'Bäh?',
    baa3: 'Bäh.',
    name: 'Zauberstab der Herde',
    sheep: 'Schaf',
  },
  WandOfLightning: {
    name: 'Zauberstab des Blitzschlags',
    killed: 'Du hast dich mithilfe deines Zauberstab des Blitzschlags selbst getötet...',
  },
  WandOfMagicMissile: {
    selectWand: 'Wähle einen Zauberstab zum verbessern',
    disenchanted:
      'Du entzauberst deinen Stab des Magischen Projektils und nutzt dessen Essenz um deinen {item} zu verbessern.',
    name: 'Zauberstab der magischen Geschosse',
    killed: 'Du hast dich mit deinem eigenen Stab des Magischen Geschosses umgebracht...',
  },
  WandOfPoison: {
    name: 'Zauberstab des Giftes',
    nothing: 'nichts ist geschehen',
  },
  WandOfReach: {
    transported: 'Du hast auf magische Weise {item} in deinen Rucksack befördert',
  },
  WandOfRegrowth: {
    name: 'Zauberstab des Wildwuchses',
    nothing: 'nichts ist geschehen',
    info: 'Wenn Leben aufhört, fängt neues Leben an zu wachsen... Dieser Zyklus bleibt immer bestehen.',
  },
  WandOfSlowness: {
    name: 'Zauberstab der Verlangsamung',
    nothing: 'Nichts ist geschehen.',
    info: 'Dieser Stab zwingt eine Kreatur dazu, sich mit der halben Geschwindigkeit zu Bewegen und zu Attackieren, bis der Effekt endet.',
  },
  WandOfTeleportation: {
    name: 'Zauberstab der Teleportation',
    teleported: '{name} hat {target} irgedwohin Teleportiert',
    nothing: 'nichts ist geschehen',
    info: 'Ein Schuss von diesem Stab wird eine Kreatur gegen ihren Willen an einen zufälligen Platz auf dem momentanen Level Teleportieren.',
  },
} satisfies Translation<typeof en, 'de'>;
