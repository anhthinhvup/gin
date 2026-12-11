# GIN

<div align="center">

<a href="https://anhthinhvup.github.io/gin/">
  <img src="assets/hero-banner.png" alt="GIN — Autonomous Coding Agent & Multi-Agent Swarm Studio" width="100%" />
</a>

<br />

**Autonomous PC Coding Agent & Multi-Agent Swarm Studio**
*Quiet Luxury Graphite workspace for orchestrating parallel AI engineers on your machine.*

<p>
  <a href="https://anhthinhvup.github.io/gin/"><strong>Live Interactive Demo ↗</strong></a>
  &nbsp;·&nbsp;
  <a href="docs/README.vi.md"><strong>Tiếng Việt</strong></a>
  &nbsp;·&nbsp;
  <a href="docs/swarm-studio.md"><strong>Swarm Studio Guide</strong></a>
  &nbsp;·&nbsp;
  <a href="ROADMAP.md"><strong>Roadmap</strong></a>
  &nbsp;·&nbsp;
  <a href="CHANGELOG.md"><strong>Changelog</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/anhthinhvup/gin/issues"><strong>Feedback & Issues</strong></a>
</p>

<p>
  <img src="https://img.shields.io/badge/Status-Preview%20v0.9-e07a5f?style=flat-square&labelColor=12161c" alt="Preview v0.9" />
  <img src="https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-2dd4bf?style=flat-square&labelColor=12161c" alt="Cross-Platform" />
  <img src="https://img.shields.io/badge/Engine-Native%20Rust%20%2B%20Desktop%20Studio-10b981?style=flat-square&labelColor=12161c" alt="Rust Core" />
  <img src="https://img.shields.io/badge/Providers-BYOK%20%7C%20Local%20%7C%20Remote%20Bridge-8b95a5?style=flat-square&labelColor=12161c" alt="BYOK Multi-Provider" />
  <img src="https://img.shields.io/badge/License-Proprietary-6b7280?style=flat-square&labelColor=12161c" alt="Proprietary License" />
</p>

</div>

---

