---
title: "Cisco UCS Configuration Guide for vSphere – Part 1 – Overview"
date: "2014-06-25T00:00:53+03:00"
lastmod: "2018-01-22T09:01:57-05:00"
slug: "cisco-ucs-configuration-guide-for-vsphere-part-1-overview"
url: "/2014/06/25/cisco-ucs-configuration-guide-for-vsphere-part-1-overview/"
description: "You have been given the task of bringing a brand new Cisco UCS online. However, you are used to traditional server infrastructure (eg. HP, IBM, Fujitsu). If you are asking yourself, “What is policy-based computing? How do I configure this thing?” Then this series of posts is for you."
categories:
  - "Cisco"
tags:
  - "Cisco"
  - "Config"
  - "ESXi"
  - "LAN"
  - "Nexus"
  - "SAN"
  - "Server"
  - "UCS"
  - "vPC"
  - "vSphere"
wp_id: 379
showComments: false
featureimage: "feature.jpg"
---

You have been given the task of bringing a brand new Cisco UCS online.  However, you are used to traditional server infrastructure (eg. HP, IBM, Fujitsu). If you are asking yourself, **“What is policy-based computing? How do I configure this thing?”** Then this series of posts is for you.

This is an eight part series, describing how to configure a Cisco UCS from start to finish for a vSphere deployment:

