---
title: "NSX DLR and ESG with OSPF – Part 5 – Configure OSPF"
date: "2014-10-11T16:25:14+03:00"
lastmod: "2017-09-15T12:10:23-04:00"
slug: "nsx-dlr-and-esg-with-ospf-part-5-configure-ospf"
url: "/2014/10/11/nsx-dlr-and-esg-with-ospf-part-5-configure-ospf/"
description: "This is part 5 of the NSX Distributed Logical Router (DLR) and Edge Services Gateway (ESG) with OSPF configuration guide, describing the configuration of OSPF and DLR DHCP Relay to an external DHCP Server."
categories:
  - "NSX"
tags:
  - "DHCP Relay"
  - "DHCP Server"
  - "Distributed Logical Router"
  - "DLR"
  - "Edge Services Gateway"
  - "ESG"
  - "Logical Switch"
  - "NSX"
  - "NSX-v"
  - "OSPF"
wp_id: 2841
showComments: false
featureimage: "feature.jpg"
---

This is part 5 of the NSX Distributed Logical Router (DLR) and Edge Services Gateway (ESG) with OSPF configuration guide, describing the configuration of OSPF and DLR DHCP Relay to an external DHCP Server.

This is a five part series describing the steps to deploy DLR and ESG with OSPF:

- [NSX DLR and ESG with OSPF – Part 1 – IP Pools, Host and Logical Network Prep](https://vcdx133.com/2014/10/08/nsx-ldr-and-esg-with-ospf-part-1-ip-pools-host-and-logical-network-prep/)
- [NSX DLR and ESG with OSPF – Part 2 – Deploy Controller](https://vcdx133.com/2014/10/08/nsx-ldr-and-esg-with-ospf-part-2-deploy-controller/)
- [NSX DLR and ESG with OSPF – Part 3 – Deploy Logical Switches & DLR](https://vcdx133.com/2014/10/09/nsx-dlr-and-esg-with-ospf-part-3-deploy-logical-switches-and-dlr/)
- [NSX DLR and ESG with OSPF – Part 4 – Deploy ESG](https://vcdx133.com/2014/10/10/nsx-dlr-and-esg-with-ospf-part-4-deploy-esg/)
- [NSX DLR and ESG with OSPF – Part 5 – Configure OSPF](https://vcdx133.com/2014/10/11/nsx-dlr-and-esg-with-ospf-part-5-configure-ospf/)

**What are we trying to do in this section?**

- Configure OSPF Area 0 on the DLR and ESG
- Allow the ESG to publish the Default Route via OSPF
- Configure the DLR as a DHCP Relay for all “Internal” DLR Interfaces
- Configure a Static Route on the External Router for the NSX networks.
- Test DHCP Relay, East-West traffic via the DLR and North-South traffic via the ESG.

A diagram to clarify things:

[![ospf_dhcp_relay_overview](/wp-content/uploads/2014/10/ospf_dhcp_relay_overview.jpg)](/wp-content/uploads/2014/10/ospf_dhcp_relay_overview.jpg)

**Configure OSPF on the Distributed Logical Router (DLR)**

1. Login to the vSphere Web Client with an account that has NSX and vCenter Admin privileges.
2. Select “Home” and then the “Networking & Security” icon to access “NSX Home”.
3. Select “NSX Edges”, the correct “NSX Manager” IP Address and then double click the “Logical Router” object deployed in Part 3.
4. In the “Logical Router” Management window, select the “Manage” object, the “Settings” tab and then the “Interfaces” object.
5. In the “Interfaces” window, verify that a single “Uplink” and two “Internal” interfaces exist.
6. Select the “Firewall” tab and press the red “Disable” button.  The firewall is now disabled.
7. Select the “Routing” tab and press the “Global Configuration” object.  The press the “Dynamic Routing Configuration” “Edit” button.
8. In the “Edit Dynamic Routing Configuration” window, set the “Router ID” by selecting the configured interface from the drop-down list and then press “OK”.
9. In the “Global Configuration” screen, press the “Publish Changes” button.
10. Select the “OSPF” object and select the “Not-So-Stubby-Area” (Type NSSA) “Area ID” “51” under “Area Definitions” and press the red “X” to delete it.
11. In the “OSPF” screen, press the green “+” sign under “Area Definitions” to add “Area ID” 0.
12. In the “New Area Definition” window, enter “Area ID” “0”, “Type” “Normal”, “Authentication” “None” and then press the “OK” button.
13. In the “OSPF” screen, press the green “+” sign under “Area to Interface Mapping” to add the “Uplink” interface to OSPF “Area ID” 0.
14. In the “New Area to Interface Mapping” window, select the “Uplink” interface from the drop-down menu for “Interface”,  Area “0” from the drop-down menu for “Area” and then press the “OK” button.
15. In the “OSPF” screen, press the “OSPF Configuration” “Edit” button.
16. In the “OSPF Configuration” window, tick “Enable OSPF”, enter a free IP Address for the “Protocol Address”, the “Uplink” interface IP Address as the “Forwarding Address” and then press the “OK” button.
17. In the “OSPF” screen, press the “Publish Changes” button.

[![nsx_dlr_config_1](/wp-content/uploads/2014/10/nsx_dlr_config_1.jpg)](/wp-content/uploads/2014/10/nsx_dlr_config_1.jpg) [![nsx_dlr_config_2](/wp-content/uploads/2014/10/nsx_dlr_config_2.jpg)](/wp-content/uploads/2014/10/nsx_dlr_config_2.jpg) [![nsx_dlr_config_3](/wp-content/uploads/2014/10/nsx_dlr_config_3.jpg)](/wp-content/uploads/2014/10/nsx_dlr_config_3.jpg) [![nsx_dlr_config_4](/wp-content/uploads/2014/10/nsx_dlr_config_4.jpg)](/wp-content/uploads/2014/10/nsx_dlr_config_4.jpg) [![nsx_dlr_config_5](/wp-content/uploads/2014/10/nsx_dlr_config_5.jpg)](/wp-content/uploads/2014/10/nsx_dlr_config_5.jpg)[![nsx_dlr_config_10](/wp-content/uploads/2014/10/nsx_dlr_config_10.jpg)](/wp-content/uploads/2014/10/nsx_dlr_config_10.jpg) [![nsx_dlr_config_6](/wp-content/uploads/2014/10/nsx_dlr_config_6.jpg)](/wp-content/uploads/2014/10/nsx_dlr_config_6.jpg) [![nsx_dlr_config_7](/wp-content/uploads/2014/10/nsx_dlr_config_7.jpg)](/wp-content/uploads/2014/10/nsx_dlr_config_7.jpg) [![nsx_dlr_config_8](/wp-content/uploads/2014/10/nsx_dlr_config_8.jpg)](/wp-content/uploads/2014/10/nsx_dlr_config_8.jpg) [![nsx_dlr_config_9](/wp-content/uploads/2014/10/nsx_dlr_config_9.jpg)](/wp-content/uploads/2014/10/nsx_dlr_config_9.jpg)

**Configure OSPF on the Edge Services Gateway (ESG)**

1. Login to the vSphere Web Client with an account that has NSX and vCenter Admin privileges.
2. Select “Home” and then the “Networking & Security” icon to access “NSX Home”.
3. Select “NSX Edges”, the correct “NSX Manager” IP Address and then double click the “NSX Edge” object deployed in Part 4.
4. In the “NSX Edge” Management window, select the “Manage” object, the “Settings” tab and then the “Interfaces” object.
5. In the “Interfaces” window, verify that a single “Uplink” and a single “Internal” interface exists.
6. Select the “Firewall” tab and press the red “Disable” button.  The firewall is now disabled.
7. Select the “Routing” tab and press the “Global Configuration” object.  The press the “Dynamic Routing Configuration” “Edit” button.
8. In the “Edit Dynamic Routing Configuration” window, set the “Router ID” by selecting the configured interface from the drop-down list and then press “OK”.
9. In the “Global Configuration” window, verify that the “Default Gateway” configured in Part 4 is present.
10. In the “Global Configuration” screen, press the “Publish Changes” button.
11. Select the “OSPF” object and select the “Not-So-Stubby-Area” (Type NSSA) “Area ID” “51” under “Area Definitions” and press the red “X” to delete it.
12. In the “OSPF” screen, press the green “+” sign under “Area Definitions” to add “Area ID” 0.
13. In the “New Area Definition” window, enter “Area ID” “0”, “Type” “Normal”, “Authentication” “None” and then press the “OK” button.
14. In the “OSPF” screen, press the green “+” sign under “Area to Interface Mapping” to add the “Uplink” interface to OSPF “Area ID” 0.
15. In the “New Area to Interface Mapping” window, select the “Internal” interface from the drop-down menu for “Interface”,  Area “0” from the drop-down menu for “Area” and then press the “OK” button.
16. In the “OSPF” screen, press the “OSPF Configuration” “Edit” button.
17. In the “OSPF Configuration” window, tick “Enable OSPF”, tick “Enable Default Originate” and then press the “OK” button.
18. In the “OSPF” screen, press the “Publish Changes” button.

[![nsx_esg_config_1](/wp-content/uploads/2014/10/nsx_esg_config_1.jpg)](/wp-content/uploads/2014/10/nsx_esg_config_1.jpg) [![nsx_esg_config_2](/wp-content/uploads/2014/10/nsx_esg_config_2.jpg)](/wp-content/uploads/2014/10/nsx_esg_config_2.jpg) [![nsx_esg_config_3](/wp-content/uploads/2014/10/nsx_esg_config_3.jpg)](/wp-content/uploads/2014/10/nsx_esg_config_3.jpg) [![nsx_esg_config_4](/wp-content/uploads/2014/10/nsx_esg_config_4.jpg)](/wp-content/uploads/2014/10/nsx_esg_config_4.jpg) [![nsx_esg_config_5](/wp-content/uploads/2014/10/nsx_esg_config_5.jpg)](/wp-content/uploads/2014/10/nsx_esg_config_5.jpg) [![nsx_esg_config_6](/wp-content/uploads/2014/10/nsx_esg_config_6.jpg)](/wp-content/uploads/2014/10/nsx_esg_config_6.jpg) [![nsx_esg_config_7](/wp-content/uploads/2014/10/nsx_esg_config_7.jpg)](/wp-content/uploads/2014/10/nsx_esg_config_7.jpg) [![nsx_esg_config_8](/wp-content/uploads/2014/10/nsx_esg_config_8.jpg)](/wp-content/uploads/2014/10/nsx_esg_config_8.jpg) [![nsx_esg_config_9](/wp-content/uploads/2014/10/nsx_esg_config_9.jpg)](/wp-content/uploads/2014/10/nsx_esg_config_9.jpg) [![nsx_esg_config_10](/wp-content/uploads/2014/10/nsx_esg_config_10.jpg)](/wp-content/uploads/2014/10/nsx_esg_config_10.jpg) [![nsx_esg_config_11](/wp-content/uploads/2014/10/nsx_esg_config_11.jpg)](/wp-content/uploads/2014/10/nsx_esg_config_11.jpg)

**Configure a Static Route on the External Router**

The external router or firewall that is terminating the external network requires a “Static” route for the “10.x.x.x/255.0.0.0” networks created within NSX.  This is required for return traffic from the external router/firewall to make its way back into the NSX eco-system.  The instructions below describe adding a static route to the Huawei LTE 4G Router.

1. Login to the Huawei LTE 4G Router management interface with URL: http://&lt;Gateway IP Address&gt; and the default credentials “admin/admin”.
2. Select the “LAN” tab and then the “Static Routing” object.
3. Then press the “Add” button.
4. In the “Add Static Route” window, enter the “Destination IP Address” (eg. “10.0.0.0”), the “Subnet Mask” (eg. “255.0.0.0”), the “Router IP Address” (this is the IP Address from the ESG Uplink Interface) and then press the “Submit” button.
5. Verify that the “Static Route” is listed.

[![4G_Router_Static_Route_1](/wp-content/uploads/2014/10/4g_router_static_route_1.jpg)](/wp-content/uploads/2014/10/4g_router_static_route_1.jpg) [![4G_Router_Static_Route_2](/wp-content/uploads/2014/10/4g_router_static_route_2.jpg)](/wp-content/uploads/2014/10/4g_router_static_route_2.jpg)

**Verify OSPF is running End-to-End**

1. Login to the vSphere Web Client with an account that has NSX and vCenter Admin privileges.
2. Select “Home” and then the “VMs and Templates” icon to open the console to the “Distributed Logical Router” created in Part 3.
3. Login to the DLR as “admin” with the password specified in Part 3.
4. Enter the command **“show ip ospf neighbor”** and press “Enter”.  Verify that the “Neighbor” “State” is “Full/BDR”.
5. Enter the command **“show ip route”** and press “Enter”.  Verify that the default route **“0.0.0.0”** is listed with **“O” (OSPF derived)** and **“E2” (OSPF External Type 2)**.
6. Before you run the next command, open a Console session via the C# client to the DLR virtual appliance.  [This is because the ping exit **“Control-C”** sequence is not recognised from the Web Client.](https://vcdx133.com/2014/10/07/nsx-console-ping-forever/)
7. Enter the command **“ping &lt;external network Gateway IP Address&gt;”** and verify that ICMP responses are received.  Press **“Control-C”** to exit ping.
8. Enter the command **“ping &lt;Google IP Address&gt;”** and verify that ICMP responses are received.  Press **“Control-C”** to exit ping.  You can find the Google IP Address with the command “nslookup google.com” from “Terminal” (OS X) or “CMD”/”PowerShell” (Windows 7).
9. If ping responses are not received for this test, then test ping from the External Network Router/Firewall (eg. ping 10.0.0.1 – LDR Internal Interface Gateway IP)

[![dlr_check_ospf_1](/wp-content/uploads/2014/10/dlr_check_ospf_1.jpg)](/wp-content/uploads/2014/10/dlr_check_ospf_1.jpg) [![dlr_check_ospf_2](/wp-content/uploads/2014/10/dlr_check_ospf_2.jpg)](/wp-content/uploads/2014/10/dlr_check_ospf_2.jpg) [![dlr_check_ospf_3](/wp-content/uploads/2014/10/dlr_check_ospf_3.jpg)](/wp-content/uploads/2014/10/dlr_check_ospf_3.jpg) [![dlr_check_ospf_4](/wp-content/uploads/2014/10/dlr_check_ospf_4.jpg)](/wp-content/uploads/2014/10/dlr_check_ospf_4.jpg)[![4G_Router_Ping_Test_1](/wp-content/uploads/2014/10/4g_router_ping_test_1.jpg)](/wp-content/uploads/2014/10/4g_router_ping_test_1.jpg)

**Configure DHCP Server on the Edge Services Gateway (ESG)**

This will only work for an “Internal” interface that is directly connected to ESG virtual appliance.  You cannot configure a DHCP Pool on an ESG and then use the DHCP Relay function from the DLR to get an IP address from the ESG.

**Configure DHCP Relay on the Distributed Logical Router (DLR)**

1. Login to the vSphere Web Client with an account that has NSX and vCenter Admin privileges.
2. Select “Home” and then the “Networking & Security” icon to access “NSX Home”.
3. Select “NSX Edges”, the correct “NSX Manager” IP Address and then double click the “Logical Router” object deployed in Part 3.
4. In the “Logical Router” Management window, select the “Manage” object, the “Settings” tab and then the “DHCP Relay” object.
5. In the “DHCP Relay” screen, select the “DHCP Relay Global Configuration” “Edit” button.
6. In the “Modify DHCP Relay Global Configuration” window, enter the IP Address of the external DHCP server in the “IP Addresses” field and press “OK”.
7. In the “DHCP Relay” screen, select the green “+” button under “DHCP Relay Agents”.
8. In the “Add DHCP Relay Agent” window, select the “Internal” interface of the DLR from the “vNIC” drop-down list, select the matching “Gateway IP address” from the drop-down list and then press “OK”.
9. Do this for each “Internal” interface of the DLR.

[![nsx_dlr_dhcp_relay_1](/wp-content/uploads/2014/10/nsx_dlr_dhcp_relay_1.jpg)](/wp-content/uploads/2014/10/nsx_dlr_dhcp_relay_1.jpg) [![nsx_dlr_dhcp_relay_2](/wp-content/uploads/2014/10/nsx_dlr_dhcp_relay_2.jpg)](/wp-content/uploads/2014/10/nsx_dlr_dhcp_relay_2.jpg) [![nsx_dlr_dhcp_relay_3](/wp-content/uploads/2014/10/nsx_dlr_dhcp_relay_3.jpg)](/wp-content/uploads/2014/10/nsx_dlr_dhcp_relay_3.jpg)

**Power-On Two VMs and test DHCP Relay, E/W & N/S Traffic**

1. Assign the vNIC portgroups of the two test VMs to the separate Logical Switches that were defined for the DLR “Internal” interfaces.
2. Power-on both VMs and open the consoles for both.
3. Access the external DHCP server and verify that “Address Leases” exist for the two Virtual Machines.
4. Verify that IP addresses have been assigned to each VM via DHCP.
5. Ping each VM from the other and verify ICMP responses.
6. Ping “google.com” from each and verify ICMP responses.
7. From the Web browser of each VM, connect to the URL <http://www.vmware.com>
8. Traceroute the other Virtual Machine’s IP address using the **“traceroute”** command and verify two hops are recorded (and vice-versa).  Proving that the DLR is routing from VM to VM.
9. Configuration and Testing complete!

[![two_vms_1](/wp-content/uploads/2014/10/two_vms_1.jpg)](/wp-content/uploads/2014/10/two_vms_1.jpg) [![two_vms_2](/wp-content/uploads/2014/10/two_vms_2.jpg)](/wp-content/uploads/2014/10/two_vms_2.jpg) [![two_vms_3](/wp-content/uploads/2014/10/two_vms_3.jpg)](/wp-content/uploads/2014/10/two_vms_3.jpg) [![two_vms_4](/wp-content/uploads/2014/10/two_vms_4.jpg)](/wp-content/uploads/2014/10/two_vms_4.jpg) [![two_vms_5](/wp-content/uploads/2014/10/two_vms_5.jpg)](/wp-content/uploads/2014/10/two_vms_5.jpg) [![two_vms_6](/wp-content/uploads/2014/10/two_vms_6.jpg)](/wp-content/uploads/2014/10/two_vms_6.jpg)

**Other Resources**

- [NSX Link-O-Rama](https://vcdx133.com/2014/10/05/nsx-link-o-rama/)
