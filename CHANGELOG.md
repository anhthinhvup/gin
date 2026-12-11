# Changelog

All notable product milestones and UI craft releases for **GIN** are documented here.

## [v0.9.0-preview] — Quiet Luxury Graphite & Swarm Studio

### Added
- **GIN Swarm Studio** with 5 unified surfaces: `Crew`, `Stream`, `Brief`, `Relay` (Hex Mesh & Signal Flow), and `Ledger`.
- **Quiet Luxury Graphite Design System**: matte Graphite dark mode, Light Paper minimal mode, 6 live accent presets (`Clay`, `Teal`, `Emerald`, `Amber`, `Ocean`, `Violet`), specular catch-light elevation, and 70% border reduction.
- **Mission Progress Cockpit**: segmented radial completion gauge, 3px horizon progress bar, single-line diff/token/spend/cache telemetry, and instant status filters (`All`, `Active`, `Done`, `Alert`).
- **OpenRouter & Extended Reasoning Effort**: support for `meta/muse-ember-1.1:free`, `/v1/responses` streaming, `reasoning_effort` up to `max`, and accurate `Free` cost accounting.
- **Interactive Browser Demo** published via GitHub Pages.

### Improved
- **60fps Zero-Jank Patching**: throttled rAF coalescing and selective in-place DOM patching keep scrolling and typing smooth under high-frequency multi-agent streams.
- **Interrupted Tool-Call Resilience**: automatic zero-copy history repair prevents orphaned tool calls from poisoning multi-turn sessions with HTTP 400 errors, paired with upstream `metadata.raw` error decoding.
- **Contextual Workspace Landing**: completed `share`/`branch` workers automatically highlight `Land (N)` with file count for 1-click verification and merge.

## [v0.8.0-preview] — Native Rust Core & Isolated Swarm Sandboxes

### Added
- Native Rust workspace diffing, baseline-manifest safe `share` / `branch` isolation, and stall heartbeat detection.
- Integrated Sidecar Workbench (Unified/Split Diff Viewer, Terminal, Browser Preview, Custom Skills & Rules).
- Dual-mode provider architecture supporting local agent loops and Remote Agent Bridges (SSE / WebSocket / ACP).
