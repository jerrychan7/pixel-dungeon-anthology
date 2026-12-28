**shatter** (method)

**Location:** app/src/main/java/com/github/epd/sprout/items/potions/PotionOfLiquidFlame.java:27
**Signature:** `void (int cell)`

```java
27		@Override
28		public void shatter(int cell) {
29	
30			if (Dungeon.visible[cell]) {
31				setKnown();
32	
33				splash(cell);
34				Sample.INSTANCE.play(Assets.SND_SHATTER);
35			}
36	
37			for (int offset : PathFinder.NEIGHBOURS9) {
38				if (Level.flamable[cell + offset]
39						|| Actor.findChar(cell + offset) != null
40						|| Dungeon.level.heaps.get(cell + offset) != null) {
41	
42					GameScene.add(Blob.seed(cell + offset, 2, Fire.class));
43	
44				} else {
45	
46					CellEmitter.get(cell + offset).burst(FlameParticle.FACTORY, 2);
47	
48				}
49			}
50		}
```
**Trail — codegraph_node any of these to follow it (no Read needed)**
**Calls →** burst (app/src/main/java/com/watabou/noosa/particles/Emitter.java:58), play (app/src/main/java/com/watabou/noosa/audio/Sample.java:97), get (app/src/main/java/com/github/epd/sprout/effects/CellEmitter.java:11), add (app/src/main/java/com/github/epd/sprout/scenes/GameScene.java:584), setKnown (app/src/main/java/com/github/epd/sprout/items/potions/Potion.java:228), splash (app/src/main/java/com/github/epd/sprout/items/potions/Potion.java:280), seed (app/src/main/java/com/github/epd/sprout/actors/blobs/Blob.java:178), findChar (app/src/main/java/com/github/epd/sprout/actors/Actor.java:285), PathFinder (app/src/main/java/com/watabou/utils/PathFinder.java:7), Dungeon (app/src/main/java/com/github/epd/sprout/Dungeon.java:90), FlameParticle (app/src/main/java/com/github/epd/sprout/effects/particles/FlameParticle.java:8), Level (app/src/main/java/com/github/epd/sprout/levels/Level.java:93), +1 more
**Called by ←** shatter (app/src/main/java/com/github/epd/sprout/items/potions/Potion.java:211) [dynamic: interface → impl @app/src/main/java/com/github/epd/sprout/items/potions/PotionOfLiquidFlame.java:27]
