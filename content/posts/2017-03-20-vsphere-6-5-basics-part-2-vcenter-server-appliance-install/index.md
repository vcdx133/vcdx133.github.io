---
title: "vSphere 6.5 Basics – Part 2 – vCenter Server Appliance Install"
date: "2017-03-20T07:06:41-05:00"
lastmod: "2019-03-17T14:09:49-04:00"
slug: "vsphere-6-5-basics-part-2-vcenter-server-appliance-install"
url: "/2017/03/20/vsphere-6-5-basics-part-2-vcenter-server-appliance-install/"
description: "This is part 2 of the vSphere 6.5 Basics, detailing the installation and initial configuration of the vCenter Server Appliance 6.5 using the UI from Windows Server."
categories:
  - "VMware"
tags:
  - "vCSA"
  - "vSphere 6.5"
wp_id: 6642
showComments: false
featureimage: "feature.jpg"
---

This is part 2 of the vSphere 6.5 Basics, detailing the installation and initial configuration of the vCenter Server Appliance 6.5 using the UI from Windows Server.

This is a 6 part series, describing the installation basics of vSphere 6.5:

1. [vSphere 6.5 Basics – Part 1 – ESXi Install](https://vcdx133.com/2017/03/06/vsphere-6-5-basics-part-1-esxi-install/)
2. [vSphere 6.5 Basics – Part 2 – vCenter Server Appliance Install](https://vcdx133.com/2017/03/20/vsphere-6-5-basics-part-2-vcenter-server-appliance-install/)
3. [vSphere 6.5 Basics – Part 3 – vCenter Server Install with Windows Server 2016 (with vSphere Update Manager option)](https://vcdx133.com/2017/04/03/vsphere-6-5-basics-part-3-vcenter-server-install-with-windows-server-2016-with-vum-option/)
4. [vSphere 6.5 Basics – Part 4 – Migrate vCenter Server 6.0 on Windows to vCSA 6.5](https://vcdx133.com/2017/04/18/vsphere-6-5-basics-part-4-migrate-vcenter-server-6-0-on-windows-to-vcsa-6-5/)
5. [vSphere 6.5 Basics – Part 5 – Upgrade vCSA 6.0 to vCSA 6.5](https://vcdx133.com/2017/04/17/vsphere-6-5-basics-part-5-upgrade-vcsa-6-0-to-vcsa-6-5/)
6. [vSphere 6.5 Basics – Part 6 – Build a vCenter HA cluster](https://vcdx133.com/2017/03/21/vsphere-6-5-basics-part-6-build-a-vcenter-ha-cluster/)

[This post has been constructed using the vCenter Server 6.5.0a (Build 4944578) release.](https://web.archive.org/web/20170225050737/http://pubs.vmware.com/Release_Notes/en/vsphere/65/vsphere-vcenter-server-650a-release-notes.html)

If you have used vCSA in vSphere 6.0, the deploy process has now been broken into 2 stages (1. Install, 2. Setup) and you no longer need the VMware Client Integration Plug-in. This also includes the ability to deploy to hosts that will not be reachable from the vCenter Server Appliance (eg. vCSA in Management cluster that connects to Resource hosts) and you have the ability to correct an error via Retry in Stage 2 where the appliance is not deleted if the setup fails. You can also use the UI or Shell methods to deploy vCSA from Windows, Mac OS X and Linux Operating Systems. This post uses the Windows UI method.

**Prerequisites**

- You have the vCSA 6.5.0a ISO image.
- You have a Windows 10/Windows Server 2016 instance that can be used to remotely install the vCenter Server Appliance.
- You have an ESXi host that has enough resources to host the vCenter Server Appliance.
- You have an Ephemeral Portgroup (with vDS – vSS does not support this) configured on the destination ESXi host for the vCenter Server Appliance to connect to.
- Functioning NTP and DNS servers with populated FQDN for the target vCSA.

**Deploy vCSA to a remote ESXi host (Stage 1)**

1. Access the Console of the Windows instance and browse to the **mounted ISO image**.
2. Browse to the **“vcsa-ui-installer/win32”** path.
3. Double click on the **“installer.exe”** file.
4. On the **vCenter Server Appliance Installer** page, press the “Install” button.
5. In the **“Introduction”** window, press “Next”.
6. In the **“End user license agreement”** window, accept the EULA and press “Next”.
7. In the **“Select deployment type”** window, select “Embedded Platform Services Controller” and press “Next”.
8. In the **“Appliance deployment target”** window, enter the FQDN or IP Address of the ESXi host or vCenter Server, the HTTPS port, the User credentials and press “Next”.
9. Press **“Yes”** to the Certificate Warning.
10. In the **“Set up appliance VM”** window, enter the VM name of the vCenter Server Appliance, set the OS root credentials and press “Next”.
11. In the **“Select deployment size”** window, select “Tiny, Small, Medium, Large or X-Large”, the Storage size (Default, Large or X-Large) and press “Next”.
12. In the **“Select datastore”** window, select the target datastore, Enable Thin Disk Mode and press “Next”.
13. In the **“Configure network settings”** window, select the Network (vDS Portgroup must be ephemeral or vSS Portgroup), IPv4/IPv6, IP assignment, enter the FQDN, IP address, Subnet mask, default gateway, DNS servers and press “Next”.
14. In the **“Ready to complete stage 1”** window, review the settings and press “Finish”.
15. The process of deploying the vCenter Server Appliance to the remote ESXi host or vCenter Server will begin.  Be patient, this takes 30 minutes or more.
16. In the last section below, you can use the Embedded Host Client to monitor the install progress and assist in resolving any issues you may have.
17. When the message **“Deployment complete”** appears, record the **vCSA** hyperlink and then press “Close” or “Continue” (if the Windows instance can connect to the vCSA instance).
18. You can now proceed to Stage 2.

[![](/wp-content/uploads/2017/03/vcsa-stage1-4.jpeg)](/wp-content/uploads/2017/03/vcsa-stage1-4.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage1-5.jpeg)](/wp-content/uploads/2017/03/vcsa-stage1-5.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage1-6.jpeg)](/wp-content/uploads/2017/03/vcsa-stage1-6.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage1-7.jpeg)](/wp-content/uploads/2017/03/vcsa-stage1-7.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage1-8.jpeg)](/wp-content/uploads/2017/03/vcsa-stage1-8.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage1-9.jpeg)](/wp-content/uploads/2017/03/vcsa-stage1-9.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage1-10.jpeg)](/wp-content/uploads/2017/03/vcsa-stage1-10.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage1-11.jpeg)](/wp-content/uploads/2017/03/vcsa-stage1-11.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage1-12.jpeg)](/wp-content/uploads/2017/03/vcsa-stage1-12.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage1-13.jpeg)](/wp-content/uploads/2017/03/vcsa-stage1-13.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage1-14.jpeg)](/wp-content/uploads/2017/03/vcsa-stage1-14.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage1-15.jpeg)](/wp-content/uploads/2017/03/vcsa-stage1-15.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage1-16.jpeg)](/wp-content/uploads/2017/03/vcsa-stage1-16.jpeg)  [![](/wp-content/uploads/2017/03/vcsa-stage1-18.jpeg)](/wp-content/uploads/2017/03/vcsa-stage1-18.jpeg)  [![](/wp-content/uploads/2017/03/vcsa-stage1-21.jpeg)](/wp-content/uploads/2017/03/vcsa-stage1-21.jpeg)[![](/wp-content/uploads/2017/03/stage1-1.jpeg)](/wp-content/uploads/2017/03/stage1-1.jpeg)

