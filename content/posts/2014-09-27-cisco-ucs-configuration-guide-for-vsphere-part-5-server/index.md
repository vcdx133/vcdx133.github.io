---
title: "Cisco UCS Configuration Guide for vSphere – Part 5 – Server"
date: "2014-09-27T18:20:06+03:00"
lastmod: "2018-01-22T09:01:10-05:00"
slug: "cisco-ucs-configuration-guide-for-vsphere-part-5-server"
url: "/2014/09/27/cisco-ucs-configuration-guide-for-vsphere-part-5-server/"
description: "This is part 5 of the Cisco UCS Configuration Guide, covering the creation of Cisco UCS Server policies."
categories:
  - "Cisco"
tags:
  - "BIOS Policy"
  - "ESXi Install"
  - "Host Firmware Package"
  - "KVM"
  - "Local Disk Configuration Policy"
  - "Maintenance Policy"
  - "Service Profile"
  - "Service Profile Template"
  - "UUID Pool"
wp_id: 674
showComments: false
featureimage: "feature.jpg"
---

This is part 5 of the Cisco UCS Configuration Guide, covering the creation of Cisco UCS Server policies.

Eight part series, describing how to configure a Cisco UCS from start to finish for a vSphere deployment:

- [Cisco UCS Configuration Guide – Part 1 – Overview](https://vcdx133.com/2014/06/25/cisco-ucs-configuration-guide-for-vsphere-part-1-overview/)
- [Cisco UCS Configuration Guide – Part 2 – Equipment](https://vcdx133.com/2014/06/27/cisco-ucs-configuration-guide-for-vsphere-part-2-equipment/)
- [Cisco UCS Configuration Guide – Part 3 – LAN](https://vcdx133.com/2014/07/18/cisco-ucs-configuration-guide-for-vsphere-part-3-lan/)
- [Cisco UCS Configuration Guide – Part 4 – SAN](https://vcdx133.com/2014/09/05/cisco-ucs-configuration-guide-for-vsphere-part-4-san/)
- [Cisco UCS Configuration Guide – Part 5 – Server](https://vcdx133.com/2014/09/27/cisco-ucs-configuration-guide-for-vsphere-part-5-server/)
- [Cisco UCS Configuration Guide – Part 6 – Admin](https://vcdx133.com/2014/09/29/cisco-ucs-configuration-guide-for-vsphere-part-6-admin/)
- [Cisco UCS Configuration Guide – Part 7 – Firmware Upgrade](https://vcdx133.com/2014/08/06/cisco-ucs-configuration-guide-for-vsphere-part-7-firmware-upgrade/)
- [Cisco UCS Configuration Guide – Part 8 – ESXi Driver Upgrade](https://vcdx133.com/2018/01/22/cisco-ucs-configuration-guide-part-8-esxi-driver-upgrade/)

The UCS Manager Server configuration has four areas: Server Profiles, Server Profiles Templates, Policies and Pools.  The diagram below shows the breakdown of those areas.

[![UCS Server Overview](/wp-content/uploads/2014/09/ucs-server-overview.jpg)](/wp-content/uploads/2014/09/ucs-server-overview.jpg)

**Server Policies**

The previous parts of this configuration guide focused upon equipment, network and storage.  This is the final step of configuring the server policies required to build a Server Profile Template and then bring the server hardware into service.

1. In the “Policies” section of the “Server” tab, select the “BIOS Policies” object, right mouse click and select “Create BIOS Policy”.

[![Cisco_UCS_Server_Create_BIOS_Policy_1](/wp-content/uploads/2014/09/cisco_ucs_server_create_bios_policy_1.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_bios_policy_1.jpg)

2. In the “Create BIOS Policy” wizard, enter the “Name” and “Description” and then press the “Finish” button to leave the “Processor”, “Intel Directed IO”, “RAS Memory”, “Serial Port”, “USB”, “PCI Configuration”, “Boot Options” and “Server Management” settings at the “Platform Default” values.  Each policy screen is displayed below for completeness.

[![Cisco_UCS_Server_Create_BIOS_Policy_2](/wp-content/uploads/2014/09/cisco_ucs_server_create_bios_policy_2.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_bios_policy_2.jpg) [![Cisco_UCS_Server_Create_BIOS_Policy_3](/wp-content/uploads/2014/09/cisco_ucs_server_create_bios_policy_3.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_bios_policy_3.jpg) [![Cisco_UCS_Server_Create_BIOS_Policy_4](/wp-content/uploads/2014/09/cisco_ucs_server_create_bios_policy_4.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_bios_policy_4.jpg) [![Cisco_UCS_Server_Create_BIOS_Policy_5](/wp-content/uploads/2014/09/cisco_ucs_server_create_bios_policy_5.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_bios_policy_5.jpg) [![Cisco_UCS_Server_Create_BIOS_Policy_6](/wp-content/uploads/2014/09/cisco_ucs_server_create_bios_policy_6.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_bios_policy_6.jpg) [![Cisco_UCS_Server_Create_BIOS_Policy_7](/wp-content/uploads/2014/09/cisco_ucs_server_create_bios_policy_7.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_bios_policy_7.jpg) [![Cisco_UCS_Server_Create_BIOS_Policy_8](/wp-content/uploads/2014/09/cisco_ucs_server_create_bios_policy_8.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_bios_policy_8.jpg) [![Cisco_UCS_Server_Create_BIOS_Policy_9](/wp-content/uploads/2014/09/cisco_ucs_server_create_bios_policy_9.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_bios_policy_9.jpg) [![Cisco_UCS_Server_Create_BIOS_Policy_10](/wp-content/uploads/2014/09/cisco_ucs_server_create_bios_policy_10.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_bios_policy_10.jpg)

3. In the “Policies” section of the “Server” tab, select the “Host Firmware Packages” object, right mouse click and select “Create Host Firmware Package”.

[![Cisco_UCS_Server_Create_Host_Firmware_Policy_1](/wp-content/uploads/2014/09/cisco_ucs_server_create_host_firmware_policy_1.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_host_firmware_policy_1.jpg) 4. In the “Create Host Firmware Package” window, enter the “Name” and “Description” of the policy and select the “Simple” option for “How would you like to configure the Host Firmware Package?”  Then select the “Blade” and “Rack” packages from the drop-down lists.  At the time of writing the “2.2(1d)” version is the latest stable release for Cisco UCS.

[![Cisco_UCS_Server_Create_Host_Firmware_Policy_2](/wp-content/uploads/2014/09/cisco_ucs_server_create_host_firmware_policy_2.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_host_firmware_policy_2.jpg)5. In the “Policies” section of the “Server” tab, select the “Local Disk Config Policies” object, right mouse click and select “Create Local Disk Configuration Policy”.

[![Cisco_UCS_Server_Create_Local_Disk_Config_Policy_1](/wp-content/uploads/2014/09/cisco_ucs_server_create_local_disk_config_policy_1.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_local_disk_config_policy_1.jpg)

6. In the “Create Local Disk Configuration Policy” window, enter the “Name” and “Description” and then set the “Mode” to “No Local Storage” (for boot from SAN).  Leave the “FlexFlash” settings “Disabled” and then press “OK”.

[![Cisco_UCS_Server_Create_Local_Disk_Config_Policy_2](/wp-content/uploads/2014/09/cisco_ucs_server_create_local_disk_config_policy_2.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_local_disk_config_policy_2.jpg)

7. In the “Policies” section of the “Server” tab, select the “Maintenance Policies” object, right mouse click and select “Create Maintenance Policy”.

[![Cisco_UCS_Server_Create_Maintenance_Policy_1](/wp-content/uploads/2014/09/cisco_ucs_server_create_maintenance_policy_1.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_maintenance_policy_1.jpg)

8. In the “Create Maintenance Policy” window, enter the “Name” and “Description” and set the “Restart Policy” to “User Ack”.    Then press “OK”.  This is very important, since later the “Service Profile Template” will be configured as an “Updating Template”, which means the host will be rebooted automatically unless the “User Ack” option is set.  This means an Administrator is required to “Acknowledge” any profile changes before the host will be rebooted to put them in effect.

[![Cisco_UCS_Server_Create_Maintenance_Policy_2](/wp-content/uploads/2014/09/cisco_ucs_server_create_maintenance_policy_2.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_maintenance_policy_2.jpg)

9. In the “Pools” section of the “Server” tab, select the “UUID Suffix Pools” object, right mouse click and select “Create a Block of UUID Suffixes”.

[![Cisco_UCS_Server_Create_UUID_1](/wp-content/uploads/2014/09/cisco_ucs_server_create_uuid_11.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_uuid_11.jpg)

10. In the “Create a Block of UUID Suffixes”, enter a numerical range and block “Size” and then press “OK”.

[![Cisco_UCS_Server_Create_UUID_2](/wp-content/uploads/2014/09/cisco_ucs_server_create_uuid_2.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_uuid_2.jpg)11. All of the equipment, server, network and storage polices are now in place to allow the creation of a “Service Profile Template”.

**Configure Service Profile Template**

1. Access the “Server” Tab of the UCS Manager and right mouse click the “Service Profile Template” object and select the “Create Service Profile Template”.

[![Cisco_UCS_Server_Create_SP_Template_1](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_1.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_1.jpg)2. Enter the name of the “Service Profile Template”, select “Type” “Updating Template” and select the “UUID Assignment” pool created earlier.  Then press “Next”.

[![Cisco_UCS_Server_Create_SP_Template_2](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_2.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_2.jpg)

3. In the “Networking” screen, for “How would you like to configure LAN connectivity?”, select “Expert” and then press the “Add” button to configure the required vNICs.

[![Cisco_UCS_Server_Create_SP_Template_3](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_3.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_3.jpg)

4. In the “Create vNIC” screen, enter the name of the vNIC (suggest “vmnicN”) and select “Use vNIC Template”.  Then select the “vNIC Template” from the drop-down list and select the “VMware” “Adapter Policy”.  Then press “OK”.  Repeat this process for each vNIC required on the host (suggest a minimum of 2 vNICs – one to each fabric).  Then press “Next” at the “Networking” section.

[![Cisco_UCS_Server_Create_SP_Template_4](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_4.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_4.jpg)

5. In the “Storage” screen, select the “Local Storage Policy” created earlier and then select “Expert” for “How would you like to configure SAN connectivity”.  Then select the “WWNN Pool” from the “WWNN Assignment” drop-down list and press the “Add” icon to add vHBAs.

[![Cisco_UCS_Server_Create_SP_Template_5](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_5.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_5.jpg)

6. In the “Create HBA” screen, enter the “Name” and select “Use vHBA Template”.  Select the “vHBA Template” from the drop-down menu and then select the “VMware” “Adapter Policy” and press “OK”.  Repeat this process for each vHBA required on the host (suggest a minimum of 2 vHBAs – one to each fabric).  Then press “Next” at the “Storage” section.

[![Cisco_UCS_Server_Create_SP_Template_6](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_6.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_6.jpg)

7. In the “Zoning” screen, press the “Add” button to create the “vHBA Initiator Group”.

[![Cisco_UCS_Server_Create_SP_Template_7](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_7.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_7.jpg)8. In the “Create vHBA Initiator Group” screen, name the policy and select the “Storage Connection Policy” from the drop-down list and press “OK”.  In the “Zoning” screen, then select the “vHBA Initiators” with the “Add To” button to bind the “Initiators” to the “Initiator Group”.  Then press the “Next” button.

[![Cisco_UCS_Server_Create_SP_Template_8](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_8.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_8.jpg)

9. In the “vNIC/vHBA Placement” screen, select “Let System Perform Placement” from the “Select Placement” drop-down list and then press “Next”.

[![Cisco_UCS_Server_Create_SP_Template_9](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_9.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_9.jpg)

10. In the “Server Boot Order” screen, select the “Boot Policy” from the drop-down list and then press the “Next” button.

[![Cisco_UCS_Server_Create_SP_Template_10](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_10.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_10.jpg)

11. In the “Maintenance Policy” screen, select the “Maintenance Policy” from the drop-down list and press the “Next” button.

[![Cisco_UCS_Server_Create_SP_Template_11](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_11.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_11.jpg)12. In the “Server Assignment” screen, set the “Pool Assignment” to “Assign Later” and select “Up” for “Select the power start to be applied when this profile is associated with the server”.  Then select the “Host Firmware” version from the drop-down list and press the “Next” button.

[![Cisco_UCS_Server_Create_SP_Template_12](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_12.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_12.jpg)

13. In the “Operational Policies” screen, select the “BIOS Policy” from the drop-down list, leave the “External IPMI Management” settings at the default and then select the “Management IP Address Policy” from the drop-down list.  Leave the “Threshold Policy”, “Power Control Policy” and “Scrub Policy” with their default values and then press “Finish”.

[![Cisco_UCS_Server_Create_SP_Template_13](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_13.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_13.jpg)[![Cisco_UCS_Server_Create_SP_Template_14](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_14.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_template_14.jpg)

14. The Service Profile Template is now configured and ready to deploy to individual Service Profiles (Servers).

**Deploy Service Profiles (Servers)**

1. From the “Service Profile Templates” section, select the “Service Template” that was just created, right mouse click and select “Create Service Profiles From Template”.

[![Cisco_UCS_Server_Create_SP_from_Template_1](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_from_template_1.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_from_template_1.jpg)

2. In the “Create Service Profiles From Template” window, enter the “Naming Prefix”, the “Starting Number” and the “Number of Instances” and press “OK”.  These instances will now appear under the “Service Profiles” “root” object.

[![Cisco_UCS_Server_Create_SP_from_Template_2](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_from_template_2.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_from_template_2.jpg) 3. In the “Service Profile” section of the “Server” tab, select each unique “Service Profile”, right mouse click and select “Change Service Profile Association”.  In the “Associate Service Profile” window, pick “Select existing Server” from the “Server Assignment” drop-down list.  Then pick the required physical server by “Chassis ID” and “Slot” number.  Then select “Restrict Migration” and then press the “OK” button.

[![Cisco_UCS_Server_Associate_SP_1](/wp-content/uploads/2014/09/cisco_ucs_server_associate_sp_1.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_associate_sp_1.jpg)

4. Select the “FSM” tab of the “associated” Service Profile and wait for the “FSM Status” to reach 100%.

[![Cisco_UCS_Server_Associate_SP_2](/wp-content/uploads/2014/09/cisco_ucs_server_associate_sp_2.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_associate_sp_2.jpg)5. The ESXi host hardware is now ready for ESXi to be installed.

**Install ESXi to the Service Profile (ESXi Host)**

1. In the “Service Profile” section of the “Server” tab, select each unique “Service Profile”, right mouse click and select “KVM Console”.  The “KVM Console” for that “Service Profile” will now open, accept any Java security warnings that appear.

[![Cisco_UCS_Server_Create_SP_KVM_1](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_kvm_1.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_kvm_1.jpg)2. In the “KVM Console” window, select the “Virtual Media” tab and then the “Add Image” button.

[![Cisco_UCS_Server_Create_SP_KVM_2](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_kvm_2.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_kvm_2.jpg)

3. In the “Open” screen, browse to the ESXi ISO image and select it.  Then press the “Open” button to add the image to the “KVM Console”.

[![Cisco_UCS_Server_Create_SP_KVM_3](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_kvm_3.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_kvm_3.jpg)

4. Select the ESXi ISO image object and tick the “Mapped” box.  Then press the “Reset” button and select the “KVM” screen and wait for the ESXi installation process to begin.

[![Cisco_UCS_Server_Create_SP_KVM_4](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_kvm_4.jpg)](/wp-content/uploads/2014/09/cisco_ucs_server_create_sp_kvm_4.jpg)

5. [Follow this process to install ESXi on the host (based upon the upgrade process, but very much the same as the install process).](https://vcdx133.com/2014/08/16/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-11-upgrading-esxi/)

6. Once ESXi has been installed and configured, it can be added to vCenter and loaded with Virtual Machines.

7. You can now proceed to part 6 to further customise the management features of Cisco UCS.  This step is optional, but recommended for enterprise configurations.
