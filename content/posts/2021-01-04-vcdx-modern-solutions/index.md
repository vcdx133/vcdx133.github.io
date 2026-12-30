---
title: "VCDX – Modern Solutions"
date: "2021-01-04T17:24:00-05:00"
lastmod: "2022-12-03T14:51:22-05:00"
slug: "vcdx-modern-solutions"
url: "/2021/01/04/vcdx-modern-solutions/"
description: "In the last month I have been involved in a few VCDX mocks. One of the things I have been explaining to VCDX candidates is the importance of being knowledgeable about modern infrastructure design and being able to articulate the business value. List of articles in my VCDX Deep-Dive series (more than"
categories:
  - "Architecture Design & Strategy"
  - "NPX"
  - "VCDX"
tags:
  - "VCDX"
wp_id: 9334
showComments: false
---

In the last month I have been involved in a few VCDX mocks. One of the things I have been explaining to VCDX candidates is the importance of being knowledgeable about modern infrastructure design and being able to articulate the business value.

<div class="vcdx-badges">
<img src="/wp-content/uploads/2026/12/vcdx-badges-combined.png" alt="VMware Certified Design Expert (retired) and VMware Certified Distinguished Expert, VMware Cloud Foundation Architect (new)" width="928" height="195">
</div>

> **_NOTE:_** The **[VMware Certified Design Expert](https://docs.broadcom.com/doc/vmw-certified-design-expert-program-overview)** program has been retired and replaced by the **[VMware Certified Distinguished Expert](https://www.broadcom.com/support/education/vmware/certification/vcdx)** program. The **VCDX** acronym is retained, and has shifted from technology-based tracks to role-based VMware Cloud Foundation (VCF) tracks: Architect, Administrator, and Support. This content is still relevant if you are pursuing the VCDX VCF-Architect role certification.

[List of articles in my VCDX Deep-Dive series (more than 60 posts)](https://vcdx133.com/2015/01/27/vcdx-series/)

The way the VCDX blueprints are written, you are encouraged to design a “Build Your Own” solution, which is the antithesis of cloud and the SDDC. Which leads to VCDX candidates following the “BYO” route without considering and understanding how automation, cloud and the self-driving SDDC functions and adds value to a customer.

Am I saying you need to be an expert in VMware Cloud Foundation and VMware Cloud? No, but I am suggesting that you need to be aware of it and be able to describe how it works and articulate the business value realized.

What “modern” VMware solutions am I referring to? Solutions such as the entire suite in VMware Cloud (vRA Cloud, Log Insight Cloud, Cloud Health, Tanzu, etc.), VMware Cloud Foundation (including VCF on VxRail), [VMware Cloud on AWS (and all other hyperscaler VMware variants: Oracle, Microsoft, IBM, GCP, etc.)](https://www.simonlong.co.uk/blog/public-cloud-hosted-vmware-cloud-foundation-services/), VMware vRealize Suite Lifecycle Manager, Horizon 7 on VMC on AWS/Azure, etc. And understand how the VMware Validated Design (VVD) framework relates to these solutions.

In my opinion, here are some suggestions on how you can weave this into your VCDX submission and the panel defense:

- [Use the alternate design decision methodology in your VCDX submission to demonstrate your knowledge about a modern VMware design.](https://vcdx133.com/2017/11/27/vcdx-enhanced-design-decisions/)
- As you are presenting your design to the panel, explain how a constraint stopped you from using a modern VMware solution, but elaborate on how it would work if that constraint was removed.
- Design a hybrid topology, where the public cloud technology is a data center extension or disaster recovery service, but keep the on-site component as “BYO” (the part that aligns to your VCDX track – e.g. DCV is vSphere).
- During the Design Scenario, blend modern VMware solution design elements into your talk track.
