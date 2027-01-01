---
title: "VCF daily Dec 7, 2026"
date: "2026-12-07T13:00:00-05:00"
lastmod: "2026-12-07T13:00:00-05:00"
slug: "vcf-daily-dec-7-2026"
url: "/2026/12/07/vcf-daily-dec-7-2026/"
categories:
  - "VMware"
  - "VCDX"
tags:
  - "VCF"
  - "AI Disclaimer"
showComments: false
---

VMware sued third-party support provider Rimini Street on December 3, alleging unlicensed copying of vSphere 7 and 8 and a stalled licence audit. There is still no new VMware security advisory, so VMSA-2026-0011 remains the patch priority, starting with vCenter.

**AVGO (Broadcom):** closed at $317.18 on Dec 4, 2026 (−$26.90 / −7.82% on the day; +1.55% over the past week). [Yahoo Finance](https://finance.yahoo.com/quote/AVGO/history/)

### Top stories

1. **VMware v. Rimini Street:** VMware's filing in the U.S. District Court for the Northern District of California (case 5:2026cv15306) alleges Rimini copied vSphere 7 and 8 in the U.S. and distributed the copies to affiliates in Brazil and India. It also says Rimini stopped responding to an audit on September 25, 2026. One of Rimini's VMware agreements, covering vSphere+ and Site Recovery Manager, expires December 16. Rimini called it "an apparent contract dispute" and declined further comment. [The Register](https://www.theregister.com/virtualization/2026/12/07/vmware-sues-rimini-street-for-alleged-license-breaches/5314878) · [Justia docket](https://dockets.justia.com/docket/california/candce/5:2026cv15306/485658)
2. **No new VMSA:** Broadcom's advisory portal still lists VMSA-2026-0011 as the newest advisory. Patch vCenter first (9.1.2, 9.0.2.0300 or 8.0 U3m), then ESX. ESX 9.0 still shows CVE-2026-123914 and CVE-2026-123915 as Patch Pending. [Broadcom advisories](https://support.broadcom.com/web/ecx/security-advisory?segment=VC) · [Community tracker](https://stephanmctighe.com/news/)

### Security

Canada's Cyber Centre updated AV26-777 on December 2 to say open-source reporting indicates that two Veeam Service Provider Console flaws are exploited: CVE-2026-58073 (CVSS 4.0 9.5) and CVE-2026-58072 (9.0). The fix is 9.3.0.35057 or later, and this matters to VCSPs that protect VMware estates with that console. [Cyber Centre](https://www.cyber.gc.ca/en/alerts-advisories/veeam-security-advisory-av26-777) · [Field Effect](https://fieldeffect.com/blog/veeam-service-provider-console-vulnerabilities)

### Operations and KBs

VMware Live Recovery had scheduled maintenance on December 7 from 12:30 to 2:00 AM ET. During the window, operations such as new deployments and subscription views were unavailable, but replication continued. Broadcom has marked it complete. [Broadcom status](https://status.broadcom.com/services/vmware-cloud-services/history/2026/december/l4oqfgrbdk7whoy4-vmware-live-recovery-maintenance-december-07-2026)

A community tracker reports that Broadcom KB articles now require a Broadcom Support Portal sign-in, so workaround KBs such as 463005 (the VMSA-2026-0010 HTTP/2 workaround) can no longer be checked anonymously. [Community tracker](https://stephanmctighe.com/news/)

### Architect's take

The Rimini suit lands 10 months before vSphere 8 general support ends in October 2027, and it raises the risk of planning to stay on perpetual vSphere 8 with third-party support. Customers on that path should check their licence entitlements and audit clauses now, and keep a funded fallback: a VCF 9.1 subscription or a migration. On security, nothing new has arrived, so the backlog is the same: vCenter and ESX for VMSA-2026-0011, and the HTTP/2 workaround for VMSA-2026-0010. Save offline copies of the KBs your runbooks depend on, now that they need a sign-in.

### Outlook

- Broadcom reports Q4 and FY2026 results on Wednesday, December 9, after the close. [Broadcom IR](https://www.broadcom.com/company/news/financial-releases/64841)
- Watch for Rimini's response to the suit and what happens to the December 16 subscription expiry.
