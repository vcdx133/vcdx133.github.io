---
title: "vSphere 6.5 Basics – Part 1 – ESXi Install"
date: "2017-03-06T09:15:25-05:00"
lastmod: "2017-09-07T08:23:05-04:00"
slug: "vsphere-6-5-basics-part-1-esxi-install"
url: "/2017/03/06/vsphere-6-5-basics-part-1-esxi-install/"
description: "This is part 1 of the vSphere 6.5 Basics, detailing the installation and initial configuration of ESXi 6.5."
categories:
  - "VMware"
tags:
  - "ESXi 6.5"
  - "vSphere 6.5"
wp_id: 6594
showComments: true
featureimage: "feature.jpg"
---

This is part 1 of the vSphere 6.5 Basics, detailing the installation and initial configuration of ESXi 6.5.

This is a 6 part series, describing the installation basics of vSphere 6.5:

1. [vSphere 6.5 Basics – Part 1 – ESXi Install](https://vcdx133.com/2017/03/06/vsphere-6-5-basics-part-1-esxi-install/)
2. [vSphere 6.5 Basics – Part 2 – vCenter Server Appliance Install](https://vcdx133.com/2017/03/20/vsphere-6-5-basics-part-2-vcenter-server-appliance-install/)
3. [vSphere 6.5 Basics – Part 3 – vCenter Server Install with Windows Server 2016 (with vSphere Update Manager option)](https://vcdx133.com/2017/04/03/vsphere-6-5-basics-part-3-vcenter-server-install-with-windows-server-2016-with-vum-option/)
4. [vSphere 6.5 Basics – Part 4 – Migrate vCenter Server 6.0 on Windows to vCSA 6.5](https://vcdx133.com/2017/04/18/vsphere-6-5-basics-part-4-migrate-vcenter-server-6-0-on-windows-to-vcsa-6-5/)
5. [vSphere 6.5 Basics – Part 5 – Upgrade vCSA 6.0 to vCSA 6.5](https://vcdx133.com/2017/04/17/vsphere-6-5-basics-part-5-upgrade-vcsa-6-0-to-vcsa-6-5/)
6. [vSphere 6.5 Basics – Part 6 – Build a vCenter HA cluster](https://vcdx133.com/2017/03/21/vsphere-6-5-basics-part-6-build-a-vcenter-ha-cluster/)

[This post has been constructed using the ESXi 6.5.0a (Build 4887370) release.](https://web.archive.org/web/20170318085530/http://pubs.vmware.com/Release_Notes/en/vsphere/65/vsphere-esxi-650a-release-notes.html)

**Prerequisites**

- [You have host hardware that is listed in the VMware Compatibility Guide for vSphere 6.5.](http://www.vmware.com/resources/compatibility/search.php)
- You have the ESXi 6.5.0 a (Build 4887370) ISO image.
- You are booting from DAS, SAN or USB.

**Install ESXi 6.5**

1. Mount the ESXi 6.5 ISO image to the host.
2. Connect to the DCUI console of the host.
3. Power-On the host hardware and allow the host to boot from the ISO image.
4. The boot process will begin with the Boot Menu and progress to the Loading ESXi screen.
5. Wait for the “Welcome to VMware ESXi 6.5.0 Installation” message to appear.  Press “Enter” to continue.
6. Press “F11” to accept the EULA.
7. NOTE: For Mac OS X users with nested ESXi, use the Fn+Command+F11 key sequence to send F11 to the DCUI.
8. Select your boot “Storage Device” and press “Enter” to continue.
9. Select the Keyboard Input layout and press “Enter” to continue.
10. Enter the “root” password and press “Enter” to continue.
11. Press “F11” to Confirm the Install.
12. Wait for the “Installation Complete” message and then press “Enter” to reboot the ESXi host.
13. After the ESXi host has booted, verify that the message “VMware ESXi 6.5.0 (VMKernel Release Build 4887370)” appears on the DCUI Console.

[![esxi6-5_1](/wp-content/uploads/2017/03/esxi6-5_1.jpeg)](/wp-content/uploads/2017/03/esxi6-5_1.jpeg) [![esxi6-5_2](/wp-content/uploads/2017/03/esxi6-5_2.jpeg)](/wp-content/uploads/2017/03/esxi6-5_2.jpeg) [![esxi6-5_3](/wp-content/uploads/2017/03/esxi6-5_3.jpeg)](/wp-content/uploads/2017/03/esxi6-5_3.jpeg) [![esxi6-5_4](/wp-content/uploads/2017/03/esxi6-5_4.jpeg)](/wp-content/uploads/2017/03/esxi6-5_4.jpeg) [![esxi6-5_5](/wp-content/uploads/2017/03/esxi6-5_5.jpeg)](/wp-content/uploads/2017/03/esxi6-5_5.jpeg) [![esxi6-5_6](/wp-content/uploads/2017/03/esxi6-5_6.jpeg)](/wp-content/uploads/2017/03/esxi6-5_6.jpeg) [![esxi6-5_7](/wp-content/uploads/2017/03/esxi6-5_7.jpeg)](/wp-content/uploads/2017/03/esxi6-5_7.jpeg) [![esxi6-5_8](/wp-content/uploads/2017/03/esxi6-5_8.jpeg)](/wp-content/uploads/2017/03/esxi6-5_8.jpeg) [![esxi6-5_9](/wp-content/uploads/2017/03/esxi6-5_9.jpeg)](/wp-content/uploads/2017/03/esxi6-5_9.jpeg) [![esxi6-5_10](/wp-content/uploads/2017/03/esxi6-5_10.jpeg)](/wp-content/uploads/2017/03/esxi6-5_10.jpeg) [![esxi6-5_11](/wp-content/uploads/2017/03/esxi6-5_11.jpeg)](/wp-content/uploads/2017/03/esxi6-5_11.jpeg) [![esxi6-5_12](/wp-content/uploads/2017/03/esxi6-5_12.jpeg)](/wp-content/uploads/2017/03/esxi6-5_12.jpeg)

**Configure ESXi 6.5**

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

[![esxi6-5_12](/wp-content/uploads/2017/03/esxi6-5_12.jpeg)](/wp-content/uploads/2017/03/esxi6-5_12.jpeg)[![esxi6-5_c1](/wp-content/uploads/2017/03/esxi6-5_c1.jpeg)](/wp-content/uploads/2017/03/esxi6-5_c1.jpeg) [![esxi6-5_c2](/wp-content/uploads/2017/03/esxi6-5_c2.jpeg)](/wp-content/uploads/2017/03/esxi6-5_c2.jpeg) [![esxi6-5_c3](/wp-content/uploads/2017/03/esxi6-5_c3.jpeg)](/wp-content/uploads/2017/03/esxi6-5_c3.jpeg) [![esxi6-5_c4](/wp-content/uploads/2017/03/esxi6-5_c4.jpeg)](/wp-content/uploads/2017/03/esxi6-5_c4.jpeg) [![esxi6-5_c5](/wp-content/uploads/2017/03/esxi6-5_c5.jpeg)](/wp-content/uploads/2017/03/esxi6-5_c5.jpeg) [![esxi6-5_c6](/wp-content/uploads/2017/03/esxi6-5_c6.jpeg)](/wp-content/uploads/2017/03/esxi6-5_c6.jpeg) [![esxi6-5_c7](/wp-content/uploads/2017/03/esxi6-5_c7.jpeg)](/wp-content/uploads/2017/03/esxi6-5_c7.jpeg) [![esxi6-5_c8](/wp-content/uploads/2017/03/esxi6-5_c8.jpeg)](/wp-content/uploads/2017/03/esxi6-5_c8.jpeg) [![esxi6-5_c9](/wp-content/uploads/2017/03/esxi6-5_c9.jpeg)](/wp-content/uploads/2017/03/esxi6-5_c9.jpeg) [![esxi6-5_c10](/wp-content/uploads/2017/03/esxi6-5_c10.jpeg)](/wp-content/uploads/2017/03/esxi6-5_c10.jpeg)

**Connect to the ESXi 6.5 Embedded Host Client**

1. Open a browser and enter the URL of the ESXi host (https://&lt;IP Address&gt;/).
2. Accept any SSL Certificate exceptions.
3. Enter the credentials (username “root” and the password configured during the installation process).
4. The Navigator screen should be presented with the Host, Manage and Monitor options.
5. [To download and install the latest ESXi Embedded Host Client, visit the VMware Fling page.](https://labs.vmware.com/flings/esxi-embedded-host-client#summary)

[![esxi6-5_h1](/wp-content/uploads/2017/03/esxi6-5_h1.jpeg)](/wp-content/uploads/2017/03/esxi6-5_h1.jpeg) [![esxi6-5_h2](/wp-content/uploads/2017/03/esxi6-5_h2.jpeg)](/wp-content/uploads/2017/03/esxi6-5_h2.jpeg)
