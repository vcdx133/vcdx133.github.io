---
title: "NSX Manager – Part 2 – Upgrade to 6.1"
date: "2014-10-05T12:10:41+03:00"
lastmod: "2017-09-15T12:12:27-04:00"
slug: "nsx-manager-part-2-upgrade-to-6-1"
url: "/2014/10/05/nsx-manager-part-2-upgrade-to-6-1/"
description: "This is part 2 of the NSX Manager Installation guide, describing the upgrade of NSX Manager from version 6.0.4 to 6.1.0."
categories:
  - "NSX"
tags:
  - "6.0.4"
  - "6.1.0"
  - "NSX Manager"
  - "NSX-v"
  - "Upgrade"
wp_id: 2508
showComments: false
featureimage: "feature.jpg"
---

This is part 2 of the NSX Manager Installation guide, describing the upgrade of NSX Manager from version 6.0.4 to 6.1.0.

This is the second post of a three part series describing the steps to install and configure VMware NSX Manager:

- [NSX Manager – Part 1 – Deploy OVA](https://vcdx133.com/2014/10/05/nsx-manager-part-1-deploy-ova/)
- [NSX Manager – Part 2 – Upgrade to 6.1](https://vcdx133.com/2014/10/05/nsx-manager-part-2-upgrade-to-6-1/)
- [NSX Manager – Part 3 – Configure](https://vcdx133.com/2014/10/05/nsx-manager-part-3-configure/)

Then you can move onto this five part series describing the steps to deploy DLR and ESG with OSPF:

- [NSX DLR and ESG with OSPF – Part 1 – IP Pools, Host and Logical Network Prep](https://vcdx133.com/2014/10/08/nsx-ldr-and-esg-with-ospf-part-1-ip-pools-host-and-logical-network-prep/)
- [NSX DLR and ESG with OSPF – Part 2 – Deploy Controller](https://vcdx133.com/2014/10/08/nsx-ldr-and-esg-with-ospf-part-2-deploy-controller/)
- [NSX DLR and ESG with OSPF – Part 3 – Deploy Logical Switches & DLR](https://vcdx133.com/2014/10/09/nsx-dlr-and-esg-with-ospf-part-3-deploy-logical-switches-and-dlr/)
- [NSX DLR and ESG with OSPF – Part 4 – Deploy ESG](https://vcdx133.com/2014/10/10/nsx-dlr-and-esg-with-ospf-part-4-deploy-esg/)
- [NSX DLR and ESG with OSPF – Part 5 – Configure OSPF](https://vcdx133.com/2014/10/11/nsx-dlr-and-esg-with-ospf-part-5-configure-ospf/)

**Upgrade the NSX Manager Virtual Appliance from 6.0.4 to 6.1.0**

1. Access the NSX Manager Web Interface with the URL: https://&lt;NSX Manager DNS or IP Address/
2. Login as “admin” and the password configured in Part 1.
3. In the “NSX Manager Virtual Appliance Management” window, select the “Upgrade” icon.
4. In the “Upgrade NSX Management Service” window, verify that the “Current Software Version” is “6.0.4 Build 1752381” and then press the “Upgrade” button.
5. In the “Upgrade” window, press “Choose File”, browse to **“VMware-NSX-Manager-upgrade-bundle-6.1.0-2107742.tar.gz”** (make sure the file was renamed with **“.tar.gz”**) and then press the “Continue” button.
6. The “Upgrade” window will now display the message “Upload Status: Please wait…” and a graphic will start to cycle.  This process takes about 5 minutes.
7. Once the NSX upgrade bundle has been uploaded, the “Upgrade” window then display the message “Steps to Upgrade from 6.0.4 to 6.1.0”.  Select “Yes” or “No” for “Do you want to enable SSH?” and then press the “Upgrade” button.
8. The “Upgrade” window will then display the “Overall Upgrade Status” as “Running”.  Wait for it to complete.  NSX Manager will then reboot and you can access the NSX Manager Web Interface again.
9. Access the NSX Manager Web Interface with the URL: https://&lt;NSX Manager DNS or IP Address/
10. Login as “admin” and the password configured in Part 1.
11. In the “NSX Manager Virtual Appliance Management” window, select the “View Summary” icon.  Note the “Version: 6.1.0 Build 2107742” message in the top right hand corner of the screen.
12. In the “Summary” window, verify the “Version” is “6.1.0 Build 2107742”, the “Common components” (vPostgress & RabbitMQ) are running and the “NSX Management Service” is running.
13. You are now ready to begin the configuration and integration with vCenter in [Part 3](https://vcdx133.com/2014/10/05/nsx-manager-part-3-configure/).

[![nsx_manager_ova_13](/wp-content/uploads/2014/10/nsx_manager_ova_13.jpg)](/wp-content/uploads/2014/10/nsx_manager_ova_13.jpg)[![nsx_manager_ova_14](/wp-content/uploads/2014/10/nsx_manager_ova_14.jpg)](/wp-content/uploads/2014/10/nsx_manager_ova_14.jpg)[![nsx_manager_upgrade_3](/wp-content/uploads/2014/10/nsx_manager_upgrade_3.jpg)](/wp-content/uploads/2014/10/nsx_manager_upgrade_3.jpg) [![nsx_manager_upgrade_4](/wp-content/uploads/2014/10/nsx_manager_upgrade_4.jpg)](/wp-content/uploads/2014/10/nsx_manager_upgrade_4.jpg) [![nsx_manager_upgrade_5](/wp-content/uploads/2014/10/nsx_manager_upgrade_5.jpg)](/wp-content/uploads/2014/10/nsx_manager_upgrade_5.jpg) [![nsx_manager_upgrade_6](/wp-content/uploads/2014/10/nsx_manager_upgrade_6.jpg)](/wp-content/uploads/2014/10/nsx_manager_upgrade_6.jpg) [![nsx_manager_upgrade_7](/wp-content/uploads/2014/10/nsx_manager_upgrade_7.jpg)](/wp-content/uploads/2014/10/nsx_manager_upgrade_7.jpg) [![nsx_manager_upgrade_8](/wp-content/uploads/2014/10/nsx_manager_upgrade_8.jpg)](/wp-content/uploads/2014/10/nsx_manager_upgrade_8.jpg) [![nsx_manager_upgrade_9](/wp-content/uploads/2014/10/nsx_manager_upgrade_9.jpg)](/wp-content/uploads/2014/10/nsx_manager_upgrade_9.jpg) [![nsx_manager_upgrade_10](/wp-content/uploads/2014/10/nsx_manager_upgrade_10.jpg)](/wp-content/uploads/2014/10/nsx_manager_upgrade_10.jpg)

**Other Resources**

- [NSX Link-O-Rama](https://vcdx133.com/2014/10/05/nsx-link-o-rama/)
