**app/src/main/java/com/github/epd/sprout/items/potions/PotionOfToxicGas.java** — 46 lines, 5 symbols · used by 4 files: app/src/main/java/com/github/epd/sprout/items/Generator.java, app/src/main/java/com/github/epd/sprout/items/food/Blandfruit.java, app/src/main/java/com/github/epd/sprout/plants/Sorrowmoss.java, app/src/main/java/com/github/epd/sprout/items/potions/Potion.java

23		@Override
24		public void shatter(int cell) {
25	
26			if (Dungeon.visible[cell]) {
27				setKnown();
28	
29				splash(cell);
30				Sample.INSTANCE.play(Assets.SND_SHATTER);
31			}
32	
33			GameScene.add(Blob.seed(cell, 1000, ToxicGas.class));
34		}
35	
36		@Override
37		public String desc() {

(lines 23–37 of 46 — pass `offset`/`limit` for another range, or `codegraph_node <symbol>` for one symbol in full)
