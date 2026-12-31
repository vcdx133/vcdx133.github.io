---
title: "Tech101 – Nutanix Virtual Computing Platform"
date: "2015-04-28T14:14:25+03:00"
lastmod: "2017-09-08T10:51:53-04:00"
slug: "tech101-nutanix-virtual-computing-platform"
url: "/2015/04/28/tech101-nutanix-virtual-computing-platform/"
description: "This post provides a Tech101 breakdown of the Nutanix Virtual Computing Platform. If you have heard the buzz-words “Nutanix”, “Web-Scale” and “Hyper-Convergence” and want to learn more about it, this post is for you. The Nutanix Virtual Computing Platform (VCP) is a Hyper-Converged Infrastructure so"
categories:
  - "Tech101"
tags:
  - "Nutanix"
  - "Tech101"
  - "VCP"
  - "Virtual Computing Platform"
wp_id: 4265
showComments: true
featureimage: "feature.jpg"
---

This post provides a Tech101 breakdown of the **Nutanix Virtual Computing Platform**.  If you have **heard the buzz-words** “Nutanix”, “Web-Scale” and “Hyper-Convergence” and want to learn more about it, this post is for you.

The Nutanix Virtual Computing Platform (VCP) is a **Hyper-Converged Infrastructure solution**.  Termed the **“iPhone” of infrastructure**, what is the big deal?

**Short answer:** Ease of use, fast deployment, linear scaling of performance with capacity and richness of product features.

**Why should you care?**  If you live in the world of monolithic and vertically scaled storage, you may have experienced the initial, massive cost of purchasing your storage solution with a 5 year ROI.  Then comes the honey-moon period where you experience amazing performance as workloads are moved to the new array.  Well before the 5 year ROI mark, you will probably experience performance degradation as the capacity of the array is consumed.  Which then initiates discussions with your storage vendor about how you need to spend another boatload of money adding additional controllers, SSDs and disks to the array.

Furthermore, think about **how long it takes** for the storage team, the server team and the network team to agree on a particular design for a project and the time it takes to order, deliver, install, configure and test that solution.  Have you ever asked yourself, **“There must be an easier way to do this?”**

**Enter Hyper-Convergence**, where you can now buy individual blocks of infrastructure at an entry price and quickly scale-out your solution (performance and capacity) one unit at a time as you grow.

**What is it?**  Nutanix has taken the “Web-Scale” infrastructure model of Google and Facebook and made it available to the Enterprise.  You buy a Nutanix Block (rack mounted chassis) that contains Nutanix Nodes (hosts), storage, power and cooling.  This creates a Nutanix Cluster (Software-Defined Storage), which are comprised of Controller Virtual Machines (CVM).

**How does it work?**  The Controller Virtual Machines connect directly to the physical SCSI Controllers on each node (Pass-Through mode) and the CVMs are configured to create a “Nutanix Distributed File System (NDFS) Cluster” (storage pool) via the 10GbE network.  All of the pooled storage is classified as local or remote from the point of view of each CVM and VM data is protected based upon a Replication Factor (RF) policy of two or three, which replaces the concept of RAID.  RF-2 means a local and remote copy is maintained and RF-3, a local and two remote copies of said data.

**Where is the magic?**  Since each node has its own Controller VM, SSDs and HDDs, NDFS can provide linear scaling of capacity and performance for locally stored data.  When a CVM goes down, a remote CVM will takeover serving data I/O to the local hypervisor.  When the local CVM comes online, it resumes service.  This fundamental concept is what allows Nutanix to provide a “rolling upgrade” of the Nutanix Operating System (NOS).  What is the caveat?  During periods of CVM failure, local workloads that access remotely stored data will experience degraded performance until the local CVM is restored.

The **major components** of the Nutanix VCP solution are:

