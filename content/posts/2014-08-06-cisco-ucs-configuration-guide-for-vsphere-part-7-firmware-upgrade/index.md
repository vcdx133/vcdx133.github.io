---
title: "Cisco UCS Configuration Guide for vSphere – Part 7 – Firmware Upgrade"
date: "2014-08-06T19:23:49+03:00"
lastmod: "2018-01-22T09:00:48-05:00"
slug: "cisco-ucs-configuration-guide-for-vsphere-part-7-firmware-upgrade"
url: "/2014/08/06/cisco-ucs-configuration-guide-for-vsphere-part-7-firmware-upgrade/"
description: "This post describes the procedure for the end-to-end upgrade of the firmware for a Cisco UCS Blade System. At the time of writing, the UCS is delivered from the factory with version 2.2(1b) and the latest stable release is 2.2(1d)."
categories:
  - "Cisco"
tags:
  - "Blade Server"
  - "Cisco UCS"
  - "Infrastructure"
  - "Rack-mounted Server"
  - "Software Bundle"
  - "UCS"
  - "UCS Firmware"
wp_id: 618
showComments: true
featureimage: "feature.jpg"
---

This post describes the procedure for the end-to-end upgrade of the firmware for a Cisco UCS Blade System.  At the time of writing, the UCS is delivered from the factory with version 2.2(1b) and the latest stable release is 2.2(1d).

Eight part series, describing how to configure a Cisco UCS from start to finish for a vSphere deployment:

