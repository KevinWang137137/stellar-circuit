# Changelog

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
