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

[![Tech101 Nutanix VCP](/wp-content/uploads/2015/04/tech101-nutanix-vcp.jpg)](/wp-content/uploads/2015/04/tech101-nutanix-vcp.jpg)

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

- Server-Side Flash-Cache Acceleration – [VMware vFRC](https://web.archive.org/web/20140727220403/http://www.vmware.com/products/vsphere/features-flash), [PernixData FVP](https://web.archive.org/web/20160913071309/http://www.pernixdata.com/products/fvp-cluster-technology), [EMC XtremSF/XtremCache](https://web.archive.org/web/20121028222819/http://www.emc.com/collateral/hardware/white-papers/h9537-vfcache-virtualized-oracle-vmax-wp.pdf), etc.
- Converged Infrastructure Solutions – [NetApp FlexPod](http://www.netapp.com/us/solutions/flexpod/), [VCE vBlock](https://web.archive.org/web/20150222114426/http://www.vce.com/products/vblock/overview), [HP ConvergedSystem](https://web.archive.org/web/20160629153528/http://h17007.www1.hp.com/pt/en/converged-infrastructure/virtualization.aspx#.U3H_3PmSwvs), [Dell](https://www.dell.com/), etc.
- Other Hyper-Converged solutions – [VMware EVO:Rail](https://web.archive.org/web/20150422045213/https://www.vmware.com/products/evorail), [Maxta](https://www.maxta.com/), [SimpliVity OmniCube](https://web.archive.org/web/20140819174609/http://www.simplivity.com/OmniCube/overview.html), [Scale Computing](http://www.scalecomputing.com/products-and-technology/), [Pivot3](http://pivot3.com/), etc.

**Additional Resources**

- [Evolution of Storage – What is your strategy?](https://vcdx133.com/2014/05/13/evolution-of-storage-what-is-your-strategy/)
- [The Nutanix Bible by Steven Poitras](https://web.archive.org/web/20150427203848/http://stevenpoitras.com/the-nutanix-bible/)
- [NutanixIndex.com by Andre Leibovici](https://web.archive.org/web/20220331052304/http://nutanixindex.com)
- [NPX Link-O-Rama](https://vcdx133.com/2015/03/06/nutanix-platform-link-o-rama/)
