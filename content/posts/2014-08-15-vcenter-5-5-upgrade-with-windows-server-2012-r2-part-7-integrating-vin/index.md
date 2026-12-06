---
title: "vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 7 – Integrating vIN"
date: "2014-08-15T14:30:39+03:00"
lastmod: "2017-09-15T12:21:24-04:00"
slug: "vcenter-5-5-upgrade-with-windows-server-2012-r2-part-7-integrating-vin"
url: "/2014/08/15/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-7-integrating-vin/"
description: "This is part 7 of the vCenter 5.1 to 5.5 Update 1c upgrade, detailing the reintegration of vCenter Infrastructure Navigator with vCenter 5.5."
categories:
  - "VMware"
tags:
  - "vCenter 5.5"
  - "vIN"
wp_id: 1552
showComments: false
featureimage: "feature.jpg"
---

[![](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg)](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg) This is part 7 of the vCenter 5.1 to 5.5 Update 1c upgrade, detailing the reintegration of vCenter Infrastructure Navigator with vCenter 5.5.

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

- You have completed steps 1 to 6.
- You have administrator access to vCenter.
- You have downloaded the vIN ova for vCenter 5.5 Update 1c.

**Unregister the vCenter 5.1 vIN extension**

I tried to reregister the original vIN instance with no success, I am sure there is some procedure for this, but I could not find it.  So redeploy was the only option left.

1. Open a Web browser and connect to the vCenter extension manager: **“https://&lt;vCenter IP Address&gt;/mob”**
2. Login as an administrator and select “UnregisterExtension”.
3. Enter “com.vmware.vadm.ngc51” and press “Unregister”.
4. Then enter “com.vmware.vadm” and press “Unregister”.
5. Refresh the “ExtensionManager” screen and verify the “vadm” entries are gone.
6. Within vCenter, power off and delete the vCenter 5.1 Virtual Appliance.
7. This process is also describe in [VMware KB 1025360](https://web.archive.org/web/20140505032753/http://kb.vmware.com/selfservice/microsites/search.do?language=en_US&cmd=displayKC&externalId=1025360).

[![vcenter_extension_mgr_1](/wp-content/uploads/2014/08/vcenter_extension_mgr_1.jpg)](/wp-content/uploads/2014/08/vcenter_extension_mgr_1.jpg) [![vcenter_extension_mgr_2.](/wp-content/uploads/2014/08/vcenter_extension_mgr_2.jpg)](/wp-content/uploads/2014/08/vcenter_extension_mgr_2.jpg)

**Redeploy the vIN Virtual Appliance for vCenter 5.5**

1. Connect to the Web Client and select the vCenter 5.5 instance that requires vIN.
2. Select “Related Objects”, “Virtual Machines” and then select the “Add OVA icon”.
3. Browse to the file **“VMware\_vCenter\_Infrastructure\_Navigator-xxxx.ova”** and press “Next”.
4. Press “Next”.
5. Accept the EULA and press “Next”.
6. Enter the “Name”, select the “Datacenter” object and press “Next”.
7. Select the Cluster and then press “Next”.
8. Select the “virtual disk format”, “VM storage policy”, “Storage DRS cluster” and then press “Next”.
9. Select the “Portgroup” network and press “Next”.
10. Enter the “root” password, “Default Gateway”, “DNS” entries, “IP Address” and “Netmask”.  Then press “Next”.
11. Press “Next”.  Note if the vCenter extension service is not running, then access the Windows Server “Services” window and make sure the “vCenter Web Service” is running.
12. Select “Power on after deployement” and then press “Finish”.
13. After the vIN deployment has completed and powered on, browse to the Licence Management screen by selecting “Home”, “Administration”, “Licenses” and then the “Solutions” object.
14. Ensure that “vCenter Infrastructure Navigator” has a valid licence key assigned.  If not, assign one using the “Assign License Key” button.
15. Press “Home” and then “Infrastructure Navigator”.
16. Press the “Turn on access to VMs” button and enter the administrator service account credentials and then press “OK”.
17. After some time (depending upon the size of your environment), select any VM and press “Manage” and then “Application Dependencies”.  Verify that an “Application Dependencies” map is present.

[![vin_1](/wp-content/uploads/2014/08/vin_1.jpg)](/wp-content/uploads/2014/08/vin_1.jpg) [![vin_2](/wp-content/uploads/2014/08/vin_2.jpg)](/wp-content/uploads/2014/08/vin_2.jpg) [![vin_3](/wp-content/uploads/2014/08/vin_3.jpg)](/wp-content/uploads/2014/08/vin_3.jpg) [![vin_4](/wp-content/uploads/2014/08/vin_4.jpg)](/wp-content/uploads/2014/08/vin_4.jpg) [![vin_5](/wp-content/uploads/2014/08/vin_5.jpg)](/wp-content/uploads/2014/08/vin_5.jpg) [![vin_6](/wp-content/uploads/2014/08/vin_6.jpg)](/wp-content/uploads/2014/08/vin_6.jpg) [![vin_7](/wp-content/uploads/2014/08/vin_7.jpg)](/wp-content/uploads/2014/08/vin_7.jpg) [![vin_8](/wp-content/uploads/2014/08/vin_8.jpg)](/wp-content/uploads/2014/08/vin_8.jpg) [![vin_9](/wp-content/uploads/2014/08/vin_9.jpg)](/wp-content/uploads/2014/08/vin_9.jpg) [![vin_10](/wp-content/uploads/2014/08/vin_10.jpg)](/wp-content/uploads/2014/08/vin_10.jpg) [![vin_11](/wp-content/uploads/2014/08/vin_11.jpg)![vin_vcops_4](/wp-content/uploads/2014/08/vin_vcops_41.jpg)](/wp-content/uploads/2014/08/vin_11.jpg) [![vin_12](/wp-content/uploads/2014/08/vin_12.jpg)](/wp-content/uploads/2014/08/vin_12.jpg) [![vin_13](/wp-content/uploads/2014/08/vin_13.jpg)](/wp-content/uploads/2014/08/vin_13.jpg) [![vin_14](/wp-content/uploads/2014/08/vin_14.jpg)](/wp-content/uploads/2014/08/vin_14.jpg) [![vin_15](/wp-content/uploads/2014/08/vin_15.jpg)](/wp-content/uploads/2014/08/vin_15.jpg)
