---
title: "EMC XtremIO – Performance Testing"
date: "2014-09-15T18:56:41+03:00"
lastmod: "2014-09-17T07:55:18+03:00"
slug: "emc-extremio-performance-testing"
url: "/2014/09/15/emc-extremio-performance-testing/"
description: "Today I completed the initial performance testing of my EMC XtremIO PoC system. I wanted to take a shot at it myself before the EMC SMEs come in to tune and optimise the configuration. In a single word, “Wow!” This is the first time I have witnessed 400,000 IOPS in any kind of enterprise lab. … Cont"
categories:
  - "Dell-EMC"
tags:
  - "EMC Symmetrix VMAX"
  - "Performance Testing"
  - "Version 2.4.1"
  - "XtremIO"
wp_id: 2087
showComments: true
featureimage: "feature.jpg"
---

[![XTremIO](/wp-content/uploads/2014/09/xtremio.jpg)](/wp-content/uploads/2014/09/xtremio.jpg) Today I completed the initial performance testing of my **EMC XtremIO PoC** system.  I wanted to take a shot at it myself before the EMC SMEs come in to tune and optimise the configuration.  **In a single word, “Wow!”**  This is the first time I have witnessed 400,000 IOPS in any kind of enterprise lab.  I look forward to seeing what additional tricks the experts can make my “X-bricks” perform.

**Business Requirement for XtremIO**

