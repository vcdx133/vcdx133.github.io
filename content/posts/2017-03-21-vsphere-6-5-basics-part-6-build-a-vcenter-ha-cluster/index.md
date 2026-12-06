---
title: "vSphere 6.5 Basics – Part 6 – Build a vCenter HA Cluster"
date: "2017-03-21T08:56:56-04:00"
lastmod: "2017-09-07T08:22:37-04:00"
slug: "vsphere-6-5-basics-part-6-build-a-vcenter-ha-cluster"
url: "/2017/03/21/vsphere-6-5-basics-part-6-build-a-vcenter-ha-cluster/"
description: "This is part 6 of the vSphere 6.5 Basics, detailing the setup of vCenter HA using the Basic method. If you have used vCenter Server Heartbeat (based upon Neverfail), then you will certainly appreciate the simplicity of this feature."
categories:
  - "VMware"
tags:
  - "vCenter HA"
  - "vSphere 6.5"
wp_id: 6722
showComments: false
featureimage: "feature.jpg"
---

This is part 6 of the vSphere 6.5 Basics, detailing the setup of vCenter HA using the Basic method. If you have used vCenter Server Heartbeat (based upon Neverfail), then you will certainly appreciate the simplicity of this feature.

This is a 6 part series, describing the installation basics of vSphere 6.5:

