---
title: "Microsoft daily Dec 8, 2026"
date: "2026-12-08T15:00:00-05:00"
lastmod: "2026-12-08T15:00:00-05:00"
slug: "microsoft-daily-dec-8-2026"
url: "/2026/12/08/microsoft-daily-dec-8-2026/"
categories:
  - "Microsoft"
tags:
  - "Microsoft"
  - "AI Disclaimer"
showComments: false
---

CISA added the actively exploited Exchange OWA zero-day CVE-2026-145693 to its KEV catalog, while Microsoft shares rebounded 1.9% after last week's OpenAI-driven slide and Microsoft joined OpenAI, Nvidia and Notion in an "Interoperable Context" pact for AI agents.

### Top stories

- **Exchange OWA zero-day CVE-2026-145693 (CVSS 9.3) added to CISA KEV.** CISA listed the exploited flaw on Monday; there is still no permanent fix, only the emergency mitigation, which does not protect OWA sessions in Internet Explorer or Edge IE mode. Shadowserver counts more than 5,400 exposed Exchange servers still vulnerable to the related CVE-2026-42897 ([The Hacker News](https://thehackernews.com/2026/12/cisa-warns-of-critical-microsoft.html)).

### Security

- **Mitigation tooling updated.** Microsoft's Dec 7 update says the EEMS definition has propagated, so servers using EEMS apply the mitigation automatically, and the EOMT script is now fully updated ([Exchange Team blog](https://techcommunity.microsoft.com/blog/exchange/addressing-the-exchange-server-december-2026-vulnerability-cve-2026-145693/4579588)).

### Azure and infrastructure

- **Post-quantum TLS GA for App Service and Functions.** Compatible TLS 1.3 clients negotiate the hybrid X25519MLKEM768 key exchange automatically as the rollout reaches public Azure (Functions on Container Apps excluded) ([Azure updates](https://azure.microsoft.com/updates?id=582748)).
- **Terraform support for Azure HorizonDB is GA** in the Azure provider ([Azure updates](https://azure.microsoft.com/updates?id=578291)).
- **Teams meeting-join incident TM1578723 resolved.** A Teams client update caused intermittent join failures from Nov 26 until Dec 7, 1:29 PM UTC (8:29 AM ET). Microsoft confirmed the resolution that evening ([M365 Archive](https://m365archive.com/health/TM1578723/)).

### AI

- **Foundry hosted agents on your own AKS, public preview.** Foundry manages and invokes the agents while compute runs on a customer-operated AKS Standard cluster (Kubernetes 1.31+), with each session in a sandboxed pod. The preview supports container images only ([Foundry blog](https://devblogs.microsoft.com/foundry/hosted-agents-on-your-own-aks-public-preview/)).
- **Interoperable Context pact.** Microsoft, OpenAI, Nvidia and Notion committed to adopt and extend standards for sharing agent skills, plugins and instructions, building on MCP, AGENTS.md and Agent Skills ([The Verge](https://www.theverge.com/ai-artificial-intelligence/1051371/nvidia-microsoft-openai-ai-agents-connect)).
- **Azure LLM Speech 11-2026** goes from 50 to 103 languages across 166 locales, rolling out automatically to existing integrations ([Foundry blog](https://devblogs.microsoft.com/foundry/announcing-azure-ai-speech-llm-11-2026/)).

### Productivity and platforms

- **Service Agent in Microsoft 365, Frontier public preview.** It's an autonomous customer-service agent working in Outlook and Teams, with its own identity, memory, skills and tools ([Dynamics 365 blog](https://www.microsoft.com/en-us/dynamics-365/blog/it-professional/2026/12/07/service-agent-microsoft-365/)).
- **Copilot Code (Preview) for Windows Insiders** in the US and Canada lets users build apps from natural language. It requires Microsoft 365 Premium or Pro ([Windows Central](https://www.windowscentral.com/microsoft/windows-11/copilot-code-brings-satya-nadellas-no-code-ai-development-vision-to-windows)).

### Business

- **MSFT +1.9% to $458.57 on Dec 7,** after an 8.69% weekly fall on a WSJ report that OpenAI's annualized revenue stalled near $50bn. Stifel's Brad Reback estimates slower OpenAI growth could cut up to 2 points from Azure's December-quarter growth ([AskTraders](https://www.asktraders.com/analysis/microsoft-shares-rebound-1-9-after-openai-revenue-report/)).
- **Annual shareholder meeting held today** at 8:30 AM PT (11:30 AM ET), virtually ([Microsoft IR](https://www.microsoft.com/en-us/investor/annual-meeting)).

### Architect's assessment

Exchange SE on-premises remains the highest-risk Microsoft asset this week. Verify that EEMS has applied the mitigation, and retire IE-mode OWA access until a real patch ships. Hosted agents on your own AKS give regulated teams managed agent orchestration with data-plane control, at the cost of owning cluster capacity, networking and patching. The Interoperable Context pact and post-quantum TLS defaults both favor designs that keep agent context and crypto policy portable rather than tied to one vendor.

### Outlook

- As of this morning, Microsoft said a permanent Exchange SE fix for CVE-2026-145693 would come later, so December Patch Tuesday (Dec 8) may not include it.
