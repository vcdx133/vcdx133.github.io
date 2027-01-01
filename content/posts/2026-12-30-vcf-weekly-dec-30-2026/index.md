---
title: "VCF weekly Dec 30, 2026"
date: "2026-12-30T13:00:00-05:00"
lastmod: "2026-12-30T13:00:00-05:00"
slug: "vcf-weekly-dec-30-2026"
url: "/2026/12/30/vcf-weekly-dec-30-2026/"
categories:
  - "VMware"
  - "VCDX"
tags:
  - "VCF"
  - "AI Disclaimer"
showComments: false
---

Broadcom's critical Kubernetes SSRF advisory VMSA-2026-0013 is still patch pending for vSphere Supervisor, Data Services Manager and TKGm, and Microsoft disclosed an unpatched SMB 3.1.1 signing flaw that matters for SMB backup targets. On the business side, HPE says VM Essentials now runs on about 1.8 million cores, while Poland's courts set up a PLN 147 million VMware licensing framework.

**AVGO (Broadcom):** closed at $397.98 on Dec 29, 2026 (−$6.14 / −1.52% on the day; −0.45% over the past week). [Yahoo Finance](https://finance.yahoo.com/quote/AVGO/history/)

### Top stories

#### Security

- **VMSA-2026-0013 still patch pending (Critical, CVSS 9.9):** Broadcom has published no new VMSA since December 17. [VMSA-2026-0013](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/40167) (CVE-2026-126533, last updated December 22) still lists vSphere Supervisor (`9.1.x`, `9.0.x`, `8.x`, `5.x`), Data Services Manager and TKGm `5.x` as patch pending, with workarounds KB467719, KB467771 and KB467929. Only the vSphere Kubernetes releases `1.33.15`, `1.34.14`, `1.35.11`, `1.36.7` and `1.37.3` are fixed.
- **SMB 3.1.1 signing flaw, CVE-2026-126983 (Important, CVSS 7.4):** On December 23 Microsoft published [ADV260003](https://msrc.microsoft.com/update-guide/vulnerability/ADV260003): AES-GMAC signing reuses nonces, so an attacker in a man-in-the-middle position can forge signed SMB traffic. Windows has mitigations but no patch yet, and no exploitation is known. [Samba](https://www.samba.org/samba/security/CVE-2026-126983.html) fixed it in `4.25.3`, `4.24.10` and `4.23.14` by removing AES-128-GMAC signing.

#### Business

- **HPE VM Essentials gains ground:** HPE told [The Register on December 24](https://www.theregister.com/virtualization/2026/12/24/hpe-digs-not-so-secret-escape-tunnel-for-vmware-inmates/5317345) that nearly 2,800 customers run VME on roughly 1.8 million cores through more than 1,100 resale partners. Six months ago it had 2,000 customers and one million cores, and a 40,000-VM contract is now under negotiation.
- **Polish courts' VMware framework:** The courts' purchasing centre picked all three bidders for a 36-month, PLN 147.1 million (gross) VMware framework, [CRN Poland reported December 28](https://crn.pl/aktualnosci/147-mln-zl-na-licencje-vmware-dla-sadow/). Including options, it covers 53,674 VCF cores, 14,430 vSphere Foundation cores, 4,883 TiB of vSAN and 13 Avi Load Balancer units.

#### Architect's assessment

With Broadcom's next patch drop not yet out, VCF 9.x estates running Supervisor, including Supervisors enabled through VCF Automation, should treat the VMSA-2026-0013 KB workarounds as change-controlled configuration and check them after every upgrade. Review the signing settings on any Windows or Samba SMB shares used for vCenter file-based backups, and test a backup after each change. HPE's VME numbers show that migrations off VMware keep growing, while the Polish courts' deal shows large public-sector customers still committing to VCF on per-core subscriptions.

#### Outlook

- Watch for Supervisor, DSM and TKGm patches under VMSA-2026-0013, and for the `9.1.1` Express Patch that reopens vCenter `9.0.2.0400` → `9.1.x` upgrades. [vCenter 9.0.2.0400 release notes](https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vcf-9-0-and-later/9-0/release-notes/patch-releases-9-0-0-x/vsphere/vcenter/vcenter-9-0-2-0400-release-notes.html)
- Watch for a Windows security update for CVE-2026-126983.
