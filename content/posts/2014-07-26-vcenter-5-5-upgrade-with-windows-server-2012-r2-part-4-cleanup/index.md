---
title: "vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 4 – Cleanup"
date: "2014-07-26T12:30:57+03:00"
lastmod: "2017-09-15T12:25:19-04:00"
slug: "vcenter-5-5-upgrade-with-windows-server-2012-r2-part-4-cleanup"
url: "/2014/07/26/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-4-cleanup/"
description: "This is part 4 of the vCenter 5.1 to 5.5 Update 1c upgrade, detailing the post-installation clean-up."
categories:
  - "VMware"
tags:
  - "Cleanup"
  - "Cloud Management"
  - "Inventory Service"
  - "SSO"
  - "vCenter"
  - "VMware"
  - "vSphere 5.5"
  - "Web Client"
  - "Windows Server 2012 R2"
wp_id: 1099
showComments: false
---

[![](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg)](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg) This is part 4 of the vCenter 5.1 to 5.5 Update 1c upgrade, detailing the post-installation clean-up.

This is an eleven part series, describing how to upgrade from vCenter 5.1 to vCenter 5.5:

- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 1 – Preparation](http://wp.me/p4znjP-gh)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 2 – OS Build](http://wp.me/p4znjP-gl)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 3 – vCenter Install](http://wp.me/p4znjP-gn)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 4 – Cleanup](http://wp.me/p4znjP-hJ)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 5 – Integrating vUM and Syslog](http://wp.me/p4znjP-pm)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 6 – Integrating vC Ops](http://wp.me/p4znjP-p9)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 7 – Integrating vIN](http://wp.me/p4znjP-p2)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 8 – Upgrading and Integrating vCM](http://wp.me/p4znjP-pb)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 9 – Upgrading and Integrating vCO Appliance](http://wp.me/p4znjP-po)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 10 – Upgrading and Integrating CBM](http://wp.me/p4znjP-u3)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 11 – Upgrading ESXi](http://wp.me/p4znjP-pd)

**Prerequisites**

- Fully functioning vCenter 5.5 server
- Re-integration procedures for reconnecting your Cloud Management infrastructure with vCenter 5.5.

**Cloud Management Re-integration**

1. For each Cloud Management component, follow the process of re-integration with vCenter 5.5 (vCD, vCAC, Avamar, vC Ops, vIN, Veeam, vCM, CBM, vCO, etc.)
2. Hopefully this is successful because you fully tested this process in your lab.  However, if any component fails with re-integration, open tickets with support and hopefully it will be resolved.  WORST CASE: Activate the roll-back plan back to vCenter 5.1 for all infrastructure.

**Cleanup**

1. Everything has been running perfectly for a period of time.  You have decided that the danger period has passed and made the decision to stick with vCenter 5.5.
2. Delete all vSphere Snapshots.
3. Delete all remaining distributed vCenter 5.1 VMs (vSphere Web Client, Inventory Service, SSO).
4. Unmount any ISO images from the vCenter and Database VMs.
5. Upgrade completed.  Well done!
