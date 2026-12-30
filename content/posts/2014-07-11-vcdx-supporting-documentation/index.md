---
title: "VCDX – Supporting Documentation"
date: "2014-07-11T17:31:07+03:00"
lastmod: "2017-09-15T12:26:34-04:00"
slug: "vcdx-supporting-documentation"
url: "/2014/07/11/vcdx-supporting-documentation/"
description: "Once you have finished your design documents, you then have to prepare the supporting documentation. The length of this task is very often underestimated by aspiring candidates, who either rush the job to make the submission and possibly have their application rejected due to incompleteness or miss "
categories:
  - "VCDX"
tags:
  - "Configuration Guide"
  - "Implementation Plan"
  - "Standard Operating Procedures"
  - "Test Plan"
  - "VCDX"
wp_id: 855
showComments: false
featureimage: "feature.jpg"
---

Once you have finished your design documents, you then have to prepare the supporting documentation.  The length of this task is very often underestimated by aspiring candidates, who either rush the job to make the submission and possibly have their application rejected due to incompleteness or miss their submission date.

<div class="vcdx-badges">
<img src="/wp-content/uploads/2026/12/vcdx-badges-combined.png" alt="VMware Certified Design Expert (retired) and VMware Certified Distinguished Expert, VMware Cloud Foundation Architect (new)" width="928" height="195">
</div>

> **_NOTE:_** The **[VMware Certified Design Expert](https://docs.broadcom.com/doc/vmw-certified-design-expert-program-overview)** program has been retired and replaced by the **[VMware Certified Distinguished Expert](https://www.broadcom.com/support/education/vmware/certification/vcdx)** program. The **VCDX** acronym is retained, and has shifted from technology-based tracks to role-based VMware Cloud Foundation (VCF) tracks: Architect, Administrator, and Support. This content is still relevant if you are pursuing the VCDX VCF-Architect role certification.

[List of articles in my VCDX Deep-Dive series (more than 60 posts)](https://vcdx133.com/2015/01/27/vcdx-series/)

I was planning on writing this post in the coming weeks, but a Twitter discussion with [Michael Webster](https://twitter.com/vcdxnz001) and [Will Huber](https://twitter.com/huberw) preempted it.

[![twitter_10July2014](/wp-content/uploads/2014/07/twitter_10july2014.jpg)](/wp-content/uploads/2014/07/twitter_10july2014.jpg)

This post provides some examples with the minimum information required for the supporting documentation to be considered “complete” and details the strategy to ensure that those documents completely cover the design.

The term “Supporting Documentation” refers to the following documents/sections from the VCDX Blueprint:

- Implementation Plan
- Configuration Guide
- Test Plan
- Standard Operating Procedures

Assuming you have [validated that your design meets your Customer’s Requirements](https://vcdx133.com/2014/07/09/vcdx-how-do-i-measure-if-my-customer-requirements-are-being-met/), you now have to ensure that your supporting documentation will allow the design to be implemented, configured, tested and operated successfully.  This is where we separate the men from the boys, so much effort has gone into the design process, you then need to marshal your resources and push through the creation of the supporting documentation.

The strategy is very simple, create a linked list that maps from each physical design decision to the Implementation Plan, Configuration Guide, Test Plan and the SOPs.  This is summarised in the diagram below:

[![VCDX_Documentation_Overview](/wp-content/uploads/2026/12/vcdx_documentation_overview.png)](/wp-content/uploads/2026/12/vcdx_documentation_overview.png)

It is very important to maintain a unique numbering system throughout all of your documentation; this will allow you to quickly verify that all components and scenarios are covered and then collate them into a matrix to ensure that nothing is missed.  For example: [supporting\_documentation\_template](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQCDkW6N7M13SaNuK79FxwSyAZtRYdWB4RkSHKFTIFutiac) and [supporting\_documentation\_matrix](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQDjokFmaYJuQbNUvKGjtzzLAYPyMbw8odyE0-OKrQeBNko).
