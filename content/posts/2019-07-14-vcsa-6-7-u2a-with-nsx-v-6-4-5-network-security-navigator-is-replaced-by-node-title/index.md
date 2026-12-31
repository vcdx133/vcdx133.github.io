---
title: "vCSA 6.7 U2a with NSX-v 6.4.5 – Network and Security Navigator is replaced by {{node.title}}"
date: "2019-07-14T13:01:50-04:00"
lastmod: "2022-12-11T13:40:15-05:00"
slug: "vcsa-6-7-u2a-with-nsx-v-6-4-5-network-security-navigator-is-replaced-by-node-title"
url: "/2019/07/14/vcsa-6-7-u2a-with-nsx-v-6-4-5-network-security-navigator-is-replaced-by-node-title/"
description: "This post is applicable to customers using VMware vCenter Server Appliance (vCSA) 6.7 Update 2a with NSX-v 6.4.5. Problem: vCenter Server Appliance 6.7 Update 2a deployed and in use with NSX-v 6.4.5. Login to vSphere Client: https:// <IP Address or hostname of vCenter Server> In the vSphere Client U"
categories:
  - "NSX"
  - "VMware"
tags:
  - "NSX"
  - "vSphere 6.7"
wp_id: 8917
showComments: true
featureimage: "feature.jpg"
---

This post is applicable to customers using VMware vCenter Server Appliance (vCSA) 6.7 Update 2a with NSX-v 6.4.5.

**Problem:**

1. vCenter Server Appliance 6.7 Update 2a deployed and in use with NSX-v 6.4.5.
2. Login to vSphere Client: **https:// &lt;IP Address or hostname of vCenter Server>**
3. In the vSphere Client UI, the Network & Security Navigator is replaced by {{node.title}}. Access this page from the Network & Security object.
4. Login to the vSphere Web Client and verify the Network & Security Navigator functions correctly.

**Solution:**

1. Clear the cache of your browser.
2. Login to the vSphere Client again and the Network & Security Navigator should now be present and functional.

**Background:**

I have seen this problem using the Google Chrome browser with various versions of vSphere 6.7 and NSX-v. [The VMware vSphere UI design standards are documented here if you are interested in the UI layout.](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQD5nfYKiOB0Tov7AlzdoOWpAZAPp9ZNYb6juDlG36OqlwE)

[![](/wp-content/uploads/2019/07/network-security-navigator-error.png)](/wp-content/uploads/2019/07/network-security-navigator-error.png) [![](/wp-content/uploads/2019/07/network-security-navigator-working.png)](/wp-content/uploads/2019/07/network-security-navigator-working.png)
