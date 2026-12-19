# Changelog

## 0.9.3-alpha.2 — Rune UI localization patch

- Localized Rune Altar and Rune Forging Template menus in English, Simplified Chinese, Traditional Chinese, and Japanese.
- Localized equipment-slot labels, rune effect descriptions, crafting messages, and applied-rune lore.
- No gameplay balance, quest IDs, portal logic, or ruin progression changes.
- This patch is still an alpha build and has not been runtime-tested in Minecraft.

## 0.9.3-alpha — Astral Realm, Rune Effects, and Multi-Room Ruins

### Added
- Added the real custom dimension `sc:astral_realm` using the Bedrock 26.60 custom-dimension format and a scripted void-world build.
- Added a player-built 3×3 Star Tile gateway around a Signal Pylon. Activation consumes 1 Beacon Seed, 4 Charged Cells, 1 Broken Relay, and 1 Orbit Map; the Astral Realm return pylon sends players back to their saved Overworld location.
- Added three hand-built resource regions in the Astral Realm, with Dust, Prism, and Orbit ore nodes and ambient Stellar creatures.
- Added five unique non-stackable runes: Stellar, Ward, Swift, Insight, and Void.
- Rune Altars now forge runes from tier materials. The reusable Rune Forging Template applies one compatible rune to equipped gear.
- Implemented persistent rune data on equipment, passive effects, and on-hit effects.
- Added a four-room Astral Ruin: symbol-sequence puzzle, guardian combat chamber, three-node exploration puzzle, and final treasure room.
- Added nine new quest objectives with stable IDs 447–455. All previous IDs 0–446 are preserved.

### Important technical scope
- Bedrock 26.60 custom dimensions currently use the void generator. The three Astral regions are scripted, hand-built themed areas, not independent procedural biome generators.
- This alpha has not yet been verified in a live Bedrock client or multiplayer session. Back up worlds before testing.

### Compatibility
- Targets Minecraft Bedrock 26.60 (1.26.60), `@minecraft/server` 2.11.0, and `@minecraft/server-ui` 2.3.0.

## 0.9.2-alpha — Quest Book delivery and startup

### Changed
- Every player receives one physical `Quest Book` when they enter the world; inventory checks prevent duplicate copies.
- The integrated Quest Book opens automatically 2 seconds after a player's first spawn with this release.
- A versioned startup marker ensures players upgrading from 0.9.1-alpha also receive the one-time automatic opening.
- Delivery retries if the inventory is not ready; if the inventory is full, the remaining book is dropped near the player.
- Players can reopen the Quest Book with the item or `/scriptevent sc:questbook open`.

### Preserved
- All 447 quest IDs (0–446), objectives, rewards, chapter order, and existing progress storage.
- Other gameplay content, recipes, HUD, archaeology, ruins, and Bedrock 26.60 / Script API dependencies.

### Verification
- CI checks syntax, manifests, quest IDs, duplicate-safe delivery, and the 40-tick automatic-open delay.
- Multiplayer in-game testing is still required. Back up worlds before testing.

## 0.9.1-alpha — Astral Gateway, Runic Forging, and Ruin Challenges

### Added
- Added three new Quest Book chapters in progression order: Astral Gateway, Runic Forging, and Ruin Challenges.
- Added 12 new objectives with stable IDs 435–446. Existing quest IDs 0–434 remain unchanged.
- Added the Rune Forging Template item and an initial high-tier crafting recipe. Its item icon reuses the existing Rune Ink artwork as an alpha placeholder.

### Scope of this alpha
- This build establishes quest and item foundations for the portal-based Astral Gateway, equipment rune-template system, and exploration/combat/puzzle ruin progression.
- The custom dimension, portal activation/return loop, rune insertion effects, and full multi-room ruin challenge mechanics are not yet complete.
- Existing procedural ruins are retained; they are not the finished challenge system.

### Compatibility
- Targets Minecraft Bedrock 26.60 (1.26.60), `@minecraft/server` 2.11.0, and `@minecraft/server-ui` 2.3.0.
- Preview build. Back up worlds before testing.

## 0.9.0 formal release

### Changed
- Promoted the 0.8.9 build unchanged to the 0.9.0 formal release.
- Clarified in the Quest Book opening instructions that players can reopen it using the “Quest Book” item in their inventory.

### Preserved
- All 435 quest definitions and stable IDs (0–434), objectives, rewards, chapter order, progression, recipes, HUD behavior, Bedrock 26.60 API dependencies, and existing player progress.

## 0.8.9 preview — Minecraft Bedrock 26.60 compatibility

### Changed
- Raised the minimum Minecraft Bedrock version for both packs to 1.26.60 (Bedrock 26.60).
- Updated the stable Script API dependency to `@minecraft/server` 2.11.0.
- Updated the UI dependency to `@minecraft/server-ui` 2.3.0 so it matches the current 2.x server API line.
- Updated Behavior Pack, Resource Pack, and module versions to 0.8.9.

