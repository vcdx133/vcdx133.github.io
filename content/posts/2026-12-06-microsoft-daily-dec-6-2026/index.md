---
title: "Microsoft daily Dec 6, 2026"
date: "2026-12-06T11:00:00-05:00"
lastmod: "2026-12-06T11:00:00-05:00"
slug: "microsoft-daily-dec-6-2026"
url: "/2026/12/06/microsoft-daily-dec-6-2026/"
categories:
  - "Microsoft"
tags:
  - "Microsoft"
  - "automated research digest"
showComments: false
---

Microsoft disclosed an already-exploited Critical Azure API Management vulnerability on December 3, and CISA added it to the Known Exploited Vulnerabilities catalog the next day with a December 7 federal deadline. Huntress also reported an ongoing Entra ID device-code phishing campaign that registered rogue devices in 305 organizations.

### Top stories

1. **CVE-2026-139934** (CVSS 9.8) in Azure API Management Classic is exploited; the platform was fixed November 19, but exposed secrets still need rotation. [MSRC advisory](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139934) · [CISA KEV alert](https://www.cisa.gov/news-events/alerts/2026/12/04/cisa-adds-three-known-exploited-vulnerabilities-catalog)
2. **Huntress found 468 rogue Entra device registrations** in November across 326 identities in 305 organizations. [Huntress](https://www.huntress.com/blog/device-code-phishing-m365-registrations)
3. **December 2026 Early Security Updates** also cover already-mitigated Critical issues in Azure Center for SAP Solutions (CVSS 10.0) and Microsoft Copilot (CVSS 9.6). [Release notes](https://msrc.microsoft.com/update-guide/releaseNote/Dec-2026)

### Security

CVE-2026-139934 is an unauthenticated incorrect-authorization flaw that can allow administrative operations, including secrets management, on Azure API Management Classic Developer, Basic, Standard, and Premium tiers; v2 and Consumption are not affected. Exposed instances should follow Service Health notice MZK9-GH0, rotate APIM credentials and referenced Key Vault secrets, and investigate unexpected activity. CISA added the CVE to KEV on December 4, with a December 7 due date for federal civilian agencies. [MSRC advisory](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139934) · [CISA alert](https://www.cisa.gov/news-events/alerts/2026/12/04/cisa-adds-three-known-exploited-vulnerabilities-catalog) · [Rotation guide](https://techcommunity.microsoft.com/blog/integrationsonazureblog/rotating-credentials-in-azure-api-management/4575478)

The same early updates include already-mitigated Critical issues CVE-2026-133300 (Azure Center for SAP Solutions remote code execution, 10.0) and CVE-2026-118743 (Copilot elevation of privilege, 9.6, Exploitation More Likely), plus Azure Portal CVE-2026-69515 (CVSS 6.8). [CVE-2026-133300](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133300) · [CVE-2026-118743](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-118743) · [CVE-2026-69515](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-69515)

Cato AI Labs on December 3 published ReLeak, three already-patched zero-click Copilot exfiltration chains (CVE-2026-124115, CVE-2026-124132, and CVE-2026-78501), and says it is not aware of any customers affected. [Cato research](https://www.catonetworks.com/blog/releak-three-zero-click-data-exfiltration-chains-in-microsoft-365-copilot/)

Huntress said attackers phished device-code sign-ins and registered Entra-joined Windows devices named `MH-` plus 16 uppercase hex characters, reporting build 10.0.19041.928. Those primary refresh tokens can survive a password reset, so the rogue device must be deleted, sessions revoked, and credentials reset. [Huntress](https://www.huntress.com/blog/device-code-phishing-m365-registrations) · [The Register](https://www.theregister.com/security/2026/12/04/microsoft-365-phishers-make-themselves-at-home-in-hundreds-of-corporate-networks/5314595)

### Azure and infrastructure

On December 3, Azure Application Gateway gained generally available controls to hide gateway-identifying Server headers, and managed OpenTelemetry collection entered public preview in Azure Monitor pipeline. [Application Gateway update](https://azure.microsoft.com/updates?id=582734) · [Azure Monitor update](https://azure.microsoft.com/updates?id=582683)

### AI and Copilot

MAI-Transcribe-2.5 entered public preview on December 3 at $0.10 per hour of audio, covering 65 languages and transcribing an hour of audio in under six seconds. [Microsoft Tech Community](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/mai-transcribe-2-5-1-on-multilingual-accuracy-and-speed-at-0-10-per-hour-of-audi/4578746)

Weekly usage limits, effective December 1, now apply to Copilot Cowork (preview) and Code (coming soon) for Microsoft 365 Premium and Pro subscribers in the United States and Canada. Optional Copilot Credits are United States only. [Microsoft Support](https://support.microsoft.com/en-us/microsoft-365-copilot/understand-copilot-credits-microsoft-365)

### Productivity and platforms

Microsoft attributed intermittent Teams meeting-join failures on desktop and in the browser to a recent client update, tracked as TM1578723, and expects a fix by 10:00 PM Eastern on December 8. [The Register](https://www.theregister.com/saas/2026/12/04/microsoft-updates-teams-with-unexpected-meeting-avoidance-feature/5314612)

### Developer

TypeScript 7.1 reached release candidate on December 4, with a stable release expected in the following two weeks. [TypeScript blog](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1-rc/)

### Business

On December 3, Activision said Methodical Games, a Raleigh, North Carolina studio, will lead development of the next Halo game. No purchase price or release date was disclosed. [Activision](https://blog.activision.com/activision/2026/methodical-games-joins-activision-to-lead-development-of-the-next-halo)

### Architect's take

Treat CVE-2026-139934 as incident response, not a finished platform patch: the November 19 fix does not invalidate previously exposed secrets, so Classic APIM estates should rotate credentials and review logs ahead of CISA's December 7 deadline. The Huntress campaign shows Entra persistence now lives in device registrations and primary refresh tokens, so a password reset that leaves the rogue device in place is not enough. ReLeak's already-patched chains are a reminder that prompt injection can still turn Copilot into an exfiltration path, so treat it as a privileged identity after the CVEs close.

### Outlook

- Rotate APIM Classic secrets before CISA's December 7 federal due date, and hunt Entra logs for `MH-` device names and Windows build 10.0.19041.928.
- Watch for the Teams TM1578723 fix around 10:00 PM Eastern on December 8, and for unpublished December 8 Patch Tuesday updates.
- Plan a TypeScript 7.1 stable evaluation in the next two weeks.
