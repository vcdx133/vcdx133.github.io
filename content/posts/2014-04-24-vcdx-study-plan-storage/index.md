---
title: "VCDX Study Plan – Storage"
date: "2014-04-24T09:40:33+03:00"
lastmod: "2017-09-26T18:35:56-04:00"
slug: "vcdx-study-plan-storage"
url: "/2014/04/24/vcdx-study-plan-storage/"
description: "The essential VCDX study plan for storage."
categories:
  - "VCDX"
tags:
  - "Storage"
  - "Study"
  - "VCAP"
  - "VCDX"
  - "VCP"
wp_id: 11
showComments: false
---

The essential VCDX study plan for storage.

<div class="vcdx-badges">
<img src="/wp-content/uploads/2026/12/vcdx-badges-combined.png" alt="VMware Certified Design Expert (retired) and VMware Certified Distinguished Expert, VMware Cloud Foundation Architect (new)" width="928" height="195">
</div>

> **_NOTE:_** The **VMware Certified Design Expert** program has been retired and replaced by the **[VMware Certified Distinguished Expert](https://www.broadcom.com/support/education/vmware/certification/vcdx)** program. The **VCDX** acronym is retained, and has shifted from technology-based tracks to role-based VMware Cloud Foundation (VCF) tracks: Architect, Administrator, and Support. This content is still relevant if you are pursuing the VCDX VCF-Architect role certification.

[List of articles in my VCDX Deep-Dive series (more than 60 posts)](https://vcdx133.com/2015/01/27/vcdx-series/)

Here is the list (in no particular order, I typed them as they occurred to me):

- vSphere Storage Mechanisms
- Datastores, SIOC, SDRS, Adaptive Queuing, DSNRO
- Disk types
- RAID configurations
- Disk failure rebuild times
- IOPS, I/O Sizes, Latency, Throughput
- Storage Protocols – Pros/Cons
- How to implement FC/FCoE/iSCSI/NAS in vSphere
- Scale/Sizing
- Centralised shared storage versus Scale-out storage
- Multi-Pathing – VMware and 3rd Party
- FC Zoning
- Manufacturer Interop
- NPV/NPIV
- Queues/Buffers
- FCoE/CNA
- iSCSI/NAS
- Storage Replication – Synchronous/Asynchronous
- Stretched Clusters/Metro Clusters
- Storage Array Types – Active/Active, Active/Passive, ALUA
- Global Cache
- VMware vSAN
- Nutanix – NDFS
- SimpliVity – OmniStack
- VMware vFRC
- PernixData R/W Caching
- LUN Sizing – Adaptive/Predictive
- Auto-Tiering
- VAAI primitives for FC/NAS
- VMFS/NFS
- RDMs
- Who are the players in the storage space?

Resources you may want to consider:

- [Cormac Hogan](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQAiG_CSKE1KQ4e3qJBdRlftAeRcWrTBoZtSaQjdqchXltA) VSAN, vSphere Storage
- [Duncan Epping](https://www.yellow-bricks.com/) VSAN, vSphere Storage
- [Frank Denneman](https://frankdenneman.nl/) PernixData, vSphere Storage
- [Steven Poitras](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQCZpTXtOdmoQIWi2I9u8GlpAU7fPuW0Qc55iiuMvWpLcD8) – The Nutanix Bible
- [Software Defined Storage for Dummies](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQAa7BwREdfATYd7w5cffXfLATbWJyK1si3sHwahsRMwLdE) eBook by Nutanix
- [Storage Protocol Comparison White Paper](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQBiZQYm3VrORZxTLLyH9JPZAZKoMllimDcrvhHYD5Uq9HA) by VMware
- [Using EMC Symmetrix Storage in VMware vSphere Environments](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQDHYsilh0-YQJw5_iYzVeaeATGHUqthc3SOwLeb1AjAq9g)
- [Storage Implementation in vSphere 5.0](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQAQ9BDLcLoaRL657PRjWKxMASA1ibBzaLSHLHsc3kAUedM) (Vol.1), by Mostafa Khalil
- [EMC Networked Storage Concepts and Protocols](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQBFnVpQQZeWToJ8wV5b1qJdAV26iO0JbDaAWai_EuWZE6Q)
- [Storage Field Day](https://techfieldday.com/sfd/)

Validate these scenarios:

- My customer has a requirement for a Monster VM with a single vDisk of 200TB.  My design is using Fiber Channel storage to meet this requirement.  Will it work?
- My customer has an Air-Gap requirement for PCI compliance.  I want to use VMware vSAN for a 2 node cluster with Business Critical Apps.  Will it work?
