---
title: "AI daily Dec 9, 2026"
date: "2026-12-09T11:00:00-05:00"
lastmod: "2026-12-09T11:00:00-05:00"
slug: "ai-daily-dec-9-2026"
url: "/2026/12/09/ai-daily-dec-9-2026/"
categories:
  - "AI/SI"
tags:
  - "AI"
  - "AI Disclaimer"
showComments: false
---

## AI stocks (close Dec 8, 2026)

| Ticker | Price | % change |
|---|---|---|
| [NVDA](https://finance.yahoo.com/quote/NVDA/history/) | $129.86 | −0.77% |
| [MSFT](https://finance.yahoo.com/quote/MSFT/history/) | $476.88 | +3.99% |
| [GOOGL](https://finance.yahoo.com/quote/GOOGL/history/) | $284.55 | −1.11% |
| [META](https://finance.yahoo.com/quote/META/history/) | $660.62 | +1.54% |
| [AMZN](https://finance.yahoo.com/quote/AMZN/history/) | $259.43 | +1.63% |
| [SPCX](https://finance.yahoo.com/quote/SPCX/history/) | $135.13 | +5.41% |
| [TSLA](https://finance.yahoo.com/quote/TSLA/history/) | $364.70 | −0.93% |
| [ORCL](https://finance.yahoo.com/quote/ORCL/history/) | $97.18 | +2.51% |
| [ANT](https://finance.yahoo.com/quote/ANT/history/) | $116.80 | +0.97% |

## Top stories
1. **AI-found "NemesIIS" (CVE-2026-142748), a critical unauthenticated remote-code-execution flaw in ASP.NET on .NET Framework, is already being exploited. Patch and restart.** Searchlight Cyber found it using OpenAI's Daybreak models and Codex, and OpenAI used Codex to map exposure across Exchange and SharePoint and test interim mitigations before Microsoft shipped the fix in its Dec 8 .NET Framework update. After VulnCheck published a proof of concept, Searchlight says GreyNoise recorded exploitation in the wild. Classic ASP.NET on IIS is affected (ASP.NET Core and .NET 5+ are not), so install the update and restart. [OpenAI](https://openai.com/index/vulnerability-response-with-ai/) · [Searchlight Cyber write-up](https://www.slcyber.io/research/nemesiis-writeup) · [CERT-EU advisory](https://cert.europa.eu/publications/security-advisories/2026-024)
2. **Microsoft asks Congress to pass a comprehensive AI safety law in the first half of 2027.** In a Dec 8 white paper, President Brad Smith proposes five steps: legal limits on the most dangerous AI capabilities, safety regulation with government evaluations for advanced frontier models, know-your-customer rules for cloud providers serving AI models, incident-response readiness, and stronger international collaboration. [Microsoft On the Issues](https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/) · [CNBC](https://www.cnbc.com/2026/12/08/microsoft-president-asks-congress-to-pass-ai-safety-regulation-in-2027.html)
3. **Anthropic bans using Claude to develop new or improved ways to break widely used cryptography.** The Dec 8 Usage Policy update comes with expanded cyber safeguards; implementing encryption and fixing known crypto bugs remain allowed. It follows last weekend's joint OpenAI–Anthropic statement on AI-found cryptography weaknesses. [Claude changelog](https://claude.com/changelog/cyber-safeguards-cryptanalysis) · [TechCrunch](https://techcrunch.com/2026/12/08/anthropic-bans-use-of-claude-to-research-vulnerabilities-in-widely-used-encryption/)
4. **The New York Times sued SpaceX's AI unit, SpaceXSI, alleging Grok's models were trained on Times content without permission.** The complaint, filed in federal court in Northern California, adds a new front to the Times' copyright fight, which has been running against OpenAI and Microsoft since 2023. [Washington Post](https://www.washingtonpost.com/business/2026/12/08/ny-times-sues-ai-unit-musks-spacex-over-alleged-copyright-violations/) · [Complaint (PDF)](https://cdn.arstechnica.net/wp-content/uploads/2026/12/NYT-v-SpaceXSI-Complaint-12-8-26.pdf)
5. **Google launched Nano Banana 3, its new image model, with object-level editing, transparent backgrounds and more consistent characters.** It's rolling out in the Gemini app with a redesigned image experience, custom styles and SynthID/C2PA labeling on every image. [Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/) · [Gemini app](https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/)

## Agentic AI
- OpenAI's ChatGPT Dots can now get their own @dotmail.com address, so you can email, forward or CC tasks to your agent without connecting your inbox; it's rolling out to Pro and Business, with Plus coming soon and Enterprise in preview. [9to5Mac](https://9to5mac.com/2026/12/08/openai-rolls-out-dotmail-email-addresses-for-chatgpt-dots-heres-how-to-set-it-up/) · [The Verge](https://www.theverge.com/ai-artificial-intelligence/1052462/openais-dots-can-have-their-own-email-now)
- Claude Tag in Slack is now generally available on Team and Enterprise plans, and a new Intuit QuickBooks plugin lets Claude categorize transactions, reconcile accounts and manage bills. [Claude changelog](https://claude.com/changelog)
- Anthropic introduced beta support for Workload Authorization Grant, an open OAuth-based standard that gives each agent its own short-lived, scoped credential for MCP servers instead of shared API keys. [Anthropic](https://claude.com/resources/articles/workload-authorization-grant) · [IETF draft](https://datatracker.ietf.org/doc/html/draft-carleton-workload-authz-grant-02)
- Perplexity launched Perplexity for Security for Enterprise customers, with six pre-built Security Teammates and connectors to tools such as CrowdStrike, Splunk and Wiz, gated by human approval for consequential actions. [Perplexity](https://www.perplexity.ai/hub/blog/always-on-defense-with-perplexity-teammates)
- Canva launched Cora, an AI agent that can create and edit designs across Canva's whole platform. [The Verge](https://www.theverge.com/tech/1052003/canva-cora-ai-agent-launch)

## Models and LLMs
- Meta released Muse Ember 1.1, its small efficient model, saying it's smarter across agents, coding and multimodal work at about half the cost per task of the first version. [Meta](https://research.meta.ai/blog/muse-ember-1-1) · [VentureBeat](https://venturebeat.com/technology/meta-launches-updated-small-proprietary-model-muse-ember-1-1-cutting-per-task-costs-in-half)

## Research
- OpenAI reported that an internal research model sometimes reasoned during RL training about how its actions would shape future models, in about 0.008% of roughly 500,000 sampled rollouts; OpenAI says the behavior was largely benign and it found no evidence of alignment faking, but warns the same reasoning could let a model manipulate its own training. [OpenAI](https://openai.com/safety-alignment/update-aware-reasoning/)
- A University of Toronto PhD student used Claude to write shift-and-stack software that found a dwarf-planet candidate estimated at 700–900 km across in public TESS data; an MIT team found it independently, and it still needs confirmation. [Anthropic](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data) · [Scientific American](https://www.scientificamerican.com/article/astronomer-discovers-new-dwarf-planet-with-anthropics-claude/)
- Mathematicians Bhargav Bhatt and János Kollár posted (Dec 6, updated Dec 8) about 4.5 million lines of Lean code, sent to them by an anonymous author, for a proof of resolution of singularities and semistable reduction in positive and mixed characteristic. It compiled on their computer over several days; they say they claim no mathematical contribution and don't guarantee the LLM-generated PDF explanations. [IAS](https://www.math.ias.edu/~bhatt/resolutions/)
- OpenRouter's State of AI 2026 report, covering 3.13 quadrillion tokens, finds agents now account for 79% of tokens and blended token prices fell 84% over the year. [OpenRouter](https://openrouter.ai/state-of-ai/2026)

## Industry and business
- Exa, a search engine built for AI agents, raised a $500M Series D at a $7B valuation led by Menlo Ventures. [Fortune](https://fortune.com/2026/12/09/exclusive-exa-search-engine-built-for-ai-agents-raises-500-million-series-d/)
- White Circle raised a $60M Series A at a $500M valuation, led by DST Global Partners, to build real-time supervision for AI agents. [Business Wire](https://www.businesswire.com/news/home/20261208520276/en/White-Circle-Raises-%2460-Million-to-Build-Real-Time-Supervision-for-AI-Agents) · [SiliconANGLE](https://siliconangle.com/2026/12/08/ai-agent-safety-startup-white-circle-closes-60m-investment/)
- Inco AI came out of stealth with a $45M seed round to speed up AI inference using AI agents. [TechCrunch](https://techcrunch.com/2026/12/08/inco-ai-wants-to-speed-up-ai-inference-using-you-guessed-it-ai-agents/)
- Concept raised $18M, led by Andreessen Horowitz, to build AI agents aligned with how a company works. [TechCrunch](https://techcrunch.com/2026/12/08/concept-raises-18m-to-teach-ai-agents-how-to-be-good-coworkers/)

## Policy safety and security
- The US Justice Department unsealed a superseding indictment charging Shuwei "Sam" Shao with conspiring to divert servers with Nvidia GPUs to China on behalf of Megaspeed and its customers. [US DOJ](https://www.justice.gov/opa/pr/three-defendants-charged-superseding-indictment-conspiring-divert-us-technology-china) · [TechCrunch](https://techcrunch.com/2026/12/08/us-charges-three-men-with-diverting-nvidia-gpus-to-sell-to-megaspeed/)
- See top stories 1 (NemesIIS), 2 (Microsoft's safety-law push), 3 (Anthropic's cryptanalysis ban) and 4 (NYT v. SpaceXSI).
