# Stellar Circuit / 星辉回路

**Stellar Circuit** is a Minecraft Bedrock add-on built around **fantasy runes × orbital technology**.

- Current development build: **0.9.4-alpha**
- Target: **Minecraft Bedrock 26.60 (1.26.60)**
- Script APIs: `@minecraft/server` 2.11.0 and `@minecraft/server-ui` 2.3.0
- **Bugs?** kw966686@gmail.com
- CurseForge: https://www.curseforge.com/minecraft-bedrock/addons/stellar-circuit

## Core content

- Seven material tiers: Dust, Shard, Lumen, Circuit, Prism, Orbit, and Titan.
- Original creatures, equipment, charms, wands, machines, and rune devices.
- Quest Book with chapter progression map, objective details, manual item submission, rewards, recipe/usage index, and left-side quest HUD.
- Archaeology with low-, mid-, and high-grade relics, travelling archaeologists, and exchanges.
- Procedurally placed surface, underground, and sky ruins.
- Custom Astral Realm dimension with three hand-built resource regions and a player-activated gateway.
- Five equipment runes with persistent I–III upgrade levels, level-scaled passive bonuses, and on-hit effects.
- Four-room Astral Ruin, a fixed three-floor Astral Archive, and randomly generated three-room Grand Ruins.
- Stellar Finale, seven tier cores, and the Stellar Forge.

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

## Installation

1. Import the single `.mcaddon` release file.
2. Enable **Stellar Circuit Behavior** and **Stellar Circuit Resources** on the world.
3. Use Minecraft Bedrock 26.60 or newer.
4. Join the world. Each player receives one physical **Quest Book** at the start. It opens automatically 2 seconds after joining; use the item in your inventory to reopen it.

Ores generate in newly generated chunks. Back up worlds before testing alpha builds.

## Version status

- **0.9.0** — formal release.
- **0.9.4-alpha** — rune upgrades, Grand Ruins, Astral Archive, and Stellar Core quest integration.
- **0.9.3-alpha.2** — localization patch for the rune interfaces.
- **0.9.3-alpha** — preview adding the Astral Realm, rune effects, and multi-room ruins.
- **0.9.2-alpha** — preview focused on per-player Quest Book delivery and startup behavior.
- **0.9.1-alpha** — preview development build; features listed above are foundations, not a completed 1.0.0 release.
