# Stellar Circuit 0.8.2 Preview

## Fixed
- Fixed the root cause of non-English clients falling back to English by updating the declared Script API dependency to the version that exposes `Player.clientSystemInfo.locale`.
- Added robust locale normalization for Simplified Chinese, Traditional Chinese, Japanese, and English variants.
- Added a persistent in-Codex language selector: Automatic, 简体中文, 繁體中文, English, 日本語.
- Raised the minimum Bedrock version to 1.21.90 to match the required Script API.

## Preserved
- All 435 quest IDs, objectives, rewards, chapter order, and progression requirements.
- Existing player quest progress. Language preference is stored separately per player.

This is a preview release. In-game testing on the target Bedrock version is recommended.
