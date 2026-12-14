---
title: "Treating NSX with “Kid Gloves”?"
date: "2014-10-07T10:23:02+03:00"
lastmod: "2017-09-15T12:11:18-04:00"
slug: "treating-nsx-with-kid-gloves"
url: "/2014/10/07/treating-nsx-with-kid-gloves/"
description: "When VMware acquired Nicira and developed the first version of NSX (4.x), they were very cagey about which customers would be allowed to evaluate it in a “Proof of Concept” (with very specific success criteria). I fully understand the strategy, they wanted to manage expectations and minimise bad pre"
categories:
  - "NSX"
tags:
  - "maturity"
  - "nda free"
  - "NSX"
  - "NSX-v"
  - "public beta"
  - "Testing"
  - "VMware"
wp_id: 2664
showComments: true
---

When VMware acquired Nicira and developed the first version of NSX (4.x), they were very cagey about which customers would be allowed to evaluate it in a “Proof of Concept” (with very specific success criteria).  I fully understand the strategy, they wanted to manage expectations and minimise bad press by controlling it very carefully.

**Jump to October 2014:**

- [VMware has established a 100+ customer base for NSX over the past year](https://www.crn.com/news/networking/300073488/vmware-claims-over-150-nsx-customers-brings-sdn-tech-to-channel.htm)
- [NSX Version 6.1.1 has been released](https://web.archive.org/web/20230131014032/https://www.vmware.com/support/nsx/doc/releasenotes_nsx_vsphere_611.html?src=vmw_so_vex_rvand_772)
- [NSX training courses are available](http://mylearn.vmware.com/mgrreg/index.cfm?src=vmw_so_vex_rvand_772)
- [The Network Virtualisation track has been announced and the VCP-NV exam is available](http://mylearn.vmware.com/mgrreg/index.cfm?src=vmw_so_vex_rvand_772)
- [The first VCDX-NV program has been boot-strapped and the first 39 VCDX-NVs minted](https://web.archive.org/web/20140928233046/http://blogs.vmware.com/education/2014/08/congratulations-newest-vcdxs-double-vcdxs-network-virtualization.html)
- Customers cannot download NSX 6.1.1 for “Evaluation”
- vExperts and VCDXs cannot access NSX 6.1.1

**My assessment so far:**

- NSX is revolutionary and will change how we implement networks in the Data Center.
- This **“Kid Gloves”** routine is getting very old, very fast.
- Does NSX use the same testing program and methodology as vSphere?  Because it seems incomplete, I have had NSX running for just a few days in my lab and already I have found [weaknesses](https://vcdx133.com/2014/10/05/nsxvcnsvcd-unplanned-reset-operational-risk/) and [inconsistencies](https://vcdx133.com/2014/10/07/nsx-console-ping-forever/).
- If I was deploying NSX into my Production network, I would hold off until a later release.

**VMware: Take off the “Kid Gloves” and allow NSX to be free-range.**  Open the NSX “Evaluation” to everyone.  With your next major release of NSX, go with an NDA free, public beta.  Allow NSX to evolve into the foundation product of network virtualisation.  The more people that play with NSX, the more robust it will become.

**NSX was an infant child in 2013, it is a teenager now, allow it to mature to adult-hood.**

**Other Resources**

- [NSX Link-O-Rama](https://vcdx133.com/2014/10/05/nsx-link-o-rama/)
- [NSX Manager – Deploy, Upgrade and Configure – 3 Part series](https://vcdx133.com/2014/10/05/nsx-manager-part-1-deploy-ova/)
- [NSX/vCNS/vCD – “Unplanned Reset” Operational Risk](https://vcdx133.com/2014/10/05/nsxvcnsvcd-unplanned-reset-operational-risk/)
- [NSX Console – Ping Forever?](https://vcdx133.com/2014/10/07/nsx-console-ping-forever/)
