---
title: "The State of VCDX (2026)"
date: "2026-09-06T16:42:18-04:00"
lastmod: "2026-11-25T09:22:20-05:00"
slug: "the-state-of-vcdx-2026"
url: "/2026/09/06/the-state-of-vcdx-2026/"
description: "The VMware Certified Design Expert (original VCDX) program has been retired. Original VCDX has been replaced by the VMware Certified Distinguished Expert (revamped VCDX) program, which was announced in 2025. The rest of this article will use original VCDX and revamped VCDX to distinguish between the"
categories:
  - "Architecture Design & Strategy"
  - "VCDX"
  - "VMware"
tags:
  - "Cloud"
  - "Technology"
  - "VCF"
  - "VMware"
wp_id: 10012
showComments: false
featureimage: "feature.jpg"
---

<div class="vcdx-badges">
<img src="/wp-content/uploads/2026/12/vcdx-badges-combined.png" alt="VMware Certified Design Expert (retired) and VMware Certified Distinguished Expert, VMware Cloud Foundation Architect (new)" width="928" height="195">
</div>

[List of articles in my VCDX Deep-Dive series (more than 60 posts)](https://vcdx133.com/2015/01/27/vcdx-series/)

The VMware Certified Design Expert (original VCDX) program has been retired. Original VCDX has been replaced by the VMware Certified Distinguished Expert (revamped VCDX) program, which was [announced in 2025](https://blogs.vmware.com/cloud-foundation/2025/11/13/the-next-evolution-of-vmware-certified-distinguished-expert-vcdx-certification/). The rest of this article will use **original VCDX** and **revamped VCDX** to distinguish between the old and new.

**Update –** Revamped VCDX was launched on August 15, 2026, and VCDX-VCF Architect credentials were assigned on November 13, 2026, to the first revamped VCDX candidate that passed earlier in the week (VCDX#304) and the original VCDXs that met the VCP/VCAP VCF certification requirements.

The original VCDX program had four technology tracks: Data Center Virtualization (VMware vSphere), Cloud Management Automation (VMware vCloud Director and VMware vRealize/Aria Automation), Network Virtualization (VMware NSX), and Desktop/End User Computing (VMware Horizon and VMware Workspace ONE). The certification pre-requisites included technology specific VCP, VCIX (VCAP deploy exam via live lab administration), and a VCAP design exam before submitting an architectural design package to the VCDX program before being invited to a panel defense.

That all changed when Broadcom acquired VMware from Dell Technologies in November 2023 and proceeded to revamp the VMware organization and solution stack. VMware Horizon and VMware Workspace ONE were sold off to become [Omnissa](https://omnissa.com), and Broadcom doubled down on VMware Cloud Foundation (VCF) as being the way to consume the entire suite at scale. No more picking and choosing which solution and license components you wanted to use. The first exception was vSphere customers could consume vSphere and VCF Operations Manager with VMware vSphere Foundation (VVF). The second exception was the VMware Application Networking and Security (ANS) solution stack being an optional add-on to VCF.

These changes have been executed in [VMware Cloud Foundation 9.0 (2025)](https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vcf-9-0-and-later/9-0.html), [VMware Cloud Foundation 9.1 (2026)](https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vcf-9-0-and-later/9-1.html), with future versions of VCF coming each year. Major architectural changes in the VCF control plane have been made as Broadcom moves VCF to their desired target state. The first major change to mention is the move from license keys to license files with a dedicated License Server running in VCF paired with the customer’s Broadcom Business Console tracking license usage. The second major change is the containerization of the control plane with the VCF Management Services Platform (VMSP/VSP) where services like VCF Fleet Manager and VCF Operations for Logs run as containers (no more OVA appliances). The third major change is the convergence of vCloud Director (vCD) and Aria Automation into VCF Automation.

The revamped VCDX program has changed from being technology-based to role-based, with the Architect, Administrator, and Support roles (see diagram below). To achieve the revamped VCDX, you have to complete the relevant role-based VCP and VCAP, and three technology domain VCAPs (VKS VCAP is mandatory) and then apply to the revamped VCDX program as a VCDX candidate.

[![](/wp-content/uploads/2026/09/revamped-vcdx-path.png)](/wp-content/uploads/2026/09/revamped-vcdx-path.png)

This diagram was sourced from [NTPRO.NL](https://www.ntpro.nl/blog/archives/3845-Introducing-the-VMware-Certified-Distinguished-Expert-VCDX-A-New-Era-for-Elite-Private-Cloud-Professionals.html). I have not seen it anywhere on the Broadcom site.

**Has the revamped VCDX program fully launched?**

There were reports on [LinkedIn of a revamped VCDX VCF Architect defense panel being held at VMware Explore 2026 last week](https://lnkd.in/p/euAr-3cy). The [revamped VCDX VCF Architect Credly badge has been published by Broadcom](https://www.credly.com/org/broadcom/badge/vmware-certified-distinguished-expert-vmware-cloud-), but I have not seen it awarded to anyone yet (myself included). The revamped VCDX VCF Administrator and VCDX VCF Support badges do not exist yet. Original VCDX holders will be grandfathered into revamped VCDX when they complete the VCP and VCAP certification requirements; they will not need to defend before a panel again (see program overview PDF link in next section below).

**Update –** Revamped VCDX was launched on August 15, 2026, and VCDX-VCF Architect credentials were assigned on November 13, 2026, to the first revamped VCDX candidate that passed earlier in the week (VCDX#304) and the original VCDXs that met the VCP/VCAP VCF certification requirements.

The three role-based VCF VCP exams are available (Architect, Administrator, and Support). Five of the eight technology VCF VCAP exams (Network, Storage, VKS, Automation, and Operations) are available, and the three role-based VCF VCAP exams are available (Architect, Administrator, and Support). Pearson VUE also lists the revamped VCDX Architect Candidate exam (4V0-01.26) as available (not sure if this is another exam or a way to apply for the panel defense).

**Update –** The 4V0-01.26 catalog item in PearsonVUE is the mechanism to pay the $250 VCDX VCF application fee to Broadcom.

**Where can I find out more about the revamped VCDX program?**

Visit these Broadcom resources:

- **Update –** [Revamped VCDX Handbook](https://docs.broadcom.com/docs/vcdx-handbook)
- **Update –** [Revamped VCDX Architect Design Portfolio Guidance](https://docs.broadcom.com/docs/vcdx-architect-design-document)
- **Update –** [Revamped VCDX Application Form](https://broadcomcx.pdx1.qualtrics.com/jfe9/preview/previewId/f3f112cf-9371-455a-900e-e42d7023f4b0/SV_8BvyTnLv3htHe3s?Q_CHL=preview&Q_SurveyVersionID=current)
- **Update –** [Revamped VCDX Architect Exam Blueprint](https://docs.broadcom.com/docs/vcdx-architect-exam-blueprint)
- **Update –** [Revamped VCDX FAQ](https://docs.broadcom.com/docs/vcdx-certification-program-overview)
- [Revamped VCDX 2025 Blog Post](https://blogs.vmware.com/cloud-foundation/2025/11/13/the-next-evolution-of-vmware-certified-distinguished-expert-vcdx-certification/)
- [Revamped VCDX 2026 Blog Post](https://blogs.vmware.com/cloud-foundation/2026/08/31/elevate-your-enterprise-value-with-new-vcap-and-vcdx-certifications/)
- [VMware Cloud Foundation VCP and VCAP exams](https://www.broadcom.com/support/education/vmware/certification)
- [Revamped VCDX certification page](https://www.broadcom.com/support/education/vmware/certification/vcdx-application-defense)
- [Revamped VCDX certification program overview (PDF)](https://www.vmware.com/docs/vcdx-certification-program-overview)
- [VMware Cloud Foundation Certification Paths (currently 2025 version)](https://docs.broadcom.com/doc/vmw-certification-paths)

**Is the revamped VCDX at the same level of validation as the original VCDX?**

**Update –** I think it is a broader test across the entire VMware Cloud Foundation software stack and not as deep as the original VCDX, which focused on one product area only.

**Update –** from listening to a few podcasts with Broadcom explaining the revamped VCDX program:

- VCDX defense cost is $250.
- VCDX VCF Architect candidate submits a design package to be reviewed. If accepted, they can then defend VCDX VCF Architect with the panel.
- VCDX VCF Architect panel defense is 60 minutes with a design scenario only. You do not need to present your submitted design (this was an original VCDX requirement).

**How can you tell if someone is an original VCDX?**

The [Broadcom academic transcript](https://www.certmetrics.com/vmware/public/transcript.aspx?transcript=33L6R3W2CF442P5V) does not show expired certifications (see image below), so you will have to rely upon Credly badges from the original VCDX certified individual. The Credly badge with the original VCDX number will still list the technology tracks and is current (not expired).

**Update –** original VCDX entries now appear in the Broadcom academic transcript. It was apparently a processing error.

[![](/wp-content/uploads/2026/09/original-vcdx-expired.png)](/wp-content/uploads/2026/09/original-vcdx-expired.png)

Some examples:

- [VCDX#133 (DCV, CMA, NV, & DTM)](https://www.credly.com/badges/fb37cd1f-afc3-4ef5-9d38-43c8d8880092)
- [VCDX-DCV 5](https://www.credly.com/badges/f4a0f957-84df-434a-9f8c-97e75b4574b3)
- [VCDX-Cloud](https://www.credly.com/badges/2bb18183-9b24-4eee-b56b-4f2e0644cb9a)
- [VCDX-NV](https://www.credly.com/badges/b13e082f-97dc-4258-b4b8-448d4af28275)
- [VCDX-CMA 7](https://www.credly.com/badges/b77b6f33-2059-4956-bc6d-a8e42e903e96)
- [VCDX-DCV 6](https://www.credly.com/badges/ab8e6ad8-ef86-41d2-a998-63f09f00b58c)
- [VCDX-DTM 6](https://www.credly.com/badges/93fd9b2f-c263-4eb8-8263-d83279ce0c17)
- [VCDX-NV 6](https://www.credly.com/badges/cf4b9bf2-8443-4c6a-8381-8904f0c0a435)
- [VCDX-DTM 2019](https://www.credly.com/badges/dc73904e-5548-4d05-800f-b2d0ce61667e)
- [VCDX-NV 2020](https://www.credly.com/badges/92eb7440-db89-45a6-bd38-eefd25a9f379)
- [VCDX-DCV 2020](https://www.credly.com/badges/e4aaacab-e71d-473e-9287-d62a891b59d4)
- [VCDX-DCV 2021](https://www.credly.com/badges/a0108b22-8522-40b9-b5c7-9dc0069f6d55)
- [VCDX-NV 2021](https://www.credly.com/badges/ce85341c-ce87-4b6b-bcd4-a8293dafc959)
- [VCDX-CMA 2021](https://www.credly.com/badges/863cc435-c9ee-4787-8d3c-21e135a9e7a8)
- [VCDX-DCV 2023](https://www.credly.com/badges/d86cb3bb-cdf8-424f-af8c-51823bf4a116)
- [VCDX-NV 2024](https://www.credly.com/badges/9f838176-f3dd-48e4-b5be-e4dccbfdeef0)
- [VCDX-CMA 2024](https://www.credly.com/badges/841c6c6e-9024-4d51-a701-936c5e20115c)
- [VCDX-EUC 2024](https://www.credly.com/badges/abfe42f6-d9cd-4630-b5ed-ddc4163c0d04)

**How to tell if someone is a revamped VCDX?**

Their Broadcom academic transcript will list it and their Credly badge for the revamped VCDX role will be valid.

Some examples:

- [VCDX-VCF Architect Credly badge](https://www.credly.com/badges/15b28936-1e26-49ed-8620-a19c5862ddd5)
- [VCDX-VCF Architect credential in Broadcom academic transcript (filter for “VMware Certified Distinguished Expert”)](https://cp.certmetrics.com/vmware/en/public/transcript/33L6R3W2CF442P5V)
