---
title: "Microsoft weekly Dec 14, 2026"
date: "2026-12-14T15:00:00-05:00"
lastmod: "2026-12-14T15:00:00-05:00"
slug: "microsoft-weekly-dec-14-2026"
url: "/2026/12/14/microsoft-weekly-dec-14-2026/"
categories:
  - "Microsoft"
tags:
  - "Microsoft"
  - "AI Disclaimer"
showComments: false
---
An 11-hour Azure Storage failure across multiple regions ended late Sunday, disrupting IndiGo's flight operations and MongoDB, Snowflake and Elastic deployments. CISA also put two actively exploited ASP.NET and IIS flaws on its KEV list, and Exchange Server's exploited OWA zero-day still has no permanent fix.

**MSFT:** closed at $439.91 on Dec 11, 2026 (−$1.69 / −0.38% on the day; −2.24% over the past week). [Yahoo Finance](https://finance.yahoo.com/quote/MSFT/history/)

### Top stories

- **Azure Storage outage, Dec 13–14.** From 12:20 PM to 11:30 PM Eastern on Sunday, Azure Storage clusters in multiple regions failed when the RDAgent host agent crashed, with memory corruption suspected and no cyberattack evidence found. The root-cause change is still under investigation ([Azure status](https://azure.status.microsoft/en-us/status/history/?trackingId=YG6T-SK8)). More than a dozen services were affected, and about 12% of IndiGo's scheduled flights were cancelled Monday ([Computerworld](https://www.computerworld.com/article/4260343/azure-outage-hits-mongodb-snowflake-and-others-as-cloud-redundancy-falls-short-2.html)).
- **NemesIIS and an IIS bypass, both exploited.** [CVE-2026-142748](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2026-142748) is a critical .NET Framework RCE (CVSS 9.8) that needs no authentication, and CISA added it to KEV on Dec 9. [CVE-2026-105519](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2026-105519) is a critical IIS RCE (CVSS 8.1) added Dec 10, fixed by out-of-band Windows updates. Microsoft says attackers are using the ARTEX AI framework, and attackers who obtain security keys could regain access even after patching ([CISA](https://www.cisa.gov/news-events/alerts/2026/12/10/critical-vulnerability-impacting-aspnet-and-net-framework-requires-immediate-patching), [Microsoft Security Blog](https://www.microsoft.com/en-us/security/blog/2026/12/11/beyond-patching-protecting-your-business-against-ai-enabled-attacks-like-artex/)).
- **Exchange SE zero-day CVE-2026-145693 (CVSS 9.3, exploited) is still mitigation-only.** The Dec 8 Exchange SE updates (RTM and CU1) do not fix it, and the permanent fix is "coming in a future Exchange SE update." Keep the EM Service or EOMT mitigation on ([Exchange Team](https://techcommunity.microsoft.com/blog/exchange/released-december-2026-exchange-server-security-updates/4579442)).

### Security

- December Patch Tuesday fixed a record 1,541 flaws, including exploited Azure API Management bug CVE-2026-139934 (CVSS 9.8). Microsoft fixed it Nov 19 but warns that credentials already exposed must be rotated. Two publicly disclosed flaws, in Windows Narrator and Entra Connect, were also fixed ([BleepingComputer](https://www.bleepingcomputer.com/news/microsoft/microsoft-december-2026-patch-tuesday-fixes-1-541-flaws-four-zero-days/)).
- Windows 11 KB5143899 (Dec 11, out-of-band) fixes Bluetooth hands-free calling broken by December's KB5135566, with an Autodesk Desktop Connector known issue ([Microsoft Support](https://support.microsoft.com/en-us/servicing/os/windows-11/2026/12/kb5143899-windows-11-24h2-25h2-26h2-update)).

### Azure and infrastructure

- Foundry Local, confidential VMs and GitHub Enterprise Local are generally available on Azure Local, with disconnected-operations transition and Blob Storage in preview ([InfoQ](https://www.infoq.com/news/2026/12/azure-local-sovereign-ignite/)).

### AI

- Copilot Studio's old Defender agent onboarding retires Dec 23, and blocking rules do not carry over, so agents without new rules drop to audit mode ([Computerworld](https://www.computerworld.com/article/4259987/microsoft-gives-copilot-studio-customers-until-december-23-to-preserve-real-time-ai-agent-protections.html)). Copilot Studio also made agent memory GA and added MCP apps in preview ([Copilot Blog](https://www.microsoft.com/en-us/copilot/blog/copilot-studio/new-and-improved-mcp-apps-msagent-cli-and-other-powerful-agent-capabilities-in-microsoft-copilot-studio/)).
- Microsoft, OpenAI, Nvidia and Notion backed portable agent context built on MCP, AGENTS.md and Agent Skills ([The Verge](https://www.theverge.com/ai-artificial-intelligence/1051371/nvidia-microsoft-openai-ai-agents-connect)). Foundry hosted agents can now run on your own AKS cluster in preview ([Foundry blog](https://devblogs.microsoft.com/foundry/hosted-agents-on-your-own-aks-public-preview/)).

### Productivity and platforms

- Entra resource policy (preview) can block risky identity changes, such as deleting an active Conditional Access policy ([Help Net Security](https://www.helpnetsecurity.com/2026/12/11/microsoft-entra-resource-policy/)).

### Developer

- GPT-6.3 Astra is GA in GitHub Copilot for Pro+, Max, Business and Enterprise ([GitHub Changelog](https://blog.github.com/changelog/2026-12-11-gpt-6-3-astra-in-github-copilot/)).

### Business

- Starting March 1, 2027, volume-tier discounts on on-premises software end under EA, MPSA, Select Plus and Open Value, with one starting price for all sizes ([Microsoft Licensing](https://www.microsoft.com/en-us/licensing/news/microsoft-on-premises-software-pricing-consistency-update)).
- The EU designated Azure a Digital Markets Act gatekeeper on Dec 8, with six months to comply ([Reuters via Investing.com](https://www.investing.com/news/stock-market-news/amazon-microsoft-ordered-to-comply-witheus-big-tech-gatekeeper-rules-5072750)).
- Shareholders elected all 11 directors and rejected all four shareholder proposals on Dec 8 ([SEC 8-K](https://www.sec.gov/Archives/edgar/data/789019/000119312526492053/d189247d8k.htm)).

### Architect's assessment

The Azure outage shows that multi-region redundancy does not protect against a fault in shared host software, so test failover for storage-dependent workloads and know your recovery order. Treat the IIS and .NET exploits as incidents rather than routine patching: patch, restart, then rotate machine keys and secrets. Keep Exchange SE mitigated until the fix ships. Plan for the March 1 pricing change before any on-premises renewal.

### Outlook

- Azure's preliminary post-incident review is due within 72 hours.
- Copilot Studio blocking rules must be rebuilt by Dec 23.
- The Exchange SE permanent fix has no date yet.
