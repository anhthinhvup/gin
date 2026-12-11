# GIN Swarm Studio Guide

**GIN Swarm Studio** is GIN's native multi-agent mission console, designed from the ground up around **Quiet Luxury Graphite** craft: minimal hairline borders, instant mission progress visibility, zero visual clutter, and effortless direct worker control.

## 1. Five Unified Studio Surfaces

| Surface | Purpose |
| :--- | :--- |
| **Crew** | Primary mission roster grouped into live stage lanes (**Attention Required**, **In Flight**, **Delivered**, **Command & Standby**) with a compact top Mission Progress Cockpit. |
| **Stream** | Chronological dispatch timeline with a continuous vertical spine, `@member` & `#channel` filters, search, unread markers, and one-click reply. |
| **Brief** | Structured mission goal, completion rail, and per-agent delivery status summary. |
| **Relay** | Interactive **Hex Mesh** and **Signal Flow** topology graphs with a timeline replay scrubber (`1x` / `2x` / `4x`), live stats strip, and inline node controls. |
| **Ledger** | Read-only inspector for structured swarm state (`members.json`, `board.jsonl`, `view.json`, `plan.json`) with one-click copy. |

## 2. Mission Progress Cockpit

At the top of **Crew**, the cockpit aggregates real-time state across your worker roster (excluding the coordinator from the completion denominator):
- **Segmented Radial Gauge & Horizon Bar:** Proportional slices for `Done`, `Working`, `Alert`, and `Paused`.
- **Single-Line Telemetry:** Total diff (`+add/-del` + changed file count), total tokens, cumulative spend (or `Free` for zero-cost/local tiers), and KV-cache hit percentage.
- **One-Click Stage Filters:** Filter crowded missions down to `All`, `Active`, `Done`, or `Alert`.

## 3. Isolated Workspaces & Verify-to-Land

Authors in a swarm can run inside isolated workspaces (`share` or `branch` mode) so parallel edits never collide on disk:
1. Monitor live tool execution and turn step progress (`step 4/20`) on each worker card.
2. When a worker completes with changes, GIN automatically elevates **`Land (N)`** as the primary tonal action on that card.
3. Click **`Diff (N)`** to inspect unified or split file diffs, then click **`Land`** to verify and merge cleanly into your primary workspace.

## 4. Live Steering & Budget Guardrails

- **Mid-Turn Steer:** Open the inline Steer input on any active worker to inject a new instruction without restarting its session.
- **Pause / Resume:** Pause an individual worker or the entire swarm with one click (or `/pause`).
- **Spend Caps:** Click **`Cap`** in the header or type `/cap 5` in the command bar to auto-pause workers if cumulative estimated spend reaches your threshold.
