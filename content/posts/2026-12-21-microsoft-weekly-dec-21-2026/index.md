---
title: "Microsoft weekly Dec 21, 2026"
date: "2026-12-21T15:00:00-05:00"
lastmod: "2026-12-21T15:00:00-05:00"
slug: "microsoft-weekly-dec-21-2026"
url: "/2026/12/21/microsoft-weekly-dec-21-2026/"
categories:
  - "Microsoft"
tags:
  - "Microsoft"
  - "AI Disclaimer"
showComments: false
---
Microsoft confirmed that the Windows HTTP.sys flaw dubbed IIS2Bleed is now actively exploited in attacks and CISA added it to KEV. Separately, Microsoft's preliminary post-incident review revealed an internal security scan triggered last weekend's multi-region Azure Storage outage, hours before a West Europe Azure DNS fault disrupted Entra ID and Microsoft 365.

**MSFT:** closed at $452.15 on Dec 18, 2026 (+$12.95 / +2.95% on the day; +2.78% over the past week). [Yahoo Finance](https://finance.yahoo.com/quote/MSFT/history/)

### Top stories

- **Windows HTTP.sys IIS2Bleed flaw actively exploited.** Microsoft confirmed active exploitation of [CVE-2026-145705](https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2026-145705) (Important, CVSS 7.5), an unauthenticated out-of-bounds read in Windows HTTP.sys patched on Dec 8, and [CISA added it to KEV on Dec 16](https://www.cisa.gov/news-events/alerts/2026/12/16/cisa-adds-22-known-exploited-vulnerabilities-catalog). Attackers can leak IIS server memory—including ASP.NET machine keys, database connection strings and credentials—on SharePoint and on-premises Exchange OWA servers ([BleepingComputer](https://www.bleepingcomputer.com/news/microsoft/microsoft-flags-windows-iis2bleed-flaw-as-actively-exploited/)).
- **Azure Storage outage PIR points to internal security scan.** In its preliminary post-incident review for Dec 13–14 ([Azure status](https://azure.status.microsoft/en-us/status/history/?trackingId=YG6T-SK8)), Microsoft said an internal, authorized security scan triggered a latent Host Agent defect across multiple regions. More than 99.9% of data access returned by 11:30 PM Eastern on Dec 13, with remaining storage resources restored by 6:55 AM Eastern on Dec 14 and no data durability loss or malicious activity; Microsoft said future scans will roll out gradually ([GeekWire](https://www.geekwire.com/2026/microsoft-says-its-own-security-scan-set-off-sundays-azure-storage-outage/)).
- **West Europe Azure DNS outage disrupted Entra ID and Azure services.** From 5:55 AM to 11:00 AM Eastern on Dec 14, unhealthy DNS resolver nodes in West Europe caused intermittent DNS timeouts across Azure DNS, Private DNS zones, Front Door, Databricks, Managed Identities, Entra ID and Microsoft Graph before Microsoft isolated the nodes and redirected traffic ([Azure status](https://azure.status.microsoft/en-us/status/history/?trackingId=JR7S-M18)).

### Security

- Microsoft issued a Known Issue Rollback (WI1588583) to fix Windows Hello biometric and PIN sign-in failures triggered by December's KB5135566 update on Intune-managed Windows 11 devices using the `EnableESSwithSupportedPeripherals` Enhanced Sign-in Security policy ([BleepingComputer](https://www.bleepingcomputer.com/news/microsoft/microsoft-fixes-windows-hello-issues-caused-by-december-updates/)).

### Azure and infrastructure

- Azure Local 2611—Microsoft's final Azure Local release of 2026—shipped its December security update (solution version 12.2611.1004.13), bundling OS updates KB5134635 and out-of-band KB5143580 ([Microsoft Learn](https://learn.microsoft.com/en-us/azure/azure-local/whats-new?view=azloc-2611)).

### AI

- OpenAI's GPT-6.3 Astra became broadly available in [Microsoft Foundry](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/gpt-6-3-astra-is-broadly-available-in-microsoft-foundry/4582566) on Dec 15 and rolled out on Dec 17 across [Microsoft Copilot](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-openais-gpt-6-3-astra-in-microsoft-copilot/4583376) (Cowork, Word, Excel, PowerPoint and Copilot Studio).
- Microsoft added Mistral Large 4 (rolling out in Copilot Cowork to Frontier program customers, with EU/EFTA data processing) and expanded Grok to general availability across Copilot, both billed via Copilot Credits ([Microsoft Copilot Blog](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-mistral-large-4-and-more-grok-availability-in-microsoft-copilot/4582112)). Real-time voice model GPT-Live-1.2 also launched in Foundry on Dec 18 ([Foundry Blog](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/gpt-live-1-2-in-microsoft-foundry-smarter-more-steerable-real-time-voice/4583700)).

### Productivity and platforms

- Microsoft Intune maintenance windows for Windows Update reached general availability, letting admins schedule local-time download, install and restart windows for security, Hotpatch, .NET, Defender, driver and feature updates ([Microsoft Intune Blog](https://techcommunity.microsoft.com/blog/microsoftintuneblog/what%E2%80%99s-new-in-microsoft-intune-%E2%80%93-december/4537398)).

### Developer

- [Visual Studio Code 1.151](https://code.visualstudio.com/updates/v1_151) shipped Dec 15 (followed by security update 1.151.1) with GitHub environments GA, remote Automations in preview and experimental Apple container support. GitHub also expanded [on-demand secret scanning to VS Code Chat](https://blog.github.com/changelog/2026-12-15-on-demand-secret-scanning-expands-to-vs-code-chat/), opt-in until Jan 29, 2027.

### Business

- Neural AI, LLC sued Microsoft in the Western District of Texas on Dec 17 (No. 7:26-cv-00483), alleging Azure's use of AMD, NVIDIA and Maia accelerators and GPU-backed Copilot models willfully infringe three patents ([Patent Litigator](https://patentlitigator.com/analysis/neural-ai-v-microsoft-gpu-accelerator-patents-wdtx/)).

### Architect's assessment

Treat IIS2Bleed alongside last week's NemesIIS exploits: patching HTTP.sys is not enough on internet-facing IIS, SharePoint or Exchange servers unless you also rotate ASP.NET machine keys and exposed secrets. Back-to-back Azure Storage and West Europe DNS failures reinforce that platform-wide control-plane and DNS dependencies can bypass regional designs, so verify failover paths for Entra- and DNS-dependent workloads. With GPT-6.3 Astra, Mistral Large 4 and Grok all selectable inside Copilot, set admin model-governance and Copilot Credits guardrails before enabling multi-provider routing.

### Outlook

- Copilot Studio's legacy Defender agent onboarding retires Dec 23; rebuild blocking rules before then.
- Microsoft's Final PIR for the Dec 13–14 Azure Storage outage is due within 14 days.
- Exchange SE zero-day CVE-2026-145693 still has no permanent patch date; keep EM Service or EOMT mitigations active.
