// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Scroll: {
    blinded: 'Du kannst keine Schriftrolle lesen, wenn du geblendet bist.',
    unknownName: 'Schriftrolle "{rune}"',
    unknownInfo:
      'Dieses Pergament ist mit nicht entzifferbaren Schriftzeichen übersät und enthält die Rune {rune}. Wer weiß, was passiert, wenn diese laut vorgelesen wird?',
  },
  InventoryScroll: {
    warning: 'Willst du die Schriftrolle wirklich nicht lesen? Sie wird trotzdem verbraucht.',
    yes: 'Ja, ich bin mir sicher',
    no: 'Nein, lieber doch nicht...',
    title: 'Wähle einen Gegenstand',
  },
  ScrollOfChallenge: {
    name: 'Schriftrolle der Herausforderung',
    roar: 'Die Schriftrolle gibt einen herausfordernden Schlachtruf von sich, dessen Echo den ganzen Dungeon erfüllt.',
    info: 'Wenn die Schriftrolle laut gelesen wird es einen Schlachtruf von sich geben der alle Monster in der Umgebung alarmiert und auf Deine Position aufmerksam macht.',
  },
  ScrollOfEnchantment: {
    glows: '{item} leuchtet im Dunkeln',
    name: 'Schriftrolle der Verzauberung',
    title: 'Wähle einen verzauberbaren Gegenstand',
    info: 'Diese Schriftrolle kann eine Waffe oder Rüstung mit einer zufälligen Verzauberung versehen und ihr so eine besondere Kraft verleihen.',
  },
  ScrollOfIdentify: {
    name: 'Schriftrolle der Identifizierung',
    title: 'Wähle einen Gegenstand zum identifizieren',
    itIs: 'Identifiziert: {item}',
    info: 'Enthüllt permanent jedes Geheimnis eines einzelnen Gegenstandes.',
  },
  ScrollOfLullaby: {
    name: 'Schriftrolle des Wiegenliedes',
    melody: 'Die Schriftrolle bringt eine beruhigende Melodie hervor.',
    one: 'Die Schriftrolle bringt eine beruhigende Melodie hervor: {name} schläft ein!',
    many: 'Die Schriftrolle bringt eine beruhigende Melodie hervor und die Monster schlafen ein!',
    info: 'Eine einschläfernde Melodie wird alle Kreaturen in deinem Sichtfeld in einen tiefen Schlaf versetzen, was dir die Chance gibt zu fliehen, oder einen Überraschungsangriff zu machen.',
  },
  ScrollOfMagicMapping: {
    layout: 'Du kennst nun die Räumlichkeiten dieser Ebene.',
    name: 'Schriftrolle der magischen Kartographie',
    info: 'Wenn diese Schriftrolle gelesen wird, wird eine genaue Abbildung dieser Ebene und all seiner Geheimnisse in deinen Gedächtnis eingeprägt. Der Standort von Gegenständen und Kreaturen bleibt dir jedoch weiterhin verborgen.',
  },
  ScrollOfMirrorImage: {
    name: 'Schriftrolle des Spiegelbildes',
    info: 'Dies Beschwörungsformel dieser Schriftrolle wird Illusionen des Leser erschaffen, die seine Feinde jagen.',
  },
  ScrollOfPsionicBlast: {
    name: 'Schriftrolle der psionischen Zersprengung',
    info: 'Diese Schriftrolle enthält destruktive Energie, die psionisch kanalisiert werden kann um allen Kreaturen im Sichtfeld massiven Schaden zuzufügen. Ein Lichtblitz wird temporär jeden Betroffenen, inklusive des Lesers blenden.',
  },
  ScrollOfRecharging: {
    name: 'Schriftrolle der Aufladung',
    nothing: 'Eine Welle aus Energie verläuft durch deinen Rucksack, aber nichts passiert.',
    info: 'Die rohe magische Energie, die in diesem Pergament gebunden ist, wird, wenn sie freigelassen wird, alle Zauberstäbe des Lesers wieder aufladen.',
    charged: {
      one: 'Eine Welle aus Energie verläuft durch deinen Rucksack und lädt deinen Zauberstab auf.',
      other:
        'Eine Welle aus Energie verläuft durch deinen Rucksack und lädt deine Zauberstäbe auf.',
    },
  },
  ScrollOfRemoveCurse: {
    cleansed: 'Dein Rucksack glüht mit einem reinigendem Licht und eine böse Energie verschwindet.',
    notCleansed: 'Dein Rucksack glüht mit einem reinigendem Licht, aber nichts passiert.',
    name: 'Schriftrolle des Fluchbrechers',
    info: 'Die Formel auf dieser Schriftrolle wird sofort alle bösen Verzauberungen von den Waffen, Rüstungen, Ringen und getragenen Gegenständen des Lesers entfernen, die ihn daran hindern könnten jene Gegenstände zu entfernen.',
  },
  ScrollOfTeleportation: {
    teleported: 'Du wurdest augenblicklich an einen anderen Ort auf dieser Ebene teleportiert.',
    noTeleport: 'Die starke magische Aura dieses Ortes hindert dich daran, dich zu teleportieren.',
    name: 'Schriftrolle der Teleportation',
    info: 'Der Spruch auf diesem Pergament wird den Leser sofort an eine zufällige Position der aktuellen Ebene dieses Dungeons teleportieren. Das kann genutzt werden um in einer gefährlichen Situation zu entkommen, kann aber den unglücklichen Leser an einen viel gefährlicheren Ort bringen.',
  },
  ScrollOfTerror: {
    name: 'Schriftrolle des Terrors',
    flash: 'Die Schriftrolle strahlt ein helles, rotes Licht aus.',
    one: 'Die Schriftrolle strahlt ein helles, rotes Licht aus: {name} flieht!',
    many: 'Die Schriftrolle strahlt ein helles, rotes Licht aus und die Monster fliehen!',
    info: 'Ein roter Blitz wird alle Kreaturen in deinem Sichtfeld mit Angst überfluten und sie werden daraufhin versuchen zu Fliehen. Greifst du einen fliehenden Gegner an, wird der Effekt aufgehoben.',
  },
  ScrollOfUpgrade: {
    looksBetter: '{item} sieht nun besser aus',
    name: 'Schriftrolle der Verbesserung',
    title: 'Wähle einen Gegenstand zum verbessern',
    info: 'Diese Schriftrolle wird einen einzelnen Gegenstand verbessern und dessen Qualität erhöhen. Ein Stab wird stärker und kann öfters genutzt werden, eine Waffe wird mehr Schaden machen und trifft häufiger, eine Rüstung wird mehr Treffer abhalten oder der Effekt eines Ringes wird verstärkt werden. Waffen und Rüstungen brauchen weniger Kraft um getragen zu werden und jeder Fluch wird gleich mit entfernt.',
  },
  ScrollOfWipeOut: {
    blinded: 'Du kannst keine Schriftrolle lesen, wenn du geblendet bist.',
    name: 'Schriftrolle der Auslöschung',
    info: 'Lies diese Schriftrolle, um den Zorn der Geister des Dungeons zu entfesseln, der alles auf der aktuellen Ebene tötet. Nun ja, fast alles. Manche mächtigeren Wesen bleiben vielleicht verschont.',
  },
} satisfies Translation<typeof en, 'de'>;
