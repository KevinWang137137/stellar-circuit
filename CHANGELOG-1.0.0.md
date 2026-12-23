# Stellar Circuit 1.0.0 — First Stable Release

Stellar Circuit reaches its first stable release, bringing the fantasy runes × orbital technology progression together into one complete Bedrock add-on.

## Complete progression
- Includes the integrated Quest Book with chapter map, objective details, manual item submission, rewards, recipe/usage lookup, and unlocked-quest HUD.
- Preserves all 482 stable quest IDs (0–481); existing task identifiers and player progress keys are retained.
- Includes seven material tiers, original equipment and creatures, Dust Workbench progression, relic exchange, and multiple ruin challenges.

## Rune and Astral systems
- Includes the custom Astral Realm and player-activated gateway.
- Includes five equipment runes with persistent I–III upgrades, passive bonuses, and on-hit effects.
- Includes the four-room Astral challenge, fixed three-floor Astral Archive, and randomly generated Grand Ruins.

## Archaeology and endgame
- Includes six unique artifacts and the persistent per-player Artifact Catalog.
- Includes randomly generated Archaeological Ruins with six excavation sites.
- Includes the Astral Archaeologist trade specialty and archaeology quest chapter.
- Makes the Stellar Core the endgame objective, combining artifact collection, rune upgrades, exploration, ruins, excavation, trading, and guardian challenges.

## Compatibility and packaging
- Targets Minecraft Bedrock 26.60 (minimum engine version 1.26.60).
- Uses `@minecraft/server` 2.11.0 and `@minecraft/server-ui` 2.3.0.
- Behavior Pack and Resource Pack manifests are both version 1.0.0, with matching dependency versions.
- Release workflow validates JavaScript syntax, manifest compatibility, 482 unique continuous quest IDs, required gameplay assets, and the packaged `.mcaddon`.

## Testing status
- GitHub Actions static validation and release packaging are used for this release.
- Live Bedrock client and multiplayer testing have not been completed. Back up existing worlds before updating, and report any bugs or compatibility issues.
