---
title: "Tech101 – VMware vSphere ESXi"
date: "2014-05-02T15:02:35+03:00"
lastmod: "2017-09-26T18:33:26-04:00"
slug: "tech101-vmware-vsphere-esxi"
url: "/2014/05/02/tech101-vmware-vsphere-esxi/"
description: "During my VCDX journey, I searched long and hard for a diagram that showed the components of VMware vSphere ESXi in a “big picture” to enhance my understanding. The closest I could find was in the VMware vSphere: Optimise and Scale training manual (page 66 – Image also here Section 4.1), but it lack"
categories:
  - "Tech101"
  - "VMware"
tags:
  - "Guest OS"
  - "Network stack"
  - "Storage stack"
  - "Tech101"
  - "Troubleshooting"
  - "VM"
  - "VMM"
  - "vSphere Block Diagram"
wp_id: 214
showComments: false
featureimage: "feature.jpg"
---

[![](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg)](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg) During my VCDX journey, I searched long and hard for a diagram that showed the components of VMware vSphere ESXi in a “big picture” to enhance my understanding.  The closest I could find was in the VMware vSphere: Optimise and Scale training manual (page 66 – [Image also here Section 4.1](https://communities.vmware.com/docs/DOC-9279)), but it lacked detail.  So I collated all that I could find into this diagram, which is a very handy one to have when troubleshooting vSphere issues. (#**VCDX HINT, HINT!)**

This diagram illustrates the four fundamental layers of vSphere (click on image for the high resolution version):

1. Guest Operating System software (VM)
2. ESXi Hypervisor software with Virtual Machine Monitor (VMM), CPU Scheduler, Memory Allocation, Network stack and Storage stack
3. Host Server hardware with pCPU, pRAM, Network and Storage interfaces/components
4. Backend – Network and Storage systems

The vSphere Management and Automation layers (vCenter, vCOPs, vCD, vCAC, etc.) are deliberately excluded to keep it simple.

[![vsphere esxi stack](/wp-content/uploads/2014/05/vsphere-esxi-stack.jpg)](/wp-content/uploads/2014/05/vsphere-esxi-stack.jpg)

The following sites provided the details of each stack and should be used for additional information:

- [VMware vCloud Networking Poster](https://web.archive.org/web/20140123172231/http://www.vmware.com/files/pdf/techpaper/VMware-vCloud-Networking-Poster.pdf)
- [VMware vSphere: Optimise and Scale Training Course](https://web.archive.org/web/20140411144058/http://www.vmware.com/training)
- [Interpreting esxtop statistics](https://communities.vmware.com/docs/DOC-9279)
- [Troubleshooting Storage Performance in vSphere Part 1](https://blogs.vmware.com/vsphere/2012/05/troubleshooting-storage-performance-in-vsphere-part-1-the-basics.html)
- [To which host-level latency statistic is the SIOC congestion threshold related?](http://frankdenneman.nl/2012/07/23/to-which-host-level-latency-statistic-is-the-sioc-congestion-threshold-related/)
- [ESX Disk I/O Stack](http://monkeyfireonthemoon.blogspot.com/2012/02/esx-disk-io-stack.html)