1. [vSphere 6.5 Basics – Part 1 – ESXi Install](https://vcdx133.com/2017/03/06/vsphere-6-5-basics-part-1-esxi-install/)
2. [vSphere 6.5 Basics – Part 2 – vCenter Server Appliance Install](https://vcdx133.com/2017/03/20/vsphere-6-5-basics-part-2-vcenter-server-appliance-install/)
3. [vSphere 6.5 Basics – Part 3 – vCenter Server Install with Windows Server 2016 (with vSphere Update Manager option)](https://vcdx133.com/2017/04/03/vsphere-6-5-basics-part-3-vcenter-server-install-with-windows-server-2016-with-vum-option/)
4. [vSphere 6.5 Basics – Part 4 – Migrate vCenter Server 6.0 on Windows to vCSA 6.5](https://vcdx133.com/2017/04/18/vsphere-6-5-basics-part-4-migrate-vcenter-server-6-0-on-windows-to-vcsa-6-5/)
5. [vSphere 6.5 Basics – Part 5 – Upgrade vCSA 6.0 to vCSA 6.5](https://vcdx133.com/2017/04/17/vsphere-6-5-basics-part-5-upgrade-vcsa-6-0-to-vcsa-6-5/)
6. [vSphere 6.5 Basics – Part 6 – Build a vCenter HA cluster](https://vcdx133.com/2017/03/21/vsphere-6-5-basics-part-6-build-a-vcenter-ha-cluster/)

[This post has been constructed using the vCenter Server 6.5.0a (Build 4944578) release.](https://web.archive.org/web/20170225050737/http://pubs.vmware.com/Release_Notes/en/vsphere/65/vsphere-vcenter-server-650a-release-notes.html)

The simplest setup (Basic method) of vCenter HA is with an embedded PSC and a self-managed vCSA (ie. appears as an inventory object within the vSphere Web Client).

An external PSC architecture requires a load-balancer in front of the multi-PSC instances. If the vCSA instance is not self-managed, then the Advanced method must be used to setup vCenter HA (outside the scope of this post).

[![](/wp-content/uploads/2017/03/vcenterha-20.jpeg)](/wp-content/uploads/2017/03/vcenterha-20.jpeg)

**Prerequisites**

- You have vCSA with an embedded PSC deployed to an ESXi host and the vCSA instance appears in the vSphere Web Client (self-managed). This allows the Basic method to be used.
- You have an ESXi host that has enough resources to host the vCenter Server Appliance passive node and witness node.
- Dedicated vCenter HA Portgroup has been created (“vCenter HA” portgroup used here) and a dedicated IP Subnet for vCenter HA has been allocated (172.16.0.0/24 used here).

**Create vCenter HA Network**

1. Access the vSphere Web Client and add a second vNIC to the vCenter Server Appliance by editing the VM Hardware Settings. Select the vCenter HA Portgroup and select Connect. Then press “OK”.
2. Reboot the vCSA instance.
3. Access the vCSA Appliance Management console (https://&lt;IP Address&gt;:5480/) and login with the “root” credentials.
4. From the Navigator, select “Networking” and then the “Manage” object. Press “Edit” and expand the “nic1” object.
5. Select “Use the following IPv4 settings:”, enter an IPv4 address from the vCenter HA address space and the IPv4 address Prefix (Class C subnet of 255.255.255.0 has a prefix of 24 bits). The IPv4 Gateway is optional. Then press “OK”.
6. The “nic0” and “nic1” interfaces should be listed as “Up” and “static”.

[![](/wp-content/uploads/2017/03/vcenterha-5.jpeg)](/wp-content/uploads/2017/03/vcenterha-5.jpeg) [![](/wp-content/uploads/2017/03/vcenterha-7.jpeg)](/wp-content/uploads/2017/03/vcenterha-7.jpeg) [![](/wp-content/uploads/2017/03/vcenterha-8.jpeg)](/wp-content/uploads/2017/03/vcenterha-8.jpeg) [![](/wp-content/uploads/2017/03/vcenterha-9.jpeg)](/wp-content/uploads/2017/03/vcenterha-9.jpeg) [![](/wp-content/uploads/2017/03/vcenterha-10.jpeg)](/wp-content/uploads/2017/03/vcenterha-10.jpeg) [![](/wp-content/uploads/2017/03/vcenterha-11.jpeg)](/wp-content/uploads/2017/03/vcenterha-11.jpeg)

**Enable vCenter SSH**

1. Access the vCSA Appliance Management console (https://&lt;IP Address&gt;:5480/) and login with the “root” credentials.
2. From the Navigator, select “Access” and check that “SSH Login” is “Enabled”.
3. If not, select “Edit”, tick the “Enable SSH Login” option and then press “OK”.

[![](/wp-content/uploads/2017/03/vcenterha-12.jpeg)](/wp-content/uploads/2017/03/vcenterha-12.jpeg)[![](/wp-content/uploads/2017/03/vcenterha-13.jpeg)](/wp-content/uploads/2017/03/vcenterha-13.jpeg)

**Configure vCenter HA via the Basic Method**

1. Access the vSphere Web Client, select the vCenter Server object at the root of the Navigator, right mouse click and select “vCenter HA Settings”.
2. From the “vCenter HA” screen, press the “Configure” button.
3. The “Configure vCenter HA” wizard window will appear.
4. In the **“Select a configuration option”** window, select “Basic” and press “Next”.
5. In the **“Select IP settings for Passive and Witness nodes”** window, enter the IP Addresses for the “Passive Node (new)”and “Witness Node (new)” and press “Next”. These IP Addresses should be from the same subnet as configured for “nic1” earlier.
6. In the **“Select a deployment configuration”** window, check that the “Passive Node”and “Witness Node” are on different hosts and datastores from the “Active Node” and press “Next”. If they are not on separate ESXi hosts and Datastores, press the “Edit” button to change.
7. In the **“Ready to complete”** window, verify the “Passive Node”and “Witness Node” settings and press “Finish”.
8. vCenter Server will now start the “Deploy a vCenter HA Cluster” task. When this task reaches 100%, the Passive and Witness nodes will be fully deployed and the vCenter HA cluster will be active.
9. It is also worth creating DRS VM Anti-affinity rules or VM-Host rules to ensure the vCenter HA cluster is spread across multiple hosts.

[![](/wp-content/uploads/2017/03/vcenterha-1.jpeg)](/wp-content/uploads/2017/03/vcenterha-1.jpeg)[![](/wp-content/uploads/2017/03/vcenterha-2.jpeg)](/wp-content/uploads/2017/03/vcenterha-2.jpeg)[![](/wp-content/uploads/2017/03/vcenterha-3.jpeg)](/wp-content/uploads/2017/03/vcenterha-3.jpeg)[![](/wp-content/uploads/2017/03/vcenterha-4.jpeg)](/wp-content/uploads/2017/03/vcenterha-4.jpeg)[![](/wp-content/uploads/2017/03/vcenterha-6.jpeg)](/wp-content/uploads/2017/03/vcenterha-6.jpeg)[![](/wp-content/uploads/2017/03/vcenterha-14.jpeg)](/wp-content/uploads/2017/03/vcenterha-14.jpeg)[![](/wp-content/uploads/2017/03/vcenterha-15.jpeg)](/wp-content/uploads/2017/03/vcenterha-15.jpeg)[![](/wp-content/uploads/2017/03/vcenterha-16.jpeg)](/wp-content/uploads/2017/03/vcenterha-16.jpeg)[![](/wp-content/uploads/2017/03/vcenterha-17.jpeg)](/wp-content/uploads/2017/03/vcenterha-17.jpeg)[![](/wp-content/uploads/2017/03/vcenterha-18.jpeg)](/wp-content/uploads/2017/03/vcenterha-18.jpeg)[![](/wp-content/uploads/2017/03/vcenterha-19.jpeg)](/wp-content/uploads/2017/03/vcenterha-19.jpeg)

**vCenter HA Operations**

1. Access the vSphere Web Client and browse to the vCenter HA page.
2. The status of the Active, Passive and Witness nodes is listed as “Up” with a green icon.
3. The “Initiate vCenter HA Failover” button allows you to promote the vCenter HA Passive node to Active.
4. The “Edit vCenter HA” button allows you to Enable vCenter HA, enter Maintenance Mode, Disable vCenter HA and Remove vCenter HA.

[![](/wp-content/uploads/2017/03/vcenterha-21.jpeg)](/wp-content/uploads/2017/03/vcenterha-21.jpeg)[![](/wp-content/uploads/2017/03/vcenterha-22.jpeg)](/wp-content/uploads/2017/03/vcenterha-22.jpeg)[![](/wp-content/uploads/2017/03/vcenterha-23.jpeg)](/wp-content/uploads/2017/03/vcenterha-23.jpeg)
