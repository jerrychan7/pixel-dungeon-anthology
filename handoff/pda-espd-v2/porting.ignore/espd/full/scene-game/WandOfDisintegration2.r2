**app/src/main/java/com/github/epd/sprout/items/wands/WandOfDisintegration2.java** — 110 lines, 7 symbols · used by 1 file: app/src/main/java/com/github/epd/sprout/items/wands/Wand.java

93		@Override
94		protected void fx(Ballistica beam, Callback callback) {
95	
96			int cell = beam.path.get(Math.min(beam.dist, distance()));
97			curUser.sprite.parent.add(new Beam.DeathRay(curUser.sprite.center(),
98					DungeonTilemap.tileCenterToWorld(cell)));
99			callback.call();
100		}
101	
102		@Override
103		public void proc(Char attacker, Char defender, int damage) {}
104	
105		@Override
106		public String desc() {
107			return Messages.get(this, "desc");

(lines 93–107 of 110 — pass `offset`/`limit` for another range, or `codegraph_node <symbol>` for one symbol in full)
