// 对应 [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#Char,TXT_YOU_MISSED,TXT_SMB_MISSED,TXT_OUT_OF_PARALYSIS,TXT_HIT,TXT_KILL,TXT_DEFEAT,defenseVerb,add)。

export const en = {
  Char: {
    name: 'mob',
    youMissed: '{enemy} {verb} your attack',
    smbMissed: "{enemy} {verb} {attacker}'s attack",
    outOfParalysis: 'The pain snapped {name} out of paralysis',
    hit: '{attacker} hit {defender}',
    kill: '{name} killed you...',
    defeat: '{attacker} defeated {defender}',
    dodged: 'dodged',
    poisoned: 'poisoned',
    amok: 'amok',
    slowed: 'slowed',
    mind: 'mind',
    vision: 'vision',
    paralysed: 'paralysed',
    frightened: 'frightened',
    rooted: 'rooted',
    crippled: 'crippled',
    bleeding: 'bleeding',
    dizzy: 'dizzy',
    invisible: 'invisible',
  },
} as const;
