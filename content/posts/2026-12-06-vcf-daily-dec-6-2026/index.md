---
title: "VCF daily Dec 6, 2026"
date: "2026-12-06T11:25:00-05:00"
lastmod: "2026-12-06T11:25:00-05:00"
slug: "vcf-daily-dec-6-2026"
url: "/2026/12/06/vcf-daily-dec-6-2026/"
categories:
  - "VMware"
  - "VCDX"
tags:
  - "VCF"
  - "automated research digest"
showComments: false
---

No new VMware security advisory has appeared since December 2: VMSA-2026-0011 (CVSS up to 9.8) is still the patch priority, starting with vCenter. Broadcom reports Q4 and full-year FY2026 results on Wednesday, December 9, and moved Avi Load Balancer 31.x end of service up by 13 months.

### Top stories

1. **VMSA-2026-0011 (Critical, CVSS 3.4–9.8) is still the first job:** patch vCenter to 9.1.2, 9.0.2.0300 or 8.0 U3m, then ESX. Broadcom's page makes no exploitation statement, and ESX 9.0 still shows two CVEs as Patch Pending. [Broadcom advisory](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/39626) · [Community tracker](https://stephanmctighe.com/news/)
2. **Broadcom reports Q4 and full-year FY2026 on Wednesday, December 9,** after the market close [(Broadcom IR)](https://www.broadcom.com/company/news/financial-releases/64841). On its Q3 earnings call, Broadcom guided Q4 infrastructure software, which is mainly VMware, to about $8.7 billion. [Generational](https://www.gogenerational.com/stories/hock-tan-broadcom-december-three-numbers-2026)
3. **Avi Load Balancer 31.x end of service now falls on December 31, 2027,** not January 31, 2029. Broadcom points customers to 32.1.5. [Broadcom notice](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/ReleaseAnnouncements/VMware-Avi-Load-Balancer-31-x-End-of-Service-Update/39627)

### Security

VMSA-2026-0010 (Apache mod_http2, CVE-2026-119618, CVSS 9.8) is still marked Open with a workaround, and its page shows no change since November 19. Keep HTTP/2 disabled on VCF Operations and HCX nodes using KB 463005 and KB 463022. [VMSA-2026-0010](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/39625) · [Community tracker](https://stephanmctighe.com/news/)

VMSA-2026-0011 still needs a fix for ESX 9.0 on CVE-2026-123914 and CVE-2026-123915. Its page shows a December 2 refresh, but the revision history still lists only the November 24 advisory. [VMSA-2026-0011](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/39626) · [Community tracker](https://stephanmctighe.com/news/)

### Releases

Avi Load Balancer 32.1.5 went GA on December 1 with custom log forwarding, per-transaction TCP load balancing for ISO 8583, CAA records in DNS DataScripts and VCF 9.1.2 integration. [Broadcom announcement](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/ReleaseAnnouncements/Announcing-General-Availability-of-VMware-Avi-Load-Balancer-32-1-5/39236)

NSX Container Plugin 4.2.5.1 (build 25876178), released December 1, is a single-fix release for CVE-2026-111943. [Broadcom release notes](https://techdocs.broadcom.com/us/en/vmware-cis/nsx/event-catalog/4-2/release-notes/vmware-nsx-container-plugin-4251-release-notes.html)

### Business

OTAVA renewed as a VCSP Authorized Pinnacle Partner months before its March 2027 deadline and expanded its authorization from North America to global. [ChannelPro](https://www.channelpronetwork.com/2026/12/02/vmware-partner-otava-is-helping-msps-navigate-uncertainty/)

Rimini Street, a third-party support vendor, told IBM Cloud customers on December 4 that they can keep running perpetual VMware licenses rather than adopt VCF 9. It cites vSphere 8 general support ending October 11, 2027. [Rimini Street](https://www.riministreet.com/blog/ibm-cloud-vmware-and-11-11-systems/)

At Ignite, Microsoft said Azure Local migration, now called Azure Catalyst, will get a VMware data plane built on SCSI HotAdd with no VDDK dependency. Preview is due by the end of the year. [InfoQ](https://www.infoq.com/news/2026/12/azure-local-sovereign-ignite/)

### Architect's take

There is nothing new to patch this weekend, so the open work is the same: vCenter and ESX for VMSA-2026-0011, and the HTTP/2 workaround for VMSA-2026-0010, which still has no fixed build. The Avi notice shortens the 31.x runway by 13 months, so plan the move to 32.1.x in 2027. Wednesday's earnings call is the next chance to hear Broadcom's view on VCF subscription momentum. Competitor tooling is shedding the VDDK dependency, which lowers the cost of leaving.

### Outlook

- Expect Broadcom's infrastructure software result and any VCF commentary on December 9.
- Watch for a fixed build for VMSA-2026-0010 and the ESX 9.0 pending CVEs.