### Preserved
- All 435 quest definitions and stable IDs (0–434), objectives, quantities, rewards, chapter order, progression rules, recipes, and existing player progress data.
- Existing quest book, HUD, gameplay content, and pack UUIDs.

### Verification
- Release validation checks the exact 26.60 minimum engine version and Script API module versions, JavaScript syntax, quest IDs, HUD registration, and package contents. This automated validation does not replace an in-game test on Minecraft Bedrock 26.60.

---

## 0.8.8 preview — HUD and script initialization repair

### Fixed
- Registered `RP/ui/hud_screen.json` through the required `RP/ui/_ui_defs.json`, so Bedrock loads the left-side HUD layout.
- Removed the unguarded subscription to the pre-release `world.afterEvents.playerButtonInput` event, which could throw during script initialization and prevent later systems (including automatic Quest Book opening) from registering.
- Replaced the button event subscription with guarded polling through `Player.inputInfo.getButtonState`; unsupported input access is isolated per player and cannot stop the rest of the add-on script.
- Added release validation for the UI registration file, HUD layout, and safe input polling.

### Preserved
- All 435 quest definitions and stable IDs (0–434), objectives, quantities, rewards, chapter order, progression rules, recipes, and existing player progress data.
- The Quest Book, automatic first-join opening, HUD display, and all existing gameplay content.

### Verification
- Automated checks cover JavaScript syntax, manifests, quest IDs, UI JSON registration, and package contents. In-game verification remains necessary.

## 0.8.7 preview — Unlocked Quest HUD

### Added
- Added a persistent left-side quest HUD using the Resource Pack's HUD layout override.
- Lists unlocked quest objectives with live progress and completion states; Survival Introduction unlocks sequentially, and Dust progression follows the existing Survival gate. Other chapter branches follow the existing Codex availability rules.
- Added a cross-platform double-tap Sneak shortcut to expand or collapse the HUD. The full chapter lists, quest details, rewards, and recipe archive remain in the Quest Book.
- Refreshes each player's HUD independently so multiplayer players see their own unlocks and progress.

### Preserved
- All 435 quest definitions and stable IDs (0–434), task quantities, rewards, chapter order, progression rules, recipes, and existing player progress data.
- Automatic first-join Quest Book opening and the physical Quest Book item.

### Notes
- The stable Script API exposes Sneak and Jump input events rather than arbitrary custom keyboard bindings, so this preview uses double-tap Sneak rather than claiming a configurable keybind.
- Automated validation does not replace an in-game test of the HUD layout and input behavior.

\n# Changelog

## 0.8.6 preview — Automatic Quest Book on first join

### Changed
- Automatically open the integrated Quest Book once when each player first joins a world with this release; no chat command is required for normal access.
- Delay the first opening briefly after spawn so the player and UI can finish initializing.
- Keep the physical Quest Book item as a reusable shortcut and retain the script-event command as a troubleshooting fallback.

### Preserved
- All 435 quest definitions and stable IDs (0–434), task quantities, rewards, chapter order, progression rules, recipes, and existing player progress data.

### Verification
- Automated source and manifest validation will run in GitHub Actions. Actual in-game verification on the target Bedrock version is still required.


## 0.8.5 preview — Quest Book startup and command fix

### Fixed
- Removed the direct subscription to `world.beforeEvents.chatSend`. That chat event is pre-release/experimental and may be unavailable in a world without the required experimental API; an unavailable event could throw during script initialization and prevent later listeners (including Quest Book item use) from registering.
- Added the stable `system.afterEvents.scriptEventReceive` entry point. With cheats enabled, run `/scriptevent sc:questbook open` to open the integrated Quest Book.
- Kept the physical Quest Book item as a second entry point. If needed, obtain it with `/give @s sc:quest_codex`, then hold and use it.
- The script event handler validates the event ID, player source, and action before opening the UI; UI errors are reported to the invoking player.
- Updated the in-book instructions in Simplified Chinese, English, and Japanese.

### Preserved
- All 435 quest definitions and stable IDs (0–434), task quantities, rewards, chapter order, progression rules, recipes, and existing player progress data.
- The existing chapter map, quest details, item submission, reward claiming, localization, and JEI-style recipe index.
- One combined Behavior Pack + Resource Pack `.mcaddon` installation. No external Quest Book add-on is required.

### Verification
- Source syntax and quest-data validation will run in GitHub Actions.
- The new entry point uses the documented Script API system-after event. Actual in-game verification on the target Bedrock version is still required.


# Changelog

## 0.8.4 preview — Quest Book System Replacement

### Changed
- Removed the unreliable automatic Quest Book inventory-delivery loop. Opening the quest interface no longer depends on a spawn event, inventory timing, or a delivery marker.
- Added direct in-game chat access: type `!questbook` or `!quest` to open the integrated Stellar Circuit Quest Book. The Chinese alias `!星辉任务书` is also supported.
- Kept the physical `sc:quest_codex` item as an optional portable entry point; it remains craftable and using it opens the same integrated interface.
- Renamed the main interface title to **STELLAR QUEST BOOK**.
- Updated the introduction instructions to explain the new access method.

