---
title: "vCSA 6.7 – Health Status Storage Alert /storage/archive"
date: "2018-12-05T13:50:46-05:00"
lastmod: "2019-03-07T20:23:14-05:00"
slug: "vcsa-6-7-health-status-storage-alert-storage-archive"
url: "/2018/12/05/vcsa-6-7-health-status-storage-alert-storage-archive/"
description: "This post is applicable to customers using the VMware vCenter Server Appliance (vCSA) 6.7. Update: This KB indicates VMware Engineering is aware of the issue and has been fixed. The workaround detailed below may not be supported, so implement it at your own risk. Problem: vCenter Server Appliance 6."
categories:
  - "VMware"
tags:
  - "vCSA Degraded Health alert"
  - "vSphere 6.7"
wp_id: 8639
showComments: true
featureimage: "feature.jpg"
---

[![](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg)](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg) This post is applicable to customers using the VMware vCenter Server Appliance (vCSA) 6.7.

[Update: This KB indicates VMware Engineering is aware of the issue and has been fixed. The workaround detailed below may not be supported, so implement it at your own risk.](https://web.archive.org/web/20200527011853/https://kb.vmware.com/s/article/57829)

**Problem:**

1. vCenter Server Appliance 6.7 deployed and in use.
2. Login to vSphere Client: **https:// &lt;IP Address or hostname of vCenter Server&gt;**
3. vSphere Client System Configuration reports Node Health is Degraded. Access this page from Administration, Deployment, System Configuration.
4. Login to vCenter Server Appliance VAMI: **https:// &lt;IP Address or hostname of vCenter Server&gt;:5480**
5. vCenter Server Appliance VAMI Health Status reports an Alert for Storage: **“File system /storage/archive is low on storage space. Increase the size of the disk /storage/archive.”** Access this page from Summary, Health Status.
6. [VMware has not created an updated KB article explaining how to remediate this particular issue.](https://web.archive.org/web/20190926124441/https://kb.vmware.com/s/article/2145603)

**Solution:**

1. SSH into the vCSA and login as root and execute the **“shell”** command to get shell access.
2. Run the **“df -h”** command and verify the **“/storage/archive”** mount is at 90+% of use.
3. Access the vCenter Server that the vCSA instance is running on and increase Disk 13 of the vCSA VM Hardware by a significant amount.
4. In the SSH session to the vCSA, run the autogrow script **“/usr/lib/applmgmt/support/scripts/autogrow.sh”**.
5. Run the **“df -h”** command and verify the **“/storage/archive”** mount Use percentage has decreased.
6. After some time has passed, verify the vSphere Client System Configuration Node Health is **“Good”**.
7. Verify the vCenter Server Appliance VAMI Health Status for Storage is **“Good”**.

**Background:**

In vSphere 6.5, the vCenter Server Appliance has 12 vDisks, in vSphere 6.7, this has increased to 13. The 13th disk is used for the /storage/archive volume.

[![](/wp-content/uploads/2018/12/vami-error.png)](/wp-content/uploads/2018/12/vami-error.png) [![](/wp-content/uploads/2018/12/df-h-before.png)](/wp-content/uploads/2018/12/df-h-before.png) [![](/wp-content/uploads/2018/12/vcsa-vm-hardware.png)](/wp-content/uploads/2018/12/vcsa-vm-hardware.png) [![](/wp-content/uploads/2018/12/df-h-after.png)](/wp-content/uploads/2018/12/df-h-after.png) [![](/wp-content/uploads/2018/12/vsphere-client-node-health.png)](/wp-content/uploads/2018/12/vsphere-client-node-health.png)[![](/wp-content/uploads/2018/12/vami-error-cleared.png)](/wp-content/uploads/2018/12/vami-error-cleared.png)
