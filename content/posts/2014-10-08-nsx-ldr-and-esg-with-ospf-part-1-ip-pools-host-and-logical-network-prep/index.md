---
title: "NSX DLR and ESG with OSPF – Part 1 – IP Pools, Host and Logical Network Prep"
date: "2014-10-08T21:36:05+03:00"
lastmod: "2017-09-15T12:11:01-04:00"
slug: "nsx-ldr-and-esg-with-ospf-part-1-ip-pools-host-and-logical-network-prep"
url: "/2014/10/08/nsx-ldr-and-esg-with-ospf-part-1-ip-pools-host-and-logical-network-prep/"
description: "This is a series of posts describing the setup of VMware NSX with the Distributed Logical Router (DLR) connected to an Edge Services Gateway (ESG) configured with OSPF. The DLR has two VMs connected and the ESG has a connection to the Internet. You can build this in the HOL or your home lab."
categories:
  - "NSX"
tags:
  - "6.1.0"
  - "DLR"
  - "ESG"
  - "Host Preparation"
  - "IP Pools"
  - "LDR"
  - "Logical Network Preparation"
  - "NSX"
  - "NSX-v"
  - "OSPF"
  - "Segment ID"
  - "Segment ID pool"
  - "Transport Zone"
wp_id: 2668
showComments: false
featureimage: "feature.jpg"
---

This is a series of posts describing the setup of VMware NSX with the Distributed Logical Router (DLR) connected to an Edge Services Gateway (ESG) configured with OSPF.  The DLR has two VMs connected and the ESG has a connection to the Internet.  You can build this in the HOL or your home lab.

**Update: The term “LDR” has been corrected to “DLR”.**

This is a five part series describing the steps to deploy DLR and ESG with OSPF:

