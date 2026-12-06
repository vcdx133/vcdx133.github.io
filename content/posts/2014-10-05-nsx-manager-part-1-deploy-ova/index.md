---
title: "NSX Manager – Part 1 – Deploy OVA"
date: "2014-10-05T12:05:07+03:00"
lastmod: "2017-09-15T12:12:35-04:00"
slug: "nsx-manager-part-1-deploy-ova"
url: "/2014/10/05/nsx-manager-part-1-deploy-ova/"
description: "This is part 1 of the NSX Manager Installation guide, describing the deployment of the NSX Manager version 6.0.4 OVA file. This is the first post of a three part series describing the steps to install and configure VMware NSX Manager: NSX Manager – Part 1 – Deploy OVA NSX Manager – Part 2 – … Contin"
categories:
  - "NSX"
tags:
  - "6.0"
  - "Install"
  - "NSX"
  - "NSX Manager"
  - "NSX-v"
  - "OVA"
wp_id: 2506
showComments: false
featureimage: "feature.jpg"
---

This is part 1 of the NSX Manager Installation guide, describing the deployment of the NSX Manager version 6.0.4 OVA file.

This is the first post of a three part series describing the steps to install and configure VMware NSX Manager:

- [NSX Manager – Part 1 – Deploy OVA](https://vcdx133.com/2014/10/05/nsx-manager-part-1-deploy-ova/)
- [NSX Manager – Part 2 – Upgrade to 6.1](https://vcdx133.com/2014/10/05/nsx-manager-part-2-upgrade-to-6-1/)
- [NSX Manager – Part 3 – Configure](https://vcdx133.com/2014/10/05/nsx-manager-part-3-configure/)

Then you can move onto this five part series describing the steps to deploy DLR and ESG with OSPF:

- [NSX DLR and ESG with OSPF – Part 1 – IP Pools, Host and Logical Network Prep](https://vcdx133.com/2014/10/08/nsx-ldr-and-esg-with-ospf-part-1-ip-pools-host-and-logical-network-prep/)
- [NSX DLR and ESG with OSPF – Part 2 – Deploy Controller](https://vcdx133.com/2014/10/08/nsx-ldr-and-esg-with-ospf-part-2-deploy-controller/)
- [NSX DLR and ESG with OSPF – Part 3 – Deploy Logical Switches & DLR](https://vcdx133.com/2014/10/09/nsx-dlr-and-esg-with-ospf-part-3-deploy-logical-switches-and-dlr/)
- [NSX DLR and ESG with OSPF – Part 4 – Deploy ESG](https://vcdx133.com/2014/10/10/nsx-dlr-and-esg-with-ospf-part-4-deploy-esg/)
- [NSX DLR and ESG with OSPF – Part 5 – Configure OSPF](https://vcdx133.com/2014/10/11/nsx-dlr-and-esg-with-ospf-part-5-configure-ospf/)

The NSX Manager installation has the following components (NSX Controllers, NSX Logical Distributed Routers, NSX Edge Services Gateways and NSX Logical Switches are deliberately excluded for simplicity):

[![NSX_Manager_Overview](/wp-content/uploads/2014/10/nsx_manager_overview.jpg)](/wp-content/uploads/2014/10/nsx_manager_overview.jpg)

**Overview of the process**

- Preparation & Planning
- Deploy the NSX Manager OVA file
- Upgrade the NSX Manager virtual appliance from 6.0.4 to 6.1.0
- Configure the NSX Manager virtual appliance to integrate with vCenter Server 5.5

**Preparation & Planning**

1. Download the Binaries for NSX Manager 6.0.4 (**“VMware-NSX-Manager-6.0.4-1752381.ova”**) and the upgrade bundle for NSX Manager 6.1.0 (**“VMware-NSX-Manager-upgrade-bundle-6.1.0-2107742.tar.gz” –** make sure you rename this file to include the **“.tar.gz”**).  These binaries are not publicly available for evaluation at this time, contact your VMware Account manager.
2. Copy the OVA and zip files to a folder that is accessible from the vSphere Web Client.
3. Source the associated licence keys for the downloaded software, which is normally provided if you register and download the evaluation versions of the software above.

**Assumptions**

- You know what you are doing and have the ability to make changes to vCenter, Active Directory, DNS, etc. (directly or indirectly).
- You have a fully functioning vSphere environment that has resources for NSX Manager.
- You are interested in the upgrade process (6.0.4 to 6.1.0), otherwise download and deploy the NSX Manager 6.1.0 OVA file.
- You are building this configuration for a lab environment and are content to use the “minimum” configuration methodology described here.

**Deploy the NSX Manager OVA file**

1. Select “Deploy OVF Template” from the vSphere Web Client.
2. In the “1a Select Source” window, select “Browse”, locate the **“VMware-NSX-Manager-6.0.4-1752381.ova”** file and press “Next”.
3. In the “1b Review Details” window, select the “Accept extra configuration options” and then press “Next”.
4. In the “1c Accept EULAs” window, press the “Accept” button and then press “Next”.
5. In the “2a Select name and folder” window, enter the name of the NSX Manager in the “Name” field and select the “Datacenter” to deploy the virtual appliance.  Then press “Next”.
6. In the “2b Select a resource” window, select the “Resource” to run the NSX Manager virtual appliance.  Then press “Next”.
7. In the “2c Select storage” window, select the “VM Storage Policy” and the “Destination Datastore” for the NSX Manager virtual appliance.  Then press “Next”.
8. In the “2d Setup networks” window, select the Network Portgroup and then press “Next”.
9. In the “2e Customise template” window, enter the “CLI Admin User” and “CLI Privilege Mode” passwords and then expand the “Network properties” object.
10. In the “2e Customise template” window, enter the “Hostname”, “Network 1 IPv4 Address”, “Network1 Netmask” and “Default IPv4 Gateway” and then expand the “DNS” object.  IPv6 settings are deliberately skipped since it is a lab environment.
11. In the “2e Customise template” window, enter the “DNS Server list”, “Domain Search list” and then expand the “Services Configuration” object.
12. In the “2e Customise template” window, enter the “NTP Server list” and then press the “Next” button.  You could “Enable SSH” for lab experimentation.
13. In the “Ready to complete” window, review the configuration, select “Power on after deployment” and then press “Finish”.
14. After the NSX Manager OVA file has deployed, vCenter Server will power it on.
15. You are now ready to begin the upgrade with [Part 2](https://vcdx133.com/2014/10/05/nsx-manager-part-2-upgrade-to-6-1/).

[![nsx_manager_ova_1](/wp-content/uploads/2014/10/nsx_manager_ova_1.jpg)](/wp-content/uploads/2014/10/nsx_manager_ova_1.jpg) [![nsx_manager_ova_2](/wp-content/uploads/2014/10/nsx_manager_ova_2.jpg)](/wp-content/uploads/2014/10/nsx_manager_ova_2.jpg) [![nsx_manager_ova_3](/wp-content/uploads/2014/10/nsx_manager_ova_3.jpg)](/wp-content/uploads/2014/10/nsx_manager_ova_3.jpg) [![nsx_manager_ova_4](/wp-content/uploads/2014/10/nsx_manager_ova_4.jpg)](/wp-content/uploads/2014/10/nsx_manager_ova_4.jpg) [![nsx_manager_ova_5](/wp-content/uploads/2014/10/nsx_manager_ova_5.jpg)](/wp-content/uploads/2014/10/nsx_manager_ova_5.jpg) [![nsx_manager_ova_6](/wp-content/uploads/2014/10/nsx_manager_ova_6.jpg)](/wp-content/uploads/2014/10/nsx_manager_ova_6.jpg) [![nsx_manager_ova_7](/wp-content/uploads/2014/10/nsx_manager_ova_7.jpg)](/wp-content/uploads/2014/10/nsx_manager_ova_7.jpg) [![nsx_manager_ova_8](/wp-content/uploads/2014/10/nsx_manager_ova_8.jpg)](/wp-content/uploads/2014/10/nsx_manager_ova_8.jpg) [![nsx_manager_ova_9](/wp-content/uploads/2014/10/nsx_manager_ova_9.jpg)](/wp-content/uploads/2014/10/nsx_manager_ova_9.jpg) [![nsx_manager_ova_10](/wp-content/uploads/2014/10/nsx_manager_ova_10.jpg)](/wp-content/uploads/2014/10/nsx_manager_ova_10.jpg) [![nsx_manager_ova_11](/wp-content/uploads/2014/10/nsx_manager_ova_11.jpg)](/wp-content/uploads/2014/10/nsx_manager_ova_11.jpg) [![nsx_manager_ova_12](/wp-content/uploads/2014/10/nsx_manager_ova_12.jpg)](/wp-content/uploads/2014/10/nsx_manager_ova_12.jpg)

**Other Resources**

- [NSX Link-O-Rama](https://vcdx133.com/2014/10/05/nsx-link-o-rama/)
