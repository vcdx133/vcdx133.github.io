---
title: "NSX DLR and ESG with OSPF – Part 3 – Deploy Logical Switches and DLR"
date: "2014-10-09T22:49:25+03:00"
lastmod: "2017-09-15T12:10:42-04:00"
slug: "nsx-dlr-and-esg-with-ospf-part-3-deploy-logical-switches-and-dlr"
url: "/2014/10/09/nsx-dlr-and-esg-with-ospf-part-3-deploy-logical-switches-and-dlr/"
description: "This is part 3 of the NSX Distributed Logical Router (DLR) and Edge Services Gateway (ESG) with OSPF configuration guide, describing the deployment of the Logical Switches and Distributed Logical Router (DLR)."
categories:
  - "NSX"
tags:
  - "Deploy"
  - "Distributed Logical Router"
  - "DLR"
  - "Logical Switch"
  - "NSX"
  - "NSX-v"
wp_id: 2742
showComments: false
featureimage: "feature.jpg"
---

This is part 3 of the NSX Distributed Logical Router (DLR) and Edge Services Gateway (ESG) with OSPF configuration guide, describing the deployment of the Logical Switches and Distributed Logical Router (DLR).

This is a five part series describing the steps to deploy DLR and ESG with OSPF:

- [NSX DLR and ESG with OSPF – Part 1 – IP Pools, Host and Logical Network Prep](https://vcdx133.com/2014/10/08/nsx-ldr-and-esg-with-ospf-part-1-ip-pools-host-and-logical-network-prep/)
- [NSX DLR and ESG with OSPF – Part 2 – Deploy Controller](https://vcdx133.com/2014/10/08/nsx-ldr-and-esg-with-ospf-part-2-deploy-controller/)
- [NSX DLR and ESG with OSPF – Part 3 – Deploy Logical Switches & DLR](https://vcdx133.com/2014/10/09/nsx-dlr-and-esg-with-ospf-part-3-deploy-logical-switches-and-dlr/)
- [NSX DLR and ESG with OSPF – Part 4 – Deploy ESG](https://vcdx133.com/2014/10/10/nsx-dlr-and-esg-with-ospf-part-4-deploy-esg/)
- [NSX DLR and ESG with OSPF – Part 5 – Configure OSPF](https://vcdx133.com/2014/10/11/nsx-dlr-and-esg-with-ospf-part-5-configure-ospf/)

**What are we trying to do in this section?**

- Configure a Distributed Logical Router (DLR) that will allow Virtual Machines within different networks access to each other and the outside world via the Edge Services Gateway (ESG).
- Configure four Logical Switches that will be used by the VMs, DLR and ESG.
- The DLR will have two “Internal” interfaces, that is used by the Virtual Machine vNICs.
- The DLR will have a single “Uplink” interface, that is connected to the “Internal” interface of the ESG.
- All OSPF routing configuration will be covered in part 5.

A diagram to clarify things:

[![nsx_dlr_overview](/wp-content/uploads/2014/10/nsx_dlr_overview.jpg)](/wp-content/uploads/2014/10/nsx_dlr_overview.jpg)

**Deploy the Logical Switches**

1. Login to the vSphere Web Client with an account that has NSX and vCenter Admin privileges.
2. Select “Home” and then the “Networking & Security” icon to access “NSX Home”.
3. Select “Logical Switches”, the correct “NSX Manager” IP Address and select the green “+” button.
4. In the “New Logical Switch” window, enter the “Name”, “Description”, select the “Transport Zone”, “Replication Mode” as “Unicast” and tick the “Enable IP Discovery” and “Enable MAC Learning” options.  Then press the “OK” button.
5. Repeat this again, so that four Logical Switches appear in the list.  Two will be used as “Internal” interfaces for the VMs (to DLR), the third will be the “Uplink” for the DLR to the Edge Services Gateway and the fourth will be the Management interface for the LDR.
6. If you access the “Network” tab from the “Home” screen and view the “Portgroups” of the “Virtual Distributed Switch”, you will notice the additional portgroups that were created by NSX Manager for each Logical Switch.

Note: some of the configuration information in these screenshots does not match the diagram above.  The screenshots are provided for context.

[![nsx_logical_switches_1](/wp-content/uploads/2014/10/nsx_logical_switches_1.jpg)](/wp-content/uploads/2014/10/nsx_logical_switches_1.jpg) [![nsx_logical_switches_2](/wp-content/uploads/2014/10/nsx_logical_switches_2.jpg)](/wp-content/uploads/2014/10/nsx_logical_switches_2.jpg) [![nsx_logical_switches_3](/wp-content/uploads/2014/10/nsx_logical_switches_3.jpg)](/wp-content/uploads/2014/10/nsx_logical_switches_3.jpg) [![nsx_logical_switches_4](/wp-content/uploads/2014/10/nsx_logical_switches_4.jpg)](/wp-content/uploads/2014/10/nsx_logical_switches_4.jpg)[![nsx_dlr_18](/wp-content/uploads/2014/10/nsx_dlr_18.jpg)](/wp-content/uploads/2014/10/nsx_dlr_18.jpg)

**Deploy the Distributed Logical Router (DLR)**

1. Login to the vSphere Web Client with an account that has NSX and vCenter Admin privileges.
2. Select “Home” and then the “Networking & Security” icon to access “NSX Home”.
3. Select “NSX Edges”, the correct “NSX Manager” IP Address and select the green “+” button.
4. In the “New NSX Edge” window, select the “Install Type” as “Logical (Distributed) Router” and enter the “Name”, “Hostname”, “Description” and “Tenant”.  Then press the “Next” button.
5. In the “2 Settings” screen, enter the CLI “admin” Credentials and press “Next”.
6. In the “3 Configure deployment” screen, select the “Datacenter” and press the green “+” button under “NSX Edge Appliances”.
7. In the “Add NSX Edge Appliance” window, select the “Cluster/Resource Pool” and the “Datastore” for the DLR.  Then press “OK”.
8. In the “3 Configure deployment” screen, verify that the “NSX Edge Appliance” is listed and press the “Next” button.
9. In the “4 Configure Interfaces” screen, select the “Management Interface Configuration” as the third Logical Switch created earlier and press the green “+” sign.
10. In the “Add Subnet” window, enter an IP Address from the Logical Switch, enter the “Subnet prefix length” (most likely Class C – “24”) and press “OK”.
11. In the “4 Configure Interfaces” screen,  press the green “+” sign under “Configure interfaces for this NSX Edge”.
12. In the “Add Interface” window, enter the “Name”, select the “Type” as “Internal” for VMs and “Uplink” for ESG and press the “Select” button in “Connected To” to assign the “Logical Switch”.
13. In the “Connect NSX Edge to a Network” window, select the “Logical Switch” object and select the “Logical Switch” that will be used for Virtual Machine connectivity.
14. In the “Add Interface” window, then press the green “+” button under “Configure subnets” to assign an IP Address to the interface.
15. In the “Add Subnet” window, pres the green “+” button and enter the Primary IP Address for the interface and set the “Subnet prefix length”.  Then press “OK”.
16. In the “Add Interface” window, leave the “MTU” at “1500” and press the “OK” button.
17. In the “4 Configure Interfaces” screen,  add the second interface as an “Uplink”.  This will connect to the ESG.  Then press “Next”.
18. In the “5 Default gateway settings” screen, deselect “Configure Default Gateway” and press “Next”.  We will be relying upon the default route to be published via OSPF from the ESG.
19. In the “6 Ready to complete” screen, press the “Finish” button.
20. In the “NSX Edges” window, wait for the “Logical Router” “Status” to change from “Busy” to “Deployed”.
21. To view the progress of the “Logical Router” deployment, select the “Task Console” object from the “Home” location.
22. To view the “Logical Router” virtual appliance within vCenter, select the “VMs and Templates” tab and locate the “&lt;LDR-Name&gt;-0” virtual appliance.  You can open the console to login as “admin” once the deployment process has finished.
23. From the VM Summary tab, you can see that the LDR is deployed with the default VM Hardware resources of 1 vCPU, 512MB RAM and 500MB Hard Disk.  Also note that only a single Console session can exist concurrently and vSphere Infrastructure Navigator has no visibility of the LDR.
24. You have completed the “Logical Router” deployment process.
25. You are now ready to begin the ESG deployment in [Part 4](https://vcdx133.com/2014/10/10/nsx-dlr-and-esg-with-ospf-part-4-deploy-esg/).

Note: some of the configuration information in these screenshots does not match the diagram above.  The screenshots are provided for context.

[![nsx_dlr_1](/wp-content/uploads/2014/10/nsx_dlr_1.jpg)](/wp-content/uploads/2014/10/nsx_dlr_1.jpg) [![nsx_dlr_2](/wp-content/uploads/2014/10/nsx_dlr_2.jpg)](/wp-content/uploads/2014/10/nsx_dlr_2.jpg) [![nsx_dlr_3](/wp-content/uploads/2014/10/nsx_dlr_3.jpg)](/wp-content/uploads/2014/10/nsx_dlr_3.jpg) [![nsx_dlr_4](/wp-content/uploads/2014/10/nsx_dlr_4.jpg)](/wp-content/uploads/2014/10/nsx_dlr_4.jpg) [![nsx_dlr_5](/wp-content/uploads/2014/10/nsx_dlr_5.jpg)](/wp-content/uploads/2014/10/nsx_dlr_5.jpg) [![nsx_dlr_6](/wp-content/uploads/2014/10/nsx_dlr_6.jpg)](/wp-content/uploads/2014/10/nsx_dlr_6.jpg) [![nsx_dlr_7](/wp-content/uploads/2014/10/nsx_dlr_7.jpg)](/wp-content/uploads/2014/10/nsx_dlr_7.jpg)[![nsx_dlr_9](/wp-content/uploads/2014/10/nsx_dlr_9.jpg)](/wp-content/uploads/2014/10/nsx_dlr_9.jpg) [![nsx_dlr_8](/wp-content/uploads/2014/10/nsx_dlr_8.jpg)](/wp-content/uploads/2014/10/nsx_dlr_8.jpg)  [![nsx_dlr_11](/wp-content/uploads/2014/10/nsx_dlr_11.jpg)](/wp-content/uploads/2014/10/nsx_dlr_11.jpg)[![nsx_dlr_10](/wp-content/uploads/2014/10/nsx_dlr_10.jpg)](/wp-content/uploads/2014/10/nsx_dlr_10.jpg)  [![nsx_dlr_12](/wp-content/uploads/2014/10/nsx_dlr_12.jpg)](/wp-content/uploads/2014/10/nsx_dlr_12.jpg) [![nsx_dlr_13](/wp-content/uploads/2014/10/nsx_dlr_13.jpg)](/wp-content/uploads/2014/10/nsx_dlr_13.jpg) [![nsx_dlr_14](/wp-content/uploads/2014/10/nsx_dlr_14.jpg)](/wp-content/uploads/2014/10/nsx_dlr_14.jpg) [![nsx_dlr_15](/wp-content/uploads/2014/10/nsx_dlr_15.jpg)](/wp-content/uploads/2014/10/nsx_dlr_15.jpg) [![nsx_dlr_16](/wp-content/uploads/2014/10/nsx_dlr_16.jpg)](/wp-content/uploads/2014/10/nsx_dlr_16.jpg) [![nsx_dlr_17](/wp-content/uploads/2014/10/nsx_dlr_17.jpg)](/wp-content/uploads/2014/10/nsx_dlr_17.jpg)  [![nsx_dlr_19](/wp-content/uploads/2014/10/nsx_dlr_19.jpg)](/wp-content/uploads/2014/10/nsx_dlr_19.jpg)

**Other Resources**

- [NSX Link-O-Rama](https://vcdx133.com/2014/10/05/nsx-link-o-rama/)
