---
title: "NSX Manager – Part 3 – Configure"
date: "2014-10-05T12:15:05+03:00"
lastmod: "2017-09-15T12:12:19-04:00"
slug: "nsx-manager-part-3-configure"
url: "/2014/10/05/nsx-manager-part-3-configure/"
description: "This is part 3 of the NSX Manager Installation guide, describing the initial configuration of NSX Manager version 6.1.0 with vCenter Server 5.5."
categories:
  - "NSX"
tags:
  - "Add NSX User"
  - "Enterprise Administrator"
  - "NSX Manager"
  - "NSX-v"
  - "vCenter Server 5.5"
  - "vSphere Web Client"
wp_id: 2510
showComments: false
featureimage: "feature.jpg"
---

This is part 3 of the NSX Manager Installation guide, describing the initial configuration of NSX Manager version 6.1.0 with vCenter Server 5.5.

This is the third post of a three part series describing the steps to install and configure VMware NSX Manager:

- [NSX Manager – Part 1 – Deploy OVA](https://vcdx133.com/2014/10/05/nsx-manager-part-1-deploy-ova/)
- [NSX Manager – Part 2 – Upgrade to 6.1](https://vcdx133.com/2014/10/05/nsx-manager-part-2-upgrade-to-6-1/)
- [NSX Manager – Part 3 – Configure](https://vcdx133.com/2014/10/05/nsx-manager-part-3-configure/)

Then you can move onto this five part series describing the steps to deploy DLR and ESG with OSPF:

- [NSX DLR and ESG with OSPF – Part 1 – IP Pools, Host and Logical Network Prep](https://vcdx133.com/2014/10/08/nsx-ldr-and-esg-with-ospf-part-1-ip-pools-host-and-logical-network-prep/)
- [NSX DLR and ESG with OSPF – Part 2 – Deploy Controller](https://vcdx133.com/2014/10/08/nsx-ldr-and-esg-with-ospf-part-2-deploy-controller/)
- [NSX DLR and ESG with OSPF – Part 3 – Deploy Logical Switches & DLR](https://vcdx133.com/2014/10/09/nsx-dlr-and-esg-with-ospf-part-3-deploy-logical-switches-and-dlr/)
- [NSX DLR and ESG with OSPF – Part 4 – Deploy ESG](https://vcdx133.com/2014/10/10/nsx-dlr-and-esg-with-ospf-part-4-deploy-esg/)
- [NSX DLR and ESG with OSPF – Part 5 – Configure OSPF](https://vcdx133.com/2014/10/11/nsx-dlr-and-esg-with-ospf-part-5-configure-ospf/)

**Configure the NSX Manager Virtual Appliance to Integrate with vCenter Server 5.5**

1. Access the NSX Manager Web Interface with the URL: https://&lt;NSX Manager DNS or IP Address/
2. Login as “admin” and the password configured in Part 1.
3. In the “NSX Manager Virtual Appliance Management” window, select the “Manage Appliance Settings” icon.
4. In the “Manage” window, select the “General” object and press the “Syslog Server” “Edit” button.
5. In the “Syslog Server” window, enter the “Syslog Server” IP Address, “Port” number, select the “Protocol” from the drop-down list and then press “OK”.
6. In the “Manage” window, select the “Network” object and press the “DNS Servers” “Edit” button.  **It appears that the DNS settings are lost when you upgrade from 6.0.4 to 6.1.0**.
7. In the “DNS Servers” window, enter the “IPv4 Primary Server” IP Address, “Search Domains” and then press “OK”.
8. If you want to add your own SSL certificates, select the “SSL Certificates” object in the “Manage” window.
9. If you want to configure a regular backup schedule via FTP, select the “Backups & Restore” object in the “Manage” window.
10. In the “Manage” window, select the “NSX Management Service” object and press the “Lookup Service” “Edit” button.
11. In the “Lookup Service” window, enter the “Lookup Service IP”, “Lookup Service Port”, “SSO Administrator” credentials and press “OK”.
12. Press the “Yes” button when the “Trust Certificate?” message appears.
13. In the “Manage” window, select the “NSX Management Service” object and press the “vCenter Server” “Edit” button.
14. In the “vCenter Server” window, enter the “vCenter Server”,  “vCenter User” credentials and press “OK”.
15. Press the “Yes” button when the “Trust Certificate?” message appears.
16. In the “Manage” window, select the “NSX Management Service” object and verify that the “Lookup Service” and “vCenter Server” have “Status” “Connected”.
17. Logout of the NSX Manager Virtual Appliance.  Wait for 5 minutes while the “Networking & Security” objects are installed to the vSphere Web Client.  You will have to logout of the vSphere WebClient if you have an active session.
18. Login to the vSphere Web Client with the “vCenter User” credentials specified in step 14.
19. Select “Home”, the “Licencing” icon and then the “Solutions” tab and “Assign Licence Key” to the “NSX for vSphere” solution object if you have a perpetual licence.  Otherwise you will use the 60-day evaluation licence.
20. Select “Home” and then the “Networking & Security” icon to access “NSX Home”.
21. Select the “NSX Manager”, the “Manage” tab and the “Users” object.
22. Press the green “+” button to add another user (aside from the user specified in step 14).
23. In the “Assign Role” window, either “Specify a vCenter User” or “Specify a vCenter group” and press “Next”.
24. In the “Select Roles” window, select “Enterprise Administrator” and press the “Finish” button.
25. You can now login as this user and have full control of “NSX Home”.
26. You are now ready to start deploying the components of NSX (NSX Controllers, NSX Logical Distributed Routers, NSX Edge Services Gateways, NSX Logical Switches, etc.)

[![nsx_manager_upgrade_8](/wp-content/uploads/2014/10/nsx_manager_upgrade_8.jpg)](/wp-content/uploads/2014/10/nsx_manager_upgrade_8.jpg)[![nsx_manager_upgrade_9](/wp-content/uploads/2014/10/nsx_manager_upgrade_9.jpg)](/wp-content/uploads/2014/10/nsx_manager_upgrade_9.jpg)[![nsx_manager_config_2](/wp-content/uploads/2014/10/nsx_manager_config_2.jpg)](/wp-content/uploads/2014/10/nsx_manager_config_2.jpg) [![nsx_manager_config_3](/wp-content/uploads/2014/10/nsx_manager_config_3.jpg)](/wp-content/uploads/2014/10/nsx_manager_config_3.jpg) [![nsx_manager_config_4](/wp-content/uploads/2014/10/nsx_manager_config_4.jpg)](/wp-content/uploads/2014/10/nsx_manager_config_4.jpg) [![nsx_manager_config_5](/wp-content/uploads/2014/10/nsx_manager_config_5.jpg)](/wp-content/uploads/2014/10/nsx_manager_config_5.jpg) [![nsx_manager_config_6](/wp-content/uploads/2014/10/nsx_manager_config_6.jpg)](/wp-content/uploads/2014/10/nsx_manager_config_6.jpg) [![nsx_manager_config_7](/wp-content/uploads/2014/10/nsx_manager_config_7.jpg)](/wp-content/uploads/2014/10/nsx_manager_config_7.jpg) [![nsx_manager_config_8](/wp-content/uploads/2014/10/nsx_manager_config_8.jpg)](/wp-content/uploads/2014/10/nsx_manager_config_8.jpg) [![nsx_manager_config_9](/wp-content/uploads/2014/10/nsx_manager_config_9.jpg)](/wp-content/uploads/2014/10/nsx_manager_config_9.jpg) [![nsx_manager_config_10](/wp-content/uploads/2014/10/nsx_manager_config_10.jpg)](/wp-content/uploads/2014/10/nsx_manager_config_10.jpg) [![nsx_manager_config_11](/wp-content/uploads/2014/10/nsx_manager_config_11.jpg)](/wp-content/uploads/2014/10/nsx_manager_config_11.jpg) [![nsx_manager_config_12](/wp-content/uploads/2014/10/nsx_manager_config_12.jpg)](/wp-content/uploads/2014/10/nsx_manager_config_12.jpg) [![nsx_manager_config_13](/wp-content/uploads/2014/10/nsx_manager_config_13.jpg)](/wp-content/uploads/2014/10/nsx_manager_config_13.jpg) [![nsx_manager_config_14](/wp-content/uploads/2014/10/nsx_manager_config_14.jpg)](/wp-content/uploads/2014/10/nsx_manager_config_14.jpg) [![nsx_manager_config_15](/wp-content/uploads/2014/10/nsx_manager_config_15.jpg)](/wp-content/uploads/2014/10/nsx_manager_config_15.jpg) [![nsx_manager_config_16](/wp-content/uploads/2014/10/nsx_manager_config_16.jpg)](/wp-content/uploads/2014/10/nsx_manager_config_16.jpg)[![nsx_manager_add_user_1](/wp-content/uploads/2014/10/nsx_manager_add_user_1.jpg)](/wp-content/uploads/2014/10/nsx_manager_add_user_1.jpg) [![nsx_manager_add_user_2](/wp-content/uploads/2014/10/nsx_manager_add_user_2.jpg)](/wp-content/uploads/2014/10/nsx_manager_add_user_2.jpg)

**Other Resources**

- [NSX Link-O-Rama](https://vcdx133.com/2014/10/05/nsx-link-o-rama/)
