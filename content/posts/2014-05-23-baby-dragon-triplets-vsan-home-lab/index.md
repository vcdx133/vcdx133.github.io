---
title: "Baby Dragon Triplets – VSAN Home Lab"
date: "2014-05-23T13:28:20+03:00"
lastmod: "2017-09-26T18:31:02-04:00"
slug: "baby-dragon-triplets-vsan-home-lab"
url: "/2014/05/23/baby-dragon-triplets-vsan-home-lab/"
description: "Allow me to introduce Drogon, Rhaegal and Viserion, my three host, “VSAN Baby Dragon” Home Lab. Straight from “Game Of Thrones”, if you are wondering what the names mean. I finally bit the bullet and invested in some new kit to move away from the limited Embedded ESXi lab I was running on my MacBook"
categories:
  - "Lab"
tags:
  - "Baby Dragons"
  - "Embedded Hypervisor"
  - "flash drive"
  - "Home Lab"
  - "Hyper-converged Infrastructure"
  - "vSAN"
  - "vSAN Beta"
wp_id: 439
showComments: false
featureimage: "feature.jpg"
---

Allow me to introduce Drogon, Rhaegal and Viserion, my three host, “VSAN Baby Dragon” Home Lab.  Straight from “Game Of Thrones”, if you are wondering what the names mean.  I finally bit the bullet and invested in some new kit to move away from the limited Embedded ESXi lab I was running on my MacBook Air.  I sourced everything from the Computer Souq in Riyadh, since I did not want to wait for shipping, which can be expensive.  I have provided the details for anyone who wants a vSphere lab that works without the head scratching.

**WARNING: If you are not technically proficient, do not go down this route.  Spend the extra money and buy a VMware vSAN compliant model from a Vendor (HP, IBM, Cisco, Dell, etc.).  Otherwise you may end up with an expensive pile of parts that does not work.**

Any IT professional who wants to develop their skills when not at work, there are a number of options:

- Home Lab – Baby Dragons, Junior Dragons with Embedded ESXi or Adult Dragons (see list at the very end for examples)
- Work Lab – May have problems with access on weekends and maintaining a static configuration
- Paid Labs – Pay as you go, need remote access, do not get to setup the hardware
- Free Labs – Good for functional testing, not good for configuration guides and performance testing, tend to be slow and cumbersome

**Design Requirements**

- Quiet operation.
- Reasonably small footprint.
- Budget – keep the entire build under US$5,000.
- Be able to deploy vCloud suite, VSAN, NSX, VDI, Orchestration, Directory Services, Virtual Appliances for functional testing and building documentation sets (architecture designs, configuration guides, standard operational procedures).
- Have the capability for a small amount of performance testing (>=5,000 IOPS @ 4K, 50/50 R/W, 100% Random). [To be confirmed in a later post](/2014/05/30/baby-dragon-triplets-vsan-performance-testing/).
- Have the capacity to build medium size enterprise environments of 50 VMs (vCPU to pCore ratio of 9:1, approx. 2.5TB of storage, approx. 100GB RAM) – **NOTE: need 32GB of RAM per Host and possibly a 4th host to meet this requirement.  The 16GB configuration can support approx. 14 VMs.**

[![VSAN Home Lab Initial](/wp-content/uploads/2026/12/vsan-home-lab-initial.png)](/wp-content/uploads/2026/12/vsan-home-lab-initial.png)

**Bill of Materials**

| **Qty** | **Description** | **Unit Price (SAR)** | **Price (SAR)** | **Price (USD)** |
|---|---|---|---|---|
| 3 | Intel CPU 3.4 GHz 4 Core i7 4770 | SAR 1,250 | SAR 3,750 | $1,000 |
| 3 | ASUS Motherboard Z87 DELUXE/DUAL | SAR 1,325 | SAR 3,975 | $1,060 |
| 6 | Corsair Memory 8GB DDR3 | SAR 300 | SAR 1,800 | $480 |
| 3 | Corsair 240GB SSD Drive | SAR 800 | SAR 2,400 | $640 |
| 3 | Western Digital Green 2TB SATA Drive | SAR 350 | SAR 1,050 | $280 |
| 3 | Corsair 32GB Flash Memory USB | SAR 115 | SAR 345 | $92 |
| 3 | Corsair Carbide Series SPEC-01 Tower | SAR 275 | SAR 825 | $220 |
| 3 | CM 620W Thunder Power Supply | SAR 390 | SAR 1,170 | $312 |
| 1 | Cisco SG-200-26 | SAR 1,150 | SAR 1,150 | $307 |
| 6 | 1m Cat-6 Patch Cables | SAR 5 | SAR 30 | $8 |
|  |  | **Total Price** | SAR 16,495 | $4,399 |

