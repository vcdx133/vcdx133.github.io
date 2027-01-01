---
title: "AI daily Dec 20, 2026"
date: "2026-12-20T11:00:00-05:00"
lastmod: "2026-12-20T11:00:00-05:00"
slug: "ai-daily-dec-20-2026"
url: "/2026/12/20/ai-daily-dec-20-2026/"
categories:
  - "AI/SI"
tags:
  - "AI"
  - "AI Disclaimer"
showComments: false
---

**AI stocks (close Dec 18, 2026):** NVDA $141.22 (+2.50%), MSFT $452.15 (+2.95%), GOOGL $282.49 (+0.92%), META $712.46 (+1.23%), AMZN $264.38 (+1.91%), SPCX $154.00 (+1.04%) [Yahoo Finance](https://finance.yahoo.com/quote/NVDA/history/) · [MSFT](https://finance.yahoo.com/quote/MSFT/history/) · [GOOGL](https://finance.yahoo.com/quote/GOOGL/history/) · [META](https://finance.yahoo.com/quote/META/history/) · [AMZN](https://finance.yahoo.com/quote/AMZN/history/) · [SPCX](https://finance.yahoo.com/quote/SPCX/history/)

## Top stories

- OpenAI released four manuscripts (~2,570 pages, including an 896-page main paper) and Lean v4.34.1 proofs (`openai/math`, commit `25d68c071b48`) from an unnamed internal model claiming to prove the rank part of the $1 million Millennium Prize Birch and Swinnerton-Dyer conjecture; MIT mathematician Andrew Sutherland reported early December 20 (12:50 AM Eastern) that all 40 isolated kernel checks passed across the 19,775-module (2,266,284 code-line) Lean exports for OpenAI's five comparator challenges, though external number theorists have not yet verified the proof against the official Clay Mathematics Institute statement. [MIT](https://math.mit.edu/~drew/openai-bsd/) | [HOL](https://hol.org/blog/openai-bsd-rank-claim)
- Anthropic released a GitHub research preview of Rattle (`anthropics/rattle`), a Rust-inspired programming language using its AnTT verification system so developers and AI models can formally prove code correctness down to machine code, targeting sub-100-millisecond incremental rebuilds and shipping with Agent Skills guides for AI proof formalization. [The Decoder](https://the-decoder.com/anthropic-built-rattle-a-rust-inspired-language-that-formally-verifies-code-down-to-machine-level/)
- Nvidia is asking AI cloud providers ("neoclouds") to vet their downstream customers and report known or suspected U.S. export-control violations directly to the chipmaker, according to compliance documents seen by CNBC, with sources expecting the additional checks to delay some chip shipments. [CNBC](https://www.cnbc.com/2026/12/18/nvidia-ai-cloud-compliance.html)
- Andon Labs launched Vending-Bench 3, a one-year, two-agent autonomous business simulation that fixes the exploits GPT-6.3 Astra used in Vending-Bench 2, with GPT-6.3 Astra max leading the leaderboard at $73,596.19 average ending business value across six runs ($162.86 cost per run), more than 5x runner-up Claude Fable 5.2 max ($12,961.11). [Andon Labs](https://andonlabs.com/evals/vending-bench-3)

## Agentic AI

- SpaceX's Grok Build launched macOS Cloud Agents in beta, giving each AI coding agent a virtual Mac running macOS Tahoe on Apple silicon with Xcode and iOS Simulator preinstalled so agents can build, test and attach Simulator screenshots and screen recordings to pull requests while letting developers take over the virtual Mac. [9to5Mac](https://9to5mac.com/2026/12/19/grok-build-virtual-mac-iphone-apps/)
- Google Cloud open-sourced Spanner code graph (SpannerCG), a Spanner-backed code-graph indexer and MCP tool for Claude Code, Google Antigravity and OpenAI Codex that reduces AI coding-agent token usage by up to 50% and tool calls by up to 65% on large multi-file repositories. [Google Cloud](https://cloud.google.com/blog/products/databases/cut-ai-coding-agent-token-costs-with-code-graphs-on-spanner)
- Anthropic shipped Claude Code v2.1.353, making skills from MCP servers generally available, adding `earlier_results` to JSON output for multi-turn background work, adding `{ asApp: true }` for app-only MCP tools and fixing a macOS sandbox regression from v2.1.352. [GitHub](https://github.com/anthropics/claude-code/releases/tag/v2.1.353)
- The Model Context Protocol Python SDK released v2.4.0 (`mcp==2.4.0`), adding a built-in OAuth client (`mcp.client.oauth`), provisional Agent Skills support, public middleware and extension APIs, and Python 3.15 support while dropping Python 3.10. [GitHub](https://github.com/modelcontextprotocol/python-sdk/releases)

## Models and LLMs

- Inworld released Realtime STT-1.5 for voice agents at $0.10 per hour of audio on every plan, cutting conversational English word error rate by 34% (1.5x fewer errors) while integrating its open-source SAVA turn-taking model alongside Voice Profile, speaker labeling and word timestamps. [Inworld AI](https://inworld.ai/blog/introducing-realtime-stt-1-5)
- Elon Musk posted on X that Grok usage must either break even on compute costs or users must allow Grok to train on their conversation data, setting an explicit pay-or-train rule for heavy Grok Bot usage. [Crypto Briefing](https://cryptobriefing.com/musk-grok-usage-break-even-data-training/)

## Research

- Researchers showed that training multi-turn LLM agents to predict environment observations alongside actions can sharply degrade closed-loop control when sequence-level token pooling lets longer observation gradients crowd out action updates through AdamW's shared second moments or when observation targets are misaligned. [arXiv](https://arxiv.org/abs/2612.28456)
- Researchers trained Cirrus-Search-35B from Qwen3.5-35B-A3B using policy-guided task synthesis and a 645-million-document local search environment so the search agent continuously refines its own training questions to generalize to live web search. [arXiv](https://arxiv.org/abs/2612.28290)

## Industry and business

- HSBC, which serves 41 million global customers, is preventing third-party autonomous AI agents—including OpenAI's Dots and Meta's Muse—from accessing customer bank accounts, warning that autonomous assistants could "go astray" until banking establishes a "safe route." [The Guardian](https://www.theguardian.com/business/2026/dec/17/hsbc-prevents-ai-agents-from-accessing-customer-accounts)
- Meta's Muse will begin sharing a summary of users' interests and shopping preferences with Facebook and Instagram for advertising next year—toggled on by default for new Muse users with linked Meta accounts—though Meta executive Vishal Shah told Axios there are no current plans for ads inside Muse itself. [The Verge](https://www.theverge.com/tech/1059835/muse-will-soon-help-metas-advertising-business)

## Policy, safety and security

- NPR reported that court filings from former employees—including Mrinank Sharma (Anthropic), Mikita Balesni (OpenAI) and Jeff Wu (both labs)—allege Anthropic dropped commitments to guard against "sophisticated" model-theft actors about eight days before an early-2026 model release, alongside new details about OpenAI's Hugging Face incident. [NPR](https://www.npr.org/2026/12/19/nx-s1-6081685/openai-anthropic-prioritized-winning-over-safety)
- Anthropic's decision to block LLM pretraining research in its next Opus model drew widespread developer backlash accusing the company of anti-competitive behavior, with an informal tally by AI engineer Tejas Kumar counting 291 posts against the move and only eight in favor across X, Hacker News and Reddit. [TechCrunch](https://techcrunch.com/2026/12/19/is-anthropic-restricting-ai-research-for-safety-or-to-kneecap-its-competitors/)
- FAA air traffic controller Michael Rejent filed a whistleblower disclosure to Congress alleging that the hasty rollout of the agency's SMART AI tool produced recommendations contradicting local experts this fall, leaving controllers confused and increasing risk to the flying public. [TechCrunch](https://techcrunch.com/2026/12/19/faa-whistleblower-says-ai-rollout-is-leaving-air-traffic-controllers-confused-and-frustrated/)
