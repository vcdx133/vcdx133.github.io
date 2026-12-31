---
title: "VSAN Quick-Config Guide"
date: "2014-09-20T12:43:38+03:00"
lastmod: "2017-09-15T12:14:42-04:00"
slug: "vsan-quick-config-guide"
url: "/2014/09/20/vsan-quick-config-guide/"
description: "Five months ago I built my home lab with VSAN and performance tested it (with the default policy). It turns out I was missing a key part of the configuration: the “Service Provider URLs”. Here is the complete VMware Virtual SAN configuration process for a home lab."
categories:
  - "VMware"
tags:
  - "Configuration"
  - "Service Provider"
  - "Virtual SAN"
  - "VM Storage Policies"
  - "vmk"
  - "VMware"
  - "vSAN"
  - "vSAN Cluster"
  - "vSAN Observer"
wp_id: 2139
showComments: false
featureimage: "feature.jpg"
---

Five months ago I [built my home lab with VSAN](https://vcdx133.com/2014/05/23/baby-dragon-triplets-vsan-home-lab/) and [performance tested it (with the default policy).](https://vcdx133.com/2014/05/30/baby-dragon-triplets-vsan-performance-testing/)  It turns out I was missing a key part of the configuration: the **“Service Provider URLs”**.  Here is the complete VMware Virtual SAN configuration process for a home lab.

**Requirements**

- Working vSphere solution with vCenter 5.5 VSAN beta or above and ESXi 5.5 VSAN beta or above
- 3 hosts with SSD and SATA JBOD (1 + 1 minimum)
- Virtual SAN Licences (per CPU)
- Administrator access to the vSphere Web Client

**Assumptions**

- You are configuring this on a home lab, otherwise you will have to match this process to an enterprise design; that is, more disks, 10Gb Ethernet interfaces and LAN switches, Network Resource Pools, etc.
- Virtual SAN Observer not covered here

**Configuration Procedure**

1. Login to the vSphere Web Client as an administrator.
2. Enable **“Virtual SAN traffic”** on the Management VMkernel (**“vMotion traffic”** as well) of each VSAN-capable ESXi host.  The vSwitch can be vSS or vDS, it does not matter for a home lab.
3. Add your three VSAN-capable ESXi hosts to a Cluster.
4. **“Turn ON Virtual SAN”** in the Cluster with **“Add disks to storage”** in **“Automatic”** mode.
5. Click **“Disk Management”** and verify that the SSD and SATA disks have been claimed.  Verify that each host is **“Connected”** with **“Status”** **“Healthy”**.
6. Select the **“Storage”** tab and verify that a **“vsanDatastore”** object has been created.
7. Select the vCenter object and access the **“Storage Providers”** object from the **“Manage”** tab.
8. Add each host as a Storage Provider with the following URL “**http://&lt;host IP>:8080/version.xml”**, including the ESXi root credentials.
9. Access the **“VM Storage Policies”** area and create a new **“VM Storage Policy”**.
10. Add the following VSAN Rules to your **“Rule-Set(s)”** to create the storage performance/protection policy that you want: **“Flash read cache reservation (%)”, “Number of failures to tolerate”, “Number of disk stripes per object”, “Force provisioning”, “Object space reservation (%)”**.
11. Then select the **“vsanDatastore”** as the policy target.
12. Edit the settings of a virtual machine and select the **“VM Storage Policy”** for vDisks of the VM.

[![VSAN_1](/wp-content/uploads/2014/09/vsan_1.jpg)](/wp-content/uploads/2014/09/vsan_1.jpg) [![VSAN_2](/wp-content/uploads/2014/09/vsan_2.jpg)](/wp-content/uploads/2014/09/vsan_2.jpg) [![VSAN_3](/wp-content/uploads/2014/09/vsan_3.jpg)](/wp-content/uploads/2014/09/vsan_3.jpg) [![VSAN_4](/wp-content/uploads/2014/09/vsan_4.jpg)](/wp-content/uploads/2014/09/vsan_4.jpg) [![VSAN_5](/wp-content/uploads/2014/09/vsan_5.jpg)](/wp-content/uploads/2014/09/vsan_5.jpg) [![VSAN_6](/wp-content/uploads/2014/09/vsan_6.jpg)](/wp-content/uploads/2014/09/vsan_6.jpg) [![VSAN_7](/wp-content/uploads/2014/09/vsan_7.jpg)](/wp-content/uploads/2014/09/vsan_7.jpg) [![VSAN_8](/wp-content/uploads/2014/09/vsan_8.jpg)](/wp-content/uploads/2014/09/vsan_8.jpg) [![VSAN_9](/wp-content/uploads/2014/09/vsan_9.jpg)](/wp-content/uploads/2014/09/vsan_9.jpg) [![VSAN_10](/wp-content/uploads/2014/09/vsan_10.jpg)](/wp-content/uploads/2014/09/vsan_10.jpg) [![VSAN_11](/wp-content/uploads/2014/09/vsan_11.jpg)](/wp-content/uploads/2014/09/vsan_11.jpg)

**Additional Resources**

- [VMware vSphere 5.5 Documentation “Working with Virtual SAN”](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQD3rs1XbS8qTY5ut06sczK_AeGbpHK0tjuBjyTEND7aATI)
- [Rawlinson Rivera VSAN collection](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQDt6CaCMZsqRo9N-hoQORlPAaeGfKhlOY-a3Kz4QcPPKmE)
- [Cormac Hogan VSAN collection](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQB49c36_osaS7QfIOdPNRdnAV_xfpHioIe_4ZF_GlfXbN0)
- [Duncan Epping VSAN collection](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQCYfsbVCVw4T4YU20lqIedHAeYkZVkx5o8qMG6imJee-_I)
- [Essential Virtual SAN (VSAN): Administrator’s Guide to VMware Virtual SAN by Duncan Epping and Cormac Hogan](https://www.pearsonitcertification.com/store/essential-virtual-san-vsan-administrators-guide-to-9780133854992?c3ch=LinkShare&c3nid=hGFDm*RwAoc)
