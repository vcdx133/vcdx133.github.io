---
title: "Evolution of Storage – What is your strategy?"
date: "2014-05-13T17:54:06+03:00"
lastmod: "2017-09-26T18:31:47-04:00"
slug: "evolution-of-storage-what-is-your-strategy"
url: "/2014/05/13/evolution-of-storage-what-is-your-strategy/"
description: "The Chinese saying, “May you live in interesting times” certainly applies here. Right now so many new storage technologies are emerging, that if you are an infrastructure decision maker, you would be having a hard time selecting the right technology. The trick is to formulate a strategy that leverag"
categories:
  - "Architecture Design & Strategy"
tags:
  - "10GE"
  - "40GE"
  - "Clos"
  - "Converged Infrastructure"
  - "Fiber Channel"
  - "Hyper-converged Infrastructure"
  - "iSCSI"
  - "Leaf and Spine"
  - "Monolithic Storage"
  - "NAS"
  - "NFS"
  - "Scale-out NAS"
  - "Server-side Cache"
  - "TRILL"
wp_id: 63
showComments: true
featureimage: "feature.jpg"
---

The Chinese saying, “May you live in interesting times” certainly applies here. Right now so many new storage technologies are emerging, that if you are an infrastructure decision maker, you would be having a hard time selecting the right technology. The trick is to formulate a strategy that leverages the existing infrastructure you already have, but provides agility and scale for the future at a reduced cost.

This post covers what is available on the market right now and what use cases you should consider when developing your future storage strategy:

- Traditional Monolithic Shared Storage
- Server-Side Flash-Cache Acceleration
- Scale-Out NAS
- Converged Infrastructure
- Hyper-Converged Infrastructure

**Traditional Monolithic Shared Storage**

99% of the people reading this will be in this boat. A single SAN Disk Array of storage from IBM, Hitachi or EMC, connected via Fiber Channel to your redundant SAN fabrics and from there to your vSphere server infrastructure via redundant HBAs. If you have more than one SAN array, then the second one will most likely be older than the first array, since it was considered a “major” investment that should last for three or more years.  Features such as storage federation, auto-tiering and global cache will be what sold you on your last purchase.

[![Traditional Monolithic Storage Array](/wp-content/uploads/2014/05/traditional-monolithic-storage-array.jpg)](/wp-content/uploads/2014/05/traditional-monolithic-storage-array.jpg)

