---
title: "VCF daily Dec 8, 2026"
date: "2026-12-08T13:00:00-05:00"
lastmod: "2026-12-08T13:00:00-05:00"
slug: "vcf-daily-dec-8-2026"
url: "/2026/12/08/vcf-daily-dec-8-2026/"
categories:
  - "VMware"
  - "VCDX"
tags:
  - "VCF"
  - "AI Disclaimer"
showComments: false
---

HashiCorp has restricted new software releases after malicious activity in its CI systems, which matters to anyone automating VCF builds with Terraform or Packer. No new VMSA landed, so vCenter remains the first patch target for VMSA-2026-0011, and Broadcom reports full-year results tomorrow.

### Security

- **HashiCorp CI incident (HCSEC-2026-64):** HashiCorp found potentially malicious activity in its CI systems on December 5. It is working to identify and rotate affected credentials and has restricted new releases. It has not identified evidence that published releases were compromised, but the investigation is ongoing. It asks users to pin Terraform dependencies with lock files, use official channels and avoid automated upgrades of Terraform, providers and its other software for now ([HashiCorp](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems/78844), [The Hacker News](https://thehackernews.com/2026/12/hashicorp-urges-users-to-pause.html)). Pin versions and pause automated upgrades of Terraform and Packer in pipelines that build VCF until HashiCorp gives the all-clear.
- **No new VMSA:** VMSA-2026-0011 (Critical, CVSS 3.4–9.8, last updated Dec 2) is still the open priority. The fixes are vCenter 9.1.2, 9.0.2.0300 or 8.0 U3m, and ESX 9.1.2, 9.0.2.0200 (two moderate CVEs are still pending on 9.0) or 8.0 U3m ([Broadcom](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/39626)).

### Releases and tooling

- **VCF Recovery Coordinator (Dec 8):** This is a PowerShell UI that runs guided Instance Backup & Restore and fleet recovery plans. It tracks dependencies, runs tasks in parallel, and supports saved sessions and retries ([VCF blog](https://blogs.vmware.com/cloud-foundation/2026/12/08/introducing-the-vcf-recovery-coordinator/)).
- **No new VCF build:** 9.1.2 (GA Nov 24) is still the latest release. The 9.1 release notes were last updated on December 7 ([Broadcom TechDocs](https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vcf-9-0-and-later/9-1/release-notes/vmware-cloud-foundation-9-1-0-0-release-notes.html)).

### Business

- **Broadcom Q4/FY2026 results are tomorrow, Dec 9, after market close.** Watch the infrastructure software numbers and any VMware renewal commentary ([Broadcom IR](https://www.broadcom.com/company/news/financial-releases/64841)).
- **Rimini Street lawsuit update:** Per Channel Dive, Rimini Street's three-year vSphere+ subscription for 1,920 units, bought through DataEndure, ends on December 16. The complaint centres on a March audit and alleged distribution of copies to Rimini's operations in India and Brazil ([Channel Dive](https://www.channeldive.com/news/broadcom-vmware-sues-rimini-street-licensing-dispute/876616/)).
- **Sovereign cloud partner story:** Broadcom profiled Uniserver, a Dutch Pinnacle cloud provider that runs VCF-based sovereign cloud for MSPs and ISVs and keeps the keys and operations in the Netherlands ([Broadcom](https://www.broadcom.com/company/news/articles/partner-spotlight/uniserver-delivers-sovereign-cloud-broadcom-vmware-cloud-foundation)).

### Architect's assessment

The HashiCorp incident is a supply-chain reminder: treat infrastructure-as-code tooling as part of the VCF trust boundary, with pinned versions, verified signatures and no unattended upgrades. The Recovery Coordinator makes VCF recovery easier to rehearse, so build it into DR runbooks and test it before you need it. The Rimini lawsuit is limited to Rimini's own licences and does not directly challenge third-party support, but it shows Broadcom will audit and litigate licence compliance, so check your own entitlements and audit clauses.

### Outlook

- Broadcom's results on Wednesday should show whether VMware renewal momentum holds ahead of vSphere 8 end of general support in October 2027.
- Watch for HashiCorp confirming that its signing keys have been rotated before you resume automated Terraform upgrades.
