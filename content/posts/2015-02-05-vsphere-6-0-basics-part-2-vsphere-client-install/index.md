---
title: "vSphere 6.0 Basics – Part 2 – vSphere Client Install"
date: "2015-02-05T14:00:22+03:00"
lastmod: "2017-09-08T10:57:42-04:00"
slug: "vsphere-6-0-basics-part-2-vsphere-client-install"
url: "/2015/02/05/vsphere-6-0-basics-part-2-vsphere-client-install/"
description: "This is part 2 of the vSphere 6.0 Basics, detailing the installation of the vSphere Client. The vSphere Client can now only be used for ESXi 6.0 direct connect (RC version), however, the GA version will support vCenter Server 6.0 (courtesy of Derek Seaman via PEX). Be aware that vSphere Update Manag"
categories:
  - "VMware"
tags:
  - "vSphere 6.0"
  - "vSphere Client"
wp_id: 3575
showComments: false
featureimage: "feature.jpg"
---

This is part 2 of the vSphere 6.0 Basics, detailing the installation of the **vSphere Client**.  The **vSphere Client** can now only be used for ESXi 6.0 direct connect (RC version), however, the GA version will support vCenter Server 6.0 (courtesy of [Derek Seaman](https://twitter.com/vDerekS) via PEX).  Be aware that **vSphere Update Manager** now uses a separate **vSphere Update Manager Client**, not the **vSphere Client** as in previous versions.

This is a 6 part series, describing the installation basics of vSphere 6.0:

1. [vSphere 6.0 Basics – Part 1 – ESXi Install](https://vcdx133.com/2015/02/04/vsphere-6-0-basics-part-1-esxi-install/)
2. [vSphere 6.0 Basics – Part 2 – vSphere Client Install](https://vcdx133.com/2015/02/05/vsphere-6-0-basics-part-2-vsphere-client-install/)
3. [vSphere 6.0 Basics – Part 3 – vCenter Server Appliance Install](https://vcdx133.com/2015/02/06/vsphere-6-0-basics-part-3-vcenter-server-appliance-install/)
4. [vSphere 6.0 Basics – Part 4 – vCenter Server Install with Windows Server 2012 R2](https://vcdx133.com/2015/02/10/vsphere-6-0-basics-part-4-installing-vcenter-server-with-windows-server-2012-r2/)
5. [vSphere 6.0 Basics – Part 5 – vSphere Update Manager](https://vcdx133.com/2015/02/11/vsphere-6-0-basics-part-5-installing-vsphere-update-manager/)
6. [vSphere 6.0 Basics – Part 6 – vSphere Authentication Proxy](https://vcdx133.com/2015/02/12/vsphere-6-0-basics-part-6-installing-vsphere-authentication-proxy/)

This post has been constructed using the vSphere 6.0 Release Candidate (RC – Build 2172336)

**Prerequisites**

- You have the vSphere Infrastructure Management Release Candidate (RC – Build 2172336) or the General Availability (GA – March 2015) ISO image.
- You are the administrator of a Microsoft Windows Server 2008/2012 or Windows 7/8/8.1 system.
- You have an ESXi 6.0 host to connect to (detailed in Part 1).

**Install vSphere Client 6.0**

1. Mount or extract the VIM 6.0 ISO image to the Microsoft Windows system.
2. Execute the **“autorun.exe”** file.
3. In the **“VMware vCenter Installer”** window, select the “vSphere Client” object under the “VMware vCenter Desktop Client” option.  Press the “Install” button.
4. Select your language (default “English (United States)”) and press “OK”.
5. In the **“Welcome to the installation wizard for VMware vSphere Client 6.0”** window, press the “Next” button.
6. In the **“End User License Agreement” window**, accept the EULA and press “Next”.
7. In the **“Destination Folde****r” window**, set the destination directory (if necessary) and press “Next”.
8. In the **“Ready to Install the Program”** window, press “Install”.
9. When the **“Restart?” message** appears, press “Yes”.
10. The **“VMware vSphere Client”** icon will appear on the your desktop and in your “Start” Menu.

[![vSphere_Client_6.0_1](/wp-content/uploads/2015/02/vsphere_client_6-0_1.jpg)](/wp-content/uploads/2015/02/vsphere_client_6-0_1.jpg) [![vSphere_Client_6.0_2](/wp-content/uploads/2015/02/vsphere_client_6-0_2.jpg)](/wp-content/uploads/2015/02/vsphere_client_6-0_2.jpg) [![vSphere_Client_6.0_3](/wp-content/uploads/2015/02/vsphere_client_6-0_3.jpg)](/wp-content/uploads/2015/02/vsphere_client_6-0_3.jpg) [![vSphere_Client_6.0_4](/wp-content/uploads/2015/02/vsphere_client_6-0_4.jpg)](/wp-content/uploads/2015/02/vsphere_client_6-0_4.jpg) [![vSphere_Client_6.0_5](/wp-content/uploads/2015/02/vsphere_client_6-0_5.jpg)](/wp-content/uploads/2015/02/vsphere_client_6-0_5.jpg) [![vSphere_Client_6.0_6](/wp-content/uploads/2015/02/vsphere_client_6-0_6.jpg)](/wp-content/uploads/2015/02/vsphere_client_6-0_6.jpg) [![vSphere_Client_6.0_7](/wp-content/uploads/2015/02/vsphere_client_6-0_7.jpg)](/wp-content/uploads/2015/02/vsphere_client_6-0_7.jpg)

**Connect to ESXi 6.0 and try connecting to vCenter 6.0**

1. Double click on the **“VMware vSphere Client”** desktop icon.
2. Enter the IP address and root credentials for the ESXi 6.0 host you built in Step 1 and press **“Login”**.
3. The vSphere Client will connect to ESXi 6.0 and the **“Summary” screen** will appear.
4. Try connecting to vCenter Server 6.0 (after Step 3) and a **“Error Connecting”** message will appear (RC version only).  GA version will connect to vCenter Server 6.0.

[![vSphere_Client_6.0_12](/wp-content/uploads/2015/02/vsphere_client_6-0_12.jpg)](/wp-content/uploads/2015/02/vsphere_client_6-0_12.jpg)[![vSphere_Client_6.0_8](/wp-content/uploads/2015/02/vsphere_client_6-0_8.jpg)](/wp-content/uploads/2015/02/vsphere_client_6-0_8.jpg) [![vSphere_Client_6.0_9](/wp-content/uploads/2015/02/vsphere_client_6-0_9.jpg)](/wp-content/uploads/2015/02/vsphere_client_6-0_9.jpg) [![vSphere_Client_6.0_10](/wp-content/uploads/2015/02/vsphere_client_6-0_10.jpg)](/wp-content/uploads/2015/02/vsphere_client_6-0_10.jpg) [![vSphere_Client_6.0_11](/wp-content/uploads/2015/02/vsphere_client_6-0_11.jpg)](/wp-content/uploads/2015/02/vsphere_client_6-0_11.jpg)
