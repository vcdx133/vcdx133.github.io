---
title: "NPX – Design Exercise (Nutanix Design)"
date: "2015-12-22T21:36:06+03:00"
lastmod: "2017-09-07T08:31:21-04:00"
slug: "npx-design-exercise-nutanix-design"
url: "/2015/12/22/npx-design-exercise-nutanix-design/"
description: "The NPX Design Review (NDR) has a 60 minute “Design Exercise” where the NDR Examiners present a design scenario with a set of business requirements and constraints that you need to address. This post is an enhancement of the design strategy I developed for VCDX and tailored for NPX and Nutanix XCP d"
categories:
  - "NPX"
tags:
  - "AHV"
  - "Design"
  - "Design Exercise"
  - "ESXi"
  - "NPX Design Review"
  - "Nutanix"
wp_id: 5765
showComments: false
featureimage: "feature.jpg"
---

The NPX Design Review (NDR) has a 60 minute “Design Exercise” where the NDR Examiners present a design scenario with a set of business requirements and constraints that you need to address.  This post is an enhancement of the [design strategy I developed for VCDX](https://vcdx133.com/2014/06/16/vcdx-design-scenario-strategy/) and tailored for NPX and Nutanix XCP design.

The NDR Examiners are playing the role of a “customer”, with minimal training and knowledge of the platform, and the NPX candidate is the “expert” driving the logical design for the solution.

This post is written with an ESXi and AHV focus ([clearly understand what AHV is capable of](https://vcdx133.com/2015/12/16/npx-vsphere-versus-ahv/)), Hyper-V is not covered at all.

[The NPX Link-O-Rama is a great resource for all things NPX](https://vcdx133.com/2015/03/06/nutanix-platform-link-o-rama/), including [this applicable list of articles in my VCDX Deep-Dive series (more than 70 posts).](https://vcdx133.com/2015/01/27/vcdx-series/)

Some initial pointers:

- **Segment the whiteboard into a template** (Requirements, Constraints, Assumptions, Risks, Compute, Network, Storage, VM, VIM, Backup/Recovery, BC/DR, Security).
- This exercise only requires you to **deliver a LOGICAL design**, not PHYSICAL. So ignore steps 4 and 5 of the diagram below.
- **Do not waste time on PHYSICAL components** unless specifically asked to.
- This strategy gives you 10 minutes of time to earn extra points with additional questions.
- The Examiners want you to succeed, **listen carefully to their responses for clues and hints**.
- **React to their answers if something does not make sense.**
- Each scenario has additional hidden bonus points; the panelists are following a script where you need to ferret out the information by asking the correct questions.
- **Start with the silo you are most comfortable with after the Conceptual Model (assuming it is a deliverable for the scenario)**, this will get you started and then give you a chance to warm up.
- Make sure you **deliver whatever is requested in the scenario slides**.
- Try to post **three logical design decisions** in each area.
- **Speak out loud,** you cannot score points if you are silent.
- Sixty minutes is not enough time to build any kind of complete design, you just need to **demonstrate your ability to extract information** from the customer and **begin the process of laying the foundation.**
- Be **mindful of the 60 minute timer**, **stick to your strategy** and **be wary of the “Rabbit Hole”** – do not get stuck in one section, spinning your wheels, asking questions that do not advance and improve your position.
- **Practice, practice, practice.**  This is an important part of the defence, you should have mocked this scenario with your Study Group at least 6 times before D-Day.  Practice standing whilst presenting with the [NPX timer](https://vcdx133.com/2015/12/13/npx-mock-timer/) running on a tablet.

[![NPX_Design_Exercise](/wp-content/uploads/2015/12/npx_design_exercise.jpg)](/wp-content/uploads/2015/12/npx_design_exercise.jpg)

**Conceptual Model – Possible Questions: (1-10min)**

- *What are the Examiners asking you to deliver? Complete these deliverables first.*
- What is the Design Objective?
- What are the Requirements, Constraints & Assumptions?
- What is the Budget?
- What equipment do you have allocated to this project? Do you have existing XCP infrastructure/licences? If yes, can it be used for this project?
- Does the customer have an existing Enterprise Architecture that can provide an architectural framework and guidance?
- Is there a long-term strategy for this project?
- What is the availability of the design?
- Is it a multi-site solution with BC/DR?  If yes, how does the SLA translate to RPO, WRT, RTO and MTD?
- NOTE: [Clearly understand the impact of Recoverability upon Availability.](https://vcdx133.com/2015/01/28/vcdx-availability-explained/)
- NOTE: Here is an exhaustive list of [ESXi](https://vcdx133.com/2015/12/28/nutanix-xcp-deep-dive-part-12-esxi-design-considerations/) and [AHV](https://vcdx133.com/2015/12/30/nutanix-xcp-deep-dive-part-13-ahv-design-considerations/) design considerations with Nutanix.

**Compute (11-20min)**

My previous blog post on [Sizing a Nutanix Cluster](https://vcdx133.com/2015/12/15/npx-sizing-a-nutanix-cluster/) covers this in detail.  Other possible questions to consider:

- PCIe/USB dongles required as part of the P2V process that will invalidate the use of Nutanix infrastructure?
- Make sure you account for VM overhead, CVM sizing and Hypervisor overhead in your calculations.
- Right-Size VMs after conversion? How?

**Storage (21-30min)**

Possible questions to consider:

- V2V from an existing Non-Nutanix Cluster with FC, FCoE, iSCSI, NFS or VSAN?  What would the migration plan be?
- [Understand Controller VM Sizing](https://vcdx133.com/2015/12/18/npx-controller-vm-sizing/)
- Tiers of Storage? Hybrid or Flash Nodes? Limits of Nutanix clusters?
- Peak IOPS, IO sizes, etc.
- Possible Calculation 1 – Peak storage capacity required?
- Possible Calculation 2 – Peak IOPS required?
- Possible Calculation 3 – Average IO Size?
- Possible Calculation 4 – Read/Write Ratios?
- Possible Calculation 5 – Active Working Set per Node?  ([What are the possible methods for calculating this?](http://vmpete.com/2015/11/16/working-set-sizes-in-the-data-center/))
- Storage Pools, Containers, Replication Factor, Deduplication, Compression, Erasure Coding, Acropolis Volumes API?

**Network (31min-40min)**

Possible questions to consider:

- Traditional, Collapsed Core or Clos-type (Leaf and Spine) Switch Architecture?
- Traffic flows: North/South or East/West?
- ESXi: VDS/VSS/Cisco Nexus 1000V?
- ESXi: Hybrid or VDS only? NIOC?
- AHV: IPAM, Number of Bridges, mixed speeds per bond, load balancing mechanism?
- 1GE or 10GE?
- Possible calculation: What is the peak network throughput required (north/south and east/west)?

Example Network Logical Design Deliverable (AHV):

[![NPX_Design_Exercise_Logical_Network](/wp-content/uploads/2015/12/npx_design_exercise_logical_network1.jpg)](/wp-content/uploads/2015/12/npx_design_exercise_logical_network1.jpg)

**Virtual Infrastructure Management (Availability & Datacenter) (41-50min)**

Possible questions to consider (may have covered some of this in the Compute section):

- ESXi: vSphere HA/DRS? Limits?
- ESXi: Dedicated management cluster, virtual vCenter, vCSA?
- ESXi: vSphere Licences?
- ESXi: vCenter Design?
- ESXi: vROPs?
- REST API integration with Cloud Management Platform?
- Upgrade process for AOS, Hypervisor and Firmware?
- Prism Central?
- Nutanix licences?

**Additional Areas (51-60min)**

You may have time to ask about:

- VM design – ParaVirtual drivers, OS types, VM Tools, etc.
- Security – AV, Firewalls, Compliance/Governance, etc.
- Backup/Restore
- BC/DR
- [Web-Scale Migration Plan](https://vcdx133.com/2015/11/12/web-scale-and-cloud-native-design-considerations/)

**Additional Resources:**

- [Josh Odgers](http://www.joshodgers.com/2014/03/08/vcdx-defence-essentials-part-2-preparing-for-the-design-scenario/) VCDX Defence Essentials – Part 2- Preparing for the Design Scenario
- [Nutanix Acropolis Hypervisor Best Practices Guide](http://go.nutanix.com/acropolis-hypervisor-best-practices-guide.html)
- [The Nutanix Bible by Steven Poitras](http://nutanixbible.com)
- [Nutanix Acropolis App Mobility Fabric Guide](https://portal.nutanix.com/#/page/docs/details?targetId=AMF_Guide-Acr_v4_5:AMF_Guide-Acr_v4_5)
- [Nutanix Acropolis Advanced Administration Guide (need valid support contract)](https://portal.nutanix.com/#/page/docs/details?targetId=Advanced_Admin-Acr_v4_5:Advanced_Admin-Acr_v4_5)
- [Nutanix Community Edition Homepage](http://www.nutanix.com/products/community-edition/)
