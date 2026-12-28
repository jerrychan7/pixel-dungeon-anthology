**app/src/main/java/com/github/epd/sprout/items/wands/WandOfPrismaticLight.java** — 125 lines, 8 symbols · used by 2 files: app/src/main/java/com/github/epd/sprout/items/Generator.java, app/src/main/java/com/github/epd/sprout/items/wands/Wand.java

107		@Override
108		protected void fx(Ballistica beam, Callback callback) {
109			curUser.sprite.parent.add(
110					new Beam.LightRay(curUser.sprite.center(), DungeonTilemap.tileCenterToWorld(beam.collisionPos)));
111			callback.call();
112		}
113	
114		@Override
115		public void proc(Char attacker, Char defender, int damage) {
116			Buff.prolong(defender, Cripple.class, 1f + level);
117			Buff.prolong(defender, Cripple.class, 1f + level);
118		}
119	
120		@Override
121		public String desc() {

(lines 107–121 of 125 — pass `offset`/`limit` for another range, or `codegraph_node <symbol>` for one symbol in full)
