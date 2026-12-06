---
title: "vSphere 6.0 Basics – Part 3 – vCenter Server Appliance Install"
date: "2015-02-06T14:00:17+03:00"
lastmod: "2017-09-08T10:57:35-04:00"
slug: "vsphere-6-0-basics-part-3-vcenter-server-appliance-install"
url: "/2015/02/06/vsphere-6-0-basics-part-3-vcenter-server-appliance-install/"
description: "This is part 3 of the vSphere 6.0 Basics, detailing the installation of the vCenter Server Appliance."
categories:
  - "VMware"
tags:
  - "vCenter Server Appliance"
  - "vCSA"
  - "vSphere 6.0"
wp_id: 2640
showComments: true
featureimage: "feature.jpg"
---

This is part 3 of the vSphere 6.0 Basics, detailing the installation of the vCenter Server Appliance.

This is a 6 part series, describing the installation basics of vSphere 6.0:

1. [vSphere 6.0 Basics – Part 1 – ESXi Install](https://vcdx133.com/2015/02/04/vsphere-6-0-basics-part-1-esxi-install/)
2. [vSphere 6.0 Basics – Part 2 – vSphere Client Install](https://vcdx133.com/2015/02/05/vsphere-6-0-basics-part-2-vsphere-client-install/)
3. [vSphere 6.0 Basics – Part 3 – vCenter Server Appliance Install](https://vcdx133.com/2015/02/06/vsphere-6-0-basics-part-3-vcenter-server-appliance-install/)
4. [vSphere 6.0 Basics – Part 4 – vCenter Server Install with Windows Server 2012 R2](https://vcdx133.com/2015/02/10/vsphere-6-0-basics-part-4-installing-vcenter-server-with-windows-server-2012-r2/)
5. [vSphere 6.0 Basics – Part 5 – vSphere Update Manager](https://vcdx133.com/2015/02/11/vsphere-6-0-basics-part-5-installing-vsphere-update-manager/)
6. [vSphere 6.0 Basics – Part 6 – vSphere Authentication Proxy](https://vcdx133.com/2015/02/12/vsphere-6-0-basics-part-6-installing-vsphere-authentication-proxy/)

This post has been constructed using the vSphere 6.0 Release Candidate (RC – Build 2175370)

If you have been used to vCSA in previous vSphere versions, the OVA file has now been replaced by an ISO image, that you need to mount to a Windows Guest OS.  There is a HTML 5 script that you run to step through the wizard and install the vCenter Server Appliance to a remote ESXi host.

*Why has VMware changed their process?  This method provides a fresh installation of the software each time, the binaries are actively installed and configured rather than deployed from a pre-baked OVA template and then customised via the admin user interface.*

**Prerequisites**

- You have the VCSA 6.0 RC or GA ISO image.
- You have a Windows 7/Windows Server 2012 VM that can be used to remotely install the vCenter Server Appliance.
- You have an ESXi host that has enough resources to host the vCenter Server Appliance.
- Functioning NTP and DNS servers with populated FQDN for target vCSA.

**Install the VMware Client Integration Plug-in**

1. Mount the file **“VMware\_VCSA-all-6.0.0-xxxx.iso”** to a Windows VM.
2. Access the Console of the Windows 7 VM and browse to the mounted ISO image.
3. Open the “vcsa” directory and execute the “VMware-ClientIntegrationPlugin-6.0.0.exe” file.
4. In the VMware Client Integration Plug-in Installer window, select “Next”.
5. Accept the licence agreement and select “Next”.
6. Leave the “Destination Folder” as default and press “Next”.
7. In the “Ready to Install Plug-in” window, press “Install”.
8. In the “Installation complete” window, press “Finish”.

[![vCSA_6.0_Install_1](/wp-content/uploads/2015/01/vcsa_6-0_install_1.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_1.jpg) [![vCSA_6.0_Install_2](/wp-content/uploads/2015/01/vcsa_6-0_install_2.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_2.jpg) [![vCSA_6.0_Install_3](/wp-content/uploads/2015/01/vcsa_6-0_install_3.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_3.jpg) [![vCSA_6.0_Install_4](/wp-content/uploads/2015/01/vcsa_6-0_install_4.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_4.jpg) [![vCSA_6.0_Install_5](/wp-content/uploads/2015/01/vcsa_6-0_install_5.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_5.jpg) [![vCSA_6.0_Install_6](/wp-content/uploads/2015/01/vcsa_6-0_install_6.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_6.jpg) [![vCSA_6.0_Install_7](/wp-content/uploads/2015/01/vcsa_6-0_install_7.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_7.jpg) [![vCSA_6.0_Install_8](/wp-content/uploads/2015/01/vcsa_6-0_install_8.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_8.jpg)

**Install VCSA to a remote ESXi host**

1. Access the Console of the Windows VM and browse to the **mounted ISO image**.
2. Double click on the **“index.html”** file.
3. Select “Yes” to the Internet Explorer **“Active content”** message.
4. Select “Allow” to the **Client Integration Access Control** message.
5. In the **vCenter Server Appliance** page, press the “Install” button.
6. In the **“VMware vCenter Server Appliance Deployment”** window, accept the EULA and press “Next”.
7. In the **“Connect to target server”** window, enter the FQDN or IP Address of the ESXi host, the root credentials and press “Next”.
8. Press **“OK”** to the Certificate Warning.
9. In the **“Set up virtual machine”** window, enter the Appliance name of the vCSA instance, set the OS root credentials and press “Next”.
10. In the **“Select deployment type”** window, select “Embedded Platform Services Controller” and press “Next”.
11. In the **“Set up Single Sign-on”** window, select “Configure Single Sign-on”, enter the Password, Domain name, Site name (you now can change the default **“vsphere.local”**) and press “Next”.
12. In the **“Select appliance size”** window, select “Embedded Tiny, Small, Medium or Large” and press “Next”.
13. In the **“Select datastore”** window, select “destination datastore”, Enable Thin Disk Mode and press “Next”.
14. In the **“Configure database”** window, select “embedded vPostgres database” and press “Next”.
15. In the **“Network settings”** window, select the Network, IPv4/IPv6, Network type, enter the FQDN, NTP settings and press “Next”.
16. In the **“Ready to complete”** window, review the settings and press “Finish”.
17. The process of deploying the vCenter Server Appliance to the remote ESXi host will begin.  Be patient, this takes 30 minutes or more.
18. In the section below, you can use the vSphere Client to monitor the install and configuration progress and assist in resolving any issues you may have.
19. When the message **“Installation Complete”** appears, click on the **vSphere Web Client** hyperlink and then press “Close”.
20. Enter the Administrator credentials defined earlier and press “Login”.  Note that you may have changed the default **“administrator@vsphere.local”** to something different.  If you want to use **“Windows session authentication”**, you must install the “Client Integration Plugin” (link at bottom left of screen).
21. The vSphere Web Client will open to the **“Home”** screen.

[![vCSA_6.0_Install_2](/wp-content/uploads/2015/01/vcsa_6-0_install_2.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_2.jpg)[![vCSA_6.0_Install_9](/wp-content/uploads/2015/01/vcsa_6-0_install_9.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_9.jpg) [![vCSA_6.0_Install_10](/wp-content/uploads/2015/01/vcsa_6-0_install_10.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_10.jpg) [![vCSA_6.0_Install_11](/wp-content/uploads/2015/01/vcsa_6-0_install_11.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_11.jpg) [![vCSA_6.0_Install_12](/wp-content/uploads/2015/01/vcsa_6-0_install_12.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_12.jpg) [![vCSA_6.0_Install_13](/wp-content/uploads/2015/01/vcsa_6-0_install_13.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_13.jpg) [![vCSA_6.0_Install_14](/wp-content/uploads/2015/01/vcsa_6-0_install_14.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_14.jpg) [![vCSA_6.0_Install_15](/wp-content/uploads/2015/01/vcsa_6-0_install_15.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_15.jpg) [![vCSA_6.0_Install_16](/wp-content/uploads/2015/01/vcsa_6-0_install_16.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_16.jpg) [![vCSA_6.0_Install_17](/wp-content/uploads/2015/01/vcsa_6-0_install_17.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_17.jpg) [![vCSA_6.0_Install_18](/wp-content/uploads/2015/01/vcsa_6-0_install_18.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_18.jpg) [![vCSA_6.0_Install_19](/wp-content/uploads/2015/01/vcsa_6-0_install_19.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_19.jpg) [![vCSA_6.0_Install_20](/wp-content/uploads/2015/01/vcsa_6-0_install_20.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_20.jpg) [![vCSA_6.0_Install_21](/wp-content/uploads/2015/01/vcsa_6-0_install_21.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_21.jpg) [![vCSA_6.0_Install_22](/wp-content/uploads/2015/01/vcsa_6-0_install_22.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_22.jpg) [![vCSA_6.0_Install_23](/wp-content/uploads/2015/01/vcsa_6-0_install_231.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_231.jpg)[![vCSA_6.0_Install_23](/wp-content/uploads/2015/01/vcsa_6-0_install_231.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_231.jpg) [![vCSA_6.0_Install_27](/wp-content/uploads/2015/01/vcsa_6-0_install_27.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_27.jpg)  [![vCSA_6.0_Install_29](/wp-content/uploads/2015/01/vcsa_6-0_install_29.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_29.jpg) [![vCSA_6.0_Install_30](/wp-content/uploads/2015/01/vcsa_6-0_install_30.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_30.jpg) [![vCSA_6.0_Install_31](/wp-content/uploads/2015/01/vcsa_6-0_install_31.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_31.jpg) [![vCSA_6.0_Install_32](/wp-content/uploads/2015/01/vcsa_6-0_install_32.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_32.jpg)

**Monitor the vCSA installation via the vSphere Client**

1. Use the **vSphere Client** to connect to the ESXi Host you are deploying VCSA to.
2. Verify that the VCSA is deployed (OVF template Status 100%) and powered on.
3. Open the Console of the VCSA Virtual Appliance and monitor the installation progress bar.
4. Also monitor the installation progress bar of the Appliance Deployment window (previous section).
5. From the Console of the VCSA Virtual Appliance, the Blue and Gray banner screen will appear and the software installation status will appear.
6. Once the deployment is complete, the Console will display the URLs for downloading the support bundles.  You can now login to the Web Client (previous section).  You can press “F2” in the console to customise the system.

[![vCSA_6.0_Install_24](/wp-content/uploads/2015/01/vcsa_6-0_install_24.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_24.jpg) [![vCSA_6.0_Install_25](/wp-content/uploads/2015/01/vcsa_6-0_install_25.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_25.jpg) [![vCSA_6.0_Install_26](/wp-content/uploads/2015/01/vcsa_6-0_install_26.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_26.jpg)[![vCSA_6.0_Install_28](/wp-content/uploads/2015/01/vcsa_6-0_install_28.jpg)](/wp-content/uploads/2015/01/vcsa_6-0_install_28.jpg)
