---
title: "vSphere 6.0 Basics – Part 4 – Installing vCenter Server with Windows Server 2012 R2"
date: "2015-02-10T14:00:54+03:00"
lastmod: "2017-09-08T10:57:28-04:00"
slug: "vsphere-6-0-basics-part-4-installing-vcenter-server-with-windows-server-2012-r2"
url: "/2015/02/10/vsphere-6-0-basics-part-4-installing-vcenter-server-with-windows-server-2012-r2/"
description: "This is part 4 of the vSphere 6.0 Basics, detailing the installation of vCenter Server on Windows Server 2012 R2."
categories:
  - "VMware"
tags:
  - "vCenter Server"
  - "vSphere 6.0"
  - "Windows Server 2012 R2"
wp_id: 2497
showComments: false
featureimage: "feature.jpg"
---

This is part 4 of the vSphere 6.0 Basics, detailing the installation of vCenter Server on Windows Server 2012 R2.

This is a 6 part series, describing the installation basics of vSphere 6.0:

1. [vSphere 6.0 Basics – Part 1 – ESXi Install](https://vcdx133.com/2015/02/04/vsphere-6-0-basics-part-1-esxi-install/)
2. [vSphere 6.0 Basics – Part 2 – vSphere Client Install](https://vcdx133.com/2015/02/05/vsphere-6-0-basics-part-2-vsphere-client-install/)
3. [vSphere 6.0 Basics – Part 3 – vCenter Server Appliance Install](https://vcdx133.com/2015/02/06/vsphere-6-0-basics-part-3-vcenter-server-appliance-install/)
4. [vSphere 6.0 Basics – Part 4 – vCenter Server Install with Windows Server 2012 R2](https://vcdx133.com/2015/02/10/vsphere-6-0-basics-part-4-installing-vcenter-server-with-windows-server-2012-r2/)
5. [vSphere 6.0 Basics – Part 5 – vSphere Update Manager](https://vcdx133.com/2015/02/11/vsphere-6-0-basics-part-5-installing-vsphere-update-manager/)
6. [vSphere 6.0 Basics – Part 6 – vSphere Authentication Proxy](https://vcdx133.com/2015/02/12/vsphere-6-0-basics-part-6-installing-vsphere-authentication-proxy/)

This post has been constructed using the vSphere 6.0 Release Candidate (RC – Build 2172336)

[The vCenter Server installation process is now much simpler compared to previous versions](https://vcdx133.com/2014/07/26/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-3-vcenter-install/):

- Web Client, SSO, Inventory Service, Auto Deploy and ESXi Dump Collector are now rolled into the single, embedded Platform Services Controller (PSC) with vCenter Server.
- Design decision – PSC and vCenter server need to decide if your deployment will be embedded or separate (this post assumes embedded).
- Default database is now vPostgres for vCenter, VUM uses MS-SQL Server 2012 Express.

**Prerequisites**

- [Customised Windows Server 2012 R2 server Operating System (for vSphere 5.5, but applicable to vSphere 6.0 also)](https://vcdx133.com/2014/07/26/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-2-os-build/)
- Install this patch: [support.microsoft.com/kb/2897602](http://support.microsoft.com/kb/2897602) (otherwise the installation will fail with the message **“Error in appending hostname/ip &lt;name&gt; to Cert.”**)
- Ensure that the Windows Server VM has 8GB of RAM allocated.
- Ensure that the Windows Server C Drive has 17GB of space free (the common application data directory requires 11GB if you are installing to a separate application drive).
- Ensure that the System Name is a FQDN and that the Server IP Address is static (if you use DHCP, make sure the IP Address is reserved).
- You have the vSphere Infrastructure Management Release Candidate (RC – Build 2172336) or the General Availability (GA – March 2015) ISO image.

**Install the vCenter Server**

1. Mount or extract the VIM 6.0 ISO image to the Microsoft Windows Server 2012 R2 system.
2. Execute the **“autorun.exe”** file.
3. In the **“VMware vCenter Installer”** window, select the **“vCenter Server for Windows”** object under the **“VMware vCenter Server”** option.  Press the **“Install”** button.
4. In the **“VMware vCenter Server 6.0.0”** window, press **“Next”**.
5. Accept the licence agreement and select **“Next”**.
6. Select the **“Embedded Platform Services Controller”** **“Deployment Type”** and press **“Next”**.
7. Verify the **“System Name”** is a valid FQDN and press **“Next”**.
8. In the **“Single Sign-On Configuration”** window, select **“Create a new Single Sign-On domain”** and enter the **“Domain Name”**, **“Password”** and **“Site Name”**.  Then press **“Next”**.
9. In the **“vCenter Service Account”** window, select **“Use Windows Local System Account”** and press **“Next”**.
10. In the **“Database Settings”** window, select **“Use an embedded database (vPostgres)”** and press **“Next”**.
11. In the **“Configure Ports”** window, verify the default ports and press **“Next”**.
12. In the **“Destination Folder”** window, change the destination folder if necessary and select **“Next”**.  vCenter Server can only be installed to a location where the directory names consist of alphanumeric characters and spaces.  Make sure the volumes support short names, otherwise “spaces” in the folder names will not be supported.
13. In the **“Ready to install”** window, verify the settings and then press **“Install”**.
14. In the **“Setup Completed”** window, press the **“Launch vSphere Web Client”** button and then select **“Finish”**.
15. Open the Services application and verify that the VMware “VirtualCenter Server” service and associated other services are installed and running.
16. Enter the Administrator credentials defined earlier and press “Login”.  Note that you may have changed the default **“administrator@vsphere.local”** to something different.  If you want to use **“Windows session authentication”**, you must install the “Client Integration Plugin” (link at bottom left of screen).
17. The vSphere Web Client will open to the **“Home”** screen.

[![vCenter_Server_Install_WS2012_R2_1](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_1.jpg)](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_1.jpg) [![vCenter_Server_Install_WS2012_R2_2](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_2.jpg)](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_2.jpg) [![vCenter_Server_Install_WS2012_R2_3](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_3.jpg)](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_3.jpg) [![vCenter_Server_Install_WS2012_R2_4](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_4.jpg)](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_4.jpg) [![vCenter_Server_Install_WS2012_R2_5](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_5.jpg)](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_5.jpg) [![vCenter_Server_Install_WS2012_R2_6](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_6.jpg)](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_6.jpg) [![vCenter_Server_Install_WS2012_R2_7](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_7.jpg)](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_7.jpg) [![vCenter_Server_Install_WS2012_R2_8](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_8.jpg)](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_8.jpg) [![vCenter_Server_Install_WS2012_R2_9](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_9.jpg)](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_9.jpg) [![vCenter_Server_Install_WS2012_R2_10](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_10.jpg)](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_10.jpg) [![vCenter_Server_Install_WS2012_R2_11](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_11.jpg)](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_11.jpg) [![vCenter_Server_Install_WS2012_R2_12](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_12.jpg)](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_12.jpg) [![vCenter_Server_Install_WS2012_R2_13](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_13.jpg)](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_13.jpg) [![vCenter_Server_Install_WS2012_R2_14](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_14.jpg)](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_14.jpg) [![vCenter_Server_Install_WS2012_R2_15](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_15.jpg)](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_15.jpg) [![vCenter_Server_Install_WS2012_R2_16](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_16.jpg)](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_16.jpg) [![vCenter_Server_Install_WS2012_R2_17](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_17.jpg)](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_17.jpg) [![vCenter_Server_Install_WS2012_R2_18](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_18.jpg)](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_18.jpg) [![vCenter_Server_Install_WS2012_R2_19](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_19.jpg)](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_19.jpg) [![vCenter_Server_Install_WS2012_R2_20](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_20.jpg)](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_20.jpg) [![vCenter_Server_Install_WS2012_R2_21](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_21.jpg)](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_21.jpg) [![vCenter_Server_Install_WS2012_R2_22](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_22.jpg)](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_22.jpg) [![vCenter_Server_Install_WS2012_R2_23](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_23.jpg)](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_23.jpg) [![vCenter_Server_Install_WS2012_R2_24](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_24.jpg)](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_24.jpg) [![vCenter_Server_Install_WS2012_R2_25](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_25.jpg)](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_25.jpg) [![vCenter_Server_Install_WS2012_R2_26](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_26.jpg)](/wp-content/uploads/2015/01/vcenter_server_install_ws2012_r2_26.jpg)
