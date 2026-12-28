**app/src/main/java/com/github/epd/sprout/items/wands/WandOfLightning.java** — 166 lines, 12 symbols · used by 2 files: app/src/main/java/com/github/epd/sprout/items/Generator.java, app/src/main/java/com/github/epd/sprout/items/wands/Wand.java

107			Char ch = Actor.findChar(cell);
108			if (ch != null) {
109				arc(ch);
110			} else {
111				CellEmitter.center(cell).burst(SparkParticle.FACTORY, 3);
112			}
113	
114			//don't want to wait for the effect before processing damage.
115			curUser.sprite.parent.add(new Lightning(arcs, null));
116			callback.call();
117		}
118	
119		@Override
120		public String desc() {
121			return Messages.get(this, "desc", 5 + level(), Math.round(10 + (level() * level() / 4f)));

(lines 107–121 of 166 — pass `offset`/`limit` for another range, or `codegraph_node <symbol>` for one symbol in full)
