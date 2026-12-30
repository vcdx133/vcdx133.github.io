---
title: "VCDX – Great Logical Design"
date: "2015-05-06T14:19:22+03:00"
lastmod: "2017-09-08T10:51:45-04:00"
slug: "vcdx-great-logical-design"
url: "/2015/05/06/vcdx-great-logical-design/"
description: "As Enterprise Architects we instinctively understand the purpose of the Conceptual Model (Requirements, Constraints and Assumptions) and the Physical Design (Vendor XYZ, Product A with setting B). Unfortunately, the Logical Design is something most architects struggle with, because it is abstract an"
categories:
  - "VCDX"
tags:
  - "Logical Design"
  - "VCDX"
wp_id: 4527
showComments: true
---

As Enterprise Architects we **instinctively understand** the purpose of the **Conceptual Model** (Requirements, Constraints and Assumptions) and the **Physical Design** (Vendor XYZ, Product A with setting B).  Unfortunately, the **Logical Design is something most architects struggle with, because it is abstract and theoretical.**  This is very common with Enterprise Architects who have been working with one vendor for a long time, because they are so used to building designs where Vendor XYZ has been preselected, that they overlook the need to provide a future possibility for other vendors.

Note: The VCDX program accepts the referencing of VMware technology in the Logical Design section, as long as the Physical Design section covers the VMware technology software version selection and justification.

<div class="vcdx-badges">
<img src="/wp-content/uploads/2026/12/vcdx-badges-combined.png" alt="VMware Certified Design Expert (retired) and VMware Certified Distinguished Expert, VMware Cloud Foundation Architect (new)" width="928" height="195">
</div>

> **_NOTE:_** The **[VMware Certified Design Expert](https://docs.broadcom.com/doc/vmw-certified-design-expert-program-overview)** program has been retired and replaced by the **[VMware Certified Distinguished Expert](https://www.broadcom.com/support/education/vmware/certification/vcdx)** program. The **VCDX** acronym is retained, and has shifted from technology-based tracks to role-based VMware Cloud Foundation (VCF) tracks: Architect, Administrator, and Support. This content is still relevant if you are pursuing the VCDX VCF-Architect role certification.

[List of articles in my VCDX Deep-Dive series (more than 60 posts)](https://vcdx133.com/2015/01/27/vcdx-series/)

**What is the purpose of a Logical Design?**  The Logical Design **captures the vendor agnostic, functional specification** of what you are trying to achieve.  **It should not mention vendor specific technologies**, because you want to be able to give your Conceptual Model and Logical Design to two or more vendors and ask them to produce a Physical Design that matches your requirements.

If you **skip the Logical Design** (most architects do), you **lock yourself into one particular vendor** and **miss the opportunity of capturing and distilling your exact functional requirements.**  This leads to **vendor preselection and railroading your customer** into a solution that may be **too expensive or complicated** than what is actually needed.

A **great Logical Design** also allows you to **future-proof your architecture design** by having the option of **selecting another vendor at a later time.**

When you review a Logical Design, ask yourself, could I give this to any vendor Subject Matter Expert (SME) to develop a Physical Design?  Are there any vendor specific technologies mentioned that would preclude another vendor from developing a Physical Design?

As you develop your Logical Design, ask yourself exactly what functions you need to meet your business requirements.  Not easy to document, but it becomes less difficult with practice and you will build a library of Logical Design decisions that you can re-use in your future work.

**Examples of bad Logical Design decisions (VMware vSphere/View is pre-selected with Cisco UCS, Windows Server 2012 R2 and Oracle 12c):**

1. Three or more ESXi Hosts will be required per HA/DRS Cluster
2. vSphere HA will be used for protection against host failures and VM failures
3. vSphere DRS will be used to provide workload balancing across each ESXi cluster
4. A separate vCenter Server will be used for the View infrastructure
5. The ESXi cluster Cisco UCS C440 hosts must be installed across multiple racks
6. vCenter will be deployed to Windows Server 2012 R2
7. vCenter will use an Oracle 12c Enterprise Database
8. vSphere will only use Fiber Channel storage

In fact, what you see above are Physical Design decisions masquerading as Logical Design decisions.

**Rewritten as great Logical Design decisions (all vendors now have a chance):**

1. Three or more hypervisor hosts will be required per compute cluster
2. The hypervisor “workload protection mechanism” will provide the ability to restart Virtual Machines if either the Host, Virtual Machine or Virtual Machine Application fails
3. The Virtual Infrastructure Management platform will provide a workload resource balancing mechanism that will optimise the use of CPU, RAM, Network and Storage resources across the cluster of hypervisor hosts
4. A separate Virtualisation Infrastructure Management platform will be used to separate Virtual Desktop Infrastructure and Virtual Server Infrastructure
5. Clustered hypervisor hosts must be spanned across multiple blade server chassis and/or rack-mounted servers in separate racks
6. The Virtual Infrastructure Management platform can be deployed as a virtual appliance or application installation to an existing Guest Operating System
7. The Virtual Infrastructure Management platform can use an internal or external database
8. The hypervisor host will support Block-based and IP-based storage
