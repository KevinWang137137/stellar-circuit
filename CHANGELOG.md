# Changelog

## 0.5.0 preview

### Added
- Integrated a Bedrock-native JEI-style item and recipe browser in the Stellar Codex.
- Added item search by display name or namespaced ID.
- Added recipe and usage lookup for indexed items.
- Added recursive navigation from recipe ingredients and usage results.
- Linked craftable quest targets directly to their JEI-style item pages.

### Preserved
- Existing 396 quest entries and their progress IDs.
- Existing Stellar Circuit content, recipe data, and Dust Workbench progression.

### Notes
- This is an in-pack Bedrock Script API interface, not the Java Edition JEI mod.
- The interface uses Bedrock forms and is not a pixel-perfect replacement for the Java inventory GUI.
- In-game validation is still required before a public release.
