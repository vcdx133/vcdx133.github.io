---
title: "vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 6 – Integrating vC Ops"
date: "2014-08-15T14:25:59+03:00"
lastmod: "2017-09-15T12:21:32-04:00"
slug: "vcenter-5-5-upgrade-with-windows-server-2012-r2-part-6-integrating-vc-ops"
url: "/2014/08/15/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-6-integrating-vc-ops/"
description: "This is part 6 of the vCenter 5.1 to 5.5 Update 1c upgrade, detailing the reintegration of vCenter Operations Manager with vCenter 5.5."
categories:
  - "VMware"
tags:
  - "Reintegrate"
  - "vC Ops"
  - "vCenter 5.5"
wp_id: 1559
showComments: false
featureimage: "feature.jpg"
---

This is part 6 of the vCenter 5.1 to 5.5 Update 1c upgrade, detailing the reintegration of vCenter Operations Manager with vCenter 5.5.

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

- You have a licenced and functioning version of vC Ops that was working with vCenter 5.1.
- You have administrator access to vCenter and vC Ops.
- You have checked that your version of vC Ops supports vCenter 5.5.  vC Ops version 5.8.2 (Build 1885282) is used in this example.

**Reintegrate vCenter Operations Manager with vCenter 5.5**

1. Open a Web browser and connect to the administrator interface of your vC Ops implementation: **“https://&lt;vC Ops IP Address/admin”**.
2. Login as “admin” with the correct password.
3. Select the “Registration” tab and press the “Update” button of the upgraded vCenter 5.5 server in the “vCenter Server Registration” section.
4. Re-enter the Registration and Collector passwords and press “Test Connection”.  Accept the new SSL certificate and then press “Apply”.
5. Open the Web Client to vCenter 5.5: **“https://&lt;vCenter 5.5 Web Client&gt;:9443/vsphere-client/”** and login as an administrator.
6. Browse to the Licence Management screen by selecting “Home”, “Administration”, “Licenses” and then the “Solutions” object.
7. Ensure that “vCenter Operations Manager” has a valid licence key assigned.  If not, assign one using the “Assign License Key” button.
8. Browse to any host and select the “Monitor” tab and then the “Health” object.  Verify that the vC Ops “Health”, “Workload” and “Faults” badges are visible with a numerical value.
9. In parallel, open the vC Ops user interface from a Web browser: **“https://&lt;vC Ops IP Address/vcops-vsphere/”** and login as “admin”.
10. Browse to the same host as you selected in the Web Client and select the “Operations” object.
11. Verify that the “Health”, “Workload” and “Faults” badges are the same values as those displayed in the Web Client.
12. Reintegration completed.

[![vcops_1](/wp-content/uploads/2014/08/vcops_11.jpg)![vin_vcops_4](/wp-content/uploads/2014/08/vin_vcops_41.jpg)](/wp-content/uploads/2014/08/vcops_11.jpg)[![vcops_2](/wp-content/uploads/2014/08/vcops_2.jpg)](/wp-content/uploads/2014/08/vcops_2.jpg) [![vcops_3](/wp-content/uploads/2014/08/vcops_3.jpg)](/wp-content/uploads/2014/08/vcops_3.jpg)
