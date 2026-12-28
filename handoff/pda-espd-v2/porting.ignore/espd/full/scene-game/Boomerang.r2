**app/src/main/java/com/github/epd/sprout/items/weapon/missiles/Boomerang.java** — 112 lines, 12 symbols · used by 7 files: app/src/main/java/com/github/epd/sprout/actors/hero/HeroClass.java, app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Blacksmith2.java, app/src/main/java/com/github/epd/sprout/items/Generator.java, app/src/main/java/com/github/epd/sprout/items/Item.java, app/src/main/java/com/github/epd/sprout/items/weapon/melee/ShortSword.java, app/src/main/java/com/github/epd/sprout/windows/WndBag.java, app/src/main/java/com/github/epd/sprout/items/weapon/missiles/MissileWeapon.java

87		@Override
88		public void cast(Hero user, int dst) {
89			throwEquiped = isEquipped(user);
90			if (throwEquiped) Dungeon.quickslot.convertToPlaceholder(this);
91			super.cast(user, dst);
92		}
93	
94		@Override
95		public String desc() {
96			String info = Messages.get(this, "desc");
97			switch (imbue) {
98				case LIGHT:
99					info += Messages.get(this, "lighter");
100					break;
101				case HEAVY:

(lines 87–101 of 112 — pass `offset`/`limit` for another range, or `codegraph_node <symbol>` for one symbol in full)