- **Nutanix Node** – a single host with CPU, RAM, SCSI Controller and Network that resides in a Nutanix Block
- **Nutanix Block** – rack mounted chassis that contains nodes, storage, power and fans
- **Prism** – User Interface and APIs
- **Prism Central** – aggregator of separate Prism Clusters to a single UI
- **Cluster Virtual Machine** – Software-Defined Storage that supports NFS, iSCSI or SMB3
- CVM operating system is known as **“NOS”** – Nutanix Operating System
- CVM file system is known as **“NDFS”** – Nutanix Distributed File System
- **Hypervisor** – VMware vSphere, Microsoft Hyper-V and KVM supported
- **OEM Hardware** – Supermicro and Dell with PCIe SSD and HDD
- **Licencing** – Starter, Pro & Ultimate

[![Tech101 Nutanix VCP](/wp-content/uploads/2026/12/tech101-nutanix-vcp.png)](/wp-content/uploads/2026/12/tech101-nutanix-vcp.png)

It comes in a **number of OEM Hardware flavours** (Dell and Supermicro) with the following uses:

- **ROBO, Test & Development** – NX-1000, Dell XC 720xd A5
- **EUC/VDI** – NX-3000, NX-7000 (GPU & PCoIP Offload), Dell XC 720xd B5/B7
- **Compute Intensive** – NX-3000, Dell XC 720xd B7
- **Data Intensive** – NX-8000, Dell XC 720xd C5/C7
- **Business Critical & Mission Critical Apps** – NX-9000 (All Flash)

[The **major features** of the Nutanix Operating System (current version NOS 4.1):](http://www.nutanix.com/products/software-editions/)

- One-Click Upgrades of NOS and Hypervisor (rolling upgrade)
- Data Protection Cloud Connect (to AWS)
- Data At Rest Encryption
- Metro Availability (<5ms RTT)
- Deduplication
- Compression
- Data Tiering
- Snapshots and Clones
- Advanced Data Protection

**Alternatives**

- Server-Side Flash-Cache Acceleration – [VMware vFRC](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQCPAeByQ6xYRKoS6WA6s8JbARp8Ud8mWezKLIX5Npjie2k), [PernixData FVP](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQDJap7GNJ0_Tb0M10YMRg52AeG8SiUsxqq4sawygHqqwbo), [EMC XtremSF/XtremCache](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQAPRwNiEQdITYwpN2hYmCfAAf8eAg7dxADTuZXdoL8zzY0), etc.
- Converged Infrastructure Solutions – [NetApp FlexPod](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQAkPzADf8HzT46t0baOodbdAflfK_TvwvWqI9dZkfTxyRo), [VCE vBlock](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQCZ8djWiWQeRp4F8tqbs2b3AVYgrmlQcNKOJ7-_JdofF8E), [HP ConvergedSystem](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQCd7M1sZpknTps4Q0AtxEX4AbPGNzsCSRiMw07oWnlCv6s), [Dell](https://www.dell.com/), etc.
- Other Hyper-Converged solutions – [VMware EVO:Rail](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQAzzuYBi74zQIUcON5hpbA0Ab2J_870pJtTJfL5SNZC4sw), [Maxta](https://www.maxta.com/), [SimpliVity OmniCube](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQBBq9lCxtj9T4HIoUBlHi8eAc2r0WwgB1z2YKPKTIHV-JY), [Scale Computing](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQCSDo-IrnNGQaWWdNLoH-4MAVSq0qRIkIAKX2lU7qWfAsg), [Pivot3](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQDydEanqM9qSqcovMBeJtbgAQJKt9aA8U38EX-xOieQ5jg), etc.

**Additional Resources**

- [Evolution of Storage – What is your strategy?](https://vcdx133.com/2014/05/13/evolution-of-storage-what-is-your-strategy/)
- [The Nutanix Bible by Steven Poitras](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQAADa_azzX_T4HNTfTGcZLsAQTD0AbUcELOSVsK0p0CSM8)
- [NutanixIndex.com by Andre Leibovici](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQApA2dZtpbbQ4ELZcmvWWwJASGhSngEipgawX6jMH6t3Ew)
- [NPX Link-O-Rama](https://vcdx133.com/2015/03/06/nutanix-platform-link-o-rama/)
