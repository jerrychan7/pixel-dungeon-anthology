// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Sign: {
    deadEnd: 'Wat doe je hier?!',
    tip1: 'Overschat je kracht niet, gebruik wapens en uitrusting die je aankunt.',
    tip2: 'Niet alle deuren in de kerker zijn op het eerste gezicht zichtbaar. Als je vastzit, zoek dan naar verborgen deuren.',
    tip3: 'Onthoud dat je kracht verhogen niet de enige manier is om betere uitrusting te gebruiken. Het kan ook andersom: verlaag de vereiste kracht met rollen van verbetering.',
    tip4: 'Je kunt je goud uitgeven in winkels op de diepere verdiepingen van de kerker. De eerste is op de 6e verdieping.',
    tip5: 'Pas op voor Smurrie!',
    tip6: 'Pixel-Mart - alles wat je nodig hebt voor een succesvol avontuur!',
    tip7: 'Identificeer je toverdranken en rollen zo snel mogelijk. Stel het niet uit tot het moment dat je ze echt nodig hebt.',
    tip8: 'Honger doet geen pijn, maar verhongeren wel.',
    tip9: 'Een verrassingsaanval raakt vaker. Je kunt bijvoorbeeld een vijand achter een gesloten deur opwachten als je weet dat hij eraan komt.',
    tip10: 'Laat de Tengu niet vrij!',
    tip11: 'Pixel-Mart. Geef geld uit. Leef langer.',
    tip12:
      'Als je door meerdere monsters tegelijk wordt aangevallen, probeer je dan achter een deur terug te trekken.',
    tip13: 'Als je in brand staat, kun je het vuur niet in het water doven terwijl je zweeft.',
    tip14:
      'Het heeft geen zin om meer dan één Ankh tegelijk te bezitten, omdat je ze bij wederopstanding verliest.',
    tip15: 'GEVAAR! Zware machines kunnen letsel, verlies van ledematen of de dood veroorzaken!',
    tip16: 'Pixel-Mart. Een veiliger leven in de kerker.',
    tip17: 'Als je een betoverd wapen verbetert, kan de betovering verloren gaan.',
    tip18:
      'Wapens en harnassen slijten sneller dan toverstaven en ringen, maar er zijn meer manieren om ze te herstellen.',
    tip19:
      'De enige manier om een rol van uitroeiing te krijgen, is als geschenk van de kerkergeesten.',
    tip20: 'Geen wapens toegestaan in de aanwezigheid van Zijne Majesteit!',
    tip21: 'Pixel-Mart. Speciale prijzen voor demonenjagers!',
    burn: 'Terwijl je het bord probeert te lezen, gaat het in groenige vlammen op.',
  },
  Chasm: {
    title: 'Afgrond',
    yes: 'Ja, ik weet wat ik doe',
    no: 'Nee, ik heb me bedacht',
    jump: 'Wil je echt in de afgrond springen? Je overleeft het misschien niet.',
    onDeath: 'Je viel dood...',
  },
  AlchemyPot: {
    selectSeed: 'Kies een zaadje om te gooien',
  },
} satisfies Translation<typeof en, 'nl'>;
