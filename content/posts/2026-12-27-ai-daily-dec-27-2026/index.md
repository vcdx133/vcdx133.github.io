---
title: "AI daily Dec 27, 2026"
date: "2026-12-27T11:00:00-05:00"
lastmod: "2026-12-27T11:00:00-05:00"
slug: "ai-daily-dec-27-2026"
url: "/2026/12/27/ai-daily-dec-27-2026/"
categories:
  - "AI/SI"
tags:
  - "AI"
  - "AI Disclaimer"
showComments: false
---

## Top stories

- **North Korean hackers reportedly used U.S. AI chatbots across a $400M crypto-theft operation:** The Wall Street Journal reviewed data from servers tied to the operation the FBI calls "FaceStealer," which reportedly hit more than 1,400 victims and, per the FBI, stole more than $400 million in crypto, with Google Gemini, Anthropic Claude, OpenAI ChatGPT and xAI Grok used at "nearly every stage" alongside classic social engineering ([TechCrunch](https://techcrunch.com/2026/12/26/north-korean-crypto-hacks-are-reportedly-powered-by-ai-and-social-engineering/)).
- **Singapore links its recent data breaches to AI attack frameworks such as Artex:** In a joint statement on December 26, the Singapore Police Force and the Cyber Security Agency said overseas suspects used AI tools including the agentic offensive framework Artex, and that police have identified individuals who may be linked to some of the attacks ([The Straits Times](https://www.straitstimes.com/singapore/recent-data-breaches-involved-use-of-ai-agentic-offensive-frameworks-such-as-artex-police-csa)).
- **SK hynix starts HBM4E mass production early:** SK hynix said on December 26 that it has completed development of its 8-high 32GB HBM4E memory for AI and started mass production ahead of schedule to supply production-grade units to multiple global customers for qualification, citing speeds above 16Gbps per pin and more than 20% better power efficiency ([SK hynix Newsroom](https://news.skhynix.com/en/mass-production-hbm4e/)).
- **Claude 5.6 structured outputs no longer guarantee schema-valid JSON:** Anthropic's Structured Outputs v2, shipped with Claude Opus 5.6 and Sonnet 5.6 on December 21, is described in Anthropic's changelog as "a breaking change" in which the API no longer guarantees a response matches the developer's schema; failures return a new `schema_enforcement_failed` stop reason, still return HTTP 200, can be empty or truncated, and are billed ([Let's Data Science](https://letsdatascience.com/blog/claude-5-6-no-longer-promises-valid-json-failed-calls-billed)).
- **Amazon is in talks to let Meta and OpenAI agents shop its store:** The Financial Times reported that Amazon, which blocks both companies' agents today, is negotiating with Meta and OpenAI about connecting their AI agents to its store, four days after it opened its store to outside agent Instinct; the talks are moving slowly over data sharing and fees, and no deal has been announced ([The Next Web](https://thenextweb.com/news/amazon-ai-agents-talks-meta-openai-shopping-ft)).

## Agentic AI

- Spain's BBVA will bar customers from giving outside AI agents their bank passwords from February 24, 2027, and says it will not be responsible for the decisions, actions or errors of those agents ([The Next Web](https://thenextweb.com/news/bbva-ai-agents-bank-passwords-contract-clause)).

## Models and LLMs

- Japan's National Institute of Informatics released LLM-jp-4.2 8B (llm-jp-4.2-8b-thinking), an Apache 2.0 reasoning model whose overall score rose from 55.5 to 67.1 through post-training changes alone ([XenoSpectrum](https://xenospectrum.com/en/llm-jp-4-2-8b-benchmark/)).

## Research

- "Same Trace, Opposite Outcomes" shows that fine-tuning Qwen3.5-9B on 47 selected trajectories raised correct first submissions from 2 to 15, and proposes counterfactual tool responses to audit successful agent runs ([arXiv](https://arxiv.org/abs/2612.40487)).
- Titrate (ICLR 2027) lets evaluators choose a score tolerance and run fewer tasks when benchmarking LLM agents on suites such as SWE-bench Verified ([arXiv](https://arxiv.org/abs/2612.40453)).
- TraceCraft is a modular framework for synthesizing and verifying multi-turn tool-using agent trajectories in executable environments ([arXiv](https://arxiv.org/abs/2612.40269)).
- ArcPort maintains activation-based safety monitors across model updates using only logged prompts and scores, evaluated on 39 updates of eight models ([arXiv](https://arxiv.org/abs/2612.40172)).

## Industry and business

- Sarvam AI plans to invest $1 million for a 16.6% stake in Singapore-based Kaze.AI as it pushes into smart glasses, according to people familiar with the deal ([Dealroom News](https://dealroom.co/news/184972-sarvam-plans-1m-bet-on-kaze-ai-to-push-into-smart-glasses/)).

## Policy, safety and security

- PaperCut says confidential briefings from security intelligence groups and Anthropic's security research lab warned of complex AI-generated multi-step attacks against PaperCut NG/MF, with a security release due December 28 at 6:00 PM Eastern ([PaperCut](https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/)).
- SOCRadar found exposed attacker servers showing AI agents, mostly running ARTEX, attacked or probed 51 U.S. government organizations and broke into defense suppliers ([CyberScoop](https://cyberscoop.com/exposed-servers-artex-ai-agents-target-us-government-defense-suppliers/)).
- India's IT ministry released a draft AI consultation paper on December 24 that spreads accountability across the AI lifecycle and asks who bears the loss when an agent exceeds its authority; comments are due January 31, 2027 ([Business Standard](https://www.business-standard.com/industry/news/meity-proposes-ai-framework-to-extend-accountability-across-lifecycle-126122401360_1.html), [Tech Times](https://www.techtimes.com/articles/332985/20261225/ai-agent-liability-india-opens-consultation-who-pays-when-agents-exceed-user-authority.htm)).