**Setup vCSA (Stage 2)**

1. Open a browser that can connect to the vCSA instance and enter the vCSA URL (https://&lt;IP Address&gt;:5480/) recorded in Stage 1. If you clicked “Continue” at the end of Stage 1, the installer will connect automatically and jump to step 5.
2. Accept any SSL Certificate exceptions.
3. On the **Getting Started** page, press the “Set up vCenter Server Appliance” icon.
4. Enter the root password configured during the installation process.
5. In the **“Introduction”** window, press “Next”.
6. In the **“Appliance configuration”** window, set the Time sychronization mode to NTP, enter the NTP servers, enable SSH (required for vCenter HA) and press “Next”.
7. In the **“SSO configuration”** window, set the SSO domain name, enter the administrator Password, Site name and press “Next”.
8. In the **“Configure CEIP”** window, set the Customer Experience Improvement Program policy and press “Next”.
9. In the **“Ready to complete”** window, review the settings and press “Finish”.
10. Press **“OK”** to the Install Start Warning.
11. The process of configuring the vCenter Server Appliance will begin.  Be patient, this takes 30 minutes or more.
12. When the message **“You have successfully setup this Appliance”** appears, record the **vSphere Web Client** and **Appliance Getting Started Page** hyperlinks and then press “Close”.
13. Open another tab of the browser and enter the URL of the vSphere Web Client (https://&lt;IP Address&gt;:443/vsphere-client/).
14. Enter the Administrator credentials defined earlier and press “Login”.  Note that you may have changed the default **“administrator@vsphere.local”** to something different.  If you want to use **“Windows session authentication”**, you must install the “Enhanced Authentication Plugin” (link at bottom left of screen).
15. The vSphere Web Client will open to the **“Home”** screen.
16. NOTE: From the **Appliance Getting Started Page**, you can access the HTML5 vSphere Client, which is partially functional.

[![](/wp-content/uploads/2017/03/vcsa-stage2-1.jpeg)](/wp-content/uploads/2017/03/vcsa-stage2-1.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage2-2.jpeg)](/wp-content/uploads/2017/03/vcsa-stage2-2.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage2-3.jpeg)](/wp-content/uploads/2017/03/vcsa-stage2-3.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage2-4.jpeg)](/wp-content/uploads/2017/03/vcsa-stage2-4.jpeg)[![](/wp-content/uploads/2017/03/stage2-1.jpeg)](/wp-content/uploads/2017/03/stage2-1.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage2-5.jpeg)](/wp-content/uploads/2017/03/vcsa-stage2-5.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage2-6.jpeg)](/wp-content/uploads/2017/03/vcsa-stage2-6.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage2-7.jpeg)](/wp-content/uploads/2017/03/vcsa-stage2-7.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage2-8.jpeg)](/wp-content/uploads/2017/03/vcsa-stage2-8.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage2-9.jpeg)](/wp-content/uploads/2017/03/vcsa-stage2-9.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage2-10.jpeg)](/wp-content/uploads/2017/03/vcsa-stage2-10.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage2-11.jpeg)](/wp-content/uploads/2017/03/vcsa-stage2-11.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage2-12.jpeg)](/wp-content/uploads/2017/03/vcsa-stage2-12.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage2-13.jpeg)](/wp-content/uploads/2017/03/vcsa-stage2-13.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage2-14.jpeg)](/wp-content/uploads/2017/03/vcsa-stage2-14.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage2-15.jpeg)](/wp-content/uploads/2017/03/vcsa-stage2-15.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage2-16.jpeg)](/wp-content/uploads/2017/03/vcsa-stage2-16.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage2-17.jpeg)](/wp-content/uploads/2017/03/vcsa-stage2-17.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage2-18.jpeg)](/wp-content/uploads/2017/03/vcsa-stage2-18.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage2-19.jpeg)](/wp-content/uploads/2017/03/vcsa-stage2-19.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage2-20.jpeg)](/wp-content/uploads/2017/03/vcsa-stage2-20.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage2-21.jpeg)](/wp-content/uploads/2017/03/vcsa-stage2-21.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage2-22.jpeg)](/wp-content/uploads/2017/03/vcsa-stage2-22.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage2-23.jpeg)](/wp-content/uploads/2017/03/vcsa-stage2-23.jpeg) [![](/wp-content/uploads/2017/03/vcsa-stage2-24.jpeg)](/wp-content/uploads/2017/03/vcsa-stage2-24.jpeg)

**Monitor the vCSA installation via the Embedded Host Client**

1. Use the **Embedded Host Client** to connect to the ESXi Host you are deploying vCSA to.
2. Verify that the vCSA is deployed (Import VApp 100%) and powered on.
3. Open the Console of the vCSA Virtual Appliance and check the progress of the installation script.
4. After the installation script executes, the photon login prompt will appear.
5. Once the Stage 1 deployment is complete, the Console will display the URLs for starting Stage 2.  You can now login to start Stage 2 (previous section).

[![](/wp-content/uploads/2017/03/esxi_1.jpeg)](/wp-content/uploads/2017/03/esxi_1.jpeg)[![](/wp-content/uploads/2017/03/untitled.jpeg)](/wp-content/uploads/2017/03/untitled.jpeg)[![](/wp-content/uploads/2017/03/vcsa-stage1-17.jpeg)](/wp-content/uploads/2017/03/vcsa-stage1-17.jpeg)[![](/wp-content/uploads/2017/03/vcsa-stage1-19.jpeg)](/wp-content/uploads/2017/03/vcsa-stage1-19.jpeg)
