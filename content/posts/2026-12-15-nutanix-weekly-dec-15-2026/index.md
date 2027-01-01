---
title: "Nutanix weekly Dec 15, 2026"
date: "2026-12-15T09:00:00-05:00"
lastmod: "2026-12-15T09:00:00-05:00"
slug: "nutanix-weekly-dec-15-2026"
url: "/2026/12/15/nutanix-weekly-dec-15-2026/"
categories:
  - "NPX"
tags:
  - "Nutanix"
  - "AI Disclaimer"
showComments: false
---

Nutanix listed seven Critical security advisories with Dec 8 to Dec 12 dates. Two are new this week (SA-0062 and SA-0069, the latter for NKP and Foundation Central); the other five, including the Brotli decoder flaw (SA-0061), are revisions of earlier advisories. Nutanix's list shows the last-updated date. On the product side, NDB 2.12 added Oracle AI Database 26ai support and a SQL Server migration tool.

**NTNX:** closed at $44.52 on Dec 14, 2026 (−$0.26 / −0.58% on the day; −3.36% over the past week). [Yahoo Finance](https://finance.yahoo.com/quote/NTNX/history/)

### Top stories

1. **Seven Critical advisories carry Dec 8–12 dates.** SA-0069 (ConntrackFrag6, CVE-2026-139281) covers NKP and Foundation Central. SA-0066 (NGINX HTTP/2) covers Foundation Central, NKP, NCM and Nutanix Enterprise AI. SA-0061 (Brotli decoder out-of-bounds write) covers all versions of AHV, AOS, Prism Central, NKP, NC2, GC2 and Data Lens. These three are dated Dec 11–12 on Nutanix's list, which shows last-updated dates; SA-0069 is new this week, while SA-0061 (first listed Dec 2) and SA-0066 (first listed Nov 26) are revisions. [Nutanix advisory list](https://portal.nutanix.com/page/documents/security-advisories/list)
2. **NDB 2.12 shipped.** It supports Oracle AI Database 26ai across provisioning, DR, cloning, TDE and patching, and adds a database-aware migration tool for SQL Server standalone and Always On databases. [Nutanix blog, Dec 10](https://www.nutanix.com/blog/announcing-nutanix-database-service-2-12-oracle-ai-database-26ai)
3. **AOS 7.6.1 is the latest 7.6 release.** Nutanix's end-of-support page lists it as a December 2026 release, and patchletter and endoflife.date date it Dec 8. [Nutanix EOL page](https://portal.nutanix.com/page/documents/eol/list) · [patchletter](https://patchletter.com/en/software/nutanix-aos)

### Security

Other advisories on the list carry these last-updated dates (SA-0060, SA-0063 and SA-0068 are revisions; SA-0062 is new): SA-0063 (PXE flaw, AHV and NX firmware) and SA-0060 (eMudhra certificate distrust) Dec 11, SA-0064 (OpenJDK "Java4Shell", all products) Dec 10, SA-0062 (TCP Ghost, all products) Dec 9, and SA-0068 (NFS2ROOT, Foundation Central) Dec 8 (first listed Dec 5). [Nutanix advisory list](https://portal.nutanix.com/page/documents/security-advisories/list) hard.fyi says CISA lists the Brotli flaw (CVE-2026-111497) as exploited in the wild, though it is not known whether Nutanix customers were attacked. Citing Nutanix's SA-0061 revision of Dec 10, hard.fyi reports fixes in AHV 11.0.2.4 and 11.2.1, AOS and Prism Central 7.5.2.6 and 7.6.1, Move 6.4.0, NKP 2.19.1 and Database Services 2.12.x, with Nutanix AI, Nutanix Central and Nutanix Cloud Manager still without a published fix as of Dec 11. Check SA-0061 for current status. [hard.fyi](https://hard.fyi/live/brotli-node2shell-attacks-oct-2026/)

### Ecosystem and partners

- Catalogic DPX 4.17 adds agentless Nutanix AHV backup with incremental-forever backups and instant restore. [Catalogic, Dec 9](https://www.catalogicsoftware.com/press-releases/catalogic-software-adds-nutanix-protection-and-mcp-server-to-dpx/)
- Amiviz will distribute Nutanix Enterprise AI across the Middle East under a sovereign cloud and AI deal signed at GITEX Global 2026. [Amiviz, Dec 8](https://www.amiviz.com/press-releases/amiviz-joins-forces-with-nutanix-to-bring-sovereign-enterprise-ai-to-the-middle-east)

### Competitive position

Heise covered Element's launch at .NEXT on Tour Frankfurt. It is pitched at smaller VMware shops, supports up to four nodes and 200 cores, and is due in early 2027. [heise](https://www.heise.de/en/news/Nutanix-launches-VMware-alternative-for-smaller-environments-11553156.html)

### Markets

NTNX closed at $44.52 on Dec 14 (4:00 PM ET), down 0.58% on the day and 7.1% below its Dec 8 close of $47.94, after falling 3.0% on Dec 10 and 3.2% on Dec 11. [Nutanix investor relations](https://nutanix.gcs-web.com/stock/historical-price-lookup) · [StockAnalysis](https://stockanalysis.com/stocks/ntnx/history/)

### Community

Nutanix named 100 members of the 2027 Nutanix Technology Champions class on Dec 14. [Nutanix Community](https://next.nutanix.com/community-blog-154/celebrating-the-2027-nutanix-technology-champions-46119)

### Architect's take

Seven Critical advisories carried Dec 8–12 dates, two new and five revised, across AHV, AOS, Prism Central, NKP, Foundation Central, NCM and Nutanix Enterprise AI, so patch cadence now belongs in the design, not just in operations. Use LCM dark-site bundles, keep management-plane isolation, and set a tested upgrade window you can run on short notice. NDB's database-aware migration tool means a VMware exit no longer has to rely only on VM-level Move for SQL Server. Plan database cutovers as their own workstream. Third-party AHV backup support, now including Catalogic DPX 4.17, removes one of the remaining objections in mixed-hypervisor estates.

### Outlook

- Watch for fixes for Nutanix AI, Nutanix Central and NCM under SA-0061, and for fixed releases under SA-0068 and SA-0069.
- Watch for Element pricing.
