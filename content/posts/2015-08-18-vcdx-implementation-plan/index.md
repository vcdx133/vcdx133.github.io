---
title: "VCDX – Implementation Plan"
date: "2015-08-18T13:33:44+03:00"
lastmod: "2017-09-07T08:35:45-04:00"
slug: "vcdx-implementation-plan"
url: "/2015/08/18/vcdx-implementation-plan/"
description: "Every VCDX submission requires an Implementation Plan. This post covers the standard activities that should be included and how to align your Project Schedule with the VCDX programme."
categories:
  - "VCDX"
tags:
  - "Deep-Dive"
  - "Implementation Plan"
  - "VCDX"
wp_id: 5210
showComments: false
featureimage: "feature.jpg"
---

Every VCDX submission requires an Implementation Plan.  This post covers the standard activities that should be included and how to align your Project Schedule with the VCDX programme.

<div class="vcdx-badges">
<img src="/wp-content/uploads/2026/12/vcdx-badges-combined.png" alt="VMware Certified Design Expert (retired) and VMware Certified Distinguished Expert, VMware Cloud Foundation Architect (new)" width="928" height="195">
</div>

> **_NOTE:_** The **[VMware Certified Design Expert](https://docs.broadcom.com/doc/vmw-certified-design-expert-program-overview)** program has been retired and replaced by the **[VMware Certified Distinguished Expert](https://www.broadcom.com/support/education/vmware/certification/vcdx)** program. The **VCDX** acronym is retained, and has shifted from technology-based tracks to role-based VMware Cloud Foundation (VCF) tracks: Architect, Administrator, and Support. This content is still relevant if you are pursuing the VCDX VCF-Architect role certification.

[List of articles in my VCDX Deep-Dive series (more than 60 posts)](https://vcdx133.com/2015/01/27/vcdx-series/)

A standard, **Project Schedule “101”** looks like this:

- **Project Kickoff**
- **Requirements Workshops** – What does the customer want?  What does the customer need?
- **Design Phase** – Develop the Architecture Design and Supporting documentation
- **Design Verification** – Peer Reviews, Lab build, Budget Justification, RFPs, etc.
- **Ordering of BoM** – Delivery of Hardware (if required) should take around 4-8 weeks (depending upon location) and Software is within a week (licence keys and support activation, since most software can be downloaded at any time).
- **Pre-Requisite Infrastructure** – non-vSphere touch-points to your design (VCDX-DCV)
- **Training of Staff** – (if necessary)
- **Configuration** – Build the solution as per the Configuration Guide
- **Testing** – Functional, Integration, Reliability and Performance testing as per the Test Plan
- **Soft-Launch** – Validate the Standard Operating Procedures and allow a pilot group of users onto the solution
- **Vendor Resident Engineers** – To support the first few months of Go-Live (if necessary)
- **Go-Live** – Everything is verified and meets the customer requirements
- **Migration** – P2V conversions, V2V migrations (if necessary)
- **Project Completion**

Irrespective of whether your VCDX project is wholly fictitious, partially fictitious or completely real, was never implemented, was implemented recently or will be implemented in the future, it makes sense to **align your Project Schedule with the actual VCDX Submission and Defence dates (60 day window).  Why, I hear you ask?**

After you submit your design, you will find flaws and weaknesses (your “attack surface”), since **no design is perfect**.  Part of your “story” when presenting to the panel, will be the detection and remediation of these flaws and weaknesses during the Configuration, Testing and Soft-launch phases.  The reason we Test and Soft-launch is to verify that the design meets the customer requirements and **“feedback” any problems back into the design** to improve it.

During your presentation, you are detailing the highlights of your design and how you detected and fixed any defects.  So, the more recent and interactive the timeline, the more real and convincing your dialogue and explanations will be.

The only caveat to this strategy, is using EOL hardware/software from an ancient project (3 plus years ago).  This makes it difficult to justify the risk of using EOL infrastructure.  My advice, update the solution accordingly before submission.

[![VCDX_Implementation_Plan](/wp-content/uploads/2026/12/vcdx_implementation_plan3.png)](/wp-content/uploads/2026/12/vcdx_implementation_plan3.png)
