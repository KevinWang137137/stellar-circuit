# Stellar Circuit / 星辉回路

**Stellar Circuit** is a Minecraft Bedrock add-on built around **fantasy runes × orbital technology**.

- Current development build: **0.9.3-alpha**
- Target: **Minecraft Bedrock 26.60 (1.26.60)**
- Script APIs: `@minecraft/server` 2.11.0 and `@minecraft/server-ui` 2.3.0
- CurseForge: https://www.curseforge.com/minecraft-bedrock/addons/stellar-circuit

## Core content

- Seven material tiers: Dust, Shard, Lumen, Circuit, Prism, Orbit, and Titan.
- Original creatures, equipment, charms, wands, machines, and rune devices.
- Quest Book with chapter progression map, objective details, manual item submission, rewards, recipe/usage index, and left-side quest HUD.
- Archaeology with low-, mid-, and high-grade relics, travelling archaeologists, and exchanges.
- Procedurally placed surface, underground, and sky ruins.
- Custom Astral Realm dimension with three hand-built resource regions and a player-activated gateway.
- Five equipment runes with persistent gear data, passive bonuses, and on-hit effects.
- Four-room Astral Ruin with a symbol sequence, guardian combat, exploration nodes, and final treasure.
- Stellar Finale, seven tier cores, and the Stellar Forge.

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

The new objectives use IDs **435–446**. Existing IDs **0–434** are preserved. The Rune Forging Template is an alpha-stage item; rune insertion effects and the full equipment interface are still in development. The 0.9.3-alpha branch begins implementing the custom Astral Realm, portal travel, rune effects, and multi-room ruin systems; these require in-game testing before they can be considered stable.

## Installation

1. Import the single `.mcaddon` release file.
2. Enable **Stellar Circuit Behavior** and **Stellar Circuit Resources** on the world.
3. Use Minecraft Bedrock 26.60 or newer.
4. Join the world. Each player receives one physical **Quest Book** at the start. It opens automatically 2 seconds after joining; use the item in your inventory to reopen it.

Ores generate in newly generated chunks. Back up worlds before testing alpha builds.

## Version status

- **0.9.0** — formal release.
- **0.9.3-alpha** — preview adding the Astral Realm, rune effects, and multi-room ruins.
- **0.9.2-alpha** — preview focused on per-player Quest Book delivery and startup behavior.
- **0.9.1-alpha** — preview development build; features listed above are foundations, not a completed 1.0.0 release.
