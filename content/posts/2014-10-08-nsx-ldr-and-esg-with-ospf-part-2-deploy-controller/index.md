---
title: "NSX DLR and ESG with OSPF – Part 2 – Deploy Controller"
date: "2014-10-08T21:36:18+03:00"
lastmod: "2017-09-15T12:10:51-04:00"
slug: "nsx-ldr-and-esg-with-ospf-part-2-deploy-controller"
url: "/2014/10/08/nsx-ldr-and-esg-with-ospf-part-2-deploy-controller/"
description: "This is part 2 of the NSX Distributed Logical Router (DLR) and Edge Services Gateway (ESG) with OSPF configuration guide, describing the deployment of the NSX Controller virtual appliance."
categories:
  - "NSX"
tags:
  - "6.1.0"
  - "Controller"
  - "Deploy"
  - "NSX"
  - "NSX-v"
wp_id: 2695
showComments: true
featureimage: "feature.jpg"
---

This is part 2 of the NSX Distributed Logical Router (DLR) and Edge Services Gateway (ESG) with OSPF configuration guide, describing the deployment of the NSX Controller virtual appliance.

**Update: The term “LDR” has been corrected to “DLR”.**

This is a five part series describing the steps to deploy DLR and ESG with OSPF:

- [NSX DLR and ESG with OSPF – Part 1 – IP Pools, Host and Logical Network Prep](https://vcdx133.com/2014/10/08/nsx-ldr-and-esg-with-ospf-part-1-ip-pools-host-and-logical-network-prep/)
- [NSX DLR and ESG with OSPF – Part 2 – Deploy Controller](https://vcdx133.com/2014/10/08/nsx-ldr-and-esg-with-ospf-part-2-deploy-controller/)
- [NSX DLR and ESG with OSPF – Part 3 – Deploy Logical Switches & DLR](https://vcdx133.com/2014/10/09/nsx-dlr-and-esg-with-ospf-part-3-deploy-logical-switches-and-dlr/)
- [NSX DLR and ESG with OSPF – Part 4 – Deploy ESG](https://vcdx133.com/2014/10/10/nsx-dlr-and-esg-with-ospf-part-4-deploy-esg/)
- [NSX DLR and ESG with OSPF – Part 5 – Configure OSPF](https://vcdx133.com/2014/10/11/nsx-dlr-and-esg-with-ospf-part-5-configure-ospf/)

**Deploy the NSX Controller**

1. Login to the vSphere Web Client with an account that has NSX and vCenter Admin privileges.
2. Select “Home” and then the “Networking & Security” icon to access “NSX Home”.
3. Select “Installation”, the “Management” tab and then the green “+” object under “NSX Controller nodes”.
4. In the “Add Controller” window, select the “NSX Manager”, “Datacenter”, “Cluster/Resource Pool” and “Datastore”.  Set “Connected To:” to the vDS Management Portgroup and set the “IP Pool” to the “NSX\_Controller\_IP\_Pool” configured earlier.  Then set the “Password” and press “OK”.
5. Make sure you meet the NSX controller password complexity requirements: 12-255 characters in length, containing at least one uppercase character, one lowercase character and at least one special character.  It also cannot contain the world “admin” and any character cannot be consecutively repeated 3 or more times.  This will be true for DLR and ESG passwords also.
6. In the “NSX Controller nodes” screen, a new “controller-n” object will appear with “Status” “Deploying”.  NSX Manager is deploying and configuring the “NSX Controller” virtual appliance via vCenter.  Note that the “Recent Tasks” and “Work in Progress” windows do not display any NSX activity.
7. To view the progress of the “NSX Controller” deployment, select the “Task Console” object from the “Home” location.
8. To view the “NSX Controller” virtual appliance within vCenter, select the “VMs and Templates” tab and locate the “NSX\_Controller\_XXXXXX” virtual appliance.  You can open the console to login as “admin” once the deployment process has finished.
9. From the VM Summary tab, you can see that the NSX controller is deployed with the default VM Hardware resources of 4 vCPU, 4GB RAM and 20GB Hard Disk.  Note that vCenter will not allow you to use “Edit Settings” to reduce the resources.  I have not tried editing the “vmx” file to modify the vCPU and RAM settings yet, let me know if it works.  Also note that only a single Console session can exist concurrently and vSphere Infrastructure Navigator has no visibility of the NSX Controller.
10. From “NSX Home”, select the “Installation”, the “Management” tab and then verify that the “NSX Controller” “Status” has changed from “Deploying” to “Normal”.
11. You have completed the “NSX Controller” deployment process.  Note that in a Production environment, you would deploy two or more NSX Controllers for availability.
12. You are now ready to begin the Logical Switch and LDR deployment in [Part 3](https://vcdx133.com/2014/10/09/nsx-dlr-and-esg-with-ospf-part-3-deploy-logical-switches-and-dlr/).

[![nsx_controller_1](/wp-content/uploads/2014/10/nsx_controller_1.jpg)](/wp-content/uploads/2014/10/nsx_controller_1.jpg)  [![nsx_controller_3](/wp-content/uploads/2014/10/nsx_controller_3.jpg)](/wp-content/uploads/2014/10/nsx_controller_3.jpg)[![nsx_controller_2](/wp-content/uploads/2014/10/nsx_controller_2.jpg)](/wp-content/uploads/2014/10/nsx_controller_2.jpg) [![nsx_controller_4](/wp-content/uploads/2014/10/nsx_controller_4.jpg)](/wp-content/uploads/2014/10/nsx_controller_4.jpg) [![nsx_controller_5](/wp-content/uploads/2014/10/nsx_controller_5.jpg)](/wp-content/uploads/2014/10/nsx_controller_5.jpg) [![nsx_controller_6](/wp-content/uploads/2014/10/nsx_controller_6.jpg)](/wp-content/uploads/2014/10/nsx_controller_6.jpg) [![nsx_controller_7](/wp-content/uploads/2014/10/nsx_controller_7.jpg)](/wp-content/uploads/2014/10/nsx_controller_7.jpg) [![nsx_controller_summary](/wp-content/uploads/2014/10/nsx_controller_summary.jpg)](/wp-content/uploads/2014/10/nsx_controller_summary.jpg)

**Other Resources**

- [NSX Link-O-Rama](https://vcdx133.com/2014/10/05/nsx-link-o-rama/)
