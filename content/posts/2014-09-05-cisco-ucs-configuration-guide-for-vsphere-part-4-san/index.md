---
title: "Cisco UCS Configuration Guide for vSphere – Part 4 – SAN"
date: "2014-09-05T12:30:53+03:00"
lastmod: "2018-01-22T09:00:59-05:00"
slug: "cisco-ucs-configuration-guide-for-vsphere-part-4-san"
url: "/2014/09/05/cisco-ucs-configuration-guide-for-vsphere-part-4-san/"
description: "This is part 4 of the Cisco UCS Configuration Guide, covering the creation of Cisco UCS SAN policies."
categories:
  - "Cisco"
tags:
  - "Cisco"
  - "Cisco UCS"
  - "Config"
  - "FC"
  - "FC Uplinks"
  - "SAN"
  - "Storage Array"
  - "Storage Policies"
wp_id: 672
showComments: false
featureimage: "feature.jpg"
---

This is part 4 of the Cisco UCS Configuration Guide, covering the creation of Cisco UCS SAN policies.

Eight part series, describing how to configure a Cisco UCS from start to finish for a vSphere deployment:

- [Cisco UCS Configuration Guide – Part 1 – Overview](https://vcdx133.com/2014/06/25/cisco-ucs-configuration-guide-for-vsphere-part-1-overview/)
- [Cisco UCS Configuration Guide – Part 2 – Equipment](https://vcdx133.com/2014/06/27/cisco-ucs-configuration-guide-for-vsphere-part-2-equipment/)
- [Cisco UCS Configuration Guide – Part 3 – LAN](https://vcdx133.com/2014/07/18/cisco-ucs-configuration-guide-for-vsphere-part-3-lan/)
- [Cisco UCS Configuration Guide – Part 4 – SAN](https://vcdx133.com/2014/09/05/cisco-ucs-configuration-guide-for-vsphere-part-4-san/)
- [Cisco UCS Configuration Guide – Part 5 – Server](https://vcdx133.com/2014/09/27/cisco-ucs-configuration-guide-for-vsphere-part-5-server/)
- [Cisco UCS Configuration Guide – Part 6 – Admin](https://vcdx133.com/2014/09/29/cisco-ucs-configuration-guide-for-vsphere-part-6-admin/)
- [Cisco UCS Configuration Guide – Part 7 – Firmware Upgrade](https://vcdx133.com/2014/08/06/cisco-ucs-configuration-guide-for-vsphere-part-7-firmware-upgrade/)
- [Cisco UCS Configuration Guide – Part 8 – ESXi Driver Upgrade](https://vcdx133.com/2018/01/22/cisco-ucs-configuration-guide-part-8-esxi-driver-upgrade/)

The UCS Manager SAN configuration has five areas: SAN Cloud, Storage Cloud, Policies and Pools.  The diagram below shows the breakdown of those areas.

[![UCS SAN Overview](/wp-content/uploads/2026/12/ucs-san-overview.png)](/wp-content/uploads/2026/12/ucs-san-overview.png)

**Configure SAN Policies**

Before you begin, you will need the following:

- Three Blocks of WWN Addresses for the nodes and virtual HBAs, one for Fabric A and one for Fabric B – for this exercise the ranges 20:00:00:25:B5:71:00:00 – 20:00:00:25:B5:71:00:63, 20:00:00:25:B5:73:1A:00 – 20:00:00:25:B5:73:1A:63 and 20:00:00:25:B5:73:1B:00 – 20:00:00:25:B5:73:1B:63 will be used.
- Identify the FC Uplinks to SAN Fabrics A and B, in this example they are 1/27.
- WWPNs of your Storage Array Service Processor ports.

To configure the Cisco UCS SAN Policies, you need to:

1. Access the “SAN” tab of the UCS Manager and expand the “SAN Cloud”.  Then select VSANs and right mouse click “Create VSAN”.

[![Cisco_UCS_SAN_SAN_Cloud_VSAN_A](/wp-content/uploads/2014/09/cisco_ucs_san_san_cloud_vsan_a.jpg)](/wp-content/uploads/2014/09/cisco_ucs_san_san_cloud_vsan_a.jpg)

2. Configure two VSANs with the following settings.

| Name | FC Zoning | Fabric | VSAN ID | FCoE VLAN |
|---|---|---|---|---|
| VSAN401 | Disabled | A | 401 | 401 |
| VSAN402 | Disabled | B | 402 | 402 |

3. From “SAN Cloud”, select “Fabric A” and then “Uplink FC Interfaces”.

[![Cisco_UCS_SAN_Uplink_FC_Interface_VSAN](/wp-content/uploads/2014/09/cisco_ucs_san_uplink_fc_interface_vsan.jpg)](/wp-content/uploads/2014/09/cisco_ucs_san_uplink_fc_interface_vsan.jpg)[![Cisco_UCS_SAN_FC_Interface_VSAN](/wp-content/uploads/2014/09/cisco_ucs_san_fc_interface_vsan1.jpg)](/wp-content/uploads/2014/09/cisco_ucs_san_fc_interface_vsan1.jpg)

4. Configure the FC Uplinks with the following settings.

| Uplink FC Interface | Fabric | VSAN |
|---|---|---|
| FC Interface 1/27 | A | VSAN401 |
| FC Interface 1/27 | B | VSAN402 |

5. From the “Pools” object select “WWNN Pools”.

[![Cisco_UCS_SAN_WWNN_Pools](/wp-content/uploads/2014/09/cisco_ucs_san_wwnn_pools.jpg)](/wp-content/uploads/2014/09/cisco_ucs_san_wwnn_pools.jpg)6. Create a WWNN Pool with the following settings.

| WWNN Pool Name | From | To |
|---|---|---|
| UCS-WWNN01 | 20:00:00:25:B5:71:00:00 | 20:00:00:25:B5:71:00:63 |

7. From the “Pools” object select “WWPN Pools”.

[![Cisco_UCS_SAN_WWNN_Pools](/wp-content/uploads/2014/09/cisco_ucs_san_wwnn_pools.jpg)](/wp-content/uploads/2014/09/cisco_ucs_san_wwnn_pools.jpg)

8. Create two WWPN Pools with the following settings.

| WWPN Pool Name | From | To |
|---|---|---|
| UCS-WWNN01 | 20:00:00:25:B5:73:1A:00 | 20:00:00:25:B5:73:1A:63 |
| UCS-WWNN02 | 20:00:00:25:B5:73:1B:00 | 20:00:00:25:B5:73:1B:63 |

9. From the “Policies” object, select “vHBA Templates”.

[![Cisco_UCS_SAN_SAN_Cloud_VSAN_A](/wp-content/uploads/2014/09/cisco_ucs_san_san_cloud_vsan_a1.jpg)](/wp-content/uploads/2014/09/cisco_ucs_san_san_cloud_vsan_a1.jpg)

10. Create two vHBA templates with the following settings.

| vNIC Template Name | Fabric ID | VSAN | Template Type | Max Data Field Size | WWPN Pool | QoS Policy | Network Control Policy | Pin Group | Stats Threshold Policy |
|---|---|---|---|---|---|---|---|---|---|
| vHBA-A | A | VSAN401 | Updating Template | 2048 | UCS-WWPN01 | Fiber-Channel | ESXi | Not Set | Default |
| vHBA-B | B | VSAN402 | Updating Template | 2048 | UCS-WWPN02 | Fiber-Channel | ESXi | Not Set | Default |

11. From the “Policies” object, select “Storage Connection Policies”.

[![Cisco_UCS_SAN_Storage_Connection_Policies](/wp-content/uploads/2014/09/cisco_ucs_san_storage_connection_policies.jpg)](/wp-content/uploads/2014/09/cisco_ucs_san_storage_connection_policies.jpg)

12. Create Storage Connection Policies with the following settings.

| Storage Connection Policy FC Target Endpoints | Path | VSAN |
|---|---|---|
| WWPN of SAN Storage Array SPA port 1 | A | VSAN401 |
| WWPN of SAN Storage Array SPA port 2 | B | VSAN402 |
| WWPN of SAN Storage Array SPB port 1 | A | VSAN401 |
| WWPN of SAN Storage Array SPB port 2 | B | VSAN402 |

13.This completes the SAN Policy configuration, proceed to Part 5 to configure the Server policies.
