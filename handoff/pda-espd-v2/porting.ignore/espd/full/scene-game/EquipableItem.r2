**app/src/main/java/com/github/epd/sprout/items/EquipableItem.java** — 104 lines, 14 symbols · used by 32 files: app/src/main/java/com/github/epd/sprout/items/KindOfWeapon.java, app/src/main/java/com/github/epd/sprout/items/KindofMisc.java, app/src/main/java/com/github/epd/sprout/items/armor/Armor.java, app/src/main/java/com/github/epd/sprout/actors/mobs/npcs/Blacksmith.java, app/src/main/java/com/github/epd/sprout/windows/WndBag.java, app/src/main/java/com/github/epd/sprout/windows/WndItem.java, app/src/main/java/com/github/epd/sprout/windows/WndTradeItem.java, app/src/main/java/com/github/epd/sprout/items/armor/ClassArmor.java, +24 more

51		@Override
52		public void cast(final Hero user, int dst) {
53	
54			if (isEquipped(user)) {
55				if (quantity == 1 && !this.doUnequip(user, false, false)) {
56					return;
57				}
58			}
59	
60			super.cast(user, dst);
61		}
62	
63		protected static void equipCursed(Hero hero) {
64			hero.sprite.emitter().burst(ShadowParticle.CURSE, 6);
65			Sample.INSTANCE.play(Assets.SND_CURSED);

(lines 51–65 of 104 — pass `offset`/`limit` for another range, or `codegraph_node <symbol>` for one symbol in full)
