---
title: "VCF weekly Dec 23, 2026"
date: "2026-12-23T13:00:00-05:00"
lastmod: "2026-12-23T13:00:00-05:00"
slug: "vcf-weekly-dec-23-2026"
url: "/2026/12/23/vcf-weekly-dec-23-2026/"
categories:
  - "VMware"
  - "VCDX"
tags:
  - "VCF"
  - "AI Disclaimer"
showComments: false
---

Broadcom issued two critical VMware advisories this week: VMSA-2026-0013.1 (CVSS 9.9 Kubernetes SSRF, with patched VKr releases added December 22) and VMSA-2026-0012.1 (13 flaws, three CVSS 9.3, no workarounds). Alongside vCenter and ESX 9.1.2.0100 Express Patches, AWS expanded Amazon EVS with 60 TB hosts and a sizing tool, while Japan's iNet replaced VMware with HPE Morpheus.

**AVGO (Broadcom):** closed at $388.94 on Dec 22, 2026 (−$10.85 / −2.71% on the day; +11.14% over the past week). [Yahoo Finance](https://finance.yahoo.com/quote/AVGO/history/)

### Top stories

#### Security

- **VMSA-2026-0013.1 (Critical, CVSS 9.9) — CVE-2026-126533:** Disclosed December 17 and updated December 22, [VMSA-2026-0013.1](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/40167) covers a Kubernetes `kube-controller-manager` and `k8s.io/client-go` SSRF exposing the garbage collector's privileged service account for cluster-wide access; no active exploitation is reported. Fixed vSphere Kubernetes releases `1.33.15`, `1.34.14`, `1.35.11`, `1.36.7`, and `1.37.3` (CVSS 8.8; workaround KB467718) arrived December 22, while vSphere Supervisor (`9.1.x`, `9.0.x`, `8.x`, `5.x`), Data Services Manager (`9.x.x`, `2.x`, `5.x`), and TKGm `5.x` remain patch pending (workarounds KB467719, KB467771, KB467929). Check VCF Automation deployments for enabled Supervisors; Supervisor Kubernetes `1.32`/`1.33` should move to `1.34` or later.
- **VMSA-2026-0012.1 (Critical, CVSS 4.4–9.3) — 13 flaws, no workarounds:** Published December 17 and updated December 18, [VMSA-2026-0012.1](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/39937) covers 13 privately reported CVEs (`CVE-2026-149556`–`149568`) with no reported exploitation. Three CVSS 9.3 host-execution bugs affect SVGA with 3D enabled (`CVE-2026-149556`, ESX/Workstation/Fusion), 9PFS (`CVE-2026-149557`, off by default), and VMXNET3 (`CVE-2026-149558`, Workstation/Fusion). Three Important vCenter bugs hit SMB backups (`CVE-2026-149565`, 8.8), sendmail (`CVE-2026-149566`, 7.2), and API Gateway SSRF (`CVE-2026-149567`, 7.2). Fixes: ESX `9.1.2.0` (`25946735`), `9.0.2.0200` (`25953133`), `8.0 U3m` (`25926933`), VCF `5.2.5`; vCenter `9.1.2.0100`, `9.0.2.0400` (added December 18), `8.0 U3n` (async patch for VCF 5.x, KB344935); Workstation/Fusion `26H2`; Remote Console `13.1.2`.

#### Patches, releases and release notes

- **VCF 9.1.2.0100 Express Patches:** December 17 [vCenter 9.1.2.0100](https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vcf-9-0-and-later/9-1/release-notes/patch-releases-9-1-2-x/vcenter-9-1-2-x-release-notes.html) (Build `26005978`) and live-patchable [ESX 9.1.2.0100](https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vcf-9-0-and-later/9-1/release-notes/patch-releases-9-1-2-x/esx-9-1-2-x-release-notes.html) (Build `26015476`) must be paired to resolve >256 KiB NFC transfer failures; revert KB464008's `buffersize` workaround afterward. Known issue: vCenter `9.1.2.0100` rejects semicolons (`;`) in SMB backup folder paths.
- **vCenter 9.0.2.0400 and 8.0 U3n:** [vCenter 9.0.2.0400](https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vcf-9-0-and-later/9-0/release-notes/patch-releases-9-0-0-x/vsphere/vcenter/vcenter-9-0-2-0400-release-notes.html) (Build `26013648`, December 18) and [8.0 U3n](https://techdocs.broadcom.com/us/en/vmware-cis/vsphere/vsphere/8-0/release-notes/vcenter-server-update-and-patch-release-notes/vsphere-vcenter-server-80u3n-release-notes.html) (Build `26005925`, December 17) ship VMSA-2026-0012 fixes. On Supervisor-enabled systems, `9.0.2.0400` temporarily blocks upgrading to vCenter `9.1.x` until an upcoming `9.1.1` Express Patch restores Kubernetes version overlap.
- **VKr updates and VCF-AI Fling 0.2.0:** New [VKr releases](https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vcf-service-administration-and-development/9-1/release-notes/vmware-vkr-release-notes.html) (`1.33.15`–`1.37.3`) address VMSA-2026-0013.1. Broadcom's December 18 [VCF blog](https://blogs.vmware.com/cloud-foundation/2026/12/18/a-brief-look-at-vcf-agentic-ai-hub-technology-preview-edition-with-vsan/) introduced VCF Agentic AI Hub (VCF-AI) Fling `0.2.0`, adding a web UI, BYO-LLM support, and live networking, log, and vSAN diagnostic agents atop its MCP server.

#### VMware cloud ecosystem

- **Amazon EVS:** On December 17, [AWS added](https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-evs-i7ie-metal-24xl-sizer/) `i7ie.metal-24xl` hosts (96 vCPUs, 768 GiB RAM, 60 TB local NVMe for vSAN, up to 45% lower storage cost/GB vs `i7i`) for VCF `9.0.x`/`9.1.x`, plus the open-source Amazon EVS Sizer for RVTools-based planning.

#### Business

- **iNet moves to HPE Morpheus:** Japanese managed cloud provider iNet is replacing its VMware-based cloud with HPE Morpheus after rising software costs squeezed margins, [The Register reported December 17](https://www.theregister.com/virtualization/2026/12/17/hpe-displaces-vmware-at-japanese-managed-cloud-provider-inet/5317171).

#### Architect's assessment

VCF 9.0 teams running Supervisor face a hard sequencing choice: patch to vCenter `9.0.2.0400` now for VMSA-2026-0012 or wait for the `9.1.1` Express Patch that unblocks `9.1.x` upgrades. Move VKS clusters onto the patched VKr releases first while keeping KB467719, KB467771, and KB467929 active across Supervisor, DSM, and TKGm, including implicit VCF Automation Supervisors. Check VMs for 3D acceleration and SMB backup paths for semicolons before patching, and pair vCenter with ESX `9.1.2.0100`. Amazon EVS's 60 TB hosts sharpen storage-heavy public-cloud TCO, while iNet's exit reflects continuing service-provider margin pressure.

#### Outlook

- Watch for Supervisor, DSM, and TKGm `5.x` patches under VMSA-2026-0013.
- Watch for the `9.1.1` Express Patch reopening vCenter `9.0.2.0400` → `9.1.x` upgrades.
- HashiCorp's extended retention for HCP Terraform audit logs (HCSEC-2026-64) expires December 28 for Standard and Premium tier customers. [HashiCorp status](https://status.hashicorp.com/incidents/01M9W3KK98B4ENHPNQQ8FFCM7A)