- [Cisco UCS Configuration Guide – Part 1 – Overview](https://vcdx133.com/2014/06/25/cisco-ucs-configuration-guide-for-vsphere-part-1-overview/)
- [Cisco UCS Configuration Guide – Part 2 – Equipment](https://vcdx133.com/2014/06/27/cisco-ucs-configuration-guide-for-vsphere-part-2-equipment/)
- [Cisco UCS Configuration Guide – Part 3 – LAN](https://vcdx133.com/2014/07/18/cisco-ucs-configuration-guide-for-vsphere-part-3-lan/)
- [Cisco UCS Configuration Guide – Part 4 – SAN](https://vcdx133.com/2014/09/05/cisco-ucs-configuration-guide-for-vsphere-part-4-san/)
- [Cisco UCS Configuration Guide – Part 5 – Server](https://vcdx133.com/2014/09/27/cisco-ucs-configuration-guide-for-vsphere-part-5-server/)
- [Cisco UCS Configuration Guide – Part 6 – Admin](https://vcdx133.com/2014/09/29/cisco-ucs-configuration-guide-for-vsphere-part-6-admin/)
- [Cisco UCS Configuration Guide – Part 7 – Firmware Upgrade](https://vcdx133.com/2014/08/06/cisco-ucs-configuration-guide-for-vsphere-part-7-firmware-upgrade/)
- [Cisco UCS Configuration Guide – Part 8 – ESXi Driver Upgrade](https://vcdx133.com/2018/01/22/cisco-ucs-configuration-guide-part-8-esxi-driver-upgrade/)

The configuration Use-case:

- Cisco UCS Version 2.2(1d)
- Redundant Cisco UCS Fabric Interconnects (6296UP or 6248UP)
- Single Cisco UCS Chassis with two 8 Port FEX IO Modules
- Four 10GE uplinks per FEX IO Module
- Two Cisco UCS Half Blade Servers (2 sockets) with  a single VIC each
- Boot from SAN for ESXi (vSphere 5.1)
- Integrate UCS Manager with Active Directory for User Management and NTP
- UCS Manager configured with Cisco Call-Home feature (SmartNet)
- Basic QoS policy with Cisco Nexus Switch
- vPC Uplinks from UCS to Cisco Nexus Switch
- FC Uplinks from UCS to SAN Fabrics

The Cisco UCS equipment comprises of two redundant Fabric Interconnects (with UCS Manager and NX-OS firmware), Blade Chassis (with Fans and Power Supplies), Blades (with VIC Adapter) and FEX IO Modules.  The UCS also supports Rack mounted FEX (Nexus 2K) and C-series rack-mounted servers (not present in this Use-case).  The Cisco VIC is carved into virtual NICs and virtual HBAs.

This diagram provides an overview of how the Cisco UCS is connected internally and externally to the LAN and SAN networks.

[![UCS_Physical_Overview](/wp-content/uploads/2026/12/ucs_physical_overview1.png)](/wp-content/uploads/2026/12/ucs_physical_overview1.png)

If you normally work with traditional servers, then you will have to adjust to the “policy-based” configuration of compute resources.  The first step is to build a Service Template, which is a collection of software defined policies.  This is the hardest part, once you have the template, you can reuse it as many times as you like.

The second step is to create a Service Profile from the Service Template and then associate the Service Profile with the actual Server hardware.  The “association” of the Service Profile and the Server hardware is the equivalent of the fully configured “traditional” server.  If the hardware fails, you then associate the Service Profile with the new Server hardware without any change to the Service Profile policy.

The UCS Manager has six fundamental silos: Equipment, Server, LAN, SAN, VM and Admin.  This diagram shows the relationship of how these silos are used.

[![UCS_Manager_Overview](/wp-content/uploads/2026/12/ucs_manager_overview.png)](/wp-content/uploads/2026/12/ucs_manager_overview.png)

This is a summary of the tasks that need to be completed to bring a Cisco UCS online with SAN storage, which will be covered in detail during the series:

1. Connect Laptop to Fabric Interconnect-A with Cisco Console cable and assign IP addresses
2. Connect Laptop to Fabric Interconnect-B with Cisco Console cable and join cluster of Fabric Interconnect-A
3. Connect to Cisco UCS Manager with Java-enabled Browser (connect to Cluster IP address)
4. Configure server ports (from Fabric Interconnects to Chassis FEX IO Modules)
5. Acknowledge Chassis, Note: Fabric Interconnects, Chassis and Servers should now be visible
6. Update UCS Manager to latest version (3 packages required – A-type, B-type and C-type)
7. Configure Uplink ports (from Fabric Interconnects to Nexus)
8. Configure FC ports (from Fabric Interconnects to SAN Switches)
9. Create Pools (5 types) – UUID, IP, WWPN, WWNN and MAC
10. Create VLANs in LAN tab
11. Create VSANs and Assign VSANs to FC ports (SAN cloud, not Storage cloud)
12. Create Service Profile Template – vNICs, vHBAs, Local Disk Policy, Firmware Policy, BIOS Policy, Boot Policy
13. Create Service Profiles from Service Profile Template
14. Assign Service Profiles to Cisco UCS blades
15. Power On each UCS blade and mount ISO image to install ESXi
16. NOTE: Internal fabric will not become active until the FC and Ethernet Uplinks are active
17. NOTE: If multiple UCS Managers are available, deploy UCS Central virtual appliance to manage multiple domains from a single interface

**Assumptions**

- Core Switch cabling and configuration is completed with virtual port-channel
- SAN Fabric cabling and configuration is completed
- SAN Storage cabling and configuration is completed
- VM-FEX is not required (out of scope of this Use-case)

**Requirements**

- Have a range of IP addresses for Fabric Interconnect & Blade Management
- Have a range of WWPN and WWNN addresses for vHBAs
- Have a range of MAC addresses for vNICs
- Sufficient Fabric Interconnect Port Licences for the required Fabric Interconnect ports (FC, 10GE, FEX, Server)

**Other Resources**

- [Cisco UCS Homepage](http://www.cisco.com/c/en/us/products/servers-unified-computing/index.html?referring_site=bodynav)
- [Data Center Dan has written a series “7 Reasons Why the UCS Rocks”](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQCsYrKGOXAATrrh-fiKdYwxAUGefsdHvQf4zcVOfL0wicU)
- [Brad Hedlund has a lot of Cisco UCS design information](https://bradhedlund.com/2009/07/05/cisco-ucs-vmware-vswitch-design-cisco-10ge-virtual-adapter/)
- [My post on End-to-End Network QoS for vSphere 5.1 with Cisco UCS and Nexus](/2014/05/02/end-to-end-network-qos-for-vsphere-5-1-with-cisco-ucs-and-nexus/)