- [Cisco UCS Configuration Guide – Part 1 – Overview](https://vcdx133.com/2014/06/25/cisco-ucs-configuration-guide-for-vsphere-part-1-overview/)
- [Cisco UCS Configuration Guide – Part 2 – Equipment](https://vcdx133.com/2014/06/27/cisco-ucs-configuration-guide-for-vsphere-part-2-equipment/)
- [Cisco UCS Configuration Guide – Part 3 – LAN](https://vcdx133.com/2014/07/18/cisco-ucs-configuration-guide-for-vsphere-part-3-lan/)
- [Cisco UCS Configuration Guide – Part 4 – SAN](https://vcdx133.com/2014/09/05/cisco-ucs-configuration-guide-for-vsphere-part-4-san/)
- [Cisco UCS Configuration Guide – Part 5 – Server](https://vcdx133.com/2014/09/27/cisco-ucs-configuration-guide-for-vsphere-part-5-server/)
- [Cisco UCS Configuration Guide – Part 6 – Admin](https://vcdx133.com/2014/09/29/cisco-ucs-configuration-guide-for-vsphere-part-6-admin/)
- [Cisco UCS Configuration Guide – Part 7 – Firmware Upgrade](https://vcdx133.com/2014/08/06/cisco-ucs-configuration-guide-for-vsphere-part-7-firmware-upgrade/)
- [Cisco UCS Configuration Guide – Part 8 – ESXi Driver Upgrade](https://vcdx133.com/2018/01/22/cisco-ucs-configuration-guide-part-8-esxi-driver-upgrade/)

**Overview**

Upgrading the Cisco UCS is a hierarchical “top-down” approach with the following steps:

1. Upgrade UCS Manager.
2. Upgrade Fabric Interconnect B (subordinate) & “Fabric B” I/O Modules.
3. Upgrade Fabric Interconnect A (primary) & “Fabric A” I/O Modules.
4. Place each ESXi Host (B-Series Blade Server) in “Maintenance Mode” and upgrade the Blade Firmware.

[![UCS_FW_Overview](/wp-content/uploads/2014/06/ucs_fw_overview.jpg)](/wp-content/uploads/2014/06/ucs_fw_overview.jpg)

**Assumptions**

- With vSphere DRS, ESXi Maintenance Mode, redundant Fabric Interconnects and fabric redundant vNICs/vHBAs, there will be no downtime.
- You have a valid Change Request from your Release Manager to perform this upgrade.

**Requirements**

- Valid Cisco Support login.
- Administrator access to UCS Manager and vCenter.
- vSphere DRS, ESXi Maintenance Mode, redundant Fabric Interconnects and redundant vNICs/vHBAs are configured.

**Download the Cisco UCS Firmware from Cisco.com**

You will need a valid Cisco Support login to download this firmware.

1. Open a Web browser to [software.cisco.com](http://software.cisco.com/download)
2. In the “Products” window, select “Servers – Unified Computing”
3. Then select “Cisco UCS B-Series Blade Server Software”
4. A “Download Software” screen will appear, select “Unified Computing System (UCS) Server Software Bundle”
5. A new window will appear displaying the versions of software for the “Cisco UCS B-Series Blade Server Software”
6. My advice is to select the highest version of “Suggested” firmware, which in this example is “2.2(1d)”.
7. There are three binaries to download – “Infastructure Software Bundle” eg. ucs-k9-bundle-infra.2.2.1d.A.bin, “Software for the UCS B-Series blade server products” eg. ucs-k9-bundle-b-series.2.2.1d.B.bin and “Software for the UCS C-Series rack-mounted servers” eg. ucs-k9-bundle-c-series.2.2.1d.C.bin.

[![UCS_FW_Cisco_Software_1](/wp-content/uploads/2014/06/ucs_fw_cisco_software_11.jpg)](/wp-content/uploads/2014/06/ucs_fw_cisco_software_11.jpg) [![UCS_FW_Cisco_Software_2](/wp-content/uploads/2014/06/ucs_fw_cisco_software_21.jpg)](/wp-content/uploads/2014/06/ucs_fw_cisco_software_21.jpg) [![UCS_FW_Cisco_Software_3](/wp-content/uploads/2014/06/ucs_fw_cisco_software_31.jpg)](/wp-content/uploads/2014/06/ucs_fw_cisco_software_31.jpg)

**Upload the Cisco UCS Firmware Binaries to Cisco UCS Manager**

1. Login into UCS Manager
2. Select the “Equipment” tab, select the “Equipment” tree and then the “Firmware Management” tab.
3. Select the “Download Tasks” tab and press the “Download Firmware” button.
4. Select “Location of the Image File:” is “Local File System”.
5. Press the “Browse” button and locate the three binary files downloaded earlier.
6. Select the first binary and press the “OK” button.  Wait for the binary to be uploaded to UCS Manager.
7. Follow steps 2 to 6 for the remaining two “bin” files.
8. Under “Firmware Management”, select the “Packages” tab.
9. The three binaries should now be displayed.
10. Under “Firmware Management”, select the “Installed Firmware” tab.
11. Expand the “tree” to view the “Running”, “Startup” and “Backup” Firmware Versions of the UCS.
12. Take a backup of the UCS configuration from the “Admin” tab, “General” tab and select “Backup Configuration”.

[![UCS_FW_Download_Firmware](/wp-content/uploads/2014/06/ucs_fw_download_firmware1.jpg)](/wp-content/uploads/2014/06/ucs_fw_download_firmware1.jpg)[![UCS_FW_Packages](/wp-content/uploads/2014/06/ucs_fw_packages.jpg)](/wp-content/uploads/2014/06/ucs_fw_packages.jpg)[![UCS_FW_Installed_Firmware](/wp-content/uploads/2014/06/ucs_fw_installed_firmware1.jpg)](/wp-content/uploads/2014/06/ucs_fw_installed_firmware1.jpg)[![UCS_FW_Backup](/wp-content/uploads/2014/06/ucs_fw_backup.jpg)](/wp-content/uploads/2014/06/ucs_fw_backup.jpg)

**Upgrade UCS Manager**

1. Select the “Equipment” tab, select the “Equipment” tree and then the “Firmware Management” tab and select the “Installed Firmware” tab.
2. Select “UCS Manager” at the top of the tree and press the “Activate Firmware” button.
3. In the “Activate Firmware” window, select the new version of firmware from the “Startup Version” menu and press “OK”.
4. “UCS Manager” will now upgrade and the “Management” process of the Cisco UCS will “reset”, this does not interrupt the “data” plane of the system.
5. This process takes 4 minutes.
6. Your “UCS Manager” session will disconnect and you will have to reconnect.  A new “.jar” file will be downloaded and installed on your PC.  Accept any Java warnings.
7. Log back into UCS Manager and check that the “UCS Manager” Firmware version has changed.

[![UCS_FW_UCSMGR_Activate_Firmware](/wp-content/uploads/2014/06/ucs_fw_ucsmgr_activate_firmware.jpg)](/wp-content/uploads/2014/06/ucs_fw_ucsmgr_activate_firmware.jpg)

**Upgrade the Fabric Interconnects and I/O Modules**

1. Select the “Equipment” tab, select the “Equipment” tree and expand the “Fabric Interconnects” object.
2. Select “Fabric Interconnect A (primary)” object, select the “General” tab and click the “High Availability Details” object.
3. Verify that “Ready:” is “Yes”, “State:” is “Up”, “Leadership:” is “Primary” and “Cluster Link State:” is “Full”.
4. Select “Fabric Interconnect B (subordinate)” object, select the “General” tab and click the “Activate Firmware” icon.
5. From the drop down menus, select the latest “Kernel” and “System” versions and then press “OK”.
6. “Fabric Interconnect B” will now upgrade and then the I/O Modules will also upgrade.
7. “Fabric Interconnect A” will continue to operate and all vNICs and vHBAs will be switched through Fabric A.
8. This process will take 16 minutes for the Fabric Interconnect “Management”, 2 minutes for the Fabric Interconnect “Ports” and 6 minutes per I/O module.
9. Use the “FSM” tab to monitor the progress of the firmware upgrade, wait for the “FSM” progress status to reach 100%.
10. During the upgrade process you will witness many alarms for Fabric B, ignore them; they will clear once the upgrade is completed.
11. Make sure you monitor your Business Services and vCenter events, this will warn you of any impact to Fabric A.
12. Select “Fabric Interconnect A (primary)” object, select the “General” tab and click the “Activate Firmware” icon.
13. From the drop down menus, select the latest “Kernel” and “System” versions and then press “OK”.
14. “Fabric Interconnect A” will now upgrade and then the I/O Modules will also upgrade.
15. “Fabric Interconnect B” will continue to operate and all vNICs and vHBAs will be switched through Fabric B.
16. This process will take 16 minutes for the Fabric Interconnect “Management”, 2 minutes for the Fabric Interconnect “Ports” and 6 minutes per I/O module.
17. Use the “FSM” tab to monitor the progress of the firmware upgrade, wait for the “FSM” progress status to reach 100%.
18. During the upgrade process you will witness many alarms for Fabric A, ignore them; they will clear once the upgrade is completed.
19. Make sure you monitor your Business Services and vCenter events, this will warn you of any impact to Fabric B.
20. Select the “Equipment” tab, select the “Equipment” tree and then the “Firmware Management” tab and select the “Installed Firmware” tab.
21. Check that the “Fabric Interconnects” and I/O Modules have been upgraded to the latest version of UCS firmware.

[![UCS_FW_FIC_HA_Details](/wp-content/uploads/2014/06/ucs_fw_fic_ha_details.jpg)](/wp-content/uploads/2014/06/ucs_fw_fic_ha_details.jpg) [![UCS_FW_FIC_Subordinate](/wp-content/uploads/2014/06/ucs_fw_fic_subordinate.jpg)](/wp-content/uploads/2014/06/ucs_fw_fic_subordinate.jpg)[![UCS_FW_FIC_FSM](/wp-content/uploads/2014/06/ucs_fw_fic_fsm.jpg)](/wp-content/uploads/2014/06/ucs_fw_fic_fsm.jpg)![UCS_FW_FIC_Primary](/wp-content/uploads/2014/06/ucs_fw_fic_primary.jpg)[![UCS_FW_Installed_Firmware](/wp-content/uploads/2014/06/ucs_fw_installed_firmware1.jpg)](/wp-content/uploads/2014/06/ucs_fw_installed_firmware1.jpg)

**Upgrade each Blade Server**

1. Select the “Servers” tab, select the “Policies” tree and expand the “Host Firmware Packages” object.
2. Right mouse click the “Host Firmware Packages” object and select “Create a new Firmware Policy”
3. Enter the “Name” with “FPn.n.nx” with a “Description” and “How would you like to configure the Host Firmware Package?” as “Simple”.
4. From the drop down menus, select the highest level of “Blade” and “Rack” Packages and then select “OK”.
5. Select the “Servers” tab, select the “Policies” tree and expand the “Maintenance Policies” object.
6. Select the existing policy and verify that the “Reboot Policy” is set to “User Ack”, otherwise the Blade will reset immediately after applying the new Firmware Policy.
7. Select “Show Policy Usage” and verify that your ESXi hosts are listed.
8. If any of your ESXi hosts are not listed, select the “Servers” tab, select the “Service Profiles” tree and then the “Service Profile” name of the ESXi host missing from the “Show Policy Usage” list.
9. Select the “General” tab and then the “Change Maintenance Policy” object to select the correct “Maintenance Policy”, then press “Save Changes”.
10. **Now you are ready to start upgrading the Blade firmware of your ESXi hosts.**
11. Select the ESXi host that will be upgraded.
12. Place the selected ESXi Host (B-Series Blade Server) in “Maintenance Mode”.
13. Select the “Servers” tab, select the “Service Profiles” tree and then the “Service Profile” name of the ESXi host in “Maintenance Mode”.
14. Select the “Policies” tab and then expand the “Firmware Policies” object.  From the “Host Firmware” drop down menu, select the new “Host Firmware” policy and press “Save Changes”.
15. Select the “General” tab and press “Reboot now” from the “Pending Activities” section.
16. Wait while the Blade “BIOS”, “Adapter”, “CIMC Controller” and “Board Controller” firmware is updated.
17. This will take 40 minutes per half blade.
18. Use the “FSM” tab to monitor the progress of the firmware upgrade, wait for the “FSM” progress status to reach 100%.
19. Exit “Maintenance Mode” of the upgraded ESXi host.
20. Repeat steps 11 to 19 until all of the UCS Blade Servers have been upgraded.
21. Select the “Equipment” tab, select the “Equipment” tree and then the “Firmware Management” tab and select the “Installed Firmware” tab.
22. Check that the Blade Servers (“BIOS”, “Adapter”, “CIMC Controller” and “Board Controller”) have been upgraded to the latest version of UCS firmware.
23. **Congratulations, your Cisco Unified Computing System has now been fully upgraded to the latest stable firmware version!**

[![UCS_FW_Service_Profile_Firmware_Policy_1](/wp-content/uploads/2014/06/ucs_fw_service_profile_firmware_policy_1.jpg)](/wp-content/uploads/2014/06/ucs_fw_service_profile_firmware_policy_1.jpg)[![UCS_FW_Maintenance_Policy_1](/wp-content/uploads/2014/06/ucs_fw_maintenance_policy_1.jpg)](/wp-content/uploads/2014/06/ucs_fw_maintenance_policy_1.jpg)[![UCS_FW_Maintenance_Policy_2](/wp-content/uploads/2014/06/ucs_fw_maintenance_policy_22.jpg)](/wp-content/uploads/2014/06/ucs_fw_maintenance_policy_22.jpg) [![UCS_FW_Service_Profile_Firmware_Policy_2](/wp-content/uploads/2014/06/ucs_fw_service_profile_firmware_policy_21.jpg)](/wp-content/uploads/2014/06/ucs_fw_service_profile_firmware_policy_21.jpg)[![UCS_Service_Profile_Pending](/wp-content/uploads/2014/06/ucs_service_profile_pending.jpg)](/wp-content/uploads/2014/06/ucs_service_profile_pending.jpg)[![UCS_Service_Profile_FSM](/wp-content/uploads/2014/06/ucs_service_profile_fsm.jpg)](/wp-content/uploads/2014/06/ucs_service_profile_fsm.jpg)

**Additional Resources**

- [Cisco UCS Directly Upgrading Firmware at Endpoints](http://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/sw/firmware-mgmt/cli/2-1/b_CLI_Firmware_Management_21/b_CLI_Firmware_Management_21_chapter_0110.html)