I can imagine people reading this and asking, “Why?  It is so expensive!”.  Well, the organisation I work for uses monolithic storage (EMC Symmetrix VMAX) which has been sized for capacity, and after 2 years of use we are feeling the impact of performance degradation as we consume the total capacity of the solution.  My business requirement is to create a small but powerful “High Performance” cluster of compute, network and storage that will provide low latency, high I/O resources for my business critical applications that are currently suffering.  This XtremeIO PoC is an attempt to meet that business requirement; I am also seriously [considering hyper-converged infrastructure and server-side flash-cache acceleration as well](https://vcdx133.com/2014/05/13/evolution-of-storage-what-is-your-strategy/).

**Iometer Test Configuration**

- 3 x HS22 blades with 2 x 4C Intel Xeon X5570 2.9GHz CPU, 96GB RAM and QLogic HBAs per blade running ESXi 5.5 Update 2 (Boot from DAS)
- IBM BladeCenter Chassis with Brocade Switch modules connected to XtremIO chassis with 6 x 8Gb FC
- IBM BladeCenter Cisco 1GE Switch Modules connected to Core switch network
- EMC XtremIO X-bricks version 2.4.1 with EMC XtremIO Storage Management Application version 2.4.1
- 8 x 1TB Volumes (Encryption enabled) mounted as VMFS-5 Datastores with VMware NMP set to “Round Robin”
- 8 x Iometer Dynamos running on Windows Server 2008 R2 with 3 x 40GB vDisks connected to Paravirtual vSCSI Adapters (1:0, 2:0, 3:0)
- 1 x Iometer Manager running on Windows Server 2008 R2
- Test 512b, 4K and All-in-one Access Specifications (Two variants: 100% Read 0% Random, 0% Read 100% Random)

[![XtremeIO Lab Testing](/wp-content/uploads/2026/12/xtremeio-lab-testing.png)](/wp-content/uploads/2026/12/xtremeio-lab-testing.png)

[![Host Hardware](/wp-content/uploads/2014/09/host-hardware.jpg)](/wp-content/uploads/2014/09/host-hardware.jpg) [![Iometer VM Hardware](/wp-content/uploads/2014/09/iometer-vm-hardware.jpg)](/wp-content/uploads/2014/09/iometer-vm-hardware.jpg) [![XtremIO Datastores](/wp-content/uploads/2014/09/xtremio-datastores.jpg)](/wp-content/uploads/2014/09/xtremio-datastores.jpg) [![XtremIO Volumes](/wp-content/uploads/2014/09/xtremio-volumes.jpg)](/wp-content/uploads/2014/09/xtremio-volumes.jpg)[![Iometer Manager](/wp-content/uploads/2014/09/iometer-manager.jpg)](/wp-content/uploads/2014/09/iometer-manager.jpg)

**Iometer Test Results**

**Win2008R2 Iometer with 8 Dynamo VMs (each with 3 Disks)**

**Test 1**

| 512b 100% Read 0% Random OIO 64 | IOPS | MBPS | Avg Latency |
|---|---|---|---|
| Host 1 | 403,100 | 196.83 | 3.8 ms |
| Host 2 |  |  |  |
| Host 3 |  |  |  |

**Test 2**

| 512b 0% Read 100% Random OIO 64 | IOPS | MBPS | Avg Latency |
|---|---|---|---|
| Host 1 | 290,502 | 141.85 | 5.2 ms |
| Host 2 |  |  |  |
| Host 3 |  |  |  |

**Test 3**

| 4K 100% Read 0% Random OIO 64 | IOPS | MBPS | Avg Latency |
|---|---|---|---|
| Host 1 | 388,322 | 1,516.88 | 3.9 ms |
| Host 2 |  |  |  |
| Host 3 |  |  |  |

**Test 4**

| 4K 0% Read 100% Random OIO 64 | IOPS | MBPS | Avg Latency |
|---|---|---|---|
| Host 1 | 194,213 | 758.65 | 7.9 ms |
| Host 2 |  |  |  |
| Host 3 |  |  |  |

**Test 5**

| All-in-one Mixed Read 0% Random OIO 64 | IOPS | MBPS | Avg Latency |
|---|---|---|---|
| Host 1 | 175,570 | 2,249.96 | 8.7 ms |
| Host 2 |  |  |  |
| Host 3 |  |  |  |

**Test 6**

| All-in-one Mixed Read 100% Random OIO 64 | IOPS | MBPS | Avg Latency |
|---|---|---|---|
| Host 1 | 199,034 | 2,551.29 | 7.7 ms |
| Host 2 |  |  |  |
| Host 3 |  |  |  |

[![Iometer test 1](/wp-content/uploads/2014/09/iometer-test-1.jpg)](/wp-content/uploads/2014/09/iometer-test-1.jpg) [![Iometer test 2](/wp-content/uploads/2014/09/iometer-test-2.jpg)](/wp-content/uploads/2014/09/iometer-test-2.jpg) [![Iometer test 3](/wp-content/uploads/2014/09/iometer-test-3.jpg)](/wp-content/uploads/2014/09/iometer-test-3.jpg) [![Iometer test 4](/wp-content/uploads/2014/09/iometer-test-4.jpg)](/wp-content/uploads/2014/09/iometer-test-4.jpg) [![Iometer test 5](/wp-content/uploads/2014/09/iometer-test-5.jpg)](/wp-content/uploads/2014/09/iometer-test-5.jpg) [![Iometer test 6](/wp-content/uploads/2014/09/iometer-test-6.jpg)](/wp-content/uploads/2014/09/iometer-test-6.jpg)

**Additional Resources**

- [EMC XtremIO – Provisioning a LUN](https://vcdx133.com/2014/09/14/emc-xtremio-provisioning-a-lun/)
- [EMC XtremIO – Dedupe: Replace a VMAX?](https://vcdx133.com/2014/09/16/emc-xtremio-dedupe-replace-a-vmax/)
- [Pluralsight EMC XtremIO Implementation Training by Jason Nash](http://pluralsight.com/training/Courses/TableOfContents/emc-xtremio-implementation)
- [XtremIO: The Out of the Box Experience by Jason Nash](https://web.archive.org/web/20141006072042/http://jasonnash.com/2014/03/31/xtremio-the-out-of-the-box-experience/)
- [XtremIO Gotcha by Andrew Dauncey](https://www.theoddangryshot.com/2014/09/xtremio-gotcha.html)
- [EMC XtremIO management console walkthrough by Brian Suhr](https://web.archive.org/web/20140812160202/http://www.virtualizetips.com/2013/12/09/emc-xtremio-management-console-walkthrough/)
- [XtremIO (xmcli) – Creating Initiator Groups and Mapping LUNs by David Ring](https://davidring.ie/2014/07/30/xtremio-xmcli-creating-initiator-groups-and-mapping-luns/)
- [On disruptive storage upgrades… by Chad Sakac](http://virtualgeek.typepad.com/virtual_geek/2014/09/on-disruptive-upgrades.html)
- [EMC XtremIO – Setting Disk.SchedNumReqOutstanding On vSphere 5.5 (PowerCLI) by David Ring](https://davidring.ie/2014/09/08/emc-xtremio-setting-disk-schednumreqoutstanding-on-vsphere-5-5-powercli/)