> [!NOTE]
> **About this repository:** This is the official **public showcase, interactive demo, documentation, and issue tracker** for **GIN**. Core engine and application source code are maintained privately. Try the UI right now in your browser via the [**Live Interactive Demo ↗**](https://anhthinhvup.github.io/gin/).

---

## Why GIN?

Modern coding agents are great at single-threaded edits — until a real feature requires research, backend engine changes, UI implementation, and independent test verification at the same time.

**GIN** combines a focused single-agent coding workbench with **GIN Swarm Studio**: a calm, high-precision mission console where you dispatch parallel AI workers into isolated workspaces, monitor real-time progress at a glance, steer any worker mid-turn, review every diff, and verify before landing changes into your main tree.

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset="assets/gin-swarm-light-paper.png" />
    <img src="assets/gin-swarm-full-dark.png" alt="GIN Swarm Studio — Quiet Luxury Graphite Full Workspace" width="100%" />
  </picture>
  <p><sub><strong>GIN Swarm Studio (Full Workspace):</strong> Stage-grouped lanes, live progress cockpit, inline diff & cache telemetry, and side-by-side Agent Dossier.</sub></p>
</div>

---

## Key Capabilities

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Multi-Agent Swarm Studio</h3>
      <p>Coordinate parallel specialist workers (<code>@researcher</code>, <code>@engine</code>, <code>@ui</code>, <code>@verifier</code>) with 5 unified surfaces: <strong>Crew</strong>, <strong>Stream</strong>, <strong>Brief</strong>, <strong>Relay</strong>, and <strong>Ledger</strong>.</p>
    </td>
    <td width="50%" valign="top">
      <h3>Isolated Sandboxes & Verify-to-Land</h3>
      <p>Each author worker operates in an isolated <code>share</code> or <code>branch</code> workspace. Inspect exact file diffs, run verification gates, and merge cleanly with one click via <strong>Land</strong>.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>Mid-Turn Steering & Spend Control</h3>
      <p>Redirect any running worker without killing its context using inline <strong>Steer</strong>, pause/resume individual workers or the entire swarm, and enforce live USD spend caps with <code>/cap</code>.</p>
    </td>
    <td width="50%" valign="top">
      <h3>Multi-Provider BYOK & Local Models</h3>
      <p>Hot-swap between <strong>OpenRouter</strong>, <strong>OpenAI-Compatible & Responses API</strong>, <strong>Anthropic Messages</strong>, <strong>Google Gemini</strong>, <strong>DeepSeek</strong>, <strong>Ollama / LM Studio</strong>, and external Remote Agent Bridges.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>Prompt KV-Cache & Reasoning Max</h3>
      <p>Prefix-invariant message & tool serialization maximizes KV-cache hits (70–95%+) while supporting full reasoning effort tiers (<code>low</code> to <code>max</code>) and automatic interrupted tool recovery.</p>
    </td>
    <td width="50%" valign="top">
      <h3>Quiet Luxury Graphite Design System</h3>
      <p>Crafted in both <strong>Dark Graphite</strong> and <strong>Light Paper</strong> with 6 live accent presets (<code>Clay</code>, <code>Teal</code>, <code>Emerald</code>, <code>Amber</code>, <code>Ocean</code>, <code>Violet</code>) and 60fps in-place DOM patching.</p>
    </td>
  </tr>
</table>

---

## Visual Tour

### Desktop Workbench + Quiet Luxury Sidecar

<div align="center">
  <img src="assets/gin-swarm-sidecar-dark.png" alt="GIN Desktop Sidecar — Quiet Luxury Graphite" width="100%" />
  <p><sub>Sidecar Mission Console alongside Chat: 0% visual clutter, deduplicated live tool telemetry, hairline progress ribbon, and instant <code>@mention</code> dispatch.</sub></p>
</div>

### Relay Topology & Light Paper Mode

<table>
  <tr>
    <td width="50%" align="center">
      <img src="assets/gin-swarm-relay-dark.png" alt="GIN Relay Topology — Circuit Bus & Signal Flow" width="100%" />
      <br /><sub><strong>Relay Topology:</strong> Live Circuit Bus & Signal Flow with replay scrubber and node controls.</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/gin-swarm-light-paper.png" alt="GIN Swarm Studio — Light Paper Minimal Theme" width="100%" />
      <br /><sub><strong>Light Paper Minimal:</strong> High-contrast daylight studio mode with crisp tabular typography.</sub>
    </td>
  </tr>
</table>

---

## High-Level Architecture

```mermaid
flowchart LR
    U["Developer<br/>Chat · Slash Commands · Swarm Studio"] --> S["GIN Desktop Studio<br/>Quiet Graphite UI · Diff · Terminal · Browser"]
    S --> C["Native Core Engine<br/>Sandbox Isolation · Diff Engine · Board Ledger"]
    C --> P["Unified Provider Layer<br/>KV-Cache Prefix · Orphan Recovery · Reasoning Effort"]
    P --> M1["Cloud APIs<br/>OpenRouter · Anthropic · OpenAI · Gemini"]
    P --> M2["Local Runtime<br/>Ollama · LM Studio · vLLM"]
    P --> M3["Remote Bridges<br/>SSE · WebSocket · ACP"]
```

---

## Try the Interactive Demo

Want to click around **GIN Swarm Studio** right now without installing anything?

👉 **[Launch the Interactive Web Demo on GitHub Pages ↗](https://anhthinhvup.github.io/gin/)**

Inside the live browser playground you can:
- Switch across **`Crew`**, **`Stream`**, **`Brief`**, **`Relay`** (Circuit Bus & Signal Flow), and **`Ledger`**
- Click **`Inspect`** to open an Agent Dossier, **`Steer`** to send a live mid-turn instruction, **`Pause`/`Resume`**, or **`Land`** completed workspace diffs
- Toggle **Dark Graphite ↔ Light Paper** and switch all **6 accent themes** live

---

## Documentation

| Guide | Description |
| :--- | :--- |
| [Tiếng Việt Overview](docs/README.vi.md) | Giới thiệu đầy đủ bằng tiếng Việt |
| [Swarm Studio Guide](docs/swarm-studio.md) | Crew lanes, Stream timeline, Brief, Relay topology, Verify & Land |
| [Providers & Models](docs/providers-and-models.md) | Supported APIs, reasoning effort controls, KV-cache & free-tier telemetry |
| [Commands & Shortcuts](docs/keyboard-and-commands.md) | Slash commands (`/swarm`, `/plan`, `/pause`, `/cap`, `/model`) |
| [FAQ](docs/faq.md) | Privacy, BYOK, licensing, early access, and system requirements |
| [Roadmap](ROADMAP.md) | Upcoming milestones toward Public Beta |
| [Changelog](CHANGELOG.md) | Release highlights and design iterations |

---

## Feedback & Early Access

- **Bug reports & ideas:** Open a ticket via [GitHub Issues](https://github.com/anhthinhvup/gin/issues/new/choose).
- **Security disclosures:** See [SECURITY.md](SECURITY.md).
- **Contributing feedback:** See [CONTRIBUTING.md](CONTRIBUTING.md).

---

<div align="center">
  <p>Crafted by <strong>Phạm Văn Thịnh</strong> (<a href="https://github.com/anhthinhvup">@anhthinhvup</a>) · Hanoi, Vietnam</p>
  <p><sub>© 2026 GIN. All rights reserved.</sub></p>
</div>
