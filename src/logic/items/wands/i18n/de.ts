// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Wand: {
    wood: 'Dieser {wood}-Zauberstab fühlt sich warm an. Was wohl passiert, wenn man ihn benutzt?',
    damage:
      'Wenn dieser Zauberstab im Nahkampf benutzt wird, macht diese Waffe im Durchschnitt {damage} Punkte Schaden pro Treffer.',
    weapon: 'Du kannst diesen Zauberstab als Nahkampfwaffe benutzen.',
    fizzles: 'Dein Zauberstab funkelt nur, seine Ladungen sind wohl verbraucht.',
    selfTarget: 'Du kannst dich selbst nicht als Ziel bestimmen.',
    identify: 'Du bist nun vertraut genug mit diesem Gegenstand: {item}.',
    merged: 'Du hast zwei deiner Zauberstäbe zu einem verschmolzen: {item}.',
    selectToMerge: 'Wähle einen Zauberstab zum Verschmelzen',
    prompt: 'Wähle die Schussrichtung',
    broken: '{item} (kaputt)',
    unknownName: '{wood}-Zauberstab',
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
    info: 'Das violette Licht dieses Zauberstabs lässt das Ziel Amok laufen und zufällig Wesen in seiner Nähe angreifen.',
  },
  WandOfAvalanche: {
    name: 'Zauberstab der Lawine',
    killed: 'Du hast dich mit deinem eigenen Zauberstab der Lawine getötet...',
    info: 'Wenn eine Ladung dieses Zauberstabs auf eine Wand trifft (oder ein anderes Hindernis), entsteht eine Felslawine, die allen Kreaturen im Effektbereich Schaden zufügt und sie betäubt.',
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
    killed: 'Du hast dich mit deinem eigenen Zauberstab des Feuerballs getötet...',
    info: 'Der Zauberstab entfesselt Stöße magischen Feuers. Er setzt entflammbares Gelände in Brand, und fügt getroffenen Kreaturen Schaden zu und verbrennt sie.',
  },
  WandOfFlock: {
    baa1: 'Bäh!',
    baa2: 'Bäh?',
    baa3: 'Bäh.',
    baa4: 'Bäh...',
    name: 'Zauberstab der Herde',
    info: 'Ein Schnippen mit diesem Zauberstab beschwört eine Herde magischer Schafe, die ein vorübergehendes, unüberwindbares Hindernis bilden.',
    sheep: 'Schaf',
    sheepInfo:
      'Das ist ein magisches Schaf. Was ist daran so magisch? Du kannst es nicht töten. Es steht da, bis es auf magische Weise verschwindet, und kaut die ganze Zeit mit leerem Blick wieder.',
  },
  WandOfLightning: {
    name: 'Zauberstab des Blitzschlags',
    killed: 'Du hast dich mit deinem eigenen Zauberstab des Blitzschlags getötet...',
    info: 'Dieser Zauberstab beschwört tödliche Lichtbögen, die mehreren nah beieinander stehenden Wesen Schaden zufügen.',
  },
  WandOfMagicMissile: {
    selectWand: 'Wähle einen Zauberstab zum Verbessern',
    disenchanted:
      'Du hast die Verzauberung deines Zauberstabs der magischen Geschosse gelöst und seine Essenz genutzt, um einen Gegenstand zu verbessern: {item}.',
    name: 'Zauberstab der magischen Geschosse',
    killed: 'Du hast dich mit deinem eigenen Zauberstab der magischen Geschosse getötet...',
    info: 'Dieser Zauberstab verschießt Geschosse aus reiner magischer Energie, die dem getroffenen Wesen mäßigen Schaden zufügen.',
  },
  WandOfPoison: {
    name: 'Zauberstab des Giftes',
    nothing: 'nichts ist geschehen',
    info: 'Der heimtückische Stoß dieses verdrehten Stücks Holz flößt seinem Ziel ein tödliches Gift ein. Ein vergiftetes Wesen erleidet immer wieder Schaden, bis die Wirkung endet. Die Wirkungsdauer steigt mit der Stufe des Zauberstabs.',
  },
  WandOfReach: {
    transported: 'Auf magische Weise in deinen Rucksack befördert: {item}',
    name: 'Zauberstab des Greifens',
    info: 'Mit diesem nützlichen Zauberstab kann man aus der Ferne Gegenstände greifen und mit Gegnern den Platz tauschen. Die von ihm ausgehenden magischen Wellen wirken auf alle Felder auf ihrem Weg: Sie lösen Fallen aus, trampeln hohes Gras nieder, öffnen geschlossene Türen und schließen offene.',
  },
  WandOfRegrowth: {
    name: 'Zauberstab des Wildwuchses',
    nothing: 'nichts ist geschehen',
    info: 'Wenn Leben aufhört, fängt neues Leben an zu wachsen... Dieser Zyklus bleibt immer bestehen.',
  },
  WandOfSlowness: {
    name: 'Zauberstab der Verlangsamung',
    nothing: 'nichts ist geschehen',
    info: 'Dieser Stab zwingt eine Kreatur dazu, sich mit der halben Geschwindigkeit zu bewegen und anzugreifen, bis der Effekt endet.',
  },
  WandOfTeleportation: {
    name: 'Zauberstab der Teleportation',
    teleported: '{target} wurde irgendwohin teleportiert ({name})',
    nothing: 'nichts ist geschehen',
    info: 'Ein Schuss dieses Zauberstabs teleportiert eine Kreatur gegen ihren Willen an einen zufälligen Ort auf der aktuellen Ebene.',
  },
} satisfies Translation<typeof en, 'de'>;
