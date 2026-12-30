---
title: "Enterprise NAS with vSphere 5.1, EMC VNX VG8 & Symmetrix VMAX 20K"
date: "2014-06-03T16:15:16+03:00"
lastmod: "2017-09-26T18:30:37-04:00"
slug: "enterprise-nas-with-vsphere-5-1-emc-vnx-vg8-symmetrix-vmax-20k"
url: "/2014/06/03/enterprise-nas-with-vsphere-5-1-emc-vnx-vg8-symmetrix-vmax-20k/"
description: "This article builds upon my previous post, plus the existing white papers and blogs listed below, to provide a VCDX-style guide to the design decisions that need to be considered for Enterprise-level Network Attached Storage (NAS) with vSphere 5.1 and the EMC Symmetrix VMAX 20K with VNX VG8 NAS Gate"
categories:
  - "Dell-EMC"
  - "VMware"
tags:
  - "Cisco"
  - "NAS"
  - "NFS"
  - "Symmetrix"
  - "TCP Delayed Ack"
  - "UCS"
  - "VMAX"
  - "VMware"
  - "VNX"
  - "vSphere"
wp_id: 132
showComments: true
featureimage: "feature.jpg"
---

This article builds upon my previous [post](/2014/05/13/evolution-of-storage-what-is-your-strategy/), plus the existing white papers and blogs listed below, to provide a VCDX-style guide to the design decisions that need to be considered for Enterprise-level Network Attached Storage (NAS) with vSphere 5.1 and the EMC Symmetrix VMAX 20K with VNX VG8 NAS Gateways.

The diagram below provides an overview of the use case.

[![NAS_Logical](/wp-content/uploads/2026/12/nas_logical.png)](/wp-content/uploads/2026/12/nas_logical.png)

The use case mechanisms are:

- VDS LBT – Load balancing of NFSv3 TCP sessions
- NFSv3 volumes –  Providing Datastores and vDisks larger than 64TB
- 10GE switching – Cost reduction of shared storage and the reduction of Fiber Channel in the Data Center
- Non-routed IP Storage Subnets with the minimum of switch hops – Low latency access to storage

**Conceptual Model**

- Requirement 1: VMDK files larger than 64TB
- Requirement 2: Datastores larger than 64TB
- Requirement 3: Converged 10Gb/40Gb Ethernet for Storage and LAN traffic
- Requirement 4: Cost effective N+1 scale-out infrastructure
- Constraint 1: EMC Symmetrix VMAX Storage
- Constraint 2: EMC VNX VG8 NAS Gateways
- Constraint 3: Cisco Unified Compute System
- Constraint 4: Cisco Nexus 5020 Core Switches
- Assumption 1: At least two vNICs per host
- Assumption 2: Correctly sized, redundant, Enterprise LAN switched network

You need to consider:

- NAS Gateways bolted to the front of Monolithic storage or separate NAS boxes with DAS?
- Physically separate switched network for NAS?
- 10Gb or 1Gb networks?
- Jumbo frames?

**Scale-Out Enterprise Network Attached Storage (NAS)**

*Design Decision 1: Size and Number of NFS Volumes to be presented as Datastores?*

*Design Decision 2: Number of NAS Filers to use?*

*Design Decision 3: NFS Export to restrict host access*

*Design Decision 4: VAAI?*

Depending on the Datastore requirements, you can design Datastore sizes larger than 64TB (VNX supports 255TB, NetApp supports 256TB), which supercedes the inherent limitations of SAN storage with vSphere.  At least two NAS filers should be used, assuming they support virtual interfaces required for LBT to function.  NFS Exports will be used to secure each NFS volume from unrestricted host access (important for regulatory compliance).  There is no reason not to use VAAI, however a VAAI NAS plugin must be installed upon each host.

Storage DRS and SIOC must also be considered as described in this [post](/2014/04/24/emc-fast-vp-powerpathve-with-storage-drs-storage-io-control/).

