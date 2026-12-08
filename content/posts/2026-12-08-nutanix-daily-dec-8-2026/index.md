---
title: "Nutanix daily Dec 8, 2026"
date: "2026-12-08T09:00:00-05:00"
lastmod: "2026-12-08T09:00:00-05:00"
slug: "nutanix-daily-dec-8-2026"
url: "/2026/12/08/nutanix-daily-dec-8-2026/"
categories:
  - "NPX"
tags:
  - "Nutanix"
  - "AI Disclaimer"
showComments: false
---

Nutanix re-dated two Critical advisories to December 7 on its list, SA-0057 (Apache CXF, AOS and Prism Central 7.3.x and 7.5.x, previously November 25) and SA-0068 (NFS2ROOT, Foundation Central, previously December 5), and NTNX fell 4.2% on Monday. Partner news on December 8 covered sovereign AI distribution in the Middle East and a Champion Service Provider tier and Verified Solution badge for Assured Data Protection's managed DRaaS for Nutanix environments.

### Top stories

1. **SA-0057 (Critical) now dated December 7.** It covers Apache CXF 3.5.11 vulnerabilities in AOS and Prism Central 7.3.x and 7.5.x. The same list now dates SA-0068 (NFS2ROOT, Foundation Central) December 7, versus December 5 yesterday, which suggests it was revised. [Nutanix advisory list](https://portal.nutanix.com/page/security/security-advisories/list)
2. **NTNX closed at $46.07 on December 7, down 4.16%.** That leaves it down about 21% over the past month and 10.9% year to date, against a 52-week high of $75.98. [StockAnalysis](https://stockanalysis.com/stocks/ntnx/history/) · [GuruFocus](https://www.gurufocus.com/news/9243356/nutanix-inc-ntnx-shares-fall-42-what-gf-score-of-78-tells-investors)
3. **Amiviz will distribute Nutanix Enterprise AI across the Middle East.** The deal comes through Amiviz's Sovereign Cloud & AI practice and its channel partners and system integrators. [TechAfrica News](https://techafricanews.com/2026/12/08/amiviz-nutanix-partner-sovereign-cloud-ai-middle-east/)

### Security

Check AOS and Prism Central versions against SA-0057 now. If you run Foundation Central, re-read the SA-0068 PDF for any updated guidance. SA-0067 (High, KVM INIT/MMU in AHV, AOS and PC) and SA-0065 (High, OpenSSH bypass in NCM 2.1.x), both dated December 4, remain on the list. [Nutanix advisory list](https://portal.nutanix.com/page/security/security-advisories/list)

### Ecosystem

Assured Data Protection reached Champion Service Provider status in the Nutanix Elevate Service Provider Program. It will deliver a fully managed DRaaS for Nutanix environments across the Americas and EMEA, carrying a Powered by Nutanix: Verified Solution badge. [PR Newswire](https://www.prnewswire.com/news-releases/assured-data-protection-expands-offerings-with-nutanix-to-deliver-specialist-draas-for-nutanix-environments-302957597.html)

10ZiG, in a December 1 announcement still being covered this week, validated its thin and zero clients, PeakOS, RepurpOS, Windows IoT Enterprise endpoints and 10ZiG Manager against Nutanix Cloud Infrastructure for VDI. [10ZiG press release](https://www.prweb.com/releases/10zig-partners-with-nutanix-to-simplify-secure-scalable-virtual-desktop-delivery-302952230.html)

### Architect's take

Two Critical advisories re-dated on the same day, both touching the management plane (Prism Central and Foundation Central), argue for a separate, tightly firewalled management network and a faster AOS and PC patch cadence than many VMware-era shops are used to. Managed DRaaS from NESPP partners gives smaller Nutanix sites a second-site option without building one, but check the RPO/RTO terms and data residency as carefully as the platform. Sovereign-AI channel deals like Amiviz's show NAI being sold as a governance layer, so judge it on policy and model-routing controls, not on GPU count.

### Outlook

- Watch for fixed releases and updated guidance under SA-0057 and SA-0068.
- NTNX is down about 21% over the month, mostly from the November 24–25 reaction to the CEO-succession news and reaffirmed guidance. Monday's drop came with no company news, amid a broad software sell-off. A named successor would be the next big catalyst.
