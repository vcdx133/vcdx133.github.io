---
title: "Nutanix XCP Deep-Dive – Part 2 – Hardware Architecture"
date: "2015-06-19T19:21:27+03:00"
lastmod: "2017-09-08T10:49:59-04:00"
slug: "nutanix-xcp-deep-dive-part-2-hardware-architecture"
url: "/2015/06/19/nutanix-xcp-deep-dive-part-2-hardware-architecture/"
description: "This is part 2 of the Nutanix XCP Deep-Dive, covering the Nutanix platform hardware architecture."
categories:
  - "NPX"
tags:
  - "Deep-Dive"
  - "Nutanix VCP"
  - "Nutanix XCP"
wp_id: 4808
showComments: false
featureimage: "feature.jpg"
---

This is part 2 of the Nutanix XCP Deep-Dive, covering the Nutanix platform hardware architecture.

This will be a multi-part series, describing how to design, install, configure and troubleshoot an advanced Nutanix XCP solution from start to finish for vSphere, AHV and Hyper-V deployments:

- [Nutanix XCP Deep-Dive – Part 1 – Overview](https://vcdx133.com/2015/06/18/nutanix-xcp-deep-dive-part-1-overview/)
- [Nutanix XCP Deep-Dive – Part 2 – Hardware Architecture](https://vcdx133.com/2015/06/19/nutanix-xcp-deep-dive-part-2-hardware-architecture/)
- [Nutanix XCP Deep-Dive – Part 3 – Platform Installation](https://vcdx133.com/2015/06/21/nutanix-xcp-deep-dive-part-3-platform-installation/)
- [Nutanix XCP Deep-Dive – Part 4 – Building a Nutanix SE Toolkit](https://vcdx133.com/2015/06/26/nutanix-xcp-deep-dive-part-4-nutanix-se-toolkit/)
- [Nutanix XCP Deep-Dive – Part 5 – Installing ESXi Manually with Phoenix](https://vcdx133.com/2015/07/22/nutanix-xcp-deep-dive-part-5-installing-esxi-manually-with-phoenix/)
- Nutanix XCP Deep-Dive – Part 6 – Installing ESXi with Foundation
- Nutanix XCP Deep-Dive – Part 7 – Installing AHV Manually
- Nutanix XCP Deep-Dive – Part 8 – Installing AHV with Foundation
- Nutanix XCP Deep-Dive – Part 9 – Installing Hyper-V Manually with Phoenix
- Nutanix XCP Deep-Dive – Part 10 – Installing Hyper-V with Foundation
- Nutanix XCP Deep-Dive – Part 11 – Benchmark Performance Testing
- [Nutanix XCP Deep-Dive – Part 12 – ESXi Design Considerations](https://vcdx133.com/2015/12/28/nutanix-xcp-deep-dive-part-12-esxi-design-considerations/)
- [Nutanix XCP Deep-Dive – Part 13 – AHV Design Considerations](https://vcdx133.com/2015/12/30/nutanix-xcp-deep-dive-part-13-ahv-design-considerations/)
- Nutanix XCP Deep-Dive – Part 14 – Hyper-V Design Considerations
- Nutanix XCP Deep-Dive – Part 15 – Data Center Facility Design Considerations
- [Nutanix XCP Deep-Dive – Part 16 – The Risks](https://vcdx133.com/2015/07/29/nutanix-xcp-deep-dive-part-16-the-risks/)
- [Nutanix XCP Deep-Dive – Part 17 – CVM Autopathing with ESXi](https://vcdx133.com/2015/07/19/nutanix-xcp-deep-dive-part-17-cvm-autopathing-with-esxi/)
- Nutanix XCP Deep-Dive – Part 18 – more to come as the series evolves (Cloud Connect to AWS and Azure, Prism Central, APIs, Metro, DR, etc.)

The complete breakdown of the Nutanix (SuperMicro OEM) platform is described in the **Hardware Administration and Reference document (need a valid support contract to access)**.  [The current Nutanix Hardware Platform page describes the most current models.](https://www.nutanix.com/products/hardware-platforms/)  [The Dell website covers their offering of the Nutanix Dell OEM models as well.](http://www.dell.com/us/business/p/dell-xc-series/pd?oc=&model_id=dell-xc-series&l=en&s=bsd)  I have taken the information from all of these sources and created a quick reference spreadsheet.  As my NPX design evolves and I get more information, I will add performance and usable capacity columns for each model.  **Updated with corrections and Power/Cooling columns.  Note: NX-8150 datasheet does not list 10GBase-T, however the Hardware Admin and Ref. document does, so it has been included.**

| | Per Block | | Per Node | | | | | |
|---|---|---|---|---|---|---|---|---|
| **General Purpose** | **Model Number** | **# Nodes** | **# CPU Cores** | **# RAM (GB)** | **SSD (400GB-1.6TB)** | **HDD (1TB-4TB)** | **GPU** | **10GbE** |
| ROBO/Dev/Test | NX-1065S | 4 (2RU) | 6-10 | 64-256 | 1 | 2 | N/A | 2 |
| | NX-1065-G4 | 4 (2RU) | 12-16 | 64-512 | 1 | 2 | N/A | 2-4 |
| EUC/Compute Intensive | NX-3060-G4 | 4 (2RU) | 16-24 | 128-512 | 2 | 4 | N/A | 2-4 |
| | NX-3175-G4 | 1 (2RU) | 20-36 | 192-768 | 2 | 2 | 1 | 2-4 |
| Data Intensive Workloads | NX-6035C | 2 (2RU) | 6 | 32 | 1 | 5 | N/A | 2 |
| | NX-6035-G4 | 2 (2RU) | 12-16 | 64-512 | 1 | 5 | N/A | 2-4 |
| EUC GPU & PCoIP Offload | NX-7110 | 1 (2RU) | 20 | 128-256 | 2 | 6 | 3 | 2 |
| Tier-1 Data Intensive | NX-8150 | 1 (2RU) | 12-24 | 128-512 | 4 | 20 | N/A | 2-4 |
| | NX-8035-G4 | 2 (2RU) | 8-28 | 128-512 | 2 | 4 | N/A | 2-4 |
| Tier-0/Tier-1 Workloads | NX-9060-G4 | 4 (2RU) | 12-24 | 128-512 | 6 | 0 | N/A | 2-4 |
| ROBO/SMB/Collab. | Dell XC430-4 | 1 (1U) | 6-28 | 32-364 | 2 | 2 | N/A | 2 |
| EUC/GPU | Dell XC630-10 | 1 (1U) | 12-32 | 64-768 | 2-4 | 4-8 | N/A | 2-4 |
| | Dell XC730-16G | 1 (2U) | 20-28 | 64-768 | 2-4 | 4-14 | 2 | 2-4 |
| Data Intensive | Dell XC730xd-12c | 1 (2U) | 6 | 32 | 2 | 8 | N/A | 2-6 |
| Private Cloud | Dell XC730xd-12 | 1 (2U) | 12-28 | 64-768 | 2-4 | 4-8 | N/A | 2-4 |
| | Dell XC6320-6 | 4 (2U) | 12-28 | 64-512 | 2-6 | 0-4 | N/A | 2 |
| Data Intensive | Dell XC730xd-24 | 1 (2U) | 12-32 | 64-768 | 2-4 | 4-20 | N/A | 2-4 |
| EUC/Compute Intensive | Lenovo HX3500 | 1 (2U) | 16-36 | 128-768 | 2 | 6 | N/A | 2 |
| Data Intensive Workloads | Lenovo HX5500 | 1 (2U) | 12-28 | 128-768 | 2 | 6 | N/A | 2 |
| High-Performance Workloads | Lenovo HX7500 | 1 (2U) | 12-36 | 128-768 | 4 | 20 | N/A | 2-4 |

**Nutanix XCP Hardware Architecture**

The Nutanix Xtreme Computing Platform has the following hardware architecture:

- A single 2 Rack Unit chassis that is referred to as a Block
- Each Block contains one to four Nutanix Nodes (depending upon model)
- Each Node Mainboard contains CPU, RAM, Network and Storage resources that are completely separate from the rest of the nodes in the Block
- The storage resources are a mix of InnoLite 64GB SATA DOM USB Flash (for Hypervisor boot and CVM ISO & config files), SSD drives and SATA drives (depending upon model)
- The SSD and SATA drives plug into the Mid-Plane from the front of the chassis for easy access and replacement
- Each Node Mainboard sled is connected to the dedicated SSD and SATA drives via a SCSI controller which plugs into the Mid-Plane
- Each Node Mainboard has 10/100MbE IPMI, 2 to 4 x 1GbE and 1 to 6 10GbE (SFP+ or 10GBase-T depending upon model) network resources
- Redundant power modules supply power to the Mid-Plane
- The Mid-Plane distributes power to the fans and Node Mainboards via the same printed circuit board that contains the SCSI controller chipset
- The performance fans are located between the Mid-Plane and Node sleds to suck cold air from the front of the Block and push heated air from the rear of the chassis, cooling each Node sled in the process

[![Nutanix_XCP_Hardware_Architecture](/wp-content/uploads/2026/12/nutanix_xcp_hardware_architecture.png)](/wp-content/uploads/2026/12/nutanix_xcp_hardware_architecture.png)

**Hardware Design Analysis of the NX-1050 (SuperMicro OEM)**

I have to say, the SuperMicro OEM design is very subtle and elegant, they had to do some creative thinking to fit that amount of hardware into such a small space.  I can just imagine the arguments within engineering as the design evolved.  Be aware that high density infrastructure has a plethora of power and cooling design issues that every vendor in this space must address.  Here are some of my observations that I would like to draw your attention to:

- Notice how the length of the block is designed to allow up to 4 nodes plus associated hardware to fit into a 2 Rack Unit space and still fits into a standard server rack?
- Notice how the ears of the block are also the Power and UID controls?
- Notice how the mid-plane is also the power distribution and cooling control plane?
- See how the mid-plane is fabricated as a single printed circuit board, but is actually 4 separate connection domains for storage (one for each node) and one power distribution plane?
- See how the redundant power supplies are stacked in the center of the block with the shortest power cables to the mid-plane?
- Notice how all of the internal cabling is neatly loomed and tied down?
- See how the SCSI controller is vertically mounted and the end of the printed circuit board plugs directly into the mid-plane.  The CVM takes control of this SCSI Controller PCIe slot via Pass-Through mode.
- Notice how the InnoLite SATA DOM 64GB Flash Drive is vertically mounted near the SCSI controller and plugged into a USB socket on the Node mainboard?
- Notice how the SSD and SATA drives plug directly into the mid-plane?
- Notice the perforation of the SSD/SATA drive bezels to allow air to be sucked into the front of the chassis, first cooling the SSD and SATA drives before continuing to the rear of the chassis.
- Notice how the mid-plane has cut-outs to allow the air to continue to the rear of the chassis.
- Notice how the side of the block has perforations for additional air to be sucked in.
- See how the fans are strategically placed to allow the optimum airflow from the front to the rear.
- Notice how the power supplies have their own fans for cooling?
- Notice the PVC wave guide to optimise the cooling of the CPUs, which are directly inline for the cleanest airflow.  See the Venturi effect (think airplane wing), so that the greatest suction and airflow will occur through the CPUs, which are the hottest part of the chassis?
- Notice how the 12 DIMM banks are equally split on either side of the CPU sockets as close as possible for lowest memory access times?

[![nutanix_1tb_sata_drive](/wp-content/uploads/2015/06/nutanix_1tb_sata_drive.jpg)](/wp-content/uploads/2015/06/nutanix_1tb_sata_drive.jpg) [![nutanix_400gb_ssd](/wp-content/uploads/2015/06/nutanix_400gb_ssd.jpg)](/wp-content/uploads/2015/06/nutanix_400gb_ssd.jpg) [![nutanix_block_front](/wp-content/uploads/2015/06/nutanix_block_front.jpg)](/wp-content/uploads/2015/06/nutanix_block_front.jpg) [![nutanix_block_midplane_node_a_drives](/wp-content/uploads/2015/06/nutanix_block_midplane_node_a_drives.jpg)](/wp-content/uploads/2015/06/nutanix_block_midplane_node_a_drives.jpg) [![nutanix_block_midplane](/wp-content/uploads/2015/06/nutanix_block_midplane.jpg)](/wp-content/uploads/2015/06/nutanix_block_midplane.jpg) [![nutanix_block_power_module](/wp-content/uploads/2015/06/nutanix_block_power_module.jpg)](/wp-content/uploads/2015/06/nutanix_block_power_module.jpg) [![nutanix_block_rear](/wp-content/uploads/2015/06/nutanix_block_rear.jpg)](/wp-content/uploads/2015/06/nutanix_block_rear.jpg) [![nutanix_block_side](/wp-content/uploads/2015/06/nutanix_block_side.jpg)](/wp-content/uploads/2015/06/nutanix_block_side.jpg) [![nutanix_node_satadom](/wp-content/uploads/2015/06/nutanix_node_satadom.jpg)](/wp-content/uploads/2015/06/nutanix_node_satadom.jpg) [![nutanix_node_sled_to_midplane_connector](/wp-content/uploads/2015/06/nutanix_node_sled_to_midplane_connector.jpg)](/wp-content/uploads/2015/06/nutanix_node_sled_to_midplane_connector.jpg) [![nutanix_node](/wp-content/uploads/2015/06/nutanix_node.jpg)](/wp-content/uploads/2015/06/nutanix_node.jpg)

**Other Resources**

- [The Nutanix Bible by Steven Poitras](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQCMhMBH9fcxR4kzNDNka1HqAV7AVVVGjSOBPJrFqzpothA)
- [NutanixIndex.com by Andre Leibovici](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQApA2dZtpbbQ4ELZcmvWWwJASGhSngEipgawX6jMH6t3Ew)
- [NPX Link-O-Rama](https://vcdx133.com/2015/03/06/nutanix-platform-link-o-rama/)
