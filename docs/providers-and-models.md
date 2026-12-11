# Providers, Models & Prompt Caching

GIN is built on a **provider-agnostic streaming layer** so you are never locked into a single vendor or pricing tier.

## Supported Integration Modes

| Mode | Examples | Highlights |
| :--- | :--- | :--- |
| **OpenRouter & OpenAI-Compatible** | OpenRouter (`meta/muse-ember-1.1:free`, Frontier models), OpenAI, DeepSeek, Groq, vLLM | Chat Completions & `/v1/responses` routing, automatic `reasoning_effort` passthrough, zero-cost detection for `:free` models |
| **Anthropic Messages API** | Claude Sonnet / Opus / Haiku compatible endpoints | Explicit `cache_control` breakpoints, thinking blocks, streaming tool input |
| **Google Gemini API** | Gemini Flash / Pro models | Multimodal input, explicit context caching, structured tool calls |
| **Local Inference** | Ollama, LM Studio, llama.cpp | 100% offline execution, `$0` local cost accounting |
| **Remote Agent Bridge** | LangGraph, CrewAI, AutoGen, Custom Enterprise Agents | Connect external agents over SSE, WebSocket, or ACP while GIN executes local tools behind explicit user consent |

## Reasoning Effort & Thinking Controls

GIN exposes per-profile reasoning configuration:
- Standard effort tiers: `low`, `medium`, `high`
- Extended effort tiers (where supported by model/gateway): `minimal`, `xhigh`, `max`
- Live thinking visibility and automatic fallback if an endpoint rejects unsupported parameters

## KV-Cache Prefix Stability & Session Resilience

Long multi-turn coding and swarm runs stay fast and economical via:
- **Append-only tool ordering & canonical JSON serialization** so the wire prefix remains byte-identical across turns.
- **Live cache hit telemetry** displayed directly in both the topbar and Swarm Studio cockpit.
- **Automatic interrupted tool-call recovery**, ensuring that cancelling or reloading mid-tool-execution never bricks a long conversation with HTTP 400 provider errors.
