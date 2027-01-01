---
title: "Microsoft weekly Dec 28, 2026"
date: "2026-12-28T15:00:00-05:00"
lastmod: "2026-12-28T15:00:00-05:00"
slug: "microsoft-weekly-dec-28-2026"
url: "/2026/12/28/microsoft-weekly-dec-28-2026/"
categories:
  - "Microsoft"
tags:
  - "Microsoft"
  - "AI Disclaimer"
showComments: false
---
Microsoft warned of an unpatched Windows SMB signing flaw and published mitigations, while researchers detailed Storm-3429 abusing stolen Ivanti credentials in customers' Entra ID tenants.

**MSFT:** closed at $466.63 on Dec 24, 2026 (+$6.42 / +1.40% on the day; +6.25% over the past week). [Yahoo Finance](https://finance.yahoo.com/quote/MSFT/history/)

### Top stories

- **Unpatched Windows SMB signing flaw.** On Dec 23, Microsoft released advisory [ADV260003](https://msrc.microsoft.com/update-guide/vulnerability/ADV260003) for CVE-2026-126983 (Important, CVSS 7.4), an SMB 3.1.1 AES-GMAC signing nonce-reuse flaw that lets an on-path attacker forge signed requests to read, modify or delete files without a server account. It affects Windows 11 23H2–26H2 and Windows Server 2022 and 2025; Microsoft says it is publicly disclosed but not exploited and recommends SMB encryption, removing AES-GMAC from the signing order, or disabling SMB Multichannel until a fix ships ([BleepingComputer](https://www.bleepingcomputer.com/news/security/microsoft-shares-mitigations-for-unpatched-windows-smb-flaw/)).
- **Storm-3429 abused Ivanti integration credentials.** Using client secrets from a compromised Ivanti ITSM credential store, attackers signed in as customers' Ivanti app registrations from Dec 18, enumerated tenants via Microsoft Graph, added credentials to other apps, searched mailboxes, and sometimes retrieved storage account keys and AKS credentials ([Microsoft Security Blog](https://www.microsoft.com/en-us/security/blog/2026/12/22/storm-3429-aofs-targets-ivanti-integration-credentials-microsoft-graph-reconnaissance-mailbox-access/)). The apps live in customers' tenants, so organizations must investigate and rotate them.
- **Xbox Network outage.** Xbox sign-in failed on consoles, PC and mobile from about 5:30 AM Eastern on Dec 22; Xbox CTO Scott Van Vliet said cloud servers running Xbox services "fell out of sync with each other," and services were restored by about 12:00 PM Eastern ([BetaNews](https://betanews.com/article/major-xbox-outage-affects-most-games/), [TrueAchievements](https://www.trueachievements.com/news/xbox-cto-explains-seven-hour-network-outage)).

### Security

- On Dec 23, Microsoft revised the advisory for exploited NemesIIS flaw CVE-2026-142748 (Critical, CVSS 9.8), saying December security updates were not offered to Hyper-V systems until it corrected the update offering metadata ([MSRC](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748)).

### Azure and infrastructure

- Azure SRE Agent added Anthropic inference in the EU data zone (10% above standard token rates) and OpenAI Direct, which runs GPT models on OpenAI-operated infrastructure; Azure OpenAI remains where GPT inference must stay in Azure ([Apps on Azure blog](https://techcommunity.microsoft.com/blog/appsonazureblog/azure-sre-agent-expands-inference-options-with-anthropic-eu-data/4584936)).

### AI

- OpenAI's GPT-Ada arrived in [Microsoft Foundry](https://azure.microsoft.com/en-us/blog/gpt-ada-joins-6-3-astra-in-microsoft-foundry-frontier-intelligence-for-the-worlds-hardest-problems-from-the-cloud-customers-trust/) on Dec 21 in private preview, with Global Standard and US or EU Data Zone deployments.
- Claude Opus 5.6 and Claude Sonnet 5.6 became generally available in [Microsoft Foundry](https://techcommunity.microsoft.com/blog/microsoft-foundry-blog/claude-opus-5-6-and-claude-sonnet-5-6-now-available-in-microsoft/4583401) and [GitHub Copilot](https://blog.github.com/changelog/2026-12-21-claude-opus-5-6-and-claude-sonnet-5-6-in-github-copilot/) on Dec 21 and began rolling out to Microsoft Copilot ([Neowin](https://www.neowin.net/news/claude-opus-56-and-sonnet-56-are-now-available-in-microsoft-copilot/)). In GitHub Copilot, Opus 5.6 is off by default without zero data retention.

### Productivity and platforms

- Microsoft rolled out an updated fix for repeated Office sign-in prompts (MO1588495) in Microsoft 365 apps and Office 2024 on Windows, caused by Office, OneDrive, Teams and Edge overwriting each other's sign-in data ([Microsoft Support](https://support.microsoft.com/en-us/support/known-issues/users-may-be-prompted-to-sign-in-each-time-microsoft-office-apps-are-restarted)).
- Purview DLP for Copilot Cowork and AI-powered SharePoint workflows joined the Microsoft 365 roadmap, both planned for GA in January 2027 ([roadmap 583635](https://www.microsoft.com/microsoft-365/roadmap?id=583635), [roadmap 583886](https://www.microsoft.com/microsoft-365/roadmap?id=583886)).

### Business

- Italy's competition authority (AGCM) opened an investigation on Dec 21 into Microsoft Ireland Operations over Xbox Game Pass caps on Xbox Cloud Gaming hours ([AGCM](https://en.agcm.it/en/media/press-releases/2026/12/PS13224-PS13238)).

### Architect's assessment

The SMB flaw shows enforced signing isn't a guarantee: on AES-GMAC sessions an on-path attacker can forge traffic, so segment TCP 445 and prefer SMB encryption, the only supported mitigation on RDMA systems. Storm-3429 shows third-party SaaS integrations hold app-only credentials that bypass MFA, so inventory vendor app registrations and alert on new service principal credentials. With GPT-Ada and Claude 5.6 added, review data-retention opt-ins and regional processing choices before broad enablement.

### Outlook

- Watch for Microsoft's fix for SMB CVE-2026-126983; keep mitigations until it ships.
- Exchange SE zero-day CVE-2026-145693 still lacks a permanent fix; keep EM Service or EOMT mitigation active.
- Azure DevOps Global PATs stop working Jan 27, 2027; move to organization-scoped PATs or Entra authentication.