- [NSX DLR and ESG with OSPF – Part 1 – IP Pools, Host and Logical Network Prep](https://vcdx133.com/2014/10/08/nsx-ldr-and-esg-with-ospf-part-1-ip-pools-host-and-logical-network-prep/)
- [NSX DLR and ESG with OSPF – Part 2 – Deploy Controller](https://vcdx133.com/2014/10/08/nsx-ldr-and-esg-with-ospf-part-2-deploy-controller/)
- [NSX DLR and ESG with OSPF – Part 3 – Deploy Logical Switches & DLR](https://vcdx133.com/2014/10/09/nsx-dlr-and-esg-with-ospf-part-3-deploy-logical-switches-and-dlr/)
- [NSX DLR and ESG with OSPF – Part 4 – Deploy ESG](https://vcdx133.com/2014/10/10/nsx-dlr-and-esg-with-ospf-part-4-deploy-esg/)
- [NSX DLR and ESG with OSPF – Part 5 – Configure OSPF](https://vcdx133.com/2014/10/11/nsx-dlr-and-esg-with-ospf-part-5-configure-ospf/)

**Overview**

This configuration is the most simple that you can have, whilst having all of the components of NSX deployed.  The idea is to see dynamic routing with logical switches in action for the first time.

[![NSX_DLR_ESG_OSPF_Overview](/wp-content/uploads/2014/10/nsx_dlr_esg_ospf_overview2.jpg)](/wp-content/uploads/2014/10/nsx_dlr_esg_ospf_overview2.jpg)

This configuration uses the following NSX features:

- Unicast Logical Switches with Unicast Transport Zones
- IP Pools to assign VXLAN Networking and Controller IP Addresses
- Dynamic Routing (OSPF with Area 0 – easiest config) to connect the VM infrastructure to each other and to the outside world
- Distributed Logical Router for connecting two Virtual Machines for East-West traffic
- DLR DHCP Relay for VMs to an external DHCP server
- Edge Services Gateway to connect the LDR to the outside world

NSX features **not used** (will be explored in later posts – otherwise visit the [NSX Link-O-Rama](https://vcdx133.com/2014/10/05/nsx-link-o-rama/) for content from other sources):

- ESG DHCP Services
- Micro-Segmentation
- Bridged Network
- Multicast & Hybrid Transport Zones/Logical Switches
- BGP, IS-IS Dynamic Routing with ECMP option
- Edge Services Gateway features (LB, NAT, Firewall, IPSec, SSL VPN)
- Distributed Firewall, Spoof Guard, Service Definitions, Service Composer, Data Security, Flow Monitoring

[The physical lab I am running on is described here.](https://vcdx133.com/2014/05/23/baby-dragon-triplets-vsan-home-lab/)

**Prerequisites**

1. You know what you are doing and have the ability to make changes to vCenter, Active Directory, DNS, etc. (directly or indirectly).
2. You have a fully functioning vSphere environment with NSX Manager (as per the [NSX Manager – 3 Part series](https://vcdx133.com/2014/10/05/nsx-manager-part-1-deploy-ova/)).
3. You are building this configuration for a lab environment and are content to use the “minimum” configuration methodology described here.
4. Have an External DHCP server that can be use to test DLR DHCP Relay.

**Configure IP Pools**

IP Pools are required to build the NSX Controller and VXLAN Networking (part of Host Preparation).

1. Login to the vSphere Web Client with an account that has NSX and vCenter Admin privileges.
2. Select “Home” and then the “Networking & Security” icon to access “NSX Home”.
3. Select “NSX Managers”, the “Manage”, the “Grouping Objects” icon, “IP Pools” and then the green “+” object.
4. In the “Add IP Pool” windows, add the “Name”, “Gateway” IP Address, “Prefix Length”, “Primary DNS”, “DNS Suffix” and “Static IP Pool”.  Then press “OK”.

[![nsx_ip_pools_1](/wp-content/uploads/2014/10/nsx_ip_pools_1.jpg)](/wp-content/uploads/2014/10/nsx_ip_pools_1.jpg) [![nsx_ip_pools_2](/wp-content/uploads/2014/10/nsx_ip_pools_2.jpg)](/wp-content/uploads/2014/10/nsx_ip_pools_2.jpg)

**Host Preparation**

1. Login to the vSphere Web Client with an account that has NSX and vCenter Admin privileges.
2. Select “Home” and then the “Networking & Security” icon to access “NSX Home”.
3. Select “Installation”, the “Host Preparation” tab and the correct “NSX Manager” IP Address.
4. In the “Installation Status” column for the “Cluster”, press the “Install” button and wait for the “Installation Status” to be “Ready” with a green tick.
5. In the “Firewall” column for the “Cluster”, press the “Disabled” link and select “Enable” from the popup menu.  Wait for the “Firewall” state to be “Enabled” for the entire “Cluster”.
6. In the “VXLAN” column for the “Cluster” and press the “Configure” link.
7. In the “Configure VXLAN networking” window, set the “Switch”, “VLAN”, “MTU”, “VMKNic IP Addressing” with “IP Pool” and the “VMKNic Teaming Policy” as “Fail Over”.  The “VTEP” value remains as “1”.  Press the “OK” button.
8. In the “VXLAN” column, wait for the “Busy” message to change to “Enabled”.
9. The “Host Preparation” tab, should list the “Cluster” with “Installation Status” “6.1.0 Uninstall”, “Firewall” “Enabled” and “VXLAN” “Enabled”.

[![nsx_host_prep_1](/wp-content/uploads/2014/10/nsx_host_prep_1.jpg)](/wp-content/uploads/2014/10/nsx_host_prep_1.jpg) [![nsx_host_prep_2](/wp-content/uploads/2014/10/nsx_host_prep_2.jpg)](/wp-content/uploads/2014/10/nsx_host_prep_2.jpg) [![nsx_host_prep_3](/wp-content/uploads/2014/10/nsx_host_prep_3.jpg)](/wp-content/uploads/2014/10/nsx_host_prep_3.jpg) [![nsx_host_prep_4](/wp-content/uploads/2014/10/nsx_host_prep_4.jpg)](/wp-content/uploads/2014/10/nsx_host_prep_4.jpg) [![nsx_host_prep_5](/wp-content/uploads/2014/10/nsx_host_prep_5.jpg)](/wp-content/uploads/2014/10/nsx_host_prep_5.jpg) [![nsx_host_prep_6](/wp-content/uploads/2014/10/nsx_host_prep_6.jpg)](/wp-content/uploads/2014/10/nsx_host_prep_6.jpg)

**Logical Network Preparation**

1. Login to the vSphere Web Client with an account that has NSX and vCenter Admin privileges.
2. Select “Home” and then the “Networking & Security” icon to access “NSX Home”.
3. Select “Installation”, the “Logical Network Preparation” tab and the correct “NSX Manager” IP Address.
4. Select “VXLAN Transport” and verify that the “Configuration Status” is “Unconfigure” for the “Cluster” and “Ready” for each “Host”.  This was configured in the previous section.
5. Select “Segment ID” and press the “Edit” button.
6. In the “Segment ID pool” window, enter the “Segment ID pool” of “5000-5500” and press “OK”.  Multicast is not required because ESXi 5.5 is being used.
7. In the “Segment ID” window, the “Segment ID pool” should be listed.
8. Select “Transport Zones” and press the green “+” sign.
9. In the “New Transport Zone” window, enter the “Name”, “Description”, “Replication Mode” as “Unicast”, select the “Cluster” and then press “OK”.
10. In the “Transport Zones” window, the “Transport Zone” should be listed.
11. You are now ready to begin the NSX Controller deployment in [Part 2](https://vcdx133.com/2014/10/08/nsx-ldr-and-esg-with-ospf-part-2-deploy-controller/).

[![nsx_logical_network_prep_1](/wp-content/uploads/2014/10/nsx_logical_network_prep_1.jpg)](/wp-content/uploads/2014/10/nsx_logical_network_prep_1.jpg) [![nsx_logical_network_prep_2](/wp-content/uploads/2014/10/nsx_logical_network_prep_2.jpg)](/wp-content/uploads/2014/10/nsx_logical_network_prep_2.jpg) [![nsx_logical_network_prep_3](/wp-content/uploads/2014/10/nsx_logical_network_prep_3.jpg)](/wp-content/uploads/2014/10/nsx_logical_network_prep_3.jpg) [![nsx_logical_network_prep_4](/wp-content/uploads/2014/10/nsx_logical_network_prep_4.jpg)](/wp-content/uploads/2014/10/nsx_logical_network_prep_4.jpg) [![nsx_logical_network_prep_5](/wp-content/uploads/2014/10/nsx_logical_network_prep_5.jpg)](/wp-content/uploads/2014/10/nsx_logical_network_prep_5.jpg) [![nsx_logical_network_prep_6](/wp-content/uploads/2014/10/nsx_logical_network_prep_6.jpg)](/wp-content/uploads/2014/10/nsx_logical_network_prep_6.jpg) [![nsx_logical_network_prep_7](/wp-content/uploads/2014/10/nsx_logical_network_prep_7.jpg)](/wp-content/uploads/2014/10/nsx_logical_network_prep_7.jpg)

**Other Resources**

- [NSX Link-O-Rama](https://vcdx133.com/2014/10/05/nsx-link-o-rama/)
