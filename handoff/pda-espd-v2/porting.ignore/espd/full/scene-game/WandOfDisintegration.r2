**app/src/main/java/com/github/epd/sprout/items/wands/WandOfDisintegration.java** — 119 lines, 7 symbols · used by 5 files: app/src/main/java/com/github/epd/sprout/actors/mobs/Eye.java, app/src/main/java/com/github/epd/sprout/actors/mobs/King.java, app/src/main/java/com/github/epd/sprout/actors/mobs/MagicEye.java, app/src/main/java/com/github/epd/sprout/items/Generator.java, app/src/main/java/com/github/epd/sprout/items/wands/Wand.java

96		@Override
97		protected void fx(Ballistica beam, Callback callback) {
98	
99			int cell = beam.path.get(Math.min(beam.dist, distance()));
100			curUser.sprite.parent.add(new Beam.DeathRay(curUser.sprite.center(),
101					DungeonTilemap.tileCenterToWorld(cell)));
102			callback.call();
103		}
104	
105		@Override
106		public String desc() {
107			return Messages.get(this, "desc", level, 8 + level() * level() / 3);
108		}
109	
110		@Override

(lines 96–110 of 119 — pass `offset`/`limit` for another range, or `codegraph_node <symbol>` for one symbol in full)
