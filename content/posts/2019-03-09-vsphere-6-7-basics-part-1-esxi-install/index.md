---
title: "vSphere 6.7 Basics – Part 1 – ESXi Install"
date: "2019-03-09T19:44:57-05:00"
lastmod: "2022-12-11T13:42:18-05:00"
slug: "vsphere-6-7-basics-part-1-esxi-install"
url: "/2019/03/09/vsphere-6-7-basics-part-1-esxi-install/"
description: "This is part 1 of the vSphere 6.7 Basics, detailing the installation and initial configuration of ESXi 6.7."
categories:
  - "VMware"
tags:
  - "ESXi 6.7"
  - "vSphere 6.7"
wp_id: 8482
showComments: false
featureimage: "feature.jpg"
---

This is part 1 of the vSphere 6.7 Basics, detailing the installation and initial configuration of ESXi 6.7.

This is a 4 part series, describing the installation basics of vSphere 6.7:

1. [vSphere 6.7 Basics – Part 1 – ESXi Install](https://vcdx133.com/2019/03/09/vsphere-6-7-basics-part-1-esxi-install/)
2. [vSphere 6.7 Basics – Part 2 – vCenter Server Appliance Install](https://vcdx133.com/2019/03/17/vsphere-6-7-basics-part-2-vcenter-server-appliance-install/)
3. vSphere 6.7 Basics – Part 3 – Upgrade vCSA 6.5 to vCSA 6.7
4. vSphere 6.7 Basics – Part 4 – Build a vCenter HA cluster

This post has been constructed using the ESXi 6.7.0 U1 (Build 10302608) release.

**Prerequisites**

- You have host hardware that is listed in the VMware Compatibility Guide for vSphere 6.7.
- You have the ESXi 6.7.0 U1 (Build 10302608) ISO image.
- You are booting from DAS, SAN or USB.

**Install ESXi 6.7**

1. Mount the ESXi 6.7.0 U1 ISO image to the host.
2. Connect to the DCUI console of the host.
3. Power-On the host hardware and allow the host to boot from the ISO image.
4. The boot process will begin with the Boot Menu and progress to the Loading ESXi screen.
5. Wait for the “Welcome to VMware ESXi 6.7.0 Installation” message to appear.  Press “Enter” to continue.
6. Press “F11” to accept the EULA.
7. NOTE: For Mac OS X users with nested ESXi, use the Fn+Command+F11 key sequence to send F11 to the DCUI.
8. Select your boot “Storage Device” and press “Enter” to continue.
9. Select the Keyboard Input layout and press “Enter” to continue.
10. Enter the “root” password and press “Enter” to continue.
11. Press “F11” to Confirm the Install.
12. Wait for the “Installation Complete” message and then press “Enter” to reboot the ESXi host.
13. After the ESXi host has booted, verify that the message “VMware ESXi 6.7.0 (VMKernel Release Build 10302608)” appears on the DCUI Console.

[![](/wp-content/uploads/2019/03/esxi-6.7u1-p1.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p1.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p2.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p2.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p3.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p3.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p4.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p4.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p5.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p5.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p6.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p6.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p7.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p7.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p8.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p8.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p9.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p9.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p10.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p10.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p11.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p11.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p12.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p12.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p13.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p13.png)

**Configure ESXi 6.7**

1. Connect to the DCUI console of the host.
2. Press “F2”, enter the root credentials and press “Enter” to login.
3. Select “Configure Management Network” and press “Enter”.
4. Select “Network Adapters” to select additional “vmnics” for the Management vSphere Standard Switch.
5. Select “VLAN (optional)” to configure a VLAN for the Management VMkernel.
6. Select “IPv4 Configuration” to configure DHCPv4, IPv4 Static or IPv4 Disabled.
7. Select “IPv6 Configuration” to configure DHCPv6, IPv6 Static or IPv6 Disabled.
8. Select “DNS Configuration” to configure DNS.
9. In the “Configure Management Network” screen, press “Escape” to exit and accept your changes.  A restart may be required.
10. A browser can now be used to connect to the ESXi Embedded Host Client for additional configuration or the ESXi host can be added to an existing vCenter Server 6.5 instance.

[![](/wp-content/uploads/2019/03/esxi-6.7u1-p13.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p13.png)[![](/wp-content/uploads/2019/03/esxi-6.7u1-p14.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p14.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p15.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p15.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p16.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p16.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p17.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p17.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p18.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p18.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p19.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p19.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p20.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p20.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p21.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p21.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p22.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p22.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p23.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p23.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p24.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p24.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p25.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p25.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p26.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p26.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p27.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p27.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p28.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p28.png)

**Connect to the ESXi 6.7 Embedded Host Client**

1. Open a browser and enter the URL of the ESXi host (https://&lt;IP Address&gt;/).
2. Accept any SSL Certificate exceptions.
3. Enter the credentials (username “root” and the password configured during the installation process).
4. Enter your CEIP preferences and press OK.
5. The Navigator screen should be presented with the Host, Manage and Monitor options.

[![](/wp-content/uploads/2019/03/esxi-6.7u1-p29.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p29.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p30.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p30.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p31.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p31.png) [![](/wp-content/uploads/2019/03/esxi-6.7u1-p32.png)](/wp-content/uploads/2019/03/esxi-6.7u1-p32.png)