**Configuration:** Each NFS volume should be performance optimised with the following command:

*“server\_mount &lt;server name> -option noprefetch,uncached &lt;vol name> &lt;vol path>”*

**Virtual Switches**

*Design Decision 5: Number of Virtual Distributed Switches?*

*Design Decision 6: Number of Uplinks per VDS?*

*Design Decision 7: Number of Portgroups (with VLANs) per VDS?*

*Design Decision 8: Portgroup Teaming?*

There should be a VDS dedicated to IP Storage.  VDS Load Based Teaming will be used to load balance IP Storage traffic across the vmnics (separate Portgroups).  Three or more VM kernels are required. Two or more NAS Engines are required with three virtual filer instances (separate Portgroups) per NAS box.  Load balancing occurs across each pair of host vmincs, based upon Uplink load (75% utilisation for more than 30 seconds). If you are using rack mounted hosts, be very careful of using LACP direct to ESXi, carefully consider the pros and cons of what you are trying to achieve and involve your networking team.  With this use-case, vPC is used to connect the Fabric Interconnects to the Core LAN Switches and the vNICs presented to the ESXi host are two separate 10GE links with no bonding.  To use VDS and LBT you must have vSphere Enterprise Plus licences.  End-to-End QoS must also be considered as described in this [post](/2014/05/02/end-to-end-network-qos-for-vsphere-5-1-with-cisco-ucs-and-nexus/).

**Configuration:** ESXi host advanced network settings for NFS and TCP/IP stack will have to be optimised.

For example (confirmed working settings with Version numbers below):

| Section | Variable | Value |
|---|---|---|
| Net | Net.TcpipHeapSize (MB) | 30 |
| Net | Net.TcpipHeapMax (MB) | 120 |
| NFS | NFS.HearbeatFrequency (Sec) | 12 |
| NFS | NFS.HearbeatTimeout (Sec) | 5 |
| NFS | NFS.HearbeatDelta (Sec) | 12 |
| NFS | NFS.HearbeatMaxFailures (Count) | 10 |
| NFS | NFS.MaxVolumes (Count) | 64 |
| NFS | NFS.ReceiveBufferSize (KB) | 256 |
| NFS | NFS.SendBufferSize (KB) | 264 |

