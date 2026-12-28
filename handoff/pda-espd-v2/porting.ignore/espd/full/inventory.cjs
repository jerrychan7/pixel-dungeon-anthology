const fs=require('node:fs'),path=require('node:path'); const root=__dirname;
const all=require('../ledger.json').repos[0].java.map(f=>{const p=f.file.replace('app/src/main/java/com/github/epd/sprout/','').replace('app/src/main/java/com/watabou/','engine/');return {...f,p,pkg:path.posix.dirname(p),name:path.basename(p,'.java')}});
const used=new Set(), assignments=[];
function add(id, selector, pilot=false){const files=all.filter(f=>!used.has(f.file)&&selector(f));if(!files.length)throw Error(id);for(const f of files)used.add(f.file);const num=files.reduce((n,f)=>n+f.items.length,0); const dir=path.join(root,id);fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'targets.txt'),files.map(f=>f.file).join('\n')+'\n',{flag:'wx'});assignments.push([id,pilot?'pilot/'+id:'espd-v2/'+id,'task-79/'+id,'c2e4500d:a370e2d',pilot?'pilot':'full/'+id,files.length,num,files.reduce((n,f)=>n+f.lines,0),files.map(f=>f.name).join(' ')].join('\t'))}
for(const [id,p] of Object.entries({map:'levels/Level',turns:'actors/Actor',hunger:'actors/buffs/Hunger','pet-experience':'actors/mobs/pets/PET'}))add(id,f=>f.p===p+'.java',true);
const specs=`assets . Assets
world . Dungeon
scores . Rankings Statistics Badges ResultDescriptions
progress . Bones Challenges Journal GamesInProgress QuickSlot
settings . Preferences ShatteredPixelDungeon
terrain-view . *
character actors *
hero actors/hero Hero
hero-types actors/hero *
blob-gas actors/blobs Blob ConfusionGas CorruptGas Fire Foliage Freezing GooWarn ParalyticGas Regrowth StenchGas ToxicGas VenomGas Web
wells actors/blobs *
buff-life actors/buffs Buff FlavourBuff Regeneration BerryRegeneration MagicalSleep Drowsy Sleep Paralysis Frost Chill Burning
buff-combat actors/buffs Barkskin Bleeding Combo EarthImbue FireImbue Fury PinCushion Shield SnipersMark Strength ToxicImbue Weakness
buff-status actors/buffs Poison Venom LokisPoison Ooze GasesImmunity MagicImmunity Levitation Invisibility Shadows Roots Cripple Haste Slow Speed
buff-mind actors/buffs *
mob actors/mobs Mob Bestiary
boss-yog actors/mobs Yog ShadowYog
boss-zot actors/mobs Zot ZotPhase OrbOfZotMob Otiluke MagicEye Eye
boss-king actors/mobs King DwarfKingTomb DwarfLich SkeletonKing SkeletonHand1 SkeletonHand2 Skeleton MossySkeleton FossilSkeleton
boss-goo actors/mobs Goo PoisonGoo DemonGoo Acidic Lichen Swarm
boss-tengu actors/mobs Tengu TenguDen TenguEscape Assassin Thief ThiefKing Bandit BanditKing GoldThief
mob-robots actors/mobs DM300 BrokenRobot MrDestructo MrDestructo2dot0 SeekingBomb SeekingClusterBomb ControlPanel LitTower Tower
mob-guards actors/mobs FishProtector FlyingProtector ForestProtector GraveProtector VaultProtector Sentinel MineSentinel SokobanSentinel
mob-water actors/mobs Crab CrabKing HermitCrab Piranha AlbinoPiranha Shell Bee SteelBee
mob-rats actors/mobs Rat RatBoss GreyRat SpectralRat Albino BlueCat Bat BrownBat BlueWraith RedWraith Wraith
mob-humans actors/mobs Monk Senior Shaman Warlock Gnoll Brute Shielded Oni GreyOni Succubus
mob-other actors/mobs *
npc-ghost actors/mobs/npcs Ghost Blacksmith Blacksmith2
npc-trade actors/mobs/npcs Imp Shopkeeper ImpShopkeeper Wandmaker OtilukeNPC NPC
npc-craft actors/mobs/npcs Tinkerer1 Tinkerer2 Tinkerer3 Tinkerer4 Tinkerer5 MirrorImage SeekingBombNPC SeekingClusterBombNPC
npc-sheep actors/mobs/npcs *
pet-dragons actors/mobs/pets BlueDragon GreenDragon RedDragon ShadowDragon VioletDragon
pet-others actors/mobs/pets *
fx-spells effects Beam Lightning MagicMissile Fireball Degradation
fx-environment effects BlobEmitter CellEmitter Speck Halo TorchHalo Flare Ripple Splash ShadowBox IceBlock Pushing
fx-labels effects *
fx-particles effects/particles *
item items Item ItemStatusHandler
equipment items EquipableItem KindOfWeapon KindofMisc Generator Heap Gold
eggs items Egg EasterEgg ShadowDragonEgg
dew items *
armor items/armor *
glyphs items/armor/glyphs *
bags items/bags,items/keys *
artifact-core items/artifacts Artifact AlchemistsToolkit CapeOfThorns ChaliceOfBlood HornOfPlenty
artifact-time items/artifacts TimekeepersHourglass LloydsBeacon CloakOfShadows MasterThievesArmband
artifact-rose items/artifacts *
bombs items/bombs Bomb ClusterBomb DizzyBomb DumplingBomb FishingBomb SmartBomb
bomb-devices items/bombs *
consumables items/consumables Ankh Honeypot SteelHoneypot TomeOfMastery Torch
upgrade items/consumables *
food items/food *
help items/help,items/help/item,items/help/mechanics,windows/help *
misc items/misc *
potions items/potions *
quest items/quest *
rings items/rings *
scrolls items/scrolls *
teleport items/teleporter *
wand items/wands Wand RandomWand WandOfMagicMissile WandOfDisintegration WandOfDisintegration2 WandOfLightning
wand-types items/wands *
weapon items/weapon *
enchant items/weapon/enchantments *
melee items/weapon/melee *
relic items/weapon/melee/relic *
missile items/weapon/missiles *
terrain levels Terrain Patch Layouts
regular levels RegularLevel SewerLevel PrisonLevel CavesLevel CityLevel HallsLevel
level-boss levels SewerBossLevel PrisonBossLevel CavesBossLevel CityBossLevel HallsBossLevel LastLevel
level-mine levels MineLevel MinesBossLevel DragonCaveLevel ChasmLevel FieldLevel FishingLevel BattleLevel
level-town levels TownLevel TownLayouts LastShopLevel SafeLevel VaultLevel DeadEndLevel
sokoban levels SokobanCastle SokobanIntroLevel SokobanLayouts SokobanLayouts2 SokobanPuzzlesLevel
sokoban-end levels SokobanTeleportLevel SokobanVaultLevel ThiefBossLevel ThiefCatchLevel TenguDenLevel
level-extra levels *
builders levels/builders,levels/painters *
features levels/features,levels/traps *
rooms levels/rooms,levels/rooms/connection *
room-special levels/rooms/special *
room-standard levels/rooms/standard *
mechanics mechanics *
messages messages,utils *
plants plants *
scene-game scenes GameScene CellSelector
scene-change scenes InterlevelScene
scene-start scenes PixelScene StartScene TitleScene IntroScene
scene-ends scenes *
sprite-char sprites CharSprite HeroSprite MobSprite CrabKingSprite
sprite-items sprites ItemSprite ItemSpriteSheet DiscardedItemSprite MissileSprite PlantSprite
ui-status ui BuffIndicator StatusPane HealthIndicator HealthBar BossHealthBar BusyIndicator
ui-actions ui Toolbar QuickSlotButton ActionIndicator AttackIndicator LootIndicator ResumeIndicator Compass DangerIndicator
ui-controls ui NewRedButton SimpleButton SpellButton DonateButton ExitButton PrefsButton HelpButton LanguageButton OptionSlider CheckBox ScrollPane
ui-display ui *
window-bag windows WndBag WndInfoItem WndItem WndTradeItem IconTitle
window-hero windows WndHero WndChooseWay WndClass WndInfoBuff
window-settings windows WndSettings WndEasySettings WndGame WndLangs WndChallenges WndAscend WndDescend WndResurrect WndError
window-quests windows WndBlacksmith WndBlacksmith2 WndImp WndQuest WndSadGhost WndWandmaker WndTinkerer WndTinkerer2 WndTinkerer3
window-info windows WndRanking WndJournal WndCatalogus WndInfoMob WndInfoPlant WndInfoCell
window-story windows *
gl-textures engine/glscripts,engine/gltextures *
gl-wrap engine/glwrap *
input engine/input,engine/noosa/ui *
engine-game engine/noosa Game Scene Camera TouchArea
engine-visual engine/noosa Gizmo Group Visual Resizable
engine-text engine/noosa BitmapText BitmapTextMultiline RenderedText
engine-image engine/noosa Image MovieClip NinePatch TextureFilm SkinnedBlock
engine-draw engine/noosa *
engine-fx engine/noosa/audio,engine/noosa/particles,engine/noosa/tweeners *
engine-store engine/utils Bundle Bundlable FileOperations BitmapCache BitmapFilm SparseArray Callback Signal
engine-geometry engine/utils *`;
for(const line of specs.split('\n')){const [id,pkg,...names]=line.split(' ');add(id,f=>pkg.split(',').includes(f.pkg)&&(names[0]==='*'||names.includes(f.name)))}
const sprites=all.filter(f=>!used.has(f.file)); if(sprites.some(f=>f.pkg!=='sprites'))throw Error(sprites.map(f=>f.p).join());for(let i=0;i<sprites.length;i+=23)add('sprite-set-'+(1+i/23),f=>sprites.slice(i,i+23).includes(f));
if(used.size!==1004||all.reduce((n,f)=>n+f.items.length,0)!==12850)throw Error('scope');fs.writeFileSync(path.join(root,'assignments.tsv'),assignments.join('\n')+'\n',{flag:'wx'});console.log(assignments.length, assignments.map(l=>l.split('\t')[0]).join(' '));
