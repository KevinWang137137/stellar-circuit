# Stellar Circuit 0.9.4-alpha

## New features
- **Rune upgrades I–III:** all five runes can now be improved on equipped gear using the Rune Forging Template. Level II requires the matching tier gem, Rune Ink, and a high-grade relic. Level III requires more tier gems, Rune Ink, a Relic Core, and Star Thread.
- **Level-scaled effects:** rune effects strengthen with upgrade level. Ward Resistance is capped at Resistance II to avoid excessive damage immunity.
- **Astral Archive:** adds a fixed three-floor structure to the Astral Realm, connected to the central island. It contains relics, Rune Ink, tier gems, and a guardian. Existing Astral worlds receive the structure the next time the realm is initialized through the gateway.
- **Grand Ruins:** adds a randomly generated three-room Overworld ruin with separate reward chambers and guardian encounters. Placement checks natural ground at several points to reduce the chance of overwriting player builds.
- **Stellar Core progression:** records successful Stellar Core forging in the Quest Book.

## Quest compatibility
- Adds quest IDs **463–467** (468 total).
- Preserves all existing quest IDs **0–462** and their stored completion positions.

## Compatibility
- Minecraft Bedrock 26.60 (minimum engine version 1.26.60).
- `@minecraft/server` 2.11.0 and `@minecraft/server-ui` 2.3.0.

## Testing
- JavaScript syntax, manifest consistency, quest ID continuity, and release archive contents are checked by GitHub Actions.
- Live Bedrock client, multiplayer, structure navigation, and save/reload behavior still require in-game testing.