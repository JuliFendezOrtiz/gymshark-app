# Changelog

All notable changes to the Gymshark Training & Community App.
Format based on [Keep a Changelog](https://keepachangelog.com/).

## [2.4.0] — 2026-06-25

### Added
- **Challenges**: real-time leaderboard over WebSocket with exponential backoff
  and 30s polling fallback. Reward claiming with contextual cross-sell.
- **Community**: cursor-based infinite feed with optimistic likes, blurhash
  image placeholders and a post composer.
- **Content**: premium content library with backend-validated entitlements and
  a paywall for non-eligible tiers.
- **Shop integration**: contextual product recommendations and deep linking to
  the Gymshark store after completing workouts and challenges.
- Internationalisation (en, es, de) and accessibility labels across the app.

### Changed
- Feed images now served responsively from the CDN via FastImage, with disk
  and memory caching. Cold start reduced from 3.2s to 1.9s on mid-range devices.
- Exercise demo videos lazy-load only when entering the viewport.

### Fixed
- Offline session logs now reliably sync once connectivity is restored.

## [2.3.0] — 2026-05-12

### Added
- Offline-first training sessions backed by WatermelonDB.
- Weekly progress and streak tracking on the Train home.

## [2.2.0] — 2026-04-01

### Added
- Personalised onboarding flow (goal, experience, frequency).
- Plan recommendation engine integration.
