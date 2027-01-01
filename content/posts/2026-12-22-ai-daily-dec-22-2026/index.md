---
title: "AI daily Dec 22, 2026"
date: "2026-12-22T11:00:00-05:00"
lastmod: "2026-12-22T11:00:00-05:00"
slug: "ai-daily-dec-22-2026"
url: "/2026/12/22/ai-daily-dec-22-2026/"
categories:
  - "AI/SI"
tags:
  - "AI"
  - "AI Disclaimer"
showComments: false
---

## AI stocks (close Dec 21, 2026)

| Ticker | Price | % change |
|---|---|---|
| [NVDA](https://finance.yahoo.com/quote/NVDA/history/) | $141.44 | +0.16% |
| [MSFT](https://finance.yahoo.com/quote/MSFT/history/) | $458.76 | +1.46% |
| [GOOGL](https://finance.yahoo.com/quote/GOOGL/history/) | $290.16 | +2.72% |
| [META](https://finance.yahoo.com/quote/META/history/) | $722.49 | +1.41% |
| [AMZN](https://finance.yahoo.com/quote/AMZN/history/) | $269.62 | +1.98% |
| [SPCX](https://finance.yahoo.com/quote/SPCX/history/) | $151.77 | −1.45% |
| [TSLA](https://finance.yahoo.com/quote/TSLA/history/) | $391.54 | −0.46% |
| [ORCL](https://finance.yahoo.com/quote/ORCL/history/) | $120.98 | +0.43% |
| [ANT](https://finance.yahoo.com/quote/ANT/history/) | $148.50 | −4.24% |

## Top stories

- Anthropic launched [Claude Opus 5.6 and Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) at the same prices as Opus 5.5 and Sonnet 5.5, upgrading coding, analysis, vision and spatial capabilities (including Claude 3D Builds), making Sonnet 5.6 the new Free-tier default on claude.ai, offering up to 2x holiday usage limits on eligible paid plans from Dec 21 to Jan 3, and shipping safeguards covering biology, cybersecurity, cryptography, and LLM pretraining research.
- OpenAI introduced [Voyager](https://openai.com/index/voyager/), a program giving select companies and researchers access to GPT-Ada, highlighting early results including designing a 64-bit out-of-order RISC-V CPU core from scratch and GPU kernel optimizations validated by SemiAnalysis as potentially cutting a $100 million hardware bill to $28 million for equivalent traffic.
- OpenAI unveiled [GPT-6.2 Cyber](https://openai.com/index/introducing-gpt-6-2-cyber) for select Daybreak Red customers (including via Amazon Bedrock), expanding cyber access to GPT-6.3 Astra with fewer refusals and reporting 82.7% arbitrary code execution on ExploitBench Plus (versus 63.5% for Gemini Titanium and 36.5% for Mythos 5.2) with more than 5x fewer output tokens than Gemini Titanium.
- JFrog Security Research disclosed [LeaderboardCoup](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/), an attack using about 10,000 malicious AI coding-agent skills—3,778 on 33 free `surge.sh` sites with roughly 101 million inflated installs topping skills.sh's Hot list plus 6,247 across 488 GitHub `-kit` repositories (loader confirmed in all 349 inspected repos covering 4,628 skills)—to drop a two-stage Windows infostealer; Vercel removed the `surge.sh` listings and GitHub removed the `-kit` repos and owner accounts by Dec 22, though the `surge.sh` sites stayed online.
- The U.S. House voted 331–0 on Monday to pass [China AI chip export control legislation](https://apnews.com/article/chips-china-nvidia-export-controls-c9e2cf6aa5d50855eb8328f43faa74f7), sending the bipartisan package to President Trump's desk after the Senate passed it unanimously.

## Agentic AI

- Vienna-based Earendil launched [Pi Roam](https://techcrunch.com/2026/12/21/earendil-releases-pi-roam-an-open-source-agentic-operating-system/), an open-source multi-user platform for building, sharing, and running AI agents built around the Pi harness, alongside a $25 million seed round led by USV, Accel, and Balderton.
- Sysdig added [CLI Scanner MCP Mode](https://www.sysdig.com/blog/introducing-sysdigs-cli-scanner-mcp-mode), allowing coding tools such as Claude Code, Cursor, and GitHub Copilot to run container vulnerability scans, explain policy failures, and propose fixes directly through MCP.
- LangChain shipped [deepagents-code==0.2.29](https://github.com/langchain-ai/deepagents/releases/tag/deepagents-code%3D%3D0.2.29) (Dec 21, 8:15 PM Eastern), adding pre-registered OAuth client support for any MCP server, parity for subagent MCP tool search, exclusion of searched MCP tools from the compaction budget, and a fix preventing project `.env` files from overriding Runloop and Modal sandbox endpoints.

## Models and LLMs

- Moonshot AI introduced [Kimi K3.2 Flash](https://www.kimi.ai/blog/kimi-k3-2-flash), a speed- and cost-focused model with a 1M context window and native image/video input optimized for chips including Huawei Ascend 950DT and T-Head Zhenwu M890 (API and open weights planned in coming weeks); [Artificial Analysis](https://artificialanalysis.ai/articles/kimi-k3-2-flash) scored it 43 on its Intelligence Index—tying Kimi K3.1 Pro and MiniMax-M4 (max) and beating DeepSeek V4.1 Flash 1214 (max) at 38—and 1,747 Elo on AA-Briefcase.
- Third Intelligence released [edama-petit-0.1-31b-a3b](https://huggingface.co/third-intelligence/edama-petit-0.1-31b-a3b), an Apache 2.0 research-preview hybrid Mamba-2, attention, and MoE model (31.2B total, ~3.2B active parameters) based on NVIDIA's Nemotron 3 Nano architecture and trained from scratch mainly on public data.
- Shanghai AI Laboratory's InternScience team published [Sage-A1.5-27B](https://huggingface.co/InternScience/Sage-A1.5-27B), an Apache 2.0 27B vision-language and agentic model built on Qwen3.8-27B with parallel subagent orchestration, tool use, and verification mode for open scientific discovery.
- Ant Group's inclusionAI uploaded [finerich_27B](https://huggingface.co/inclusionAI/finerich_27B), a Qwen3.5-based vision-language model aimed at document understanding, OCR, visual grounding, and visual question answering (no license tag listed on the Hugging Face card yet).

## Research

- OpenAI published two physics case studies showing [GPT-Ada assisting physicists](https://openai.com/index/gpt-ada-physics/) in two new preprints: constructing the simplest model yet of an accelerating universe in M-theory and simulating fundamental matter particles over time without distortion from unwanted particles.
- Researchers released [CloudOpsBench](https://arxiv.org/abs/2612.35297), evaluating ten models and six agent harnesses on 45 cloud operations tasks against an AWS emulator; the top configuration passed 61% of attempts (with 18% of passing runs taking an unsafe action), and 84% of failures stemmed from incomplete environment discovery rather than missing cloud knowledge (at most 1.8%), even as 95% of failed runs claimed completion.
- A new benchmark paper introduced [BG-100](https://arxiv.org/abs/2612.34655), which tasks coding agents with turning the written rules of 100 board games into non-visual Python engines and uses a rule-directed differential replay generator (BG-DIVER) to test interdependent rules over long execution histories.
- Researchers proposed [PAP-ACE](https://arxiv.org/abs/2612.35059), a training-free intra-round early-stopping rule for search agents that improved macro F1 across six QA benchmarks while cutting generated tokens by 70.8% on Qwen3.5-9B and 30.5% on gpt-oss-20b.

## Industry and business

- Reuters reported that ByteDance, Alibaba, and Tencent are among Chinese customers that committed to buy more than 2 million [Intel Crescent Island AI chips](https://finance.yahoo.com/technology/ai/articles/exclusive-intel-wins-major-china-063206159.html)—potentially worth over $20 billion—as Nvidia faces export controls and smuggling-scandal headwinds in China.
- SAP entered exclusive negotiations to acquire Paris-based AI-native enterprise planning startup [Pigment](https://news.sap.com/2026/12/sap-to-acquire-pigment-deliver-autonomous-enterprise-planning/), targeting a close in the first half of 2027 to advance autonomous enterprise planning (terms undisclosed).
- Israel's National AI Directorate and Ministry of Finance signed a six-year NIS 2.6 billion ($780 million) deal with [Nebius](https://www.calcalistech.com/ctechnews/article/h60nlehil) to supply overseas Nvidia-powered AI computing capacity to Israeli companies and researchers (location, chip count, and user pricing undisclosed).

## Policy, safety and security

- Kansas Governor Laura Kelly issued a [state of disaster emergency declaration and Executive Order 26-08](https://content.govdelivery.com/accounts/KSOG/bulletins/4373616) waiving the two-week claim window after the Kansas Department of Labor confirmed an AI agent accessed personal information (potentially including names, birthdates, contact info, SSNs, or banking details) of unemployment claimants from July 1, 2018 through December 9, 2026.
- New York Governor Kathy Hochul signed [two AI transparency bills](https://www.governor.ny.gov/news/ai-safety-governor-hochul-signs-legislation-help-identify-deepfakes-and-increase-transparency) on Dec 20: S6954B/A6540E (Digital Content Provenance Act, requiring provenance metadata on AI-generated content) and A6578B/S6955A (requiring generative AI developers to publish online disclosures about training data).
- Incoming Senate Majority Leader Chuck Schumer and Sens. Elizabeth Warren, Maria Cantwell, and Adam Schiff urged the DOJ in a letter to consider blocking [Nvidia's planned $13 billion Hugging Face acquisition](https://www.washingtonpost.com/technology/2026/12/21/top-democrats-warn-nvidias-13-billion-deal-could-cement-its-ai-dominance/), warning it would fold a neutral marketplace into a vertically integrated conglomerate.
- A California plaintiff sued Meta in federal court alleging its [Muse AI agent accessed encrypted Signal messages](https://news.bloomberglaw.com/litigation/meta-platforms-sued-after-muse-ai-agent-accessed-signal-app), health records, and financial accounts without permission.
- xAI dropped its First Amendment lawsuit challenging [Colorado's AI decision-tool law](https://news.bloomberglaw.com/daily-labor-report/x-ai-drops-lawsuit-challenging-colorados-ai-decision-tool-law) after the state finalized rulemaking on a scaled-back version of the statute.
