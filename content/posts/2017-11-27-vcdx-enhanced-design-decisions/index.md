---
title: "VCDX – Enhanced Design Decisions"
date: "2017-11-27T09:26:49-05:00"
lastmod: "2017-11-29T09:10:23-05:00"
slug: "vcdx-enhanced-design-decisions"
url: "/2017/11/27/vcdx-enhanced-design-decisions/"
description: "As a VCDX Mentor and NPX Panelist, I review many designs. During a recent review I saw an interesting twist to the design documentation that could be of benefit to all VCDX and NPX candidates."
categories:
  - "NPX"
  - "VCDX"
tags:
  - "Enhanced Design Decisions"
  - "NPX"
  - "VCDX"
wp_id: 7867
showComments: true
featureimage: "feature.jpg"
---

As a VCDX Mentor and NPX Panelist, I review many designs. During a recent review I saw an interesting twist to the design documentation that could be of benefit to all VCDX and NPX candidates.

<div class="vcdx-badges">
<img src="/wp-content/uploads/2026/12/vcdx-badges-combined.png" alt="VMware Certified Design Expert (retired) and VMware Certified Distinguished Expert, VMware Cloud Foundation Architect (new)" width="928" height="195">
</div>

> **_NOTE:_** The **[VMware Certified Design Expert](https://docs.broadcom.com/doc/vmw-certified-design-expert-program-overview)** program has been retired and replaced by the **[VMware Certified Distinguished Expert](https://www.broadcom.com/support/education/vmware/certification/vcdx)** program. The **VCDX** acronym is retained, and has shifted from technology-based tracks to role-based VMware Cloud Foundation (VCF) tracks: Architect, Administrator, and Support. This content is still relevant if you are pursuing the VCDX VCF-Architect role certification.

[List of articles in my VCDX Deep-Dive series (more than 60 posts)](https://vcdx133.com/2015/01/27/vcdx-series/)

For each design decision made, the candidate had a “note” at the end of the justification that provided an “alternative” or “Plan B” design decision (including the justification) if the driving requirement or constraint was removed. To those of you that have read my previous [VCDX Deep-Dive blog posts](https://vcdx133.com/2015/01/27/vcdx-series/), this could sound like the “Requirements Conflict” field in a design decision, which is only used when a conflict exists. The “alternative” design decision field would be completed for each and every design decision.

*Why was this helpful to me as a reviewer?* It meant that the candidate was able to demonstrate additional expertise and depth of knowledge through the submission documentation. Which means that the candidate would have additional time during the defence to spend time scoring in other areas of the blueprint.

If you want to demonstrate your expertise to maximum effect through your submission documentation and have the highest possible pre-score walking into the defence, consider using “Enhanced Design Decisions” throughout your Architecture Design documentation.

Here is an example for VCDX-NV (Enhanced Design Decision highlighted in green):

|  |  |
|---|---|
| **Design Ref.** | PDD.NSXIC.4 |
| **Design Options** | Number of NSX Controllers |
| **Design Choice** | Three NSX Controllers will be deployed per NSX Manager |
| **Design Quality** | Availability, Performance, Recoverability |
| **Requirements Ref.** | LDD.NSXIC.3 |
| **Requirements Conflict** | None |
| **Justification** | Deployed into the stretched “Edge Clusters” across both sites. Allows the availability SLA to be met for the NSX control plane. |
| **Impact** | Highly available. Each NSX Controller should run on separate ESXi hosts using Anti-Affinity VM DRS rules or VM/Host DRS Groups could be used to pin the NSX Controllers to a single site. |
| **Risks** | Increased operational complexity. |
| **Alternative Design Choice** | A single NSX Controller could be deployed and vSphere Availability would be used as the protection mechanism across the stretched cluster with a lower availability SLA, however, this is an unsupported configuration. Deploying two NSX controllers only would prevent the election of the ZooKeeper master and is also an unsupported configuration. |

Thanks to [Anthony Burke](https://twitter.com/pandom_) and [Tim Davis](https://twitter.com/aldtd) for providing feedback on NSX Controller design.
