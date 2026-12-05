---
title: "NSX-v 6.x with vSphere 5.5 U2 DLR deploy failure"
date: "2015-05-27T09:10:49+03:00"
lastmod: "2017-09-08T10:50:27-04:00"
slug: "nsx-v-6-x-with-vsphere-5-5-u2-dlr-deploy-failure"
url: "/2015/05/27/nsx-v-6-x-with-vsphere-5-5-u2-dlr-deploy-failure/"
description: "This post is applicable to those building a simplified, version specific VCIX-NV lab on VMware Workstation with nested ESXi."
categories:
  - "NSX"
tags:
  - "DLR deploy fail"
  - "NSX-v"
  - "VCIX-NV"
wp_id: 4684
showComments: false
featureimage: "feature.jpg"
---

[![](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg)](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg) This post is applicable to those building a simplified, version specific VCIX-NV lab on VMware Workstation with nested ESXi.

**Problem:**

1. VMware Workstation 11.0 running with nested ESXi 5.5 U2 (Build 2403361), vCSA 5.5 U2e (Build 2646482) and nested NSX Manager 6.0.4 (Build 1752381).
2. NSX Manager installed and integrated with vCenter Server, IP Pool configured, one NSX Controller installed, Host prepared, Logical Network prepared, Logical Switches configured.
3. Complete the DLR deploy process.
4. DLR Control VM is deployed and powered on.
5. NSX Edge Install status is ***“Waiting for vShield Edge Virtual Machine &lt;DLR name&gt; initialization”.***
6. From the DLR Control VM console, the ***“show configuration”*** command displays a **null** configuration.
7. After 10 minutes the DLR Control VM is deleted and the NSX-v DLR object is removed from inventory.
8. NSX Manager log shows the message **“Timeout while waiting for Edge initialization.  It may happen if edge vm failed to boot because of resource constraint or failed to communicate with edge vm.  Please refer to log for details”**.
9. Note: ESG deployments will complete successfully, only DLR will fail.  This problem also occurs with NSX-v 6.1.0 and 6.1.3 (with ESXi 5.5 U2).
10. Note: This problem does not occur with vSphere 6.0 and NSX-v 6.1.3.

**Solution:**

1. Download the latest ESXi patches manually or via VUM.
2. Power off the NSX Manager and NSX Controller VMs.
3. Place the ESXi Host in maintenance mode.
4. Upgrade the ESXi 5.5 U2 host from Build **2403361** to **2638301** using VUM or the command **“esxcli software vib install -d “&lt;path&gt;”**.
5. Reboot ESXi.
6. Exit maintenance mode on the ESXi host.
7. Power on the NSX Manager and NSX Controller VMs.
8. Once NSX-v is operational, the DLR deploy process should now complete successfully.

[![nsxv_dlr_status_1](/wp-content/uploads/2015/05/nsxv_dlr_status_1.jpg)](/wp-content/uploads/2015/05/nsxv_dlr_status_1.jpg)[![nsxv_dlr_status_2](/wp-content/uploads/2015/05/nsxv_dlr_status_2.jpg)](/wp-content/uploads/2015/05/nsxv_dlr_status_2.jpg)[![nsxv_dlr_status_3](/wp-content/uploads/2015/05/nsxv_dlr_status_3.jpg)](/wp-content/uploads/2015/05/nsxv_dlr_status_3.jpg)
