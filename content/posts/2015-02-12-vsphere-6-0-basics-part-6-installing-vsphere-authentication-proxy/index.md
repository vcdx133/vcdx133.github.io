---
title: "vSphere 6.0 Basics – Part 6 – Installing vSphere Authentication Proxy"
date: "2015-02-12T14:00:12+03:00"
lastmod: "2017-09-08T10:56:41-04:00"
slug: "vsphere-6-0-basics-part-6-installing-vsphere-authentication-proxy"
url: "/2015/02/12/vsphere-6-0-basics-part-6-installing-vsphere-authentication-proxy/"
description: "This is part 6 of the vSphere 6.0 Basics, detailing the installation of vSphere Authentication Proxy on Windows Server 2012 R2."
categories:
  - "VMware"
tags:
  - "vSphere 6.0"
  - "vSphere Authentication Proxy"
wp_id: 3581
showComments: true
featureimage: "feature.jpg"
---

This is part 6 of the vSphere 6.0 Basics, detailing the installation of vSphere Authentication Proxy on Windows Server 2012 R2.

This is a 6 part series, describing the installation basics of vSphere 6.0:

1. [vSphere 6.0 Basics – Part 1 – ESXi Install](https://vcdx133.com/2015/02/04/vsphere-6-0-basics-part-1-esxi-install/)
2. [vSphere 6.0 Basics – Part 2 – vSphere Client Install](https://vcdx133.com/2015/02/05/vsphere-6-0-basics-part-2-vsphere-client-install/)
3. [vSphere 6.0 Basics – Part 3 – vCenter Server Appliance Install](https://vcdx133.com/2015/02/06/vsphere-6-0-basics-part-3-vcenter-server-appliance-install/)
4. [vSphere 6.0 Basics – Part 4 – vCenter Server Install with Windows Server 2012 R2](https://vcdx133.com/2015/02/10/vsphere-6-0-basics-part-4-installing-vcenter-server-with-windows-server-2012-r2/)
5. [vSphere 6.0 Basics – Part 5 – vSphere Update Manager](https://vcdx133.com/2015/02/11/vsphere-6-0-basics-part-5-installing-vsphere-update-manager/)
6. [vSphere 6.0 Basics – Part 6 – vSphere Authentication Proxy](https://vcdx133.com/2015/02/12/vsphere-6-0-basics-part-6-installing-vsphere-authentication-proxy/)

***UPDATE – WARNING – This post has been constructed using the vSphere 6.0 Release Candidate (RC – Build 2172336), there are significant improvements in the GA code (see comment below), so check the official VMware documentation for guidance.***

*As in previous versions, the **optional** vSphere Authentication Proxy is used to allow **ESXi hosts to join an Active Directory domain without credentials**.  The most common use-case is for AutoDeploy (PXE Boot) with Host Profiles.*

**Prerequisites**

- Functioning vCenter Server 6.0 (Windows Server 2012 R2 install or vCSA)
- Functioning ESXi 6.0 host
- [Customised Windows Server 2012 R2 server Operating System (for vSphere 5.5, but applicable to vSphere 6.0 also)](https://vcdx133.com/2014/07/26/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-2-os-build/)
- You have the vSphere Infrastructure Management Release Candidate (RC – Build 2172336) or the General Availability (GA – March 2015) ISO image.

**Install the vSphere Authentication Proxy**

1. Mount or extract the VIM 6.0 ISO image to the Microsoft Windows Server 2012 R2 system that will be used for the **“vSphere Authentication Proxy”**.  Note: the Microsoft .NET Framework 3.5 SP1 is required to be installed before you begin, there is an install option built-in, but it requires access to the Internet.  You also need the IIS feature installed with IIS 6 Metabase Compatibility, ISAPI Extensions, IP and Domain Restrictions.
2. Make sure you use a Domain account that has Domain Admin privileges, this is because the installation software creates a Domain account with the required privileges for the Authentication Proxy to function.  Otherwise your installation will fail with the message **“Error 29106”**.
3. Execute the **“autorun.exe”** file.
4. In the **“VMware vCenter Installer”** window, select the **“vSphere Authentication Proxy”** object under the **“VMware vCenter Support Tools”** option and press the **“Install”** button.
5. Select your language (default “English (United States)”) and press **“OK”**.
6. In the **“VMware vSphere Authentication Proxy”** window, press **“Next”**.
7. In the **“End User License Agreement”** window, accept the licence agreement and select ****“Next”****.
8. In the **“Destination Folder”** window, change the destination folders if required and then press **“Next”**.
9. In the **“VMware vCenter Server Information”** window, enter the vCenter server **“Name”**, **“HTTP Port”**, **“Username”**, **“Password”** and then press **“Next”**.
10. Press **“Yes”** to the **“SSL Certificate Trust”** message.
11. In the **“VMware vSphere Authentication Proxy Identification”** window, select the vUM identity and then press **“Next”**.
12. In the **“Ready to Install”** window, press **“Install”**.
13. In the **“Completing the Installation Wizard”** window, press **“Finish”**.
14. Open the **“IIS Manager”** and select the **“IP Address and Domain Restrictions”** icon.  Press the “Add Allow Entry” and create an “Add Allow Restriction Rule” for the DHCP range being used by the ESXi hosts.
15. Open the **vSphere Web Client**, under **Manage**, open the **Settings** object for the reference host.  In the **Authentication Services** window, press the “**Join Domain”** button and enter the AD name under **“Domain”** and the IP Address of the Authentication Proxy under **“Using proxy server”**.  Press **“OK”** and the ESXi host will be added to the Active Directory Domain.

[![vSphere_Auth_Proxy_1](/wp-content/uploads/2015/02/vsphere_auth_proxy_1.jpg)](/wp-content/uploads/2015/02/vsphere_auth_proxy_1.jpg) [![vSphere_Auth_Proxy_2](/wp-content/uploads/2015/02/vsphere_auth_proxy_2.jpg)](/wp-content/uploads/2015/02/vsphere_auth_proxy_2.jpg) [![vSphere_Auth_Proxy_3](/wp-content/uploads/2015/02/vsphere_auth_proxy_3.jpg)](/wp-content/uploads/2015/02/vsphere_auth_proxy_3.jpg) [![vSphere_Auth_Proxy_4](/wp-content/uploads/2015/02/vsphere_auth_proxy_4.jpg)](/wp-content/uploads/2015/02/vsphere_auth_proxy_4.jpg) [![vSphere_Auth_Proxy_5](/wp-content/uploads/2015/02/vsphere_auth_proxy_5.jpg)](/wp-content/uploads/2015/02/vsphere_auth_proxy_5.jpg) [![vSphere_Auth_Proxy_6](/wp-content/uploads/2015/02/vsphere_auth_proxy_6.jpg)](/wp-content/uploads/2015/02/vsphere_auth_proxy_6.jpg) [![vSphere_Auth_Proxy_7](/wp-content/uploads/2015/02/vsphere_auth_proxy_7.jpg)](/wp-content/uploads/2015/02/vsphere_auth_proxy_7.jpg) [![vSphere_Auth_Proxy_8](/wp-content/uploads/2015/02/vsphere_auth_proxy_8.jpg)](/wp-content/uploads/2015/02/vsphere_auth_proxy_8.jpg) [![vSphere_Auth_Proxy_9](/wp-content/uploads/2015/02/vsphere_auth_proxy_9.jpg)](/wp-content/uploads/2015/02/vsphere_auth_proxy_9.jpg) [![vSphere_Auth_Proxy_10](/wp-content/uploads/2015/02/vsphere_auth_proxy_10.jpg)](/wp-content/uploads/2015/02/vsphere_auth_proxy_10.jpg) [![vSphere_Auth_Proxy_11](/wp-content/uploads/2015/02/vsphere_auth_proxy_11.jpg)](/wp-content/uploads/2015/02/vsphere_auth_proxy_11.jpg) [![vSphere_Auth_Proxy_12](/wp-content/uploads/2015/02/vsphere_auth_proxy_12.jpg)](/wp-content/uploads/2015/02/vsphere_auth_proxy_12.jpg) [![vSphere_Auth_Proxy_13](/wp-content/uploads/2015/02/vsphere_auth_proxy_13.jpg)](/wp-content/uploads/2015/02/vsphere_auth_proxy_13.jpg)[![vSphere_Auth_Proxy_19](/wp-content/uploads/2015/02/vsphere_auth_proxy_19.jpg)](/wp-content/uploads/2015/02/vsphere_auth_proxy_19.jpg) [![vSphere_Auth_Proxy_16](/wp-content/uploads/2015/02/vsphere_auth_proxy_16.jpg)](/wp-content/uploads/2015/02/vsphere_auth_proxy_16.jpg) [![vSphere_Auth_Proxy_17](/wp-content/uploads/2015/02/vsphere_auth_proxy_17.jpg)](/wp-content/uploads/2015/02/vsphere_auth_proxy_17.jpg) [![vSphere_Auth_Proxy_18](/wp-content/uploads/2015/02/vsphere_auth_proxy_18.jpg)](/wp-content/uploads/2015/02/vsphere_auth_proxy_18.jpg)[![vSphere_Auth_Proxy_14](/wp-content/uploads/2015/02/vsphere_auth_proxy_14.jpg)](/wp-content/uploads/2015/02/vsphere_auth_proxy_14.jpg)[![vSphere_Auth_Proxy_15](/wp-content/uploads/2015/02/vsphere_auth_proxy_15.jpg)](/wp-content/uploads/2015/02/vsphere_auth_proxy_15.jpg)