Vendors in this space: [EMC](http://www.emc.com), [IBM](https://www.ibm.com/), [Hitachi](http://www.hds.com/), [Brocade](http://www.brocade.com), [QLogic](http://www.qlogic.com/), etc.

**Server-Side Flash-Cache Acceleration**

If you have a substantial investment in SAN storage, then server-side flash acceleration products (host or guest) could make sense if you want to extend the life of your infrastructure. Be warned, flash acceleration should only be implemented by analysis and design; do not buy it and expect your “pain-points” to magically disappear.

[![Traditional Monolithic Storage Array with Host Flash Cache Acceleration](/wp-content/uploads/2014/05/traditional-monolithic-storage-array-with-host-flash-cache-acceleration.jpg)](/wp-content/uploads/2014/05/traditional-monolithic-storage-array-with-host-flash-cache-acceleration.jpg)

Vendors in this space: [VMware vFRC](https://web.archive.org/web/20140525183711/http://www.vmware.com/products/vsphere/features-flash), [PernixData FVP](https://web.archive.org/web/20160913071309/http://www.pernixdata.com/products/fvp-cluster-technology), [EMC XtremSF/XtremCache](https://web.archive.org/web/20121028222819/http://www.emc.com/collateral/hardware/white-papers/h9537-vfcache-virtualized-oracle-vmax-wp.pdf), etc.

NOTE: Consider Guest OS Read/Write I/O optimisation software as an alternative, eg. [Condusiv V-locity](https://www.condusiv.com/solutions/storage-solutions/storage-performance/)

**Scale-Out Network Attached Storage**

Anyone at VMworld/TechEd in the past year would have noticed the plethora of vendors offering cheap NAS boxes loaded with SAS and SSD. The idea being, you initially buy enough NAS “nodes” for your immediate requirements and then in the future buy more, scaling out as you grow. This is cheaper than doing the same with Fiber Channel, since you are reusing the existing 10GE switched network and not investing in additional FC infrastructure.

I heard an unconfirmed rumour that VMware may be implementing NFS v4.0/4.1 in the next major release of vSphere, so NAS may finally have a future in vSphere. Do not forget, Microsoft are pro-NAS with SMB 3.0 for Hyper-V.

[![Scale Out NAS](/wp-content/uploads/2014/05/scale-out-nas.jpg)](/wp-content/uploads/2014/05/scale-out-nas.jpg)

Vendors in this space: [NetApp](http://www.netapp.com/), [IBM](https://www.ibm.com/), [HP](https://www.hp.com/), [EMC](http://www.emc.com/), etc.

**Converged Infrastructure**

Pre-installed, pre-cabled, pre-configured, pre-tested solutions that provide a fixed building block of Compute, Network and Storage infrastructure. You buy enough to meet your needs and then purchase another “Pod” or “Block” when required. This means that each “Pod” is a separate island of compute, network and storage infrastructure that has to be connected to the core of the Data Center.

[![Converged Computing](/wp-content/uploads/2014/05/converged-computing.jpg)](/wp-content/uploads/2014/05/converged-computing.jpg)

Vendors in this space: [NetApp FlexPod](http://www.netapp.com/us/solutions/flexpod/), [VCE vBlock](https://web.archive.org/web/20150222114426/http://www.vce.com/products/vblock/overview), [HP ConvergedSystem](https://web.archive.org/web/20160629153528/http://h17007.www1.hp.com/pt/en/converged-infrastructure/virtualization.aspx#.U3H_3PmSwvs), [Dell](https://www.dell.com/), etc.

**Hyper-Converged Infrastructure**

Physical rack mounted servers with JBOD (“Just a Bunch Of Disks”) where software is used to provide shared storage redundancy/replication and auto tiering. If you have a policy of blade servers only, it will have to be changed to rack-mounted for scale.

[![Hyper Converged Computing](/wp-content/uploads/2014/05/hyper-converged-computing.jpg)](/wp-content/uploads/2014/05/hyper-converged-computing.jpg)

Some very interesting Use Cases come to mind for Hyper-converged computing:

- Management, DMZ and PCI/HIPAA compliant clusters ideally require an Air-Gap for compliance and security. We currently get by with logical separation and compensating controls, but every auditor appreciates physical separation.
- VDI – hyper-convergence and VDI naturally go hand-in-hand, with scale-out growth. Nutanix have a program where they guarantee the design and will provide additional nodes for free if the implemented solution does not meet the design requirements.
- SMB/Regional Office/Branch Office – traditionally, vSphere server infrastructure deployed at a regional office would be two tower servers and one small SAN node, or for the budget conscious, DAS on a single physical server. Hyper-convergence gives you redundancy at a very low price.  NOTE: alternative for this is [HP Moonshot](https://web.archive.org/web/20150905120750/http://h17007.www1.hp.com/us/en/enterprise/servers/products/moonshot/index.aspx).

Currently I would not use VMware VSAN for Business Critical Applications since it has only just been released as GA, I would wait until Update 1 or higher is available. However, Nutanix and SimpliVity are considered mature products and suitable for BCA.

Vendors in this space: [Nutanix](http://www.nutanix.com/the-nutanix-solution/product-overview/), [SimpliVity OmniCube](https://web.archive.org/web/20140819174609/http://www.simplivity.com/OmniCube/overview.html), [VMware VSAN](https://web.archive.org/web/20140515202903/http://www.vmware.com/products/virtual-san) (with supported hardware from the [VMware Compatibility Guide](http://www.vmware.com/resources/compatibility/search.php?deviceCategory=vsan)), [Scale Computing](http://www.scalecomputing.com/products-and-technology/), etc.

**Possible Strategies:**

- Investigate the TCO and ROI on the technologies listed and see if it makes sense for the use cases of your organisation
- If it makes sense, get the competing vendors to initiate a PoC for those use cases; validate and choose which is best for you
- Stop investing in monolithic shared storage – set a date when the ROI will be recouped and then plan to decommission it
- Purchase server-side flash acceleration to correct the “pain-points” in your existing shared storage solution
- Start investing in Scale-Out Storage, Converged Computing or Hyper-Converged Computing nodes, particularly for the VDI, DMZ, Compliance and vSphere Management clusters

**Some other interesting posts on this subject:**

- Steven Poitras – [The Nutanix Bible](https://web.archive.org/web/20140520181734/http://stevenpoitras.com/the-nutanix-bible/)
- [Long White Virtual Clouds](https://longwhiteclouds.com/2014/05/06/nutanix-vdi-example-architecture-for-20k-to-200k-power-user-desktops/) Nutanix VDI Example Architecture
- [Frank Denneman](https://web.archive.org/web/20140507085342/http://frankdenneman.nl/pernixdata/) PernixData posts
- [Cormac Hogan](http://cormachogan.com/vsan/) VMware VSAN series
- [Long White Virtual Clouds](https://longwhiteclouds.com/2014/05/11/the-gotcha-with-vfrc-and-vcenter-5-5/) Gotcha with vFRC and vCenter 5.5
- [WikiBon](http://wikibon.org/wiki/v/VMware_VSAN_vs_the_Simplicity_of_Hyperconvergence) VMware VSAN versus the simplicity of Hyper Convergence
- [Yellow-Bricks](https://www.yellow-bricks.com/2013/12/11/re-vmware-vsan-vs-the-simplicity-of-hyperconvergence/) response to some of the statements made in the WikiBon post
- [Data Center Zombie](https://web.archive.org/web/20191020014844/http://www.datacenterzombie.com/nutanix-review-nx-3050-series/) Nutanix Platform Review
- [DataCenterDan](http://www.datacenterdan.com/1/post/2014/05/vsphere-55-bpperformance01-disk-alignment.html) vSphere 5.5 Performance Best Practices – Disk Alignment
