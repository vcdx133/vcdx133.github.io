---
title: "VCF weekly Dec 16, 2026"
date: "2026-12-16T13:00:00-05:00"
lastmod: "2026-12-16T13:00:00-05:00"
slug: "vcf-weekly-dec-16-2026"
url: "/2026/12/16/vcf-weekly-dec-16-2026/"
categories:
  - "VMware"
  - "VCDX"
tags:
  - "VCF"
  - "AI Disclaimer"
showComments: false
---

CISA added the vCenter authentication bypass CVE-2026-123903 to its Known Exploited Vulnerabilities catalog on December 15, after Hive Pro described an AI-assisted attacker taking over an unpatched vCenter's SSO directory in under a second. Broadcom's VMware-led infrastructure software segment grew 28% to $8.9 billion in fiscal Q4.

**AVGO (Broadcom):** closed at $349.95 on Dec 15, 2026 (+$1.83 / +0.53% on the day; +12.15% over the past week). [Yahoo Finance](https://finance.yahoo.com/quote/AVGO/history/)

### Top stories

1. **vCenter CVE-2026-123903 is exploited (CVSS 9.8, VMSA-2026-0011):** CISA added it to KEV on December 15 and gave federal agencies until Friday, December 18. Hive Pro says an AI-assisted actor used a public proof of concept on November 29 against an internet-facing, unpatched vCenter 8.0.0 in Japan, created a rogue "Service Monitor" administrator, dumped the SSO directory and took the SAML token-signing key. Fixed builds are vCenter 9.1.2, 9.0.2.0300 and 8.0 U3m (VCF 5.2.5 on 5.x), with no workaround; the 9.1.1.0200 and 9.0.2.0200 builds from VMSA-2026-0009 do not fix it. [CISA](https://www.cisa.gov/news-events/alerts/2026/12/15/cisa-adds-two-known-exploited-vulnerabilities-catalog) · [The Register](https://www.theregister.com/security/2026/12/15/critical-vmware-vcenter-auth-bypass-bug-exploited-to-hijack-sso-directory-and-steal-secrets/5316858) · [Hive Pro](https://www.hivepro.com/threat-advisory/ai-driven-actor-hijacks-vcenter-sso-via-cve-2026-123903) · [Community tracker](https://stephanmctighe.com/news/)
2. **Broadcom Q4 FY2026 (December 9):** Infrastructure software revenue was $8,908 million, up 28% year over year, and $31.6 billion for the fiscal year, up 17%. Broadcom guided Q1 FY2027 infrastructure software to about $8.6 billion, up 27%. Hock Tan pitched VCF for private AI but called on-premises AI "still early stage." [Broadcom IR](https://investors.broadcom.com/news-releases/news-release-details/broadcom-inc-announces-fourth-quarter-and-fiscal-year-2026) · [Channel Dive](https://www.channeldive.com/news/broadcom-leans-on-vmware-to-pull-ai-workloads-on-premises/877017/) · [Call transcript](https://finance.yahoo.com/quote/AVGO/earnings/AVGO-Q4-2026-earnings_call-742996.html)

### Security

No new VMSA was published this week. ESX 9.0 still shows CVE-2026-123914 and CVE-2026-123915 as Patch Pending, and VMSA-2026-0010 is still workaround-only. [Community tracker](https://stephanmctighe.com/news/)

For the NemesIIS worm (CVE-2026-142748, Windows IIS), Broadcom published Avi WAF rules (KB 467071) and vDefend IDPS signatures as virtual patches. It says Avi and vDefend are not affected and Microsoft's update is the real fix. [VMware Security Blog](https://blogs.vmware.com/security/2026/12/deconstructing-nemesiis-cve-2026-142748-how-the-exploit-works-and-how-to-stop-it-with-avi-waf-and-vdefend.html)

HashiCorp has fully restored HCP Terraform after an intrusion. Auto-apply is off on all runs and workspaces until customers turn it back on, and for Standard and Premium tier customers, audit logs back to November 26 are kept until December 28. [HashiCorp status](https://status.hashicorp.com/incidents/01M9W3KK98B4ENHPNQQ8FFCM7A)

### Releases and operations

VMware Cloud on AWS stretched clusters now support vSAN ESA on i4i.metal and i7i.metal-24xl for new stretched SDDCs and new clusters; existing OSA clusters are not converted in place. [VCF Blog](https://blogs.vmware.com/cloud-foundation/2026/12/16/stretched-clusters-on-vmware-cloud-on-aws-now-run-vsan-esa/)

The new VCF Recovery Coordinator is a PowerShell UI that runs Instance Backup & Restore and Fleet Disaster Recovery plans. [VCF Blog](https://blogs.vmware.com/cloud-foundation/2026/12/08/introducing-the-vcf-recovery-coordinator/)

Field notes on 9.1.1 to 9.1.2 upgrades report a 401 failure at the fleet lifecycle stage, caused by an expired service-account password and fixed with KB 448804. [Mystic Marvin](https://mysticmarvin.com/blog/broadcom-digest-9-december-2026/)

### Business

Red Hat's Migration Toolkit for Virtualization 5 adds Hyper-V as a migration source, and IBM says OpenShift Virtualization sales have passed $700 million over the last couple of years. [The Register](https://www.theregister.com/virtualization/2026/12/15/red-hats-latest-vm-migration-kit-targets-microsofts-hyper-v/5316610)

In VMware's lawsuit against Rimini Street (N.D. Cal. 5:2026cv15306), one of Rimini's VMware agreements expires today, December 16. [The Register](https://www.theregister.com/virtualization/2026/12/07/vmware-sues-rimini-street-for-alleged-license-breaches/5314878)

### Architect's take

CVE-2026-123903 turns an unpatched vCenter into an identity compromise. Patching does not remove planted accounts or a stolen signing key. Patch to the VMSA-2026-0011 builds, audit SSO administrator groups, and rotate the STS signing certificate on any vCenter that was reachable from untrusted networks. Keep the management plane off the internet, and pin Terraform and provider versions until you have reviewed HCP Terraform audit logs.

### Outlook

- Watch for a VMSA-2026-0011 revision on exploitation and for ESX 9.0 fixes.
- Watch for Rimini's court response as its VMware agreement lapses.
