---
title: "NPX – Sizing a Nutanix Cluster"
date: "2015-12-15T16:23:52+03:00"
lastmod: "2017-09-07T08:32:16-04:00"
slug: "npx-sizing-a-nutanix-cluster"
url: "/2015/12/15/npx-sizing-a-nutanix-cluster/"
description: "If you are used to sizing traditional 3-tier infrastructure, you will have to alter your methodology to correctly size a Nutanix Cluster. The major difference is the selection of the correct appliance hardware and sub-options for the cluster (Vendor, Sockets, Cores, GHz/core, RAM, SSD, HDD, SED, GPU"
categories:
  - "NPX"
tags:
  - "NPX"
  - "Nutanix Cluster Sizing"
wp_id: 5690
showComments: true
featureimage: "feature.jpg"
---

If you are used to sizing traditional 3-tier infrastructure, you will have to alter your methodology to correctly size a Nutanix Cluster.  The major difference is the selection of the correct appliance hardware and sub-options for the cluster (Vendor, Sockets, Cores, GHz/core, RAM, SSD, HDD, SED, GPU, 1GbE, 10GbE, Rack Units, Power, Cooling) and allow for the correct sizing of the Controller VM (vCPU and RAM) per Node/Host.

[The NPX Link-O-Rama is a great resource for all things NPX](https://vcdx133.com/2015/03/06/nutanix-platform-link-o-rama/), including [List of articles in my VCDX Deep-Dive series (more than 60 posts)](https://vcdx133.com/2015/01/27/vcdx-series/).

Nutanix Cluster sizing is complicated and it is easy to get confused and miscalculate.  I use a spreadsheet to collect my requirements of how much I NEED (logical design) and a matching spreadsheet for the physical cluster size of how much I HAVE (physical design).

Nutanix have their [public online sizing tool](https://go.nutanix.com/size-your-datacenter.html) which is sufficient to get started, but not enough for NPX-level designs.  Nutanix employees and partners have an [internal sizing tool](https://services.nutanix.com/#/) that they can use when designing clusters for you.  They also have their design guarantees for correctly sizing EUC solutions.  If in doubt, reach out to your Nutanix account manager for assistance.

The sliding scale of appliance selection:

[![cluster_sizing](/wp-content/uploads/2026/12/cluster_sizing.png)](/wp-content/uploads/2026/12/cluster_sizing.png)

Summarised appliance list (Nutanix, Dell & Lenovo), green highlights are points of interest:

|  | **Per Block** |  | **Per Node** |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **General Purpose** | **Model Number** | **# Nodes** | **# CPU Cores** | **# RAM (GB)** | **SSD (400GB-1.6TB)** | **HDD (1TB-4TB)** | **GPU** | **10GbE** |
| ROBO/Dev/Test | NX-1065S | 4 (2RU) | 6-10 | 64-256 | 1 | 2 | N/A | 2 |
|  | NX-1065-G4 | 4 (2RU) | 12-16 | 64-512 | 1 | 2 | N/A | 2-4 |
| EUC/Compute Intensive | NX-3060-G4 | 4 (2RU) | 16-24 | 128-512 | 2 | 4 | N/A | 2-4 |
|  | NX-3175-G4 | 1 (2RU) | 20-36 | 192-768 | 2 | 2 | 1 | 2-4 |
| Data Intensive Workloads | NX-6035C | 2 (2RU) | 6 | 32 | 1 | 5 | N/A | 2 |
|  | NX-6035-G4 | 2 (2RU) | 12-16 | 64-512 | 1 | 5 | N/A | 2-4 |
| EUC GPU & PCoIP Offload | NX-7110 | 1 (2RU) | 20 | 128-256 | 2 | 6 | 3 | 2 |
| Tier-1 Data Intensive | NX-8150 | 1 (2RU) | 12-24 | 128-512 | 4 | 20 | N/A | 2-4 |
|  | NX-8035-G4 | 2 (2RU) | 8-28 | 128-512 | 2 | 4 | N/A | 2-4 |
| Tier-0/Tier-1 Workloads | NX-9060-G4 | 4 (2RU) | 12-24 | 128-512 | 6 | 0 | N/A | 2-4 |
| ROBO/SMB/Collab. | Dell XC430-4 | 1 (1U) | 6-28 | 32-364 | 2 | 2 | N/A | 2 |
| EUC/GPU | Dell XC630-10 | 1 (1U) | 12-32 | 64-768 | 2-4 | 4-8 | N/A | 2-4 |
|  | Dell XC730-16G | 1 (2U) | 20-28 | 64-768 | 2-4 | 4-14 | 2 | 2-4 |
| Data Intensive | Dell XC730xd-12c | 1 (2U) | 6 | 32 | 2 | 8 | N/A | 2-6 |
|  | Dell XC730xd-12 | 1 (2U) | 12-28 | 64-768 | 2-4 | 4-8 | N/A | 2-4 |
| Private Cloud | Dell XC6320-6 | 4 (2U) | 12-28 | 64-512 | 2-6 | 0-4 | N/A | 2 |
| Data Intensive | Dell XC730xd-24 | 1 (2U) | 12-32 | 64-768 | 2-4 | 4-20 | N/A | 2-4 |
| EUC/Compute Intensive | Lenovo HX3500 | 1 (2U) | 16-36 | 128-768 | 2 | 6 | N/A | 2 |
| Data Intensive Workloads | Lenovo HX5500 | 1 (2U) | 12-28 | 128-768 | 2 | 6 | N/A | 2 |
| High-Performance Workloads | Lenovo HX7500 | 1 (2U) | 12-36 | 128-768 | 4 | 20 | N/A | 2-4 |

**Homogeneous (same host configuration) or Heterogeneous (different host configuration) appliances?**

For a new cluster, start with a homogeneous configuration, this allows easy operator and administrator understanding and simplifies the balancing calculations for the hypervisor and Acropolis Distributed Storage Fabric.  If you are adding different nodes to an existing cluster, make sure you follow the Intermix rules (eg. NX-6035C Capacity Nodes).

**Final Block/Node Count:** This will be the final number of appliances required for your cluster based upon your calculations for the target cluster size.  Make sure you take Compute Availability, Availability Domains, Redundancy Factor and Replication Factor into account.

**Vendor selection:** Nutanix, Dell or Lenovo

**Sockets, Cores, GHz/Core, RAM:** Recap here: [Host Design – Scale Up or Scale Out?](/2014/05/03/host-design-scale-up-or-scale-out/).  Just make sure you include the [Controller VM (this is your distributed storage processor) requirements](https://vcdx133.com/2015/12/18/npx-controller-vm-sizing/) and remember that the Controller VM has a 50% reservation for each vCPU.  Also increase the RAM to 24GB or 32GB depending upon the Dedupe options you intend to configure or if Business Critical Apps will be running in the cluster.

Also be wary exceeding the 24 Slot DIMM limit for dual Haswell processors (ie. more than 512GB RAM per 2 Socket Node), there is a performance tax with the Haswell architecture.

**SSD:** Consider a minimum of 2 for redundancy during SSD failure.  Make sure your **Active Working Set** per node resides in SSD.

**HDD:** Raw capacity calculation, divide by 2 or 3 depending upon Replication Factor selection.  Compression, Deduplication and Erasure Coding can also be used to optimise your capacity (choose wisely – there are pros and cons to each setting).

**Storage Performance:** This varies depending upon the type of workload, CVM resources, network and model selection.  You can make some assumptions during the design phase, but you MUST validate these during testing before going live.

**Self-Encrypting Disks (SED):** If PCI or HIPAA compliance is a requirement, SED may be an option (SAS drives only, requires KMS).

**GPU:** If the hypervisor supports vGPU and you are building an EUC solution, this may be of benefit for resource intensive desktop applications (eg. graphic design, scientific modeling).

**Network:** How many 10GbE links do you need? If the Hypervisor supports QoS, then dual 10GbE may be enough for all traffic, otherwise split CVM, Backup and VM traffic onto separate uplinks.  Fiber Channel is no longer used and your Data Center Switch Fabric now carries storage traffic and should be sized accordingly.  Consider collapsed core switches for small installs or leaf-and-spine fabrics for larger installations.

**Data Center Facility (Rack Units, Power, Cooling):** Each block consumes approximately 1,600 Watts of power (maximum) and 4,000 BTU/hr of cooling.  Make sure you have sufficient resources in your data center for these high-density workloads.  Not a big deal for your first cluster, but it will become critical as your Nutanix infrastructure grows.

**Additional Resources**

- [Nutanix XCP Solution Datasheet](http://go.nutanix.com/rs/nutanix/images/Nutanix_Spec_Sheet.pdf)
- [Dell XC Solution Datasheet](http://i.dell.com/sites/doccontent/shared-content/data-sheets/en/Documents/SS_XC_Appliance_071415.pdf)
- [Lenovo Converged HX Series Nutanix Appliance Datasheet](https://web.archive.org/web/20151211042207/http://www.lenovo.com/images/products/system-x/pdfs/datasheets/hx_series_ds.pdf)
