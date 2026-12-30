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

> **_NOTE:_** The **[VMware Certified Design Expert](https://docs.broadcom.com/doc/vmw-certified-design-expert-program-overview)** program has been retired and replaced by the **[VMware Certified Distinguished Expert](https://www.broadcom.com/support/education/vmware/certification/vcdx)** program. The **VCDX** acronym is retained, and has shifted from technology-based tracks to role-based VMware Cloud Foundation (VCF) tracks: Architect, Administrator, and Support. This content is still relevant if you are pursuing the VCDX VCF-Architect role certification.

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
- VMware VSAN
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

- [Cormac Hogan](http://cormachogan.com/) VSAN, vSphere Storage
- [Duncan Epping](https://www.yellow-bricks.com/) VSAN, vSphere Storage
- [Frank Denneman](https://frankdenneman.nl/) PernixData, vSphere Storage
- [Steven Poitras](https://web.archive.org/web/20140520181734/http://stevenpoitras.com/the-nutanix-bible/) – The Nutanix Bible
- [Software Defined Storage for Dummies](http://go.nutanix.com/DummiesBook_SDSD.html) eBook by Nutanix
- [Storage Protocol Comparison White Paper](https://www.google.com/url?sa=t&rct=j&q=&esrc=s&source=web&cd=1&cad=rja&uact=8&ved=0CCgQFjAA&url=http%3A%2F%2Fwww.vmware.com%2Ffiles%2Fpdf%2Ftechpaper%2FStorage_Protocol_Comparison.pdf&ei=kUBOU-_5FMOKONbdgJgK&usg=AFQjCNEAlQqgh2Azb5L-gV12VruxVBzVNg&sig2=o5cl2EfEBW3bykqzze0WsQ&bvm=bv.64764171,d.ZWU) by VMware
- [Using EMC Symmetrix Storage in VMware vSphere Environments](https://www.google.com/url?sa=t&rct=j&q=&esrc=s&source=web&cd=1&cad=rja&uact=8&ved=0CCgQFjAA&url=http%3A%2F%2Fwww.emc.com%2Fcollateral%2Fhardware%2Fsolution-overview%2Fh2529-vmware-esx-svr-w-symmetrix-wp-ldv.pdf&ei=P0FOU8rEM8LuOqbigaAL&usg=AFQjCNHieFkkWE5Vl9TVl6qgusCytKZjkg&sig2=OevDDERBpZ-3XZHi0WG4RQ&bvm=bv.64764171,d.ZWU)
- [Storage Implementation in vSphere 5.0](https://www.google.com/url?sa=t&rct=j&q=&esrc=s&source=web&cd=1&cad=rja&uact=8&ved=0CCgQFjAA&url=http%3A%2F%2Fwww.amazon.com%2FMostafa-Khalil%2Fe%2FB00BFWMSUW&ei=-0NOU5_VBKWU0AWc_4HgBw&usg=AFQjCNF7dbESKJs6Ca9INqRHchEzYKU5kA&sig2=qQgZaTJMIokvMfKTvc4W5Q&bvm=bv.64764171,d.d2k) (Vol.1), by Mostafa Khalil
- [EMC Networked Storage Concepts and Protocols](https://www.google.com/url?sa=t&rct=j&q=&esrc=s&source=web&cd=1&cad=rja&uact=8&ved=0CCYQFjAA&url=http%3A%2F%2Fwww.emc.com%2Fcollateral%2Fhardware%2Ftechnical-documentation%2Fh4331-networked-storage-cncpts-prtcls-sol-gde.pdf&ei=QUJOU6L-M8im0AWcv4HgAQ&usg=AFQjCNH0jqCQOV_Vi7KQZhZaGyczi0x7lw&sig2=KniuFdHso7M20i83u5Bblw&bvm=bv.64764171,d.ZWU)
- [Storage Field Day](https://techfieldday.com/sfd/)

Validate these scenarios:

- My customer has a requirement for a Monster VM with a single vDisk of 200TB.  My design is using Fiber Channel storage to meet this requirement.  Will it work?
- My customer has an Air-Gap requirement for PCI compliance.  I want to use VMware VSAN for a 2 node cluster with Business Critical Apps.  Will it work?
