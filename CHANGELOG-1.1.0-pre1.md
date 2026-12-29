# Stellar Circuit 1.1.0-pre1 — Arcane Awakening

## New core system

- Adds the Arcane Tome, an in-game guide to researched spells and current mana.
- Adds the Arcane Altar for Arcane Essence distillation and spell research.
- Adds five spell schools:
  - **Flame — Flame Bolt:** targeted magic damage and ignition.
  - **Frost — Frost Bind:** targeted damage, slowness, and weakness.
  - **Gale — Gale Step:** speed, jump boost, and a forward burst.
  - **Life — Life Weave:** regeneration, absorption, and rune-enhanced resistance.
  - **Void — Void Snare:** targeted damage, slowness, and weakness.
- Adds five casting Focus items. Researching a spell grants its Focus; the Arcane Tome can reforge a replacement.
- Adds a 100-point mana pool that regenerates over time.

## Deep rune integration

- **Stellar Rune:** reduces spell mana costs and improves spell damage.
- **Insight Rune:** improves mana efficiency and passive mana regeneration.
- **Ward Rune:** strengthens Life magic and its defensive effects.
- **Swift Rune:** extends Gale and Frost mobility/control duration.
- **Void Rune:** strengthens Void magic.
- Equipping multiple different runes creates Rune Resonance, improving spell power and mana efficiency.
- Arcane synergy is tracked per player for the new quest objectives.

## Quest Book

- Adds the **Arcane Awakening** chapter with 12 new objectives, IDs **482–493**.
- Preserves every existing objective ID **0–481** and all existing quest progress keys.
- Total quest count in this preview: **494**.

## Crafting route

- Use an existing Rune Altar to distill the first Arcane Essence, bind the Arcane Tome, and forge an Arcane Altar.
- Use the Arcane Altar to refine additional essence and research the five spell schools.
- All Arcane crafting is performed through the existing Rune Altar / new Arcane Altar interfaces; no vanilla crafting-table recipe dependency is added.

## Compatibility

- Minecraft Bedrock 26.60 (minimum engine version 1.26.60).
- `@minecraft/server` 2.11.0 and `@minecraft/server-ui` 2.3.0.
- Behavior Pack and Resource Pack versions: 1.1.0.

## Testing status

- This is a preview build. JavaScript syntax, quest-chain, manifest, JSON, texture registration, and packaging checks are included in repository validation.
- Live Bedrock client and multiplayer testing have not been completed.
- Back up existing worlds before updating. Report any missing icons, script errors, spell balance issues, or multiplayer problems.
