---
title: "vSphere 6.0 Basics – Part 1 – ESXi Install"
date: "2015-02-04T14:00:33+03:00"
lastmod: "2017-09-08T10:57:50-04:00"
slug: "vsphere-6-0-basics-part-1-esxi-install"
url: "/2015/02/04/vsphere-6-0-basics-part-1-esxi-install/"
description: "This is part 1 of the vSphere 6.0 Basics, detailing the installation and initial configuration of ESXi 6.0."
categories:
  - "VMware"
tags:
  - "ESXi 6.0"
  - "vSphere 6.0"
wp_id: 2642
showComments: true
featureimage: "feature.jpg"
---

This is part 1 of the vSphere 6.0 Basics, detailing the installation and initial configuration of ESXi 6.0.

This is a 6 part series, describing the installation basics of vSphere 6.0:

1. [vSphere 6.0 Basics – Part 1 – ESXi Install](https://vcdx133.com/2015/02/04/vsphere-6-0-basics-part-1-esxi-install/)
2. [vSphere 6.0 Basics – Part 2 – vSphere Client Install](https://vcdx133.com/2015/02/05/vsphere-6-0-basics-part-2-vsphere-client-install/)
3. [vSphere 6.0 Basics – Part 3 – vCenter Server Appliance Install](https://vcdx133.com/2015/02/06/vsphere-6-0-basics-part-3-vcenter-server-appliance-install/)
4. [vSphere 6.0 Basics – Part 4 – vCenter Server Install with Windows Server 2012 R2](https://vcdx133.com/2015/02/10/vsphere-6-0-basics-part-4-installing-vcenter-server-with-windows-server-2012-r2/)
5. [vSphere 6.0 Basics – Part 5 – vSphere Update Manager](https://vcdx133.com/2015/02/11/vsphere-6-0-basics-part-5-installing-vsphere-update-manager/)
6. [vSphere 6.0 Basics – Part 6 – vSphere Authentication Proxy](https://vcdx133.com/2015/02/12/vsphere-6-0-basics-part-6-installing-vsphere-authentication-proxy/)

This post has been constructed using the vSphere 6.0 Release Candidate (RC – Build 2159203)

**Prerequisites**

- You have host hardware that is listed in the VMware Compatibility Guide for vSphere 6.0
- You have the ESXi 6.0 Release Candidate (RC – Build 2159203) or the General Availability (GA – March 2015) ISO image.
- You are booting from DAS, SAN or USB.

**Install ESXi 6.0**

1. Mount the ESXi 6.0 ISO image to the host.
2. Connect to the DCUI console of the host.
3. Power-On the host hardware and allow the host to boot from the ISO image.
4. The boot process will begin with the Boot Menu and progress to the Loading ESXi screen.
5. Wait for the “Welcome to VMware ESXi 6.0.0 Installation” message to appear.  Press “Enter” to continue.
6. Press “F11” to accept the EULA.
7. Select your boot “Storage Device” and press “Enter” to continue.
8. Select the Keyboard Input layout and press “Enter” to continue.
9. Enter the “root” password and press “Enter” to continue.
10. Press “F11” to Confirm the Install.
11. Wait for the “Installation Complete” message and then press “Enter” to reboot the ESXi host.
12. After the ESXi host has booted, verify that the message “VMware ESXi 6.0.0 (VMKernel Release Build 2159203)” appears on the DCUI Console.

[![esxi_6.0_1](/wp-content/uploads/2015/02/esxi_6-0_1.jpg)](/wp-content/uploads/2015/02/esxi_6-0_1.jpg) [![esxi_6.0_2](/wp-content/uploads/2015/02/esxi_6-0_2.jpg)](/wp-content/uploads/2015/02/esxi_6-0_2.jpg) [![esxi_6.0_3](/wp-content/uploads/2015/02/esxi_6-0_3.jpg)](/wp-content/uploads/2015/02/esxi_6-0_3.jpg) [![esxi_6.0_4](/wp-content/uploads/2015/02/esxi_6-0_4.jpg)](/wp-content/uploads/2015/02/esxi_6-0_4.jpg) [![esxi_6.0_5](/wp-content/uploads/2015/02/esxi_6-0_5.jpg)](/wp-content/uploads/2015/02/esxi_6-0_5.jpg) [![esxi_6.0_6](/wp-content/uploads/2015/02/esxi_6-0_6.jpg)](/wp-content/uploads/2015/02/esxi_6-0_6.jpg) [![esxi_6.0_7](/wp-content/uploads/2015/02/esxi_6-0_7.jpg)](/wp-content/uploads/2015/02/esxi_6-0_7.jpg) [![esxi_6.0_8](/wp-content/uploads/2015/02/esxi_6-0_8.jpg)](/wp-content/uploads/2015/02/esxi_6-0_8.jpg) [![esxi_6.0_9](/wp-content/uploads/2015/02/esxi_6-0_9.jpg)](/wp-content/uploads/2015/02/esxi_6-0_9.jpg) [![esxi_6.0_10](/wp-content/uploads/2015/02/esxi_6-0_10.jpg)](/wp-content/uploads/2015/02/esxi_6-0_10.jpg)[![esxi_6.0_11](/wp-content/uploads/2015/02/esxi_6-0_11.jpg)](/wp-content/uploads/2015/02/esxi_6-0_11.jpg)

**Configure ESXi 6.0**

1. Connect to the DCUI console of the host.
2. Press “F2”, enter the root credentials and press “Enter” to login.
3. Select “Configure Management Network” and press “Enter”.
4. Select “Network Adapters” to select additional “vmnics” for the Management vSphere Standard Switch.
5. Select “VLAN (optional)” to configure a VLAN for the Management VMkernel.
6. Select “IPv4 Configuration” to configure DHCPv4, IPv4 Static or IPv4 Disabled.
7. Select “IPv6 Configuration” to configure DHCPv6, IPv6 Static or IPv6 Disabled.
8. Select “DNS Configuration” to configure DNS.
9. In the “Configure Management Network” screen, press “Escape” to exit and accept your changes.  A restart may be required.
10. The vSphere Client can now connect to the ESXi host for additional configuration or be added to an existing vCenter Server 6.0.

[![esxi_6.0_11](/wp-content/uploads/2015/02/esxi_6-0_11.jpg)](/wp-content/uploads/2015/02/esxi_6-0_11.jpg) [![esxi_6.0_12](/wp-content/uploads/2015/02/esxi_6-0_12.jpg)](/wp-content/uploads/2015/02/esxi_6-0_12.jpg) [![esxi_6.0_13](/wp-content/uploads/2015/02/esxi_6-0_13.jpg)](/wp-content/uploads/2015/02/esxi_6-0_13.jpg) [![esxi_6.0_14](/wp-content/uploads/2015/02/esxi_6-0_14.jpg)](/wp-content/uploads/2015/02/esxi_6-0_14.jpg) [![esxi_6.0_15](/wp-content/uploads/2015/02/esxi_6-0_15.jpg)](/wp-content/uploads/2015/02/esxi_6-0_15.jpg) [![esxi_6.0_16](/wp-content/uploads/2015/02/esxi_6-0_16.jpg)](/wp-content/uploads/2015/02/esxi_6-0_16.jpg) [![esxi_6.0_17](/wp-content/uploads/2015/02/esxi_6-0_17.jpg)](/wp-content/uploads/2015/02/esxi_6-0_17.jpg) [![esxi_6.0_18](/wp-content/uploads/2015/02/esxi_6-0_18.jpg)](/wp-content/uploads/2015/02/esxi_6-0_18.jpg)
