// es 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Potion: {
    harmfulTitle: '¡Poción perjudicial!',
    beneficialTitle: 'Poción beneficiosa',
    yes: 'Si, sé lo que hago',
    no: 'No, he cambiado de idea',
    sureDrink:
      '¿Estás seguro de que quieres beberla? En la mayoría de los casos lanzar estas pociones a los enemigos tiene más sentido.',
    sureThrow:
      '¿Estás seguro de que quieres lanzarla? En la mayoría de los casos tiene sentido beberla.',
    shatter: 'El frasco se rompe y el líquido {color} salpica inofensivamente.',
    unknownName: 'poción {color}',
    unknownInfo:
      'Este frasco contiene un turbio líquido {color}. ¿Quién sabe qué pasará cuando lo bebas o lances?',
    colors: {
      turquoise: 'turquesa',
      crimson: 'carmesí',
      azure: 'celeste',
      jade: 'jade',
      golden: 'dorada',
      magenta: 'magenta',
      charcoal: 'carbón',
      ivory: 'marfil',
      amber: 'ámbar',
      bistre: 'bistre',
      indigo: 'índigo',
      silver: 'plateada',
    },
  },
  PotionOfExperience: {
    name: 'Poción de experiencia',
    desc: 'Las experiencias legendarias de multitudes de batallas reducidas a forma líquida, este brebaje aumentará instantáneamente tu nivel de experiencia.',
  },
  PotionOfFrost: {
    name: 'Poción de escarcha',
    desc: 'Cuando se exponga al aire libre, este químico se evaporara en una nube congeladora, haciendo que cualquier criatura que entre en contacto con ella quede congelada, sin poder actuar ni moverse.',
  },
  PotionOfHealing: {
    name: 'Poción de curación',
    desc: 'Un elixir que restaura inmediatamente toda tu vida y te cura del veneno.',
    apply: 'Tus heridas se curan por completo.',
  },
  PotionOfInvisibility: {
    name: 'Poción de invisibilidad',
    desc: 'Beber esta poción te hará temporalmente invisible. Mientras estés invisible los enemigos no podrán verte. Atacar un enemigo, así como usar una varita o un pergamino ante los ojos de un enemigo, disipara el efecto.',
    apply: '¡Ves tus manos volverse invisibles!',
  },
  PotionOfLevitation: {
    name: 'Poción de levitación',
    desc: 'Beber este curioso liquido hará que levites en el aire, pudiendo moverte sin problemas sobre trampas. Sin embargo, no puedes atravesar gases o llamas mientras estés en el aire.',
    apply: '¡Flotas en el aire!',
  },
  PotionOfLiquidFlame: {
    name: 'Poción de llama líquida',
    desc: 'Este frasco contiene un compuesto inestable que estallará violentamente en llamas al exponerse al aire libre.',
  },
  PotionOfMight: {
    name: 'Poción de Poder',
    apply: 'Una fuerza recién descubierta recorre tu cuerpo.',
    desc: 'Este potente líquido correrá por tus músculos, incrementando permanentemente tu fuerza en un punto y tu salud en 5 puntos',
    status: '+1 frz, +5 vida',
  },
  PotionOfMindVision: {
    name: 'Poción de visión mental',
    desc: 'Después de beber esto, tu mente estará en sintonía con el aura psíquica de las criaturas distantes, permitiéndote sentir presencias biológicas a través de las paredes. También esta poción te permitirá ver a través de las paredes y puertas cercanas.',
    others: '¡De algún modo puedes sentir la presencia de las mentes de otras criaturas!',
    alone: 'De algún modo puedes decir que estás solo en este nivel por el momento.',
  },
  PotionOfParalyticGas: {
    name: 'Poción de gas paralizante',
    desc: 'Tras la exposición al aire libre, el líquido en este frasco se evaporará en una neblina amarilla entumecedora. Cualquiera que inhale la neblina será paralizado inmediatamente, incapaz de moverse por un tiempo después de que la nube se disipe. Este ítem puede ser lanzado a enemigos distantes para atraparlos dentro del efecto del gas.',
  },
  PotionOfPurity: {
    name: 'Poción de Purificación',
    desc: 'Este reactivo neutralizara rápidamente todos los gases dañinos en el área de efecto. Beberlo te otorgará inmunidad temporal a dichos gases.',
    freshness: 'Sientes una extraña frescura en el aire.',
    noSmell: '¡Dejaste de sentir ningún olor!',
  },
  PotionOfStrength: {
    name: 'Poción de fuerza',
    desc: 'Este potente líquido recorrerá tus músculos, incrementando permanentemente tu fuerza en un punto.',
    apply: 'Una fuerza recién descubierta recorre tu cuerpo.',
    status: '+1 frz',
  },
  PotionOfToxicGas: {
    name: 'Poción de gas tóxico',
    desc: 'Descorchar o romper este frasco presurizado causará que su contenido explote en una nube mortal de gas verde tóxico. Puedes elegir lanzar esta poción a enemigos distantes en lugar de descorcharla con la mano.',
  },
} satisfies Translation<typeof en, 'es'>;
