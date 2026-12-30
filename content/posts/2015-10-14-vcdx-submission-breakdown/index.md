---
title: "VCDX – Submission Breakdown"
date: "2015-10-14T12:05:17+03:00"
lastmod: "2018-08-19T19:19:53-04:00"
slug: "vcdx-submission-breakdown"
url: "/2015/10/14/vcdx-submission-breakdown/"
description: "Last week I submitted my NPX document bundle to the Nutanix Platform eXpert program. I was reflecting on how my design skills have evolved over the last three years and wondered how that translated into actual metrics. So I went through my last four major design submissions and came up with the foll"
categories:
  - "VCDX"
tags:
  - "Deep-Dive"
  - "Submission Breakdown"
  - "VCDX"
wp_id: 5524
showComments: false
featureimage: "feature.jpg"
---

Last week I submitted my NPX document bundle to the [Nutanix Platform eXpert program](https://vcdx133.com/2015/03/17/nutanix-platform-expert-vcdx-squared/).  I was reflecting on how my design skills have evolved over the last three years and wondered how that translated into actual metrics.  So I went through my last four major design submissions and came up with the following figures.

**Update – I have added the VCDX-CMA statistics from my joint submission with [Gregg Robertson, VCDX#205](https://twitter.com/GreggRobertson5), and [Andrea Siviero](https://twitter.com/asivix). And my VCDX-DTM statistics for my joint submission with Wayne Conrad, NPX#13.**

<div class="vcdx-badges">
<img src="/wp-content/uploads/2026/12/vcdx-badges-combined.png" alt="VMware Certified Design Expert (retired) and VMware Certified Distinguished Expert, VMware Cloud Foundation Architect (new)" width="928" height="195">
</div>

> **_NOTE:_** The **[VMware Certified Design Expert](https://docs.broadcom.com/doc/vmw-certified-design-expert-program-overview)** program has been retired and replaced by the **[VMware Certified Distinguished Expert](https://www.broadcom.com/support/education/vmware/certification/vcdx)** program. The **VCDX** acronym is retained, and has shifted from technology-based tracks to role-based VMware Cloud Foundation (VCF) tracks: Architect, Administrator, and Support. This content is still relevant if you are pursuing the VCDX VCF-Architect role certification.

[List of articles in my VCDX Deep-Dive series (more than 60 posts)](https://vcdx133.com/2015/01/27/vcdx-series/)

| Year | 2013 | 2014 | 2015 | 2015 | 2016 | 2018 |
| --- | --- | --- | --- | --- | --- | --- |
| Area | VCDX-DCV #1 | VCDX-DCV #2 | VCDX-NV | NPX | VCDX-CMA | VCDX-DTM #1 |
| Conceptual Model (# of R,C,A) | 34 | 45 | 32 | 43 | 32 | 24 |
| # of Logical Design Decisions | 49 | 67 | 30 | 63 | 68 | 61 |
| # of Physical Design Decisions | 99 | 131 | 64 | 104 | 166 | 103 |
| # of Risks | 7 | 46 | 30 | 70 | 114 | 80 |
| # of Implementation Tasks | 91 | 93 | 63 | 87 | 65 | 57 |
| # of Configuration Settings | 56 | 147 | 133 | 68 | 50 | 52 |
| # of Tests | 116 | 96 | 72 | 70 | 142 | 32 |
| # of Standard Operating Procedures | 49 | 52 | 63 | 45 | 140 | 151 |
| # of PDFs | 33 | 34 | 13 | 16 | 13 | 10 |
| # of Pages | 928 | 946 | 333 | 424 | 528 | 335 |

**What are the differences between my first major design and my most recent?**

- **Update – Detailed Test Plan and SOPs –** For my VCDX-CMA joint submission (with [Gregg Robertson, VCDX#205](https://twitter.com/GreggRobertson5), and [Andrea Siviero](https://twitter.com/asivix)), we took the time to produce a complete set of detailed tests and procedures for the vRealize Suite.
- **Brevity** – My readership is comprised of experts, so there is no need to explain the technology.  Provide the justification for each decision made, the impact and any associated risks.
- **Structure and Referencing** – Every Requirement, Constraint, Assumption, Design Decision, Risk, Implementation Task, Configuration Setting, Test and Procedure has a unique reference code.  This makes the design very easy to read and cross-reference (very important for Solution Metrics point below).
- **Logical Design** – [Vendor-agnostic design decisions.](https://vcdx133.com/2015/05/06/vcdx-great-logical-design/)  I only talk about the function of the technology and leave the vendor selection for the Physical Design.
- **Risks** – Every technology decision you make has Pros and Cons, you need to fully understand the Risks that your design decisions have and then mitigate them.  There is no such thing as a risk-free design, you need to make sure that the Pros and Cons of the solution align with the Business Requirements of your Customer.
- **Page Count** – Rather than include every document related to the solution, just include the URLs pertinent to the scope of the design.  You can also summarise lengthy internal documents (not available on the Internet) as an Appendix in your design submission (in your own words).
- **Scope** – My designs cover all areas of the blueprint, however when it comes to the supporting documentation, I only address the actual technology area (eg. vSphere, NSX) and any touch points it has with the rest of the solution (eg. vROps, Enterprise services such as: SMTP, LDAP, NTP, Syslog).  In my Bill of Materials, I provide the list of “Enterprise Services” that I am expecting to consume and provide them in the Implementation Plan as Prerequisite Tasks that must be completed before we can begin.
- **Solution Metrics** – I spend a lot of time making sure that my entire design and supporting documents are linked together and that all Customer Requirements are being met.
- **Document Structure** – My document templates have matured and evolved over time, this is the current incarnation of what I submit:
  - **Read Me First** – Contains the list of PDFs in the document submission with a short description of each (very similar to this bullet point list).
  - **Program Application** – Downloaded from VMware.com/Nutanix.com and completed by me.
  - **Candidate Agreement** – Signed original, scanned to PDF.
  - **Overview** – Explains the design methodology and linkage between documents.
  - **Architecture Design** – Conceptual Model, Logical Design and Physical Design; broken into technology areas, including the Bill of Materials, Current State, Operational Readiness Assessment and Risk Analysis.
  - **Implementation Plan** – Overview of Project Plan and Gantt chart in document format with required resources and a Migration Plan.
  - **Configuration Guide** – Links to vendor documents and product configuration settings.
  - **Test Plan** – Functional, Integration, Reliability and Performance Tests with a detailed test template.
  - **Standard Operating Procedures** – Required procedures in table format with a detailed procedure template.
  - **Blueprints** – Logical and Physical design blueprints, broken into technology areas.
  - **Solution Metrics** – Provides an analysis of the Architecture Design and Supporting documentation, including a requirements matrix.
