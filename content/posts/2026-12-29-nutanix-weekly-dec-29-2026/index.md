---
title: "Nutanix weekly Dec 29, 2026"
date: "2026-12-29T09:00:00-05:00"
lastmod: "2026-12-29T09:00:00-05:00"
slug: "nutanix-weekly-dec-29-2026"
url: "/2026/12/29/nutanix-weekly-dec-29-2026/"
categories:
  - "NPX"
tags:
  - "Nutanix"
  - "AI Disclaimer"
showComments: false
---

Nutanix published SA-0070, a High-severity "Dirty Wrap" Linux kernel flaw that hits AHV, NKP, MSP and Foundation with no fixes yet. Qatar's Al Rayyan TV moved off VMware vSphere and Huawei FusionCompute onto Nutanix in about a month.

**NTNX:** closed at $50.19 on Dec 28, 2026 (−$0.09 / −0.18% on the day; +0.74% over the past week). [Yahoo Finance](https://finance.yahoo.com/quote/NTNX/history/)

### Top stories

1. **New advisory: SA-0070 "Dirty Wrap" (Dec 22).** [SA-0070](https://download.nutanix.com/alerts/Security_Advisory_0070.pdf) (CVE-2026-145930, CVSS 7.8 High) is a kTLS page-cache overwrite that lets a low-privilege local process escalate to root or escape a container; it is not remotely exploitable and does not affect standard guest VM isolation. AHV, NKP, MSP 3.1.x/3.2.x and Foundation 5.11.x are impacted (Foundation 5.12.x est. end of January 2027), most other products are under investigation, and the next update is Jan 8, 2027.
2. **Al Rayyan TV customer win (Dec 21).** The Qatar broadcaster consolidated VMware vSphere and Huawei FusionCompute onto Nutanix Cloud Infrastructure with AHV, migrating in about one month with zero service disruption and no external professional services, after evaluating staying on VMware or moving to Hyper-V. Its core Dalet Galaxy media asset management system now runs on Nutanix in production. [Zawya](https://www.zawya.com/en/press-release/companies-news/al-rayyan-tv-strengthens-broadcast-operations-and-business-resilience-with-nutanix-3085876), [CloudComputing News](https://www.cloudcomputing-news.net/news/how-al-rayyan-tv-modernised-its-broadcasting-with-nutanix/)
3. **Stock.** NTNX closed at $50.19 on Dec 28, down 0.8% from $50.61 on Dec 21 ([StockAnalysis](https://stockanalysis.com/stocks/ntnx/history/)). Zacks noted shares are up about 8.9% since Q1 FY27 earnings, with estimates trending upward and a Rank #3 (Hold) ([Zacks, Dec 24](https://www.zacks.com/stock/news/3050494/nutanix-ntnx-up-89-since-last-earnings-report-can-it-continue)).

### Security

- [SA-0061](https://download.nutanix.com/alerts/Security_Advisory_0061.pdf) (Brotli, Critical, v1.7, Dec 22): AHV 11.0.2.6 and 11.2.1.2 are estimated for January 2027; Nutanix rates AHV risk low because the affected library is not actively used.

### Products and ecosystem

- NDB 2.12 adds one-click Transparent Data Encryption certificate rotation for MySQL Enterprise across single-instance and HA deployments. [Nutanix blog, Dec 23](https://www.nutanix.com/blog/whats-new-in-ndb-2-12-native-one-click-certificate-rotation)
- Nutanix outlined running always-on enterprise AI agents on AHV, Flow and Nutanix Enterprise AI for isolated, governed compute. [Nutanix blog, Dec 23](https://www.nutanix.com/blog/always-on-agent-powering-your-workforce-with-nutanix)

### Competitive position

- HPE says its VME (KVM-based) has nearly 2,800 customers on roughly 1.8 million cores through 1,100-plus resale partners, with more VMware refugees in the pipeline. [The Register, Dec 24](https://www.theregister.com/virtualization/2026/12/24/hpe-digs-not-so-secret-escape-tunnel-for-vmware-inmates/5317345)
- A Proxmox VE console flaw lets a single-container console login reach root on the host; fixes for version 9 shipped Dec 22, but version 8 gets no patch. [Hardware Busters, Dec 27](https://hwbusters.com/news/proxmox-console-flaw-turns-one-container-login-into-root-on-the-host-and-version-8-gets-no-patch/)

### Architect's take

Dirty Wrap matters most where untrusted code runs locally, so prioritize NKP worker nodes, CI/CD runners and MSP-based services over AHV guests, and keep management appliances locked down until fixes land. Al Rayyan shows the dual-hypervisor consolidation story works even for always-on broadcast MAM without a services engagement. HPE VME's scale and Proxmox's unpatched v8 flaw sharpen the trade-off: cheaper KVM alternatives exist, but lifecycle and patch commitments should weigh heavily in platform selection.

### Outlook

- Watch Jan 7–8, 2027 advisory updates (SA-0070 on Jan 8) and January AHV and Foundation fix releases.
- CEO successor news remains the key company catalyst.
