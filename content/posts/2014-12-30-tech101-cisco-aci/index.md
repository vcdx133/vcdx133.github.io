---
title: "Tech101 – Cisco ACI"
date: "2014-12-30T14:10:31+03:00"
lastmod: "2017-09-15T12:08:00-04:00"
slug: "tech101-cisco-aci"
url: "/2014/12/30/tech101-cisco-aci/"
description: "I recently completed the Cisco ACI Field Engineering course. This post describes the major building blocks of the Cisco Application Centric Infrastructure (ACI) and how it all fits together."
categories:
  - "Cisco"
  - "Tech101"
tags:
  - "Cisco ACI"
  - "Cisco Application Centric Infrastructure"
  - "Tech101"
wp_id: 3103
showComments: true
featureimage: "feature.jpg"
---

[![](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg)](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg) I recently completed the Cisco ACI Field Engineering course.  This post describes the major building blocks of the Cisco Application Centric Infrastructure (ACI) and how it all fits together.

Cisco ACI is the next generation of Data Center flexible network fabrics, it replaces what you currently have with Nexus 2K, 5K and 7K (traditional Core, Distribution, Access or FabricPath architecture).  Cisco’s previous TRILL-based leaf and spine technology is FabricPath, which has nothing to do with ACI (based upon VXLAN).  The two are not compatible and unrelated, aside from supporting the Clos-type architecture.

Cisco ACI is designed to provide a unified fabric for physical and virtual networking, moving away from the management of individual physical switches.  If you are used to the policy construction of the Cisco UCS, then you will easily understand Cisco ACI.

The Cisco Application Centric Infrastructure (ACI) has the following major components:

- Clos-type Leaf and Spine architecture with VXLAN ECMP
- Application Policy Infrastructure Controller (APIC) – minimum of three per fabric.  The APIC has a UI but is really designed for northbound REST API integration with a Cloud Management Platform that will push policy into the ACI fabric.
- 3rd party integration via [OpFlex](http://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-731302.html) (open policy protocol supporting [XML](http://en.wikipedia.org/wiki/XML) and [JSON](http://en.wikipedia.org/wiki/JSON))
- Nexus 9000 Product Family – 9500 series & 9300 series
- Spine Switches – Nexus 9336 fixed chassis (“baby spine”) or 9736 line card with the 95xx chassis
- Application Virtual Switch (AVS) – replaces the Nexus 1000V and allows APIC policy to be pushed to the vSwitch

The diagram below illustrates the Cisco ACI Leaf and Spine architecture, complete with APIC management nodes.

[![Cisco_ACI_Physical](/wp-content/uploads/2014/12/cisco_aci_physical.jpg)](/wp-content/uploads/2014/12/cisco_aci_physical.jpg)

Cisco ACI is driven via policy and the main policy groups are:

- APIC Controllers
- Fabric, Access & Inventory
- Tenants
- VM Domains
- Layer 4 to Layer 7 Services
- AAA & Security

[![Cisco_ACI_Policy_Universe](/wp-content/uploads/2014/12/cisco_aci_policy_universe.jpg)](/wp-content/uploads/2014/12/cisco_aci_policy_universe.jpg)

**Weaknesses (Cisco APIC version 1.0)**

- Can only use the Nexus 9000 series hardware for the ACI fabric.  There is talk of other Nexus models and other vendors being supported in the future.
- Only a small number of vendors support OpFlex at this point in time (eg. F5, Citrix).
- Cisco ACI was released in 2014, it will take some time for it to gain maturity.
- Currently does not have the concept of Micro-segmentation as a service of the hypervisor (like VMware NSX-v does).
- ACI Fabric “Federation” (unifying multiple ACI fabrics into one) is not currently supported.
- Single vCenter to multiple ACI fabrics is currently not supported (technically possible, but is an unsupported configuration).
- Operationally complex without a Cloud Management Platform to push policy, which is true for any network virtualisation solution.
- Current supported CMPs are OpenStack and Cisco UCS Director.
- QoS enforcement within the ACI fabric is currently not supported.

For additional information:

- [Cisco ACI Homepage](http://www.cisco.com/c/en/us/solutions/data-center-virtualization/application-centric-infrastructure/index.html)
- [Cisco Application Centric Infrastructure Fundamentals Guide](http://www.cisco.com/c/en/us/td/docs/switches/datacenter/aci/apic/sw/1-x/aci-fundamentals/b_ACI-Fundamentals.html)
- If you want to play with Cisco ACI in your lab, here is the [Cisco ACI Simulator](http://www.cisco.com/c/en/us/support/cloud-systems-management/application-centric-infrastructure-simulator/tsd-products-support-series-home.html).
- [OpFlex: An Open Policy Protocol](http://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-731302.html)
- Learning ACI Parts [1](http://adamraffe.com/2014/12/03/learning-aci-part-1-overview/), [2](http://adamraffe.com/2014/12/03/learning-aci-part-2-bringing-up-a-fabric/) & [3](http://adamraffe.com/2014/12/03/learning-aci-part-3-getting-familiar-with-the-apic/) by Adam Raffe
- [Data Center Flexible Fabric Overview (FabricPath/TRILL, OTV, LISP & VXLAN) by Ron Fuller](http://www.cisco.com/web/CA/plus/assets/pdf/FabricPath-RFULLER.pdf)
- [On choosing VMware NSX or Cisco ACI by Brad Hedlund](http://bradhedlund.com/2014/11/03/on-choosing-vmware-nsx-or-cisco-aci/)
- [Using TRILL, FabricPath, and VXLAN: Designing Massively Scalable Data Centers (MSDC) with Overlays (Networking Technology) by SK Hooda et al.](http://www.amazon.com/Using-TRILL-FabricPath-VXLAN-Networking-ebook/dp/B00I5R9H2W)
