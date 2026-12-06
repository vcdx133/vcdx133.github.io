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

This is part 4 of the vCenter 5.1 to 5.5 Update 1c upgrade, detailing the post-installation clean-up.

This is an eleven part series, describing how to upgrade from vCenter 5.1 to vCenter 5.5:

- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 1 – Preparation](https://vcdx133.com/2014/07/26/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-1-preparation/)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 2 – OS Build](https://vcdx133.com/2014/07/26/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-2-os-build/)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 3 – vCenter Install](https://vcdx133.com/2014/07/26/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-3-vcenter-install/)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 4 – Cleanup](https://vcdx133.com/2014/07/26/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-4-cleanup/)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 5 – Integrating vUM and Syslog](https://vcdx133.com/2014/08/15/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-5-integrating-vum-syslog/)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 6 – Integrating vC Ops](https://vcdx133.com/2014/08/15/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-6-integrating-vc-ops/)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 7 – Integrating vIN](https://vcdx133.com/2014/08/15/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-7-integrating-vin/)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 8 – Upgrading and Integrating vCM](https://vcdx133.com/2014/09/07/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-8-upgrading-and-integrating-vcm/)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 9 – Upgrading and Integrating vCO Appliance](https://vcdx133.com/2014/08/20/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-9-upgrading-and-integrating-vco-appliance/)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 10 – Upgrading and Integrating CBM](https://vcdx133.com/2014/09/06/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-10-upgrading-and-integrating-cbm/)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 11 – Upgrading ESXi](https://vcdx133.com/2014/08/16/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-11-upgrading-esxi/)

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
