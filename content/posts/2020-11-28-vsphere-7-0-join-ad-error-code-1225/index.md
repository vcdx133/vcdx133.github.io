---
title: "vSphere 7.0 Join AD Error Code 1225"
date: "2020-11-28T17:24:57-05:00"
lastmod: "2022-12-11T13:37:52-05:00"
slug: "vsphere-7-0-join-ad-error-code-1225"
url: "/2020/11/28/vsphere-7-0-join-ad-error-code-1225/"
description: "This post is applicable to customers using VMware vSphere 7.0 trying to join AD 2016 running on Windows Server 2019. Problem: When trying to join AD from vCenter Server 7.0 via the vSphere Client, the error message “lcm client exception: Error trying to join AD, error code [1225], user [xyz], domain"
categories:
  - "VMware"
tags:
  - "vSphere 7.0"
wp_id: 9320
showComments: false
featureimage: "feature.jpg"
---

This post is applicable to customers using VMware vSphere 7.0 trying to join AD 2016 running on Windows Server 2019.

**Problem:**

1. When trying to join AD from vCenter Server 7.0 via the vSphere Client, the error message “lcm client exception: Error trying to join AD, error code [1225], user [xyz], domain [xyz], orgUnit [xyz]” is reported. When using the “/opt/likewise/bin/domainjoin-cli join &lt;domain&gt; &lt;user&gt;” command, the error message “ERROR\_CONNECTION\_REFUSED code 0x4c9” is reported. The same domainjoin-cli message is also reported by ESXi. Note that 1225 is 0x4c9 in hexadecimal.

**Solution:**

1. The AD Windows Servers need to have the Network Ethernet properties set to include the “Client for Microsoft Networks” and “File and Printer Sharing for Microsoft Networks” options enabled.
2. Execute the Join AD procedure again and it will complete successfully.

**Background:**

[![](/wp-content/uploads/2020/11/vsphere-client-ad-join-error.png)](/wp-content/uploads/2020/11/vsphere-client-ad-join-error.png)[![](/wp-content/uploads/2020/11/vcsa-domainjoin-cli-error.png)](/wp-content/uploads/2020/11/vcsa-domainjoin-cli-error.png)[![](/wp-content/uploads/2020/11/ad-network-properties-error.png)](/wp-content/uploads/2020/11/ad-network-properties-error.png)[![](/wp-content/uploads/2020/11/vsphere-client-ad-join-success.png)](/wp-content/uploads/2020/11/vsphere-client-ad-join-success.png) [![](/wp-content/uploads/2020/11/vcsa-domainjoin-cli-success.png)![](/wp-content/uploads/2020/11/ad-network-properties-correct.png)](/wp-content/uploads/2020/11/vcsa-domainjoin-cli-success.png)
