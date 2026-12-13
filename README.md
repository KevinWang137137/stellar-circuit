# Stellar Circuit

Fantasy runes mixed with orbital scrap, for Minecraft Bedrock. This is a **0.7.0 preview**. Models are still reused from vanilla mobs, and textures are generated pixels. The goal of this build is volume: a long craft ladder, many mobs, and a 396-step quest system.

## Counts

- Blocks: 55
- Items: 112
- Mobs: 18
- Registered content (blocks + items + mobs): 185

Recipes, loot tables, and ore features sit on top of that.

## Install

1. Import `StellarCircuit.mcaddon`.
2. Enable **Stellar Circuit Behavior** and **Stellar Circuit Resources** on the world.
3. Turn on the **Beta APIs** experiment. Quests, wands, charms, rations, and hover boots need it.
4. Minecraft 1.21.50 or newer. Ores appear only in newly generated chunks.

## What you get

Seven material tiers, weak to strong: Dust, Shard, Lumen, Circuit, Prism, Orbit, Titan. Each tier has ore, storage block, bricks, lamp, glass, gem, grit, ration, and a full tool and armor set.

Extra machines and decor: relay coils, capacitor banks, a rune altar, signal pylons, ward stone, null lamps, and more.

Eighteen mobs, from Circuit Wisps up to the rare Core Titan. Nights in new areas get crowded.

Four wands (arc, frost, solar, grave), six inventory charms, hover boots, and the Stellar Codex.

Archaeology: mining stone and ore underground can uncover three grades of relics (low, middle, and high). A travelling archaeologist appears more frequently than the vanilla wandering trader and exchanges relics for useful resources, including raw iron, raw copper, raw gold, redstone, lapis, diamonds, emeralds, and rare Nether materials.

## Quest chain

396 quest milestones across material tiers, hunting, machines, and devices. Each player receives a Stellar Codex on first spawn. Use it to browse chapter progress, paginated objectives, and individual task details through a redesigned, icon-led Bedrock form UI. The Codex now starts with an Introduction chapter covering the mod, seven-tier progression, crafting content, and how to use quests and JEI. A clickable Quest Map shows the seven-tier resource route plus Hunting, Machines, and Devices side branches with live chapter progress. Open the JEI-style item index to search materials and browse both recipes and uses. Clicking a craftable quest target opens its JEI item page directly; ingredient and usage entries are clickable for recursive recipe navigation. Completing an objective automatically grants a tier-themed material reward and experience. Progress is stored per player.

## Still unfinished

- No custom geometry or sounds.
- No generated custom dimensions yet; the multi-dimension system is being developed separately and depends on the target Bedrock version.
- Some flying mobs use simple float AI.
- Balance is flat on purpose so the ladder is readable.


## 0.7.0 systems

- **Manual quest submissions:** having items in your inventory does not count. Open a quest in the Stellar Codex and press Submit Items. Submissions consume the submitted items; after the objective is complete, press Claim Quest Reward. Behavior-based objectives also require manual reward claiming.
- **Relic crafting:** 4 Low Relics craft 1 Mid Relic; 4 Mid Relics craft 1 High Relic; 4 High Relics craft 1 Relic Core.
- **Relic Core exchange:** submit one core through the Codex to consume it and receive a large random reward package.
- **Random ruins:** surface, underground, and sky ruins can appear around players, with different reward profiles.
- **Language:** the Codex includes localized core screens and submission instructions for English, Simplified Chinese, Traditional Chinese, and Japanese. Other locales fall back to English for these scripted screens.
