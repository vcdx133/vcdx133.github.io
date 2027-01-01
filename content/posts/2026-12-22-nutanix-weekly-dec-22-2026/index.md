---
title: "Nutanix weekly Dec 22, 2026"
date: "2026-12-22T09:00:00-05:00"
lastmod: "2026-12-22T09:00:00-05:00"
slug: "nutanix-weekly-dec-22-2026"
url: "/2026/12/22/nutanix-weekly-dec-22-2026/"
categories: ["NPX"]
tags: ["Nutanix", "AI Disclaimer"]
showComments: false
---

Nutanix widened its Critical ConntrackFrag6 advisory (SA-0069) to AOS, Prism Central, AHV and NDB, and downgraded recent AOS and Prism Central eMudhra fixes to partial. Nutanix also won a spot on an $820 million U.S. Army virtualization IDIQ.

**NTNX:** closed at $50.61 on Dec 21, 2026 (+$0.79 / +1.59% on the day; +13.68% over the past week). [Yahoo Finance](https://finance.yahoo.com/quote/NTNX/history/)

### Top stories

1. **Critical advisory updates (Dec 15–18).** Nutanix expanded [SA-0069](https://download.nutanix.com/alerts/Security_Advisory_0069.pdf) (ConntrackFrag6, CVE-2026-139281, v1.2, Dec 17) to confirm AOS 7.5.2.x/7.6.1.x, Prism Central 7.5.2.x/7.6.1.x, AHV 11.0.x/11.2.x and NDB 2.12.x are impacted alongside NKP and Foundation Central. IPv6 is disabled by default on AHV; block IPv6 elsewhere while fixes are pending (FC 3.x est. end of January 2027). In [SA-0060](https://download.nutanix.com/alerts/Security_Advisory_0060.pdf) (eMudhra, v1.6, Dec 18), AOS and PC 7.5.2.6, 7.6.0.13 and 7.6.1 moved to partial fixes because bundled Python certifi certificates still need updates; apply KB-23088 for full mitigation.
2. **U.S. Army $820M virtualization IDIQ (Dec 18).** Nutanix (W519TC-27-D-A027), BrainGu (W519TC-27-D-A024) and Red Hat (W519TC-27-D-A029) will compete for task orders through Dec 17, 2031 (seven bids received). [U.S. Dept. of War](https://www.war.gov/News/Contracts/Contract/Article/4681998/contracts-for-dec-18-2026/)
3. **Governance and stock.** A Dec 15 [Form 8-K](https://www.sec.gov/Archives/edgar/data/1618732/000119312526497500/ntnx-20261209.htm) disclosed Prairie Padilla as Principal Accounting Officer (Dec 9) and stockholder approval to add 7 million shares to the 2016 Equity Incentive Plan (162.6M for, 45.0M against). Zacks cut NTNX from strong-buy to hold on Dec 16, reported Dec 18 ([MarketBeat](https://www.marketbeat.com/instant-alerts/analyst-nutanix-nasdaq-ntnx-cut-to-hold-at-zacks-research-2026-12-18/)). NTNX gained 13.7%, closing at $50.61 on Dec 21 versus $44.52 on Dec 14 ([StockAnalysis](https://stockanalysis.com/stocks/ntnx/history/)).

### Security

- [SA-0068](https://download.nutanix.com/alerts/Security_Advisory_0068.pdf) (NFS2ROOT, Critical, v1.3, Dec 15): added FC 1.x workaround KB-23364; FC 3.x est. end of January 2027.
- [SA-0064](https://download.nutanix.com/alerts/Security_Advisory_0064.pdf) (Java4Shell, High, v1.5, Dec 18): Files 5.4.0.2 (Dec 15) fixes it; NDB 2.12.x est. mid-January 2027.
- [SA-0066](https://download.nutanix.com/alerts/Security_Advisory_0066.pdf) (NGINX HTTP/2, Critical, v1.2, Dec 17): NKP 2.19.x est. end of January, 2.20.x end of February 2027.
- [SA-0065](https://download.nutanix.com/alerts/Security_Advisory_0065.pdf) (OpenSSH, High, v1.2, Dec 17): NCM 2.1.x has no direct workaround (restrict access; est. end of January 2027). [SA-0061](https://download.nutanix.com/alerts/Security_Advisory_0061.pdf) (Brotli, Critical, v1.6, Dec 17): no update.

### Products and developer

- Disabling Secure Boot—or updating a VM with it disabled—can switch AHV VM machine type from Q35 to PC, affecting Windows NICs and secondary disks. [Nutanix KB, Dec 15](https://portal.nutanix.com/page/documents/kbs/details?targetId=kA0VO000000ElIP0A0)
- Nutanix.dev explained default response truncation in v4 APIs and SDKs. [Nutanix.dev, Dec 16](https://www.nutanix.dev/2026/12/16/nutanix-v4-apis-and-sdks-understanding-response-truncation/)

### Competitive position

- Broadcom gated VMware KB articles behind entitled accounts ([heise, Dec 15](https://www.heise.de/en/news/Broadcom-sharply-restricts-access-to-VMware-knowledge-base-11561567.html)) and disclosed three critical host code-execution flaws, led by CVE-2026-149556 at 9.3 ([The Register, Dec 18](https://www.theregister.com/virtualization/2026/12/18/three-critical-vmware-vulns-allow-attackers-to-execute-code-on-the-host/5317592)).
- HPE's Morpheus displaced VMware at iNet ([The Register, Dec 17](https://www.theregister.com/virtualization/2026/12/17/hpe-displaces-vmware-at-japanese-managed-cloud-provider-inet/5317171)); Red Hat's migration toolkit added Hyper-V alongside VMware ([The Register, Dec 15](https://www.theregister.com/virtualization/2026/12/15/red-hats-latest-vm-migration-kit-targets-microsofts-hyper-v/5316610)).

### Research and ecosystem

- Omdia research on Nutanix's blog (400 IT pros) found 49% run AI agents across multiple teams, 84% pick API/MCP gateways and 39% run three or more hypervisor families. [Nutanix blog, Dec 17](https://www.nutanix.com/blog/is-your-platform-ready-for-agentic-ai)
- Nutanix gave a ₹1 crore CSR grant to IIT Kharagpur's CSE department for AI GPU servers. [PTI News, Dec 16](https://www.ptinews.com/detail/national/IIT-Kharagpur-s-CSE-department-gets-Rs-1-cr-GPU-grant-from-Nutanix/4363398)

### Architect's take

Downgrading AOS and PC 7.6.1 to partial eMudhra fixes while widening ConntrackFrag6 means upgrades alone do not close risk this cycle; keep KB-23088 and IPv6 controls active. Freeze non-urgent AHV Secure Boot changes on Windows VMs until the Q35-to-PC bug is fixed. The Army IDIQ validates Nutanix as a federal Broadcom alternative, though Red Hat and HPE keep pressure high. With 39% running three or more hypervisor families, design automation and agent gateways above one platform.

### Outlook

- Watch Jan 7, 2027 advisory updates (SA-0064 is Jan 8).
- Track end-of-January fix targets for FC 3.x, NCM 2.1.x and NKP 2.19.x, plus NDB 2.12.x mid-January.
- Watch for initial Army IDIQ task orders and CEO successor news.
