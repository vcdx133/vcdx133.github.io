---
title: "Baby Dragon Triplets – VSAN Performance Testing"
date: "2014-05-30T21:28:47+03:00"
lastmod: "2017-09-26T18:30:46-04:00"
slug: "baby-dragon-triplets-vsan-performance-testing"
url: "/2014/05/30/baby-dragon-triplets-vsan-performance-testing/"
description: "I previously posted about my “Baby Dragon Triplets” VSAN Home Lab that I recently built. One of the design requirements was to meet 5,000 IOPS @ 4K 50/50 R/W, 100% Random, which from the performance testing below has been met."
categories:
  - "Lab"
tags:
  - "Baby Dragon"
  - "Home Lab"
  - "Iometer"
  - "Performance Testing"
  - "Virtual SAN"
  - "VMware I/O Analyser Fling"
  - "vSAN"
wp_id: 481
showComments: true
featureimage: "feature.jpg"
---

I previously posted about my [“Baby Dragon Triplets” VSAN Home Lab](/2014/05/23/baby-dragon-triplets-vsan-home-lab/) that I recently built.  One of the design requirements was to meet 5,000 IOPS @ 4K 50/50 R/W, 100% Random, which from the performance testing below has been met.

The performance testing was executed with two tools:

- [VMware I/O Analyser Fling](https://labs.vmware.com/flings/io-analyzer) – **Excellent tool that collects esxtop data as well; if you need fast and easy storage performance testing, keep this in your toolkit.**
- Iometer configured as per the [VMware 2M IOPS with VSAN](http://blogs.vmware.com/vsphere/2014/03/supercharge-virtual-san-cluster-2-million-iops.html) announcement

**Iometer – Test configuration**

[![VSAN Home Lab Testing Iometer](/wp-content/uploads/2026/12/vsan-home-lab-testing-iometer.png)](/wp-content/uploads/2026/12/vsan-home-lab-testing-iometer.png)

**Iometer – Results**

**Win2012 Iometer with 3 Ubuntu Dynamo VMs (each with 8 Disks)**

**VMware VSAN 2M IOPS Blog - Test 1**

| 4K 100% Read 80% Random OIO 16 | IOPS | MBPS | Avg Latency |
|---|---|---|---|
| Host 1 | 7,778 | 30.38 | 49ms |
| Host 2 |  |  |  |
| Host 3 |  |  |  |

**VMware VSAN 2M IOPS Blog - Test 2**

| 4K 70% Read 80% Random OIO 8 | IOPS | MBPS | Avg Latency |
|---|---|---|---|
| Host 1 | 7,243 | 28.29 | 27ms |
| Host 2 |  |  |  |
| Host 3 |  |  |  |

**Equivalent of VMware I/O Analyser"4k_50read_100rand" Workload**

| 4K 50% Read 100% Random OIO 16 | IOPS | MBPS | Avg Latency |
|---|---|---|---|
| Host 1 | 6,636 | 25.92 | 58ms |
| Host 2 |  |  |  |
| Host 3 |  |  |  |

**Equivalent of VMware I/O Analyser "MAX IOPS" Workload**

| 512b 100% Read 0% Random OIO 32 | IOPS | MBPS | Avg Latency |
|---|---|---|---|
| Host 1 | 14,174 | 6.92 | 54ms |
| Host 2 |  |  |  |
| Host 3 |  |  |  |

**Equivalent of VMware I/O Analyser Fling "4k_100read_0rand" Workload**

| 4K 100% Read 0% Random OIO 16 | IOPS | MBPS | Avg Latency |
|---|---|---|---|
| Host 1 | 12,277 | 47.96 | 31ms |
| Host 2 |  |  |  |
| Host 3 |  |  |  |

**Equivalent of VMware I/O Analyser "MAX Throughput" Workload**

| 512K 100% Read 0% Random OIO 32 | IOPS | MBPS | Avg Latency |
|---|---|---|---|
| Host 1 | 547 | 273.94 | 1,399ms |
| Host 2 |  |  |  |
| Host 3 |  |  |  |

**VMware I/O Analyser – Test configuration**

[![VSAN Home Lab Testing VMware IO Analyser](/wp-content/uploads/2026/12/vsan-home-lab-testing-vmware-io-analyser.png)](/wp-content/uploads/2026/12/vsan-home-lab-testing-vmware-io-analyser.png)

**VMware I/O Analyser – Results**

**VMware I/O Analyser Fling**

**"4k_50read_100rand" Workload**

| 4K 50% Read 100% Random OIO 16 | IOPS | MBPS | Avg Latency |
|---|---|---|---|
| Host 1 | 2,250 | 8.79 | 8ms |
| Host 2 | 2,134 | 8.33 | 8ms |
| Host 3 | 2,617 | 10.22 | 7ms |
|  | 7,001 | 27.34 |  |

**"MAX IOPS" Workload**

| 512b 100% Read 0% Random OIO 32 | IOPS | MBPS | Avg Latency |
|---|---|---|---|
| Host 1 | 14,853 | 7.25 | 2ms |
| Host 2 | 14,747 | 7.2 | 2ms |
| Host 3 | 16,607 | 8.11 | 2ms |
|  | 46,207 | 22.56 |  |

**"4k_100read_0rand" Workload**

| 4K 100% Read 0% Random OIO 16 | IOPS | MBPS | Avg Latency |
|---|---|---|---|
| Host 1 | 8,480 | 33.12 | 2ms |
| Host 2 | 8,580 | 33.52 | 2ms |
| Host 3 | 11,106 | 43.39 | 2ms |
|  | 28,166 | 110.03 |  |

**"MAX Throughput" Workload**

| 512K 100% Read 0% Random OIO 32 | IOPS | MBPS | Avg Latency |
|---|---|---|---|
| Host 1 | 69 | 34.64 | 466ms |
| Host 2 | 69 | 34.46 | 461ms |
| Host 3 | 70 | 35.19 | 469ms |
|  | 208 | 104.29 |  |

**Observations**

- The realistic Iometer results were significantly lower compared to the same settings with the VMware I/O Analyser results.  This is because the Iometer config was with 8 x 8GB disks and the VMware I/O Analyser was testing with the default 100MB disk.  If you use VMware I/O Analyser, make sure you extend the 100MB disk to 8GB (as per User Manual that comes with the Fling).  You can see the lower latency due to less parallel I/O over the smaller address space.
- Due to the small size of workloads, all storage tested was SSD and not SATA.  Switching from VSS to VDS with LBT had no improvement on performance.  Network Throughput was around 20MB/s for the VSAN VMkernel.  The Corsair SSD drive is rated at 85,000 IOPS @ 4K 100% Write 100% Random, so with VM config, CPU, RAM, SSD and Network not being the bottleneck, I suspect it is the Z87 Serial ATA controller (or its ESXi driver) that is the limiting factor (even though it is supposed to support 6Gb/s).
- I am considering scrapping my ESXi environment to test a single host with Windows Server 2012 and Iometer and then ESXi with SSD (DAS) and Iometer again, just to see if not having VSAN makes a difference.
