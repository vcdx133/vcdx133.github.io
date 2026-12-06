---
title: "Nutanix daily Dec 6, 2026"
date: "2026-12-06T06:11:00-05:00"
lastmod: "2026-12-06T06:11:00-05:00"
slug: "nutanix-daily-dec-6-2026"
url: "/2026/12/06/nutanix-daily-dec-6-2026/"
categories:
  - "NPX"
tags:
  - "Nutanix"
  - "automated research digest"
showComments: false
---

Nutanix issued Critical and High security advisories this week, including CVE-2026-99362 (“NFS2ROOT”) in Foundation Central, and on December 3 announced Nutanix Element for smaller AHV environments. That followed November 24 first-quarter fiscal 2027 results — revenue and ARR both up 15% — and a plan for CEO Rajiv Ramaswami to step down by April 30, 2027 at the latest.

### Top stories

1. **Security advisories through December 5**, led by Critical CVE-2026-99362 (“NFS2ROOT”) in Foundation Central. [Nutanix advisory list](https://portal.nutanix.com/page/security/security-advisories/list)
2. **Nutanix Element**, announced December 3, brings AHV and NCI to up to four nodes and 200 cores, due early 2027, with no list price yet. [Nutanix press release](https://www.nutanix.com/press-releases/2026/nutanix-element-enterprise-grade-virtualization)
3. **A Q1 beat, a CEO search, and a stock drop.** NTNX closed at $46.30 on November 25, down 15.2% from $54.59 the day before, and at $48.07 on Friday, December 4. [Earnings release](https://nutanix.gcs-web.com/news-releases/news-release-details/nutanix-reports-first-quarter-fiscal-2027-financial-results) · [Succession release](https://nutanix.gcs-web.com/news-releases/news-release-details/nutanix-announces-ceo-succession-plan-0) · [Yahoo Finance](https://finance.yahoo.com/quote/NTNX/history/)

### Security

SA-0068, Critical, December 5, covers CVE-2026-99362 (“NFS2ROOT”) in Foundation Central 1.x and 2.x. NVD rates the underlying Linux nfsd out-of-bounds write 9.8 Critical; CVEMesh, a secondary source, said it is under investigation with no fix yet and that other Nutanix products are not impacted. [Nutanix advisory list](https://portal.nutanix.com/page/security/security-advisories/list) · [NVD](https://nvd.nist.gov/vuln/detail/CVE-2026-99362) · [CVEMesh](https://cvemesh.com/research)

Other Critical advisories covered eMudhra certificate distrust, a Brotli out-of-bounds write, a PXE flaw, NGINX HTTP/2 issues, and Apache CXF in some AOS and Prism Central 7.3.x and 7.5.x releases, plus High advisories for a KVM MMU/INIT issue, an SSH bypass in NCM 2.1.x, and OpenJDK “Java4Shell.” [Nutanix advisory list](https://portal.nutanix.com/page/security/security-advisories/list)

### Company and financials

Q1 FY27 revenue was $772.4 million and ARR $2.63 billion, both up 15%, with non-GAAP diluted EPS of $0.73 and free cash flow of $209.3 million. The quarter beat the prior $755–$765 million revenue guide. Q2 revenue is guided at $820–$830 million; full-year FY27 revenue is $3.180–$3.230 billion. [Earnings release](https://nutanix.gcs-web.com/news-releases/news-release-details/nutanix-reports-first-quarter-fiscal-2027-financial-results)

Nutanix finished Q1 with 32,770 end customers, a net increase of 410 from 32,360 at the end of Q4 FY26 and up 9% year over year (rounded to the nearest 10, reflecting standard account adjustments). [Q1 FY27 infographic](https://nutanix.gcs-web.com/static-files/833e8af7-ddb6-4a4d-b834-3ad723bf7f15) · [Q4 FY26 infographic](https://nutanix.gcs-web.com/static-files/b6fe7389-d7ec-479d-b67b-78f14be93eae)

Ramaswami will step down as CEO by April 30, 2027 at the latest. [Form 8-K](https://www.sec.gov/Archives/edgar/data/1618732/000117184326007693/f8k_112426.htm)

On November 25, BofA cut NTNX to Neutral from Buy and its target to $62 from $78. Consensus among 17 analysts remained Buy, with an average 12-month target of $70.27. [TipRanks / The Fly](https://www.tipranks.com/news/the-fly/nutanix-downgraded-to-neutral-at-bofa-after-ceo-surprise-thefly-news) · [StockAnalysis](https://stockanalysis.com/stocks/ntnx/forecast/)

Helder Queiros was named APJ channel sales senior director, effective immediately (iTWire, 8:47 p.m. Eastern on December 2). [iTWire](https://itwire.com/it-people-news/people-moves/nutanix-names-helder-queiros-to-lead-apj-channel-sales)

### Products

Element ships as hyperconverged NCI or compute-only NCI-C with supported Dell, Everpure, Lenovo, and NetApp arrays. The Register noted the SKU is AHV-only. [Nutanix press release](https://www.nutanix.com/press-releases/2026/nutanix-element-enterprise-grade-virtualization) · [The Register](https://www.theregister.com/virtualization/2026/12/04/nutanix-goes-low-with-its-own-not-a-cloud-server-virtualization-offering/5314521)

### Competitive position

The Register compared Element with Broadcom’s 128-core vSphere Express, plus Proxmox and Sidero Labs. [The Register](https://www.theregister.com/virtualization/2026/12/04/nutanix-goes-low-with-its-own-not-a-cloud-server-virtualization-offering/5314521) SDxCentral cited a lower vSphere “Essentials” tier for the same 128-core band. [SDxCentral](https://www.sdxcentral.com/news/nutanix-woos-smaller-vmware-users-with-right-sized-element-platform/)

### Partners and community

On December 1, 10ZiG announced a validated NCI partnership for its thin and zero clients. [10ZiG](https://www.10zig.com/resource/10zig-partners-with-nutanix-to-simplify-secure-scalable-virtual-desktop-delivery/) On December 3, VyOS said VyOS 1.5.1 LTS completed Nutanix Ready validation on AHV 11.2 and AOS 7.6.0.6. [VyOS blog](https://blog.vyos.io/vyos-1.5-achieves-nutanix-ready-validation-ahv-sr-iov)

### Architect's take

Patch this week’s advisories first, especially Foundation Central and the broader Critical items. Element is a clearer package for small VMware estates that want to keep existing arrays, but it is AHV-only, unpriced, and not due until early 2027. Nutanix is positioning itself as a hybrid platform for VMs, external storage, Kubernetes, and enterprise AI, not only as a VMware replacement. The April 30, 2027 CEO backstop lands in the same window as Element’s expected availability, so plan for a leadership transition as well as product continuity.

### Outlook

- Watch official break-fix guidance for this week’s advisories, and any Element pricing before early 2027.
- The CEO search now has an April 30, 2027 backstop.
- The next financial checkpoint is the Q2 FY27 print, guided at $820–$830 million in revenue.
