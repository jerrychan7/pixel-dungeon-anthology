**app/src/main/java/com/github/epd/sprout/items/food/Blandfruit.java** — 347 lines, 17 symbols · used by 6 files: app/src/main/java/com/github/epd/sprout/items/Heap.java, app/src/main/java/com/github/epd/sprout/items/artifacts/HornOfPlenty.java, app/src/main/java/com/github/epd/sprout/levels/Level.java, app/src/main/java/com/github/epd/sprout/levels/features/AlchemyPot.java, app/src/main/java/com/github/epd/sprout/plants/BlandfruitBush.java, app/src/main/java/com/github/epd/sprout/items/food/Food.java

281		@Override
282		public void cast(final Hero user, int dst) {
283			if (potionAttrib instanceof PotionOfLiquidFlame
284					|| potionAttrib instanceof PotionOfToxicGas
285					|| potionAttrib instanceof PotionOfParalyticGas
286					|| potionAttrib instanceof PotionOfFrost
287					|| potionAttrib instanceof PotionOfLevitation
288					|| potionAttrib instanceof PotionOfPurity) {
289				potionAttrib.cast(user, dst);
290				detach(user.belongings.backpack);
291			} else {
292				super.cast(user, dst);
293			}
294	
295		}

(lines 281–295 of 347 — pass `offset`/`limit` for another range, or `codegraph_node <symbol>` for one symbol in full)