Also consider disabling **“TCP Delayed Ack”** as described by [Long White Virtual Clouds](https://web.archive.org/web/20140715112354/http://longwhiteclouds.com/2014/07/12/tcp-delayed-ack-and-vsphere-ip-based-storage/).

**Physical Switched Network**

*Design Decision 9: vPC?*

*Design Decision 10: Jumbo Frames?*

*Design Decision 11: Non-Routed or Routed IP Storage Networks?*

*Design Decision 12: Minimum Number of Hops?*

*Design Decision 13: Dedicated NAS LAN Switch?*

To “vPC or not to vPC” was discussed in the previous section.  Jumbo frames should be enabled for the storage switched network, however, consistent MTU settings must be configured along the entire path for it to function correctly.  10Gb, non-routed IP networks should be configured with a minimum number of switch hops between the host and the NAS hardware for high throughput, low latency communications.  If you are not going to implement QoS or you have a 1Gb LAN, then a separate 10Gb Storage LAN Fabric should be considered.

For Example:

[![NAS_Physical](/wp-content/uploads/2026/12/nas_physical.png)](/wp-content/uploads/2026/12/nas_physical.png)

**Risks**

- If you use the EMC VNX VG8 for Datastore backup/recovery with Checkpoints and/or EMC Replication Manager, make sure you test NFS volume performance, since Checkpoints have a performance tax. The more Checkpoints you have, the greater the tax.
- Enabling De-duplication on each NFS volume needs to be considered carefully, it has a performance tax also.
- Enabling Compression on each Meta-Volume (EMC Symmetrix VMAX) that is used by the EMC VNX VG8 should also be considered carefully, it has a performance tax.
- EMC Symmetrix VMAX Storage Groups – make sure your tiers of disks are in separate storage groups with a separate FAST-VP policy
- Do not run NFS on vSphere 5.5 Update 1 until this [KB 2076392](https://web.archive.org/web/20140626063816/http://kb.vmware.com/selfservice/microsites/search.do?language=en_US&cmd=displayKC&externalId=2076392) is resolved, stick with 5.5 GA until then.

**Alternatives**

- Two or more NAS boxes (with DAS)
- Core switched network – Clos-type Leaf & Spine
- Hyper-converged solution
- Attach NAS to Cisco UCS as [Appliance Ports](https://web.archive.org/web/20140604165759/http://wahlnetwork.com/2012/09/12/cisco-ucs-appliance-ports-for-nfs-storage/)

**Version Matrix**

This is a verified configuration that works.

- VMware vSphere 5.1 Update 2 Build 1483097
- EMC Symmetrix VMAX Enginuity Version 5876.268.174
- EMC VNX VG8 Version 7.1.74-5
- Cisco UCS Version 2.1(1a)
- Cisco Nexus OS Version 5.0 (3) N2 (2)

**Additional information**

- [Cormac Hogan](http://cormachogan.com/2012/11/26/nfs-best-practices-part-1-networking/) NFS Best Practices series
- [Wahl Network](https://web.archive.org/web/20140813134325/http://wahlnetwork.com/category/deep-dives/nfs-on-vsphere/) NFS on vSphere Deepdive series
- [VMware vSphere 5.1](https://web.archive.org/web/20140608073142/http://pubs.vmware.com/vsphere-51/index.jsp#Welcome/welcome.html) documentation
- [VMware NAS best practices](https://web.archive.org/web/20140611080050/http://www.vmware.com/files/pdf/techpaper/VMware-NFS-BestPractices-WP-EN.pdf) whitepaper (ESXi 3.5/4)
- VMware vSphere 5.5 Update 1 NFS APD [KB 2076392](https://web.archive.org/web/20140626063816/http://kb.vmware.com/selfservice/microsites/search.do?language=en_US&cmd=displayKC&externalId=2076392)
- [Virtual Geek](http://virtualgeek.typepad.com/virtual_geek/2009/06/a-multivendor-post-to-help-our-mutual-nfs-customers-using-vmware.html) Multivendor NFS post with vSphere
- [Long White Virtual Clouds](https://longwhiteclouds.com/2012/04/10/etherchannel-and-ip-hash-or-load-based-teaming/) EtherChannel and IP Hash or Load Based Teaming?
- [Long White Virtual Clouds](https://web.archive.org/web/20140715112354/http://longwhiteclouds.com/2014/07/12/tcp-delayed-ack-and-vsphere-ip-based-storage/) TCP Delayed Ack and vSphere IP Based Storage
- [Scott Lowe](https://blog.scottlowe.org/2010/01/31/emc-celerra-optimizations-for-vmware-on-nfs/) EMC Celerra Optimisations on vSphere
- [EMC Documentation for VNX with vSphere](https://web.archive.org/web/20140902081715/http://www.emc.com/collateral/hardware/technical-documentation/h8229-vnx-vmware-tb.pdf)
- [vcdx133.com](/2014/05/09/tech101-emc-symmetrix-vmax-powerpathve/) Tech 101 – EMC Symmetrix VMAX & PowerPath/VE
- [vcdx133.com](/2014/05/13/evolution-of-storage-what-is-your-strategy/) Evolution of Storage – What is your strategy?
- [vcdx133.com](/2014/04/24/emc-fast-vp-powerpathve-with-storage-drs-storage-io-control/) EMC FAST-VP & PowerPath/VE with SDRS & SIOC
- [vcdx133.com](/2014/05/02/end-to-end-network-qos-for-vsphere-5-1-with-cisco-ucs-and-nexus/) End-to-End Network QoS for vSphere 5.1 with Cisco UCS & Nexus
