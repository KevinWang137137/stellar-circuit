# Stellar Circuit 0.9.5-alpha

## Complete archaeology expansion
- Adds six unique ancient artifacts: Sun Disc, Orbit Chart, Memory Shard, Prism Seal, Void Crown, and Stellar Compass.
- Adds a per-player Artifact Catalog in the Quest Book. Once discovered, an artifact remains registered even if it is later traded or consumed.
- Adds randomly generated Archaeological Ruins in the Overworld. Each ruin has six interactive excavation sites and a treasure chest containing relics and rune materials.
- Excavation sites can be mined or interacted with. Each successful excavation awards one artifact, registers it, increments archaeology progress, and checks Quest Book objectives.
- Adds a fifth travelling archaeologist specialty: the Astral Archaeologist, who exchanges artifacts for rare orbital and rune materials.
- Adds 14 archaeology quests, IDs 468–481. All previous quest IDs 0–467 remain unchanged.

## Stellar Core final objective
- The Stellar Forge now requires all six unique artifacts, three Relic Cores, seven tier cores, Null Lamp, Star Thread, Comet Chips, and Rune Ink.
- Final progression gates also require 15 rune upgrades, Astral Archive exploration, one Grand Ruin, three Archaeological Ruins, six excavations, five archaeologist trades, and three Node Guardian defeats.
- The Artifact Catalog provides the collection checklist before the final forging step. This makes the Stellar Core the capstone for rune, orbital, relic, and archaeology progression.

## Localization and packaging
- Adds localized artifact names and Archaeology Dig Site names in English, Simplified Chinese, Traditional Chinese, and Japanese.
- Adds six item definitions and the Archaeology Dig Site block definition.
- Updates both pack manifests to 0.9.5 and aligns the Behavior Pack dependency version.
- Updates release validation to check 482 stable quest IDs and the new archaeology assets.

## Testing
- Static JavaScript syntax, manifest/dependency consistency, quest ID continuity, required feature markers, and archive contents are checked by GitHub Actions.
- Live Bedrock client, multiplayer artifact persistence, ruin placement, and trade interactions have not yet been tested.
