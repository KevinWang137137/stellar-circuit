# Stellar Circuit / 星辉回路

**Stellar Circuit** is a Minecraft Bedrock add-on built around **fantasy runes × orbital technology**.

- Current stable release: **1.0.0**
- Current preview build: **1.1.0-pre1 — Arcane Awakening**
- Target: **Minecraft Bedrock 26.60 (1.26.60)**
- Script APIs: `@minecraft/server` 2.11.0 and `@minecraft/server-ui` 2.3.0
- **Bugs?** kw966686@gmail.com
- CurseForge: https://www.curseforge.com/minecraft-bedrock/addons/stellar-circuit

## Help Improve Stellar Circuit!

Have you played Stellar Circuit? We'd love to hear your feedback!

We're working on improving the Quest Book, Rune System, Astral Realm, Ruins, Archaeology, and future content.

Please take 2–3 minutes to complete our player feedback survey:

**[Complete the Stellar Circuit Feedback Survey](https://docs.google.com/forms/d/e/1FAIpQLSegdM0MR4WgubQsho4hQQvB_V2zdY4HXPJJ3bobVcH7berqwQ/viewform)**

Your feedback will help us find bugs, improve gameplay, and decide what to add in future updates.

## Thank you for supporting Stellar Circuit!

## Core content

- Seven material tiers: Dust, Shard, Lumen, Circuit, Prism, Orbit, and Titan.
- Original creatures, equipment, charms, wands, machines, and rune devices.
- Quest Book with chapter progression map, objective details, manual item submission, rewards, recipe/usage index, and left-side quest HUD; 494 objectives in the 1.1.0-pre1 preview.
- Archaeology with three relic grades, six unique ancient artifacts, a persistent Artifact Catalog, random excavation ruins, and five travelling archaeologist specialties.
- Procedurally placed surface, underground, and sky ruins.
- Custom Astral Realm dimension with three hand-built resource regions and a player-activated gateway.
- Five equipment runes with persistent I–III upgrade levels, level-scaled passive bonuses, and on-hit effects.
- Arcane Awakening preview: Arcane Tome, Arcane Altar, regenerating mana, five researchable spell schools, and five casting Focus items.
- Deep rune-magic integration: Stellar and Insight runes improve casting efficiency, Ward strengthens Life magic, Swift extends mobility spells, Void amplifies void magic, and multiple rune types create resonance.
- Four-room Astral Ruin, a fixed three-floor Astral Archive, randomly generated three-room Grand Ruins, and archaeological excavation ruins.
- Stellar Finale, seven tier cores, and the Stellar Forge.

## 1.1.0-pre1 — Arcane Awakening preview

This preview introduces a second core gameplay system that is designed to interlock with the existing five equipment runes rather than replace them.

- Adds the Arcane Tome and Arcane Altar.
- Adds Arcane Essence distillation and five researchable spell schools: Flame, Frost, Gale, Life, and Void.
- Adds five casting Focus items, one for each researched spell.
- Adds a regenerating 100-point mana resource.
- Rune resonance affects spell casting: Stellar and Insight reduce mana costs, Ward strengthens Life magic, Swift extends mobility effects, Void amplifies Void magic, and multiple distinct rune types grant additional resonance.
- Adds 12 Arcane Awakening objectives (IDs 482–493). All existing quest IDs 0–481 remain unchanged; total quest count is 494.
- The Rune Altar provides the initial Arcane crafting recipes; the Arcane Altar is used to distill essence and research spells.
- Uses existing project textures as preview icons; dedicated Arcane artwork can be introduced in a later polish pass.

Static validation and packaging checks are intended for this preview. Live Bedrock client and multiplayer testing have not been completed. Back up worlds before trying preview builds.

## 1.0.0 stable release

Stellar Circuit 1.0.0 establishes the first stable release of the complete progression built around fantasy runes × orbital technology. It includes the integrated Quest Book, seven material tiers, five equipment runes and upgrades, Astral Realm, multiple ruin types, six ancient artifacts, persistent Artifact Catalog, Archaeological Ruins, Astral Archaeologist trades, and the Stellar Core endgame.

- Preserves all 482 stable quest IDs (0–481).
- Targets Minecraft Bedrock 26.60 (minimum engine version 1.26.60), using Script API 2.11.0 and UI API 2.3.0.
- Static validation and release packaging checks pass. Live Bedrock client and multiplayer testing have not been completed; back up worlds before updating and report issues.

## 0.9.5-alpha changes

- Adds six unique artifacts: Sun Disc, Orbit Chart, Memory Shard, Prism Seal, Void Crown, and Stellar Compass.
- Adds the Artifact Catalog to the Quest Book. Discoveries are permanently registered per player, even after trading or consuming an artifact.
- Adds randomly generated Archaeological Ruins with six interactive dig sites and a relic-filled treasure chest.
- Adds a fifth travelling archaeologist specialty, the Astral Archaeologist, who trades unique artifacts for rare orbital and rune materials.
- Adds 14 archaeology objectives (IDs 468–481); all previous IDs 0–467 remain unchanged.
- Makes Stellar Core the complete endgame objective: the forge requires all six physical artifacts, three Relic Cores, all seven tier cores, 15 rune upgrades, an explored Astral Archive, a Grand Ruin, three Archaeological Ruins, six excavations, ten archaeologist trades, and three Node Guardian defeats.
- Localizes all six artifact names and the new dig-site block in English, Simplified Chinese, Traditional Chinese, and Japanese.

## 0.9.4-alpha changes

- Adds three-level upgrades for all five runes using tier gems, Rune Ink, and rare relics.
- Adds a fixed three-floor Astral Archive; existing Astral worlds receive it on their next portal entry.
- Adds randomly generated three-room Grand Ruins with guardian encounters and relic rewards.
- Adds five quest objectives (IDs 463–467); all previous IDs 0–462 remain unchanged.
- Adds quest tracking for rune upgrades, Grand Ruin discovery, Archive exploration, and Stellar Core forging.

## 0.9.3-alpha.2 changes

- Localizes the Rune Altar and Rune Forging Template interfaces in four languages.
- Keeps the Astral Realm, rune effects, four-room ruin, and quest progression unchanged.

## 0.9.3-alpha changes

- Adds the custom `sc:astral_realm` dimension (void generator; terrain is scripted).
- Adds the 3×3 Star Tile gateway, activation materials, saved return coordinates, and return pylon.
- Adds five runes forged at the Rune Altar and applied to compatible equipment with the Rune Forging Template.
- Adds passive and on-hit rune effects.
- Adds a four-room ruin with puzzle, combat, exploration, and treasure.
- Appends quest IDs 447–455; previous 0–446 stay unchanged.

## 0.9.2-alpha changes

- Gives every player one physical Quest Book without duplicates.
- Opens the Quest Book automatically 2 seconds after first spawn with this release.
- Retries delivery if the inventory is not ready; drops the book near the player if the inventory is full.
- Preserves all 447 quest IDs and existing progress.

## 0.9.1-alpha additions

Three new Quest Book chapters extend the existing progression without moving or renumbering old objectives:

1. **Astral Gateway** — prepare the Beacon Seed, Charged Cells, Broken Relay, and Orbit Map needed for the portal progression.
2. **Runic Forging** — prepare the Rune Altar and Rune Ink, then obtain the new Rune Forging Template.
3. **Ruin Challenges** — recover relics through increasingly difficult ruin expeditions.

The new objectives use IDs **435–446**. Existing IDs **0–434** are preserved. 0.9.1-alpha introduced the progression and item foundations; 0.9.3-alpha adds the first playable implementations of the dimension, equipment rune, and multi-room ruin systems.

## 0.9.3-alpha test route

Use a backed-up test world on Bedrock 26.60. A new world is recommended for the first dimension test.

1. **Build the gateway:** place one Signal Pylon, then place 8 Star Tiles in all surrounding positions at the same height (a 3×3 square with the pylon in the center).
2. **Activate it:** interact with the Signal Pylon while carrying 1 Beacon Seed, 4 Charged Cells, 1 Broken Relay, and 1 Orbit Map. These items are consumed on first activation.
3. **Travel and return:** the Astral Realm builds its floating regions and four-room ruin on first entry. Interact with the return Signal Pylon on the central island to return to your saved Overworld location.
4. **Forge runes:** interact with a Rune Altar and craft a rune using the listed tier materials. Equip compatible gear, hold the Rune Forging Template, choose the equipment slot, then choose the rune.
5. **Challenge the ruin:** follow the Star Tile bridge to the four rooms. In room one, activate Memory → Echo → Ward. In room two, defeat all guardians. In room three, activate all three memory nodes. Room four contains the final treasure chest.

The Astral Realm uses one End-style default biome and a void generator; its Dust, Prism, and Orbit regions are built from blocks by script, not generated as separate natural biomes. The new dimension, equipment data, and shared ruin progression still require live client and multiplayer testing.

## 0.9.5-alpha archaeology test route

Use a backup world. Let the ruin generator run while exploring the Overworld, or use Creative mode to test the dig-site block.

1. Find the randomly generated Archaeological Ruin; its message includes coordinates.
2. Interact with or mine each of the six `sc:archaeology_site` blocks. Each site yields one artifact and permanently registers that artifact type for the player.
3. Open the Quest Book → Artifact Catalog. Confirm the six-piece collection progress updates and remains registered after trading.
4. Find a travelling Astral Archaeologist and exchange an artifact for rare materials.
5. Complete archaeology quests 468–481.
6. Visit the Stellar Forge and review both the material list and final progression checklist.
7. Complete the final gates: 15 rune upgrades, Astral Archive exploration, one Grand Ruin, three Archaeological Ruins, six excavations, ten archaeologist trades, and three Node Guardian defeats.
8. Collect all six artifact items, three Relic Cores, the seven tier cores, Null Lamp, Star Thread, Comet Chips, and Rune Ink, then forge the Stellar Core.

The 0.9.5-alpha archaeology features have passed static validation only; live Bedrock gameplay and multiplayer persistence still need testing.

## Installation

1. Import the single `.mcaddon` release file.
2. Enable **Stellar Circuit Behavior** and **Stellar Circuit Resources** on the world.
3. Use Minecraft Bedrock 26.60 or newer.
4. Join the world. Each player receives one physical **Quest Book** at the start. It opens automatically 2 seconds after joining; use the item in your inventory to reopen it.

Ores generate in newly generated chunks. Back up worlds before testing alpha builds.

## Version status

- **0.9.0** — formal release.
- **1.0.0** — first stable release, containing the complete 482-quest progression and endgame systems.
- **0.9.5-alpha** — preview milestone for the full archaeology expansion, six-piece Artifact Catalog, Archaeological Ruins, Astral Archaeologist trades, and artifact-gated Stellar Core.
- **0.9.4-alpha** — rune upgrades, Grand Ruins, Astral Archive, and Stellar Core quest integration.
- **0.9.3-alpha.2** — localization patch for the rune interfaces.
- **0.9.3-alpha** — preview adding the Astral Realm, rune effects, and multi-room ruins.
- **0.9.2-alpha** — preview focused on per-player Quest Book delivery and startup behavior.
- **0.9.1-alpha** — preview development build; features listed above are foundations, not a completed 1.0.0 release.