**If you are in Riyadh, Saudi Arabia:** Computer Souq, Olaya Street, Riyadh, KSA: [Softland PC Hardware and Accessories](http://www.softland.com.sa) and [Anas AlZaid Trading Company Networks and Wireless](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQACcvuYEG0fRI-v4OEOotJEAaAusyqBrLRBM9Q9jvhaBos) (both stores are directly behind the Golden Tulip on the corner of Makkah and King Fahad Roads).

Otherwise, you can order similar from [B&H Photo Video](http://www.bhphotovideo.com) in the US, which are very competitive and deliver world-wide (including KSA).

**Limitations**

- **Hardware is not listed in the [VMware Compatability Guide](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQDSarGfcGK7QJomMYPTZdUzAWmA9VaE6KCrEEzsRn8GR10).  There is no official support for this hardware configuration with VSAN.**
- Must use ESXi 5.5 vsanbeta (Build 1439689) – this is because the “AHCI” storage controller driver is [not supported](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQDolSMvkNJqTLkltoITiJU2AcDr9ISfvSCVEx5DhZI_DLI) in ESXi 5.5U1.  It may be fixed in the future, but for now, vsanbeta is the only way to go.  The VSAN beta has finished and the binaries are not publicly available, you will have to source them yourself.
- You [must install](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQDo5S0eS67MTpmgXp-2gDfnAQOj0MZ_Xflpqj-2Zx7Hp5w) ESXi 5.1 U1 (Build 1065491) and then upgrade it to ESXi 5.5 vsanbeta Build 1439689 (“update-from-esxi5.5-vsanbetaref.zip”) using esxcli.
- You must [customise](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQDCu_rIjbfkQJma3ver23HBAYJynhQvO-vjxN-RihPyHrA) the ESXi 5.1 U1 (Build 1065491) image with a driver to support the Intel NIC.  Use [ESXi-Customizer](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQAlFdLiBjgrTb8sW9RR4QzcAXlHeEacSc9BVfNQT2hm7GA).
- The ASUS motherboard BIOS cannot be updated using a flash drive, you must use a CDROM for this task.
- VSAN is quite RAM hungry (4GB/host), you may have to implement 32GB of RAM per host depending on your workload requirements.
- 10Gb Thunderbolt adapters are not officially supported, hope to get that working for VSAN communications, would be cool to connect a Thunderbolt NAS box. this way also. The [Mac Mini builds](https://www.virtuallyghetto.com/2013/09/running-esxi-55-on-apple-mac-mini.html) use the Ethernet to Thunderbolt adapter to provide a second Gb Ethernet link.
- Unless you buy VMware vCloud suite and VSAN licences, you will have to address the 60 day trial licence expirations.

**Assumptions**

- vCenter Server Appliance will be initially hosted on a PC with VMware Workstation or Fusion and then exported to the VSAN Datastore.
- KVM hardware is available.
- Internet service is available.

**Alternatives**

1. Go with a 2 Node configuration with a NAS box ([QNAP](http://www.qnap.com/i/en/), [Synology](https://www.synology.com/en-global/)) and implement shared storage instead.
2. Stick with the 3 Node configuration, but load the third node with all of the storage and run it as a [FreeNAS](http://www.freenas.org) box.

**Configuration Guide**

This configuration guide will get VSAN working with the minimum of fuss.  You can customise vSphere later.

1. Build the Baby Dragon towers from the Bill of Materials
2. Connect the SSD and SATA drives to the YELLOW Serial ATA connectors
3. Configure the BIOS (procedure below)
4. Install ESXi 5.1 U1 (Build 1065491) from your Flash Drive.  Prepare the flash drive with [UNetbootin](http://unetbootin.sourceforge.net).  Make sure you use the “Shift-O” option and add the “formatwithmbr” option, since this motherboard does not support booting from GPT partitions.  Also make sure your ESXi flash drive is plugged into a USB 2.0 slot, not 3.0.
5. Format the SSD to copy the ESXi 5.5 vsanbeta Build 1439689 (“update-from-esxi5.5-vsanbetaref.zip”) to SSD ([or present it via a URL](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQD5Nv-arLQ-RqGFHvZs2zukAY_j3neZeuzjcJoSCikovF0))
6. Enable SSH on each host and upgrade the ESXi version from 5.1 t0 5.5 vsanbeta with the command “esxcli software vib update –depot=/vmfs/volumes/&lt;name>/update-from-esxi5.5-vsanbetaref.zip”.
7. End result: three Baby Dragons running with ESXi 5.5 vsanbeta, configured with management IPs that you can ping from the PC (Workstation, Fusion, Parallels) where you will initially deploy vCSA to configure VSAN.  If you do not have a PC with this capability, then you will need to install an additional SSD or SATA drive that will become your vCSA staging area (not included in the BoM).
8. Deploy vCSA, give it an IP and make sure you enable Synchronise Time from VMTools (otherwise the DB init process will fail).
9. Login to the vCSA Web Client and create a Datacenter object.
10. Connect the 3 hosts to vCenter.
11. Add vmkernels to each vSwitch with VSAN enabled.
12. Create a Cluster will DRS, HA and VSAN disabled.
13. Add each host to the Cluster.
14. Enable VSAN in the cluster and leave it in Automatic mode.  After vCSA successfully configures VSAN, you should see the following screens.
15. You can now use the VSAN storage, but you must configure the VM Storage Policies and apply them to VMs.
16. If you reset everything to factory defaults, follow the Host Factory Default Procedure below.

[![IMG_0337](/wp-content/uploads/2014/05/img_0337.jpg)](/wp-content/uploads/2014/05/img_0337.jpg) [![IMG_0338](/wp-content/uploads/2014/05/img_0338.jpg)](/wp-content/uploads/2014/05/img_0338.jpg)

BIOS Settings (ASUS Motherboard Z87-DELUXE/DUAL Version 1008):

1. Connect KVM, Power On machine and press F2 to enter the BIOS configuration screen
2. Press F7 for the Advanced Menu, Press F5 to reset the BIOS to factory defaults
3. Go to “Advanced”, “CPU Configuration”, scroll down to “Intel Virtualization Technology” and Enable it.
4. Go to “Advanced”, “SATA Configuration” and verify it is set to “AHCI”.  Verify your SATA and SSD drives appear also.
5. Go to “Advanced”, “System Agent Configuration” and set “VT-d” to Enabled.
6. Go to “Advanced”, “System Agent Configuration”, “Memory Configuration” and verify that “Memory Remap” is Enabled.
7. Go to “Advanced”, “USB Configuration” and verify that “Legacy USB Support” is Enabled. Some blogs recommend “EHCI Hand-off” is Enabled also, but I have never required it.
8. Go to “Boot”, “CSM” and set the “Boot Device Control” to “Legacy OPR”.
9. Go to “Boot”, “Secure Boot” and set the “OS Type” to “Other OS”.
10. Go to “Boot”, “Hard Drive BBS Priorities” and Disable all boot options except for the ESXi Flash Drive.

Host Factory Default Procedure:

1. Access the DCUI of the each host and select the “Reset System Configuration” option.
2. Shutdown the Host
3. Remove the ESXi USB flash drive and insert the GParted USB flash drive.  Instructions [here](https://www.yellow-bricks.com/2014/03/12/rebuilding-virtual-san-lab-wipe-disks-first/).
4. Erase all partitions from the VSAN SSD and SATA drives.  Recreate one GPT partition from the Devices menu.
5. Shutdown the Host
6. Insert the ESXi USB flash drive and power on the Host
7. Access the DCUI and configure the management interface
8. Redeploy vCSA, connect the hosts and configure VSAN

**Future Additions**

- Additional SSDs to test [VMware vFRC](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQDlK8dL1JDaSbgfWjV6Z5EbAS5f7xlnQaRDEKGcv0ojkIw) and [PernixData FVP](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQAcsUfNE5GRRaFP068OFLAcASBay1slvJIztWOIecFE6rk) with Shared Storage (iSCSI)
- QNAP TS-569 Pro NAS (iSCSI/NFS)
- Motherboard has 3 PCIe 3.0 slots, 4 PCIe 2.0 slots and room for 6 drives.  So you can add additional Network and Storage hardware that supports PCIe and Serial ATA.
- The Motherboard, Power Supply and Tower Case have space for additional fans if you increase the cooling load of the Tower.
- NOTE: in the diagram I have 3 hosts connected in a 10Gb “ring”, which will never work since virtual switches are not MAC learning devices.

[![VSAN Home Lab Future](/wp-content/uploads/2026/12/vsan-home-lab-future.png)](/wp-content/uploads/2026/12/vsan-home-lab-future.png)

**What does it look like?**

Baby Dragons being born

[![IMG_0292](/wp-content/uploads/2014/05/img_0292.jpg)](/wp-content/uploads/2014/05/img_0292.jpg) [![IMG_0291](/wp-content/uploads/2014/05/img_0291.jpg)](/wp-content/uploads/2014/05/img_0291.jpg)

Baby Dragons ready to fly and hunt

[![IMG_0294](/wp-content/uploads/2014/05/img_0294.jpg)](/wp-content/uploads/2014/05/img_0294.jpg)

vSphere Web Client Cluster Summary (note the high RAM utilisation due to VSAN)

[![baby dragons vsan](/wp-content/uploads/2014/05/baby-dragons-vsan.jpg)](/wp-content/uploads/2014/05/baby-dragons-vsan.jpg)

**Other Home Lab resources**

- Adult Dragon home labs: [Michael Webster](https://longwhiteclouds.com/2011/08/24/my-lab-environment/), [David Klee](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQDoApAaGCdqTriEfn6EN5oyAbpST-pMZIYZvPbD8BZCgtY), [Jason Boche](http://www.boche.net/blog/index.php/lab/)
- Junior Dragon home labs: [Frank Denneman](https://frankdenneman.nl/2014/03/27/vsphere-5-5-home-lab/), [Josh Odgers](https://www.joshodgers.com/virtual-desktop-vdi/my-lab-part-1/), [Fabio Rapposelli](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQAcNPa82mHyR5Q7kOVY_pqZAcRioV5ojnTerawB0gvfC_4), [Craig Kilborn](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQDzOVzGkkrrQr6_aliX3_nfARucrFRIt9lHJUuOwJlYGBM)
- Baby Dragon home labs: [Erik Bussink](https://www.bussink.ch/?p=1450), [Eric Shanks](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQABqZpRw7iJQbifFUnhqUqiARsntkorRuVZ2VBzQCBddkQ), [Chris Wahl](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQCEFcD6jygsQ7RDKW7AABG-AUlFaH-sAZPvoMd7oT5gfHI), [Brian Suhr](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQBcxGpQHpndT6QEYU6B5z1TAYeb0JX7VpsifWPtO4n6WsY), [Phillip Jaenke](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQC1-DaABWCTQKmKsyXIyjyTAeg0I_yoreu-fUt3JlxlXX8), [William Lam](https://www.virtuallyghetto.com/2013/09/running-esxi-55-on-apple-mac-mini.html), [Derek Seaman](https://www.derekseaman.com/2013/08/building-haswell-esxi-server-vsan.html)
- Configuration Guides: [Erik Bussink](https://www.bussink.ch/?p=1123), [Florian Grehl](https://www.virten.net/2013/12/vsan-lab-with-vmware-workstation-10/), [Cormac Hogan](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQB49c36_osaS7QfIOdPNRdnAV_xfpHioIe_4ZF_GlfXbN0), [Duncan Epping](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQCYfsbVCVw4T4YU20lqIedHAeYkZVkx5o8qMG6imJee-_I), [Rawlinson Rivera](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQAnKHBT04XsQ4ZEN2xGdxkFAQZOelqft6qMR-RCyo6R_RM)