### Preserved
- All 435 quest definitions and stable IDs (0–434), task quantities, rewards, chapter order, progression rules, recipes, and existing player progress data.
- The existing chapter map, quest details, item submission, reward claiming, localization, and JEI-style recipe index.
- One combined Behavior Pack + Resource Pack `.mcaddon` installation; no external Quest Book add-on is required.

### Notes
- This preview changes the access path, not the underlying quest-progress storage. In-game verification is still required on Bedrock 1.21.90+.


# Changelog

## 0.8.3-bug-fix3 preview

### Fixed
- Added a periodic online-player reconciliation check so Quest Book delivery no longer depends only on the player-spawn event firing as expected.
- Added a new one-time delivery migration marker; older releases' stale `sc:codex_given` flags cannot block the missing-book repair.
- Existing Quest Books are detected before delivery, preventing duplicates; a full inventory drops the remaining book instead of silently failing.
- Delivery retries automatically while the player inventory is unavailable or insertion cannot be confirmed.
- Preserved all 435 quest IDs, objectives, quantities, rewards, chapter order, and existing player progress.

### Notes
- Automated validation does not replace an in-game Bedrock test; this remains a targeted preview fix until tested in-game.


## 0.8.3-bug-fix2 preview

### Fixed
- Use the typed Inventory component for Quest Book delivery, matching the inventory API used by quest submission.
- Verify that the Quest Book was actually inserted; if the inventory is full, drop the remaining book instead of silently marking delivery complete.
- Retry delivery for up to 10 seconds when the player inventory is not ready or delivery fails.
- Set the Behavior Pack and Resource Pack numeric manifest versions to 0.8.3, matching this bug-fix release line.
- Preserve all 435 quest IDs, objectives, quantities, rewards, chapter order, and existing player progress.

### Notes
- Automated validation does not replace an in-game Bedrock test; this remains a targeted preview fix until tested in-game.


## 0.8.3-bug-fix1 preview

### Fixed
- Reworked quest item submission to read the player's inventory through the typed Inventory component, take one consistent inventory snapshot, and validate/remove exact item stacks from that same container.
- Unified inventory counting and item removal so the submitted quantity is not calculated from a separate inventory read.
- Preserved all 435 quest IDs, objectives, quantities, rewards, chapter order, and existing player progress.

### Notes
- Automated validation does not replace an in-game Bedrock test; treat this as a targeted bug-fix preview until verified in-game.


## 0.8.3 preview

### Fixed
- Made Quest Codex delivery retry when the player inventory is not ready.
- Verify the actual inventory on every player spawn instead of trusting a stale delivery flag; missing books are restored, including in existing worlds.
- Preserve the existing 435 quests, quest progress, rewards, language settings, and progression.

## 0.8.2 preview

### Fixed
- Fixed the root cause of Chinese and other non-English clients falling back to English: the pack now declares the Script API version that exposes `Player.clientSystemInfo.locale`.
- Added locale normalization for Simplified Chinese, Traditional Chinese, Japanese, and English locale variants.
- Added a persistent language selector inside the Stellar Codex. Players can follow the game language or explicitly choose 简体中文、繁體中文、English、 or 日本語.
- Raised the minimum Bedrock version to 1.21.90 to match the required Script API.

### Preserved
- All 435 quest IDs, objectives, rewards, chapter order, and progression requirements.
- Existing worlds and player quest progress; language choice is stored per player.

## 0.8.1 preview
- Added the 29-step Survival Introduction chapter before Dust progression.
- Added vanilla item translations and locale normalization.
- Preserved quest IDs 0–405 and added survival quest IDs 406–434.

## 0.7.1 preview

### Fixed
- Replaced the chapter-list imitation of a quest map with a connected progression diagram: seven-tier main path plus parallel Hunting, Machines, and Devices branches.
- Enabled Behavior Pack locale declarations for English, Simplified Chinese, Traditional Chinese, and Japanese.
- Localized all five Codex introduction pages and added translated map, chapter, and recipe UI labels.
- Quest detail recipe links now open the actual shaped recipe view directly when a recipe is recorded.
- Recipe displays now choose a 2×2 grid for compact patterns and a 3×3 grid for larger patterns, preserving empty slots and ingredient positions.
- Added localized names for the Resource Pack's items, blocks, and creatures in the supported languages.

### Preserved
- All 396 quest definitions and IDs.
- Existing quest quantities, rewards, chapter membership, crafting data, progression, and archaeology settings.

### Notes
- This is a pre-release. The new forms and localization still require in-game testing on the target Bedrock version.
- The add-on continues to target Bedrock 1.21.50+ and retains the existing Script API dependencies.

## 0.7.0 preview

### Added
- Added manual quest item submission and separate manual reward claiming.
- Added 4-to-1 relic crafting, Relic Core redemption, and procedurally assembled surface, underground, and sky ruins.

### Preserved
- All 396 quest entries and their existing IDs, targets, and quantities.
- Existing seven-tier materials, recipes, progression parameters, and archaeology discovery settings.
