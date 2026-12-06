---
title: "vSphere 6.5 Basics – Part 3 – vCenter Server Install with Windows Server 2016 (with vUM option)"
date: "2017-04-03T09:00:45-04:00"
lastmod: "2017-09-07T08:21:50-04:00"
slug: "vsphere-6-5-basics-part-3-vcenter-server-install-with-windows-server-2016-with-vum-option"
url: "/2017/04/03/vsphere-6-5-basics-part-3-vcenter-server-install-with-windows-server-2016-with-vum-option/"
description: "This is part 3 of the vSphere 6.5 Basics, detailing the installation of vCenter Server on Windows Server 2016 including the option of vSphere Update Manager."
categories:
  - "VMware"
tags:
  - "vCenter Server 6.5 on Windows Server"
  - "vSphere 6.5"
  - "vSphere Update Manager 6.5"
  - "vUM"
  - "Windows Server 2016"
wp_id: 6816
showComments: false
featureimage: "feature.jpg"
---

This is part 3 of the vSphere 6.5 Basics, detailing the installation of vCenter Server on Windows Server 2016 including the option of vSphere Update Manager.

This is a 6 part series, describing the installation basics of vSphere 6.5:

1. [vSphere 6.5 Basics – Part 1 – ESXi Install](https://vcdx133.com/2017/03/06/vsphere-6-5-basics-part-1-esxi-install/)
2. [vSphere 6.5 Basics – Part 2 – vCenter Server Appliance Install](https://vcdx133.com/2017/03/20/vsphere-6-5-basics-part-2-vcenter-server-appliance-install/)
3. [vSphere 6.5 Basics – Part 3 – vCenter Server Install with Windows Server 2016 (with vSphere Update Manager option)](https://vcdx133.com/2017/04/03/vsphere-6-5-basics-part-3-vcenter-server-install-with-windows-server-2016-with-vum-option/)
4. [vSphere 6.5 Basics – Part 4 – Migrate vCenter Server 6.0 on Windows to vCSA 6.5](https://vcdx133.com/2017/04/18/vsphere-6-5-basics-part-4-migrate-vcenter-server-6-0-on-windows-to-vcsa-6-5/)
5. [vSphere 6.5 Basics – Part 5 – Upgrade vCSA 6.0 to vCSA 6.5](https://vcdx133.com/2017/04/17/vsphere-6-5-basics-part-5-upgrade-vcsa-6-0-to-vcsa-6-5/)
6. [vSphere 6.5 Basics – Part 6 – Build a vCenter HA cluster](https://vcdx133.com/2017/03/21/vsphere-6-5-basics-part-6-build-a-vcenter-ha-cluster/)

[This post has been constructed using the vCenter Server 6.5.0a (Build 4944578) release.](https://web.archive.org/web/20170505095443/http://pubs.vmware.com/Release_Notes/en/vsphere/65/vsphere-vcenter-server-650a-release-notes.html)

WARNING – VMware will be deprecating support for vCenter Server for Windows in future releases, seriously consider using the vCenter Server Appliance instead. vCenter HA is only supported with vCSA.

vSphere Update Manager configuration is now supported from the vSphere Web Client, you no longer need the vSphere Update Manager Client, which was required in vSphere 6.0.

You can now install vCenter Server and vSphere Update Manager Server on the same Windows Server instance. In vSphere 6.0, it had to be separate.

As in previous versions, the **optional** vSphere Update Manager Download Service (UMDS) is used to provide a **central repository** for multiple vCenter Servers with vSphere Update Manager Server. UMDS is not covered in this post.

vUM and UMDS still use SQL Express for small installations and SQL Server for large. This probably has not been changed to VMware Postgres since vCenter Server on Windows will be deprecated in the future.

**Prerequisites**

- Virtual Machine with the Windows Server 2016 Operating System Standard Edition with Desktop Experience (vCenter Server for Windows will be installed here).
- Ensure that the Windows Server VM has 8GB of RAM or more allocated.
- Ensure that the Windows Server C Drive has 14GB of space free (vCenter Server requires 6GB and VMware Postgres requires 8GB).
- If installing the vUM option, make sure you have at least 20GB of space for downloading updates (vUM generates a warning if less than 120GB is found).
- Ensure that the System Name is a FQDN and that the Server IP Address is static (if you use DHCP, make sure the IP Address is reserved).

**Install the vCenter Server**

1. Mount or extract the VIM 6.5 ISO image to the Microsoft Windows Server 2016 OS.
2. Execute the **“autorun.exe”** file (select “Run as Administrator” by right clicking the binary).
3. In the **“VMware vCenter Installer”** window, select the **“vCenter Server for Windows”** object under the **“VMware vCenter Server”** option.  Press the **“Install”** button.
4. In the **“Welcome to the VMware vCenter Server 6.5.0 Installer”** window, press **“Next”**.
5. Accept the licence agreement and select **“Next”**.
6. Select the **“Embedded Deployment”** type and press **“Next”**.
7. Enter the **“System Name”** (verify it is a valid FQDN) and press **“Next”**.
8. In the **“vCenter Single Sign-On Configuration”** window, enter the **“Domain Name”**, **“Password”** and **“Site Name”**.  Then press **“Next”**.
9. In the **“vCenter Service Account”** window, select **“Use Windows Local System Account”** and press **“Next”**.
10. In the **“Database Settings”** window, select **“Use an embedded database (VMware Postgres)”** and press **“Next”**.
11. In the **“Configure Ports”** window, verify the default ports and press **“Next”**.
12. In the **“Destination Folder”** window, change the destination folder if necessary and select **“Next”**.  vCenter Server can only be installed to a location where the directory names consist of alphanumeric characters and spaces.  Make sure the volumes support short names, otherwise “spaces” in the folder names will not be supported.
13. In the **“Customer Experience Improvement Program”** window, set the Customer Experience Improvement Program policy and press “Next”.
14. In the **“Ready to install”** window, verify the settings and then press **“Install”**.
15. In the **“Setup Completed”** window, press the **“Launch vSphere Web Client”** button and then select **“Finish”**.
16. Adobe Flash Player is required for the vSphere Web Client to function.
17. Open the Services application and verify that the VMware “vmware-cis-config” service and associated other services are installed and running.
18. Enter the Administrator credentials defined earlier and press “Login”.  Note that you may have changed the default **“administrator@vsphere.local”** to something different.  If you want to use **“Windows session authentication”**, you must install the “Enhanced Authentication Plugin” (link at bottom left of screen).
19. The vSphere Web Client will open to the **“Home”** screen.
20. NOTE: From the **Getting Started Page**, you can access the HTML5 vSphere Client, which is partially functional.

[![](/wp-content/uploads/2017/04/vc_ws_1.jpeg)](/wp-content/uploads/2017/04/vc_ws_1.jpeg) [![](/wp-content/uploads/2017/04/vc_ws_2.jpeg)](/wp-content/uploads/2017/04/vc_ws_2.jpeg) [![](/wp-content/uploads/2017/04/vc_ws_3.jpeg)](/wp-content/uploads/2017/04/vc_ws_3.jpeg) [![](/wp-content/uploads/2017/04/vc_ws_4.jpeg)](/wp-content/uploads/2017/04/vc_ws_4.jpeg) [![](/wp-content/uploads/2017/04/vc_ws_5.jpeg)](/wp-content/uploads/2017/04/vc_ws_5.jpeg) [![](/wp-content/uploads/2017/04/vc_ws_6.jpeg)](/wp-content/uploads/2017/04/vc_ws_6.jpeg) [![](/wp-content/uploads/2017/04/vc_ws_7.jpeg)](/wp-content/uploads/2017/04/vc_ws_7.jpeg) [![](/wp-content/uploads/2017/04/vc_ws_8.jpeg)](/wp-content/uploads/2017/04/vc_ws_8.jpeg) [![](/wp-content/uploads/2017/04/vc_ws_9.jpeg)](/wp-content/uploads/2017/04/vc_ws_9.jpeg) [![](/wp-content/uploads/2017/04/vc_ws_10.jpeg)](/wp-content/uploads/2017/04/vc_ws_10.jpeg) [![](/wp-content/uploads/2017/04/vc_ws_11.jpeg)](/wp-content/uploads/2017/04/vc_ws_11.jpeg) [![](/wp-content/uploads/2017/04/vc_ws_12.jpeg)](/wp-content/uploads/2017/04/vc_ws_12.jpeg) [![](/wp-content/uploads/2017/04/vc_ws_13.jpeg)](/wp-content/uploads/2017/04/vc_ws_13.jpeg) [![](/wp-content/uploads/2017/04/vc_ws_14.jpeg)](/wp-content/uploads/2017/04/vc_ws_14.jpeg) [![](/wp-content/uploads/2017/04/vc_ws_15.jpeg)](/wp-content/uploads/2017/04/vc_ws_15.jpeg) [![](/wp-content/uploads/2017/04/vc_ws_16.jpeg)](/wp-content/uploads/2017/04/vc_ws_16.jpeg) [![](/wp-content/uploads/2017/04/vc_ws_17.jpeg)](/wp-content/uploads/2017/04/vc_ws_17.jpeg) [![](/wp-content/uploads/2017/04/vc_ws_18.jpeg)](/wp-content/uploads/2017/04/vc_ws_18.jpeg) [![](/wp-content/uploads/2017/04/vc_ws_19.jpeg)](/wp-content/uploads/2017/04/vc_ws_19.jpeg)[![](/wp-content/uploads/2017/04/vum_22.jpeg)](/wp-content/uploads/2017/04/vum_22.jpeg)[![](/wp-content/uploads/2017/04/vum_21.jpeg)](/wp-content/uploads/2017/04/vum_21.jpeg)[![](/wp-content/uploads/2017/04/vum_19.jpeg)](/wp-content/uploads/2017/04/vum_19.jpeg)[![](/wp-content/uploads/2017/03/vcsa-stage2-24.jpeg)](/wp-content/uploads/2017/03/vcsa-stage2-24.jpeg)

**Optional – Install vSphere Update Manager Server (vUM)**

1. Mount or extract the VIM 6.5 ISO image to the Microsoft Windows Server 2016 system (use the same VM from the previous step).
2. Execute the **“autorun.exe”** file (select “Run as Administrator” by right clicking the binary).
3. In the **“VMware vCenter Installer”** window, select the **“Server”** object under the **“vSphere Update Manager”** option.  Tick the **“Embedded Database Option”** and press the **“Install”** button.
4. The Microsoft SQL Server 2012 Express window will appear and install automatically. You are not required to do anything.
5. In the vUM InstallShield Wizard, select your language (default “English (United States)”) and press **“OK”**.
6. In the **“VMware vSphere Update Manager”** window, press **“Next”**.
7. If the Microsoft .NET Framework 3.5 SP1 software is not installed, it will do so now. This is automatic, you are not required to do anything.
8. Accept the licence agreement and select **“Next”**.
9. In the **“Support Information”** window, deselect the **“Download updates”** option and press **“Next”**.
10. In the **“vCenter Server Information”** window, enter the vCenter server **“Name”**, **“HTTP Port”**, **“Username”**, **“Password”** and then press **“Next”**.
11. In the **“VMware vSphere Update Manager Port Settings”** window, select the vUM identity, ports, proxy settings and then press **“Next”**.
12. In the **“Destination Folder”** window, change the destination folders if required and then press **“Next”**.
13. Press **“OK”** to the **“Free space on the selected drive is less than 120GB”** message.
14. In the **“Ready to Install the Program”** window, press **“Install”**.
15. In the **“InstallShield Wizard Completed”** window, press **“Finish”**.
16. Open the vSphere Web Client using a Flash enabled browser.
17. Enter the Administrator credentials defined earlier and press “Login”.
18. The vSphere Web Client will open to the **“Home”** screen.
19. Click the Update Manager icon and select the **“Manage”** tab.
20. Select the **“Manage”** tab and configure vUM.

[![](/wp-content/uploads/2017/04/vum_1.jpeg)](/wp-content/uploads/2017/04/vum_1.jpeg) [![](/wp-content/uploads/2017/04/vum_2.jpeg)](/wp-content/uploads/2017/04/vum_2.jpeg) [![](/wp-content/uploads/2017/04/vum_3.jpeg)](/wp-content/uploads/2017/04/vum_3.jpeg) [![](/wp-content/uploads/2017/04/vum_4.jpeg)](/wp-content/uploads/2017/04/vum_4.jpeg) [![](/wp-content/uploads/2017/04/vum_5.jpeg)](/wp-content/uploads/2017/04/vum_5.jpeg) [![](/wp-content/uploads/2017/04/vum_6.jpeg)](/wp-content/uploads/2017/04/vum_6.jpeg) [![](/wp-content/uploads/2017/04/vum_7.jpeg)](/wp-content/uploads/2017/04/vum_7.jpeg) [![](/wp-content/uploads/2017/04/vum_8.jpeg)](/wp-content/uploads/2017/04/vum_8.jpeg) [![](/wp-content/uploads/2017/04/vum_9.jpeg)](/wp-content/uploads/2017/04/vum_9.jpeg) [![](/wp-content/uploads/2017/04/vum_10.jpeg)](/wp-content/uploads/2017/04/vum_10.jpeg) [![](/wp-content/uploads/2017/04/vum_11.jpeg)](/wp-content/uploads/2017/04/vum_11.jpeg) [![](/wp-content/uploads/2017/04/vum_12.jpeg)](/wp-content/uploads/2017/04/vum_12.jpeg) [![](/wp-content/uploads/2017/04/vum_13.jpeg)](/wp-content/uploads/2017/04/vum_13.jpeg) [![](/wp-content/uploads/2017/04/vum_14.jpeg)](/wp-content/uploads/2017/04/vum_14.jpeg) [![](/wp-content/uploads/2017/04/vum_15.jpeg)](/wp-content/uploads/2017/04/vum_15.jpeg) [![](/wp-content/uploads/2017/04/vum_16.jpeg)](/wp-content/uploads/2017/04/vum_16.jpeg) [![](/wp-content/uploads/2017/04/vum_17.jpeg)](/wp-content/uploads/2017/04/vum_17.jpeg) [![](/wp-content/uploads/2017/04/vum_22.jpeg)](/wp-content/uploads/2017/04/vum_22.jpeg)[![](/wp-content/uploads/2017/04/vum_21.jpeg)](/wp-content/uploads/2017/04/vum_21.jpeg)[![](/wp-content/uploads/2017/04/vum_19.jpeg)](/wp-content/uploads/2017/04/vum_19.jpeg)[![](/wp-content/uploads/2017/04/vum_18.jpeg)](/wp-content/uploads/2017/04/vum_18.jpeg)
