---
title: "vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 2 – OS Build"
date: "2014-07-26T12:10:30+03:00"
lastmod: "2017-09-15T12:25:36-04:00"
slug: "vcenter-5-5-upgrade-with-windows-server-2012-r2-part-2-os-build"
url: "/2014/07/26/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-2-os-build/"
description: "This is part 2 of the vCenter 5.1 to 5.5 Update 1c upgrade, detailing the Windows Server 2012 R2 OS installation and configuration."
categories:
  - "Microsoft"
  - "VMware"
tags:
  - "Inventory Service"
  - "SSO"
  - "vCenter"
  - "VMware"
  - "vSphere 5.5"
  - "Web Client"
  - "Windows Server 2012 R2"
wp_id: 1013
showComments: true
featureimage: "feature.jpg"
---

This is part 2 of the vCenter 5.1 to 5.5 Update 1c upgrade, detailing the Windows Server 2012 R2 OS installation and configuration.

This is an eleven part series, describing how to upgrade from vCenter 5.1 to vCenter 5.5:

- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 1 – Preparation](https://vcdx133.com/2014/07/26/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-1-preparation/)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 2 – OS Build](https://vcdx133.com/2014/07/26/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-2-os-build/)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 3 – vCenter Install](https://vcdx133.com/2014/07/26/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-3-vcenter-install/)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 4 – Cleanup](https://vcdx133.com/2014/07/26/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-4-cleanup/)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 5 – Integrating vUM and Syslog](https://vcdx133.com/2014/08/15/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-5-integrating-vum-syslog/)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 6 – Integrating vC Ops](https://vcdx133.com/2014/08/15/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-6-integrating-vc-ops/)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 7 – Integrating vIN](https://vcdx133.com/2014/08/15/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-7-integrating-vin/)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 8 – Upgrading and Integrating vCM](https://vcdx133.com/2014/09/07/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-8-upgrading-and-integrating-vcm/)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 9 – Upgrading and Integrating vCO Appliance](https://vcdx133.com/2014/08/20/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-9-upgrading-and-integrating-vco-appliance/)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 10 – Upgrading and Integrating CBM](https://vcdx133.com/2014/09/06/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-10-upgrading-and-integrating-cbm/)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 11 – Upgrading ESXi](https://vcdx133.com/2014/08/16/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-11-upgrading-esxi/)

**Prerequisites**

- You have a validated design for your new vCenter management layer.
- You have checked all systems that integrate with vCenter support vSphere 5.5 Update 1c.
- You have an approved scheduled downtime from your Release Management team.
- You have downloaded the necessary binaries.
- You have a valid Windows Server 2012 R2 Data Center Edition licence (KMS server used in this case)
- You have valid IP addresses and hostnames for the vCenter 5.5 servers.
- You have administrator access (direct/indirect) to Active Directory, DNS, ESXi hosts, etc.
- You have tested this process in a test environment before moving to Production.
- You have an AD “vCenter” OU which has a “optimised” Group Policy configured specifically for vCenter.
- You have a “optimised” Anti-Virus policy specifically configured for vCenter.

**Preparing the vSphere Management Cluster**

1. Create the DRS VM-Host rule that binds the vCenter Management Layer to a single Host in your Management Cluster.
2. Take vSphere Snapshots of your vSphere 5.1 Management Layer Virtual Machines as part of your roll-back strategy.  Make sure you include all VMs in the management ecosystem that integrate with vCenter: VUM, vCOPs, vCAC, vCD, CBM, vCM, vShield Manager, etc.
3. Take a Database consistent backup of the vCenter 5.1 SQL Server database.
4. Upload the ISO images (Windows Server 2012 R2, Microsoft SQL Server 2008 R2 & VMware vCenter 5.5 Update 1c) to a Datastore that your Host has access to.
5. Connect your vSphere Client directly to the ESXi Host you selected in Step 1.
6. Create the VM that will run Windows Server 2012 R2.  For a “Small” vCenter deployment, configure 6 vCPUs, 14GB RAM, 2 vDisks (100GB & 40GB), vNIC vmxnet3 and connect the CD-ROM to the Windows Server 2012 R2 ISO image.

[![5.5_DRS_RULE](/wp-content/uploads/2014/07/5-5_drs_rule.jpg)](/wp-content/uploads/2014/07/5-5_drs_rule.jpg) [![5.5_ISO_IMAGES](/wp-content/uploads/2014/07/5-5_iso_images.jpg)](/wp-content/uploads/2014/07/5-5_iso_images.jpg) [![5.5_VCENTER_HW](/wp-content/uploads/2014/07/5-5_vcenter_hw.jpg)](/wp-content/uploads/2014/07/5-5_vcenter_hw.jpg) [![5.5_VSPHERE_CLIENT_DIRECT_CONNECT_HOST](/wp-content/uploads/2014/07/5-5_vsphere_client_direct_connect_host.jpg)](/wp-content/uploads/2014/07/5-5_vsphere_client_direct_connect_host.jpg)

**Shutdown the Original vCenter 5.1 Servers**

1. Open the Console to your Web Client, Inventory and Web Client servers and gracefully shutdown the VMs.
2. Open the Console to your vCenter/Database server and uninstall the vCenter 5.1 software.
3. **WARNING: DO NOT DELETE  “C:\ProgramData\VMware\VMware VirtualCenter\SSL\” DIRECTORY.  These certificates will be copied to the new vCenter server later on.**
4. Change the IP Address of the VM to another IP in the same subnet.  The original IP will be assigned to the Win2012 R2 server, which means you may not have to change a lot of firewall rules.
5. Change the name of the VM to the organisational naming standard for databases.  The original name will be assigned to the Win2012 R2 server, this means administrators will continue to use the same name for access.  You will have to remove the VM from the Domain, change the name and add it to AD again.
6. After the necessary reboots, login to the Database server and run the “SQL Server Management Studio”.  Login as “sa” with the relevant password.
7. Browse to the “Database” folder and record the name of the vCenter Database configured, this will be required later.  Verify that “vpxuser” exists in the “Permissions” option under Database “Properties”.

[![5.5_SQL_Server_Management_Studio_1](/wp-content/uploads/2014/07/5-5_sql_server_management_studio_1.jpg)](/wp-content/uploads/2014/07/5-5_sql_server_management_studio_1.jpg) [![5.5_SQL_Server_Management_Studio_2](/wp-content/uploads/2014/07/5-5_sql_server_management_studio_2.jpg)](/wp-content/uploads/2014/07/5-5_sql_server_management_studio_2.jpg)[![5.5_SQL_Server_Management_Studio_3](/wp-content/uploads/2014/07/5-5_sql_server_management_studio_31.jpg)](/wp-content/uploads/2014/07/5-5_sql_server_management_studio_31.jpg)

**Installing Windows Server 2012 R2 Data Center Edition with GUI**

1. Check that the Windows Server 2012 R2 ISO image is connected to the CDROM of the vCenter Virtual Machine.
2. Power-On the VM and wait for the Windows Server 2012 R2 installation screen to appear.  Select “Next”.
3. Select “Install Now”.
4. Select “Windows Server 2012 R2 Data Center (Server with a GUI) x64” and select “Next”.
5. Accept the licence and select “Next”.
6. Select “Custom: Install Windows only (advanced)”.
7. Select “Drive 0 Unallocated Space” (100GB) and select “Next”.
8. Wait for the “Installing Windows” screen to complete and then the VM will reboot.
9. In the “Settings Window”, set the “Administrator Password”.
10. When the “Press Ctrl+Alt+Delete to sign-in” message appears you can login.

[![5.5_W2K12_1](/wp-content/uploads/2014/07/5-5_w2k12_1.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_1.jpg)[![5.5_W2K12_2](/wp-content/uploads/2014/07/5-5_w2k12_2.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_2.jpg) [![5.5_W2K12_3](/wp-content/uploads/2014/07/5-5_w2k12_3.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_3.jpg) [![5.5_W2K12_4](/wp-content/uploads/2014/07/5-5_w2k12_4.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_4.jpg) [![5.5_W2K12_5](/wp-content/uploads/2014/07/5-5_w2k12_5.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_5.jpg) [![5.5_W2K12_6](/wp-content/uploads/2014/07/5-5_w2k12_6.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_6.jpg) [![5.5_W2K12_7](/wp-content/uploads/2014/07/5-5_w2k12_7.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_7.jpg) [![5.5_W2K12_8](/wp-content/uploads/2014/07/5-5_w2k12_8.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_8.jpg) [![5.5_W2K12_9](/wp-content/uploads/2014/07/5-5_w2k12_9.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_9.jpg)

**Customise the Windows Server 2012 R2 Operating System for vCenter**

1. Install VMware tools.  This is especially required for the vNIC “vmxnet3” driver.
2. Access the “Server Manager” interface (it should start automatically after login) and configure the following OS settings.
3. Set the Time-Zone.
4. Disable the Windows Firewall for the Domain, Private and Public profiles.
5. Configure the vNIC: IP Address of original vCenter 5.1 server, Netmask, Gateway and DNS servers.
6. Disable Internet Explorer Enhanced Security.
7. Change the computer name to that of the original vCenter 5.1 server and add to Active Directory.
8. Move the Computer object to the “vCenter” OU in AD (Domain Admin task).
9. Install Anti-Virus and set the “vCenter” AV policy (Information Security task).
10. Check that the server licence is activated from the KMS server.
11. Check that the server has been updated with the latest patches from the WSUS server.
12. From “Server Manager”, select “Tools” and then “Computer Management”.
13. Within the “Computer Management” window, select the “Disk Management” object.  Browse to the “Unknown” 40GB Disk and place it “Online”, then “Initialise” with “GPT” and finally create a “Simple Volume” that will map to E:.
14. Within the “Computer Management” window, select the “Local Users & Groups” object.  Browse to the “Administrator” Group and add the administrator groups and users that will manage this vCenter.  In particular, your service account for vCenter must be added.

[![5.5_W2K12_10](/wp-content/uploads/2014/07/5-5_w2k12_10.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_10.jpg) [![5.5_W2K12_11](/wp-content/uploads/2014/07/5-5_w2k12_11.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_11.jpg) [![5.5_W2K12_12](/wp-content/uploads/2014/07/5-5_w2k12_12.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_12.jpg) [![5.5_W2K12_13](/wp-content/uploads/2014/07/5-5_w2k12_13.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_13.jpg) [![5.5_W2K12_14](/wp-content/uploads/2014/07/5-5_w2k12_14.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_14.jpg) [![5.5_W2K12_26](/wp-content/uploads/2014/07/5-5_w2k12_26.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_26.jpg) [![5.5_W2K12_27](/wp-content/uploads/2014/07/5-5_w2k12_27.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_27.jpg) [![5.5_W2K12_28](/wp-content/uploads/2014/07/5-5_w2k12_28.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_28.jpg) [![5.5_W2K12_29](/wp-content/uploads/2014/07/5-5_w2k12_29.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_29.jpg) [![5.5_W2K12_30](/wp-content/uploads/2014/07/5-5_w2k12_30.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_30.jpg) [![5.5_W2K12_31](/wp-content/uploads/2014/07/5-5_w2k12_31.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_31.jpg)

**Install .Net Framework 3.5 Features**

1. From “Server Manager”, select “Manage” and then “Add Roles and Features”.
2. Select “Next”.
3. Select “Role-based or feature-based installation” and select “Next”.
4. Press “Select a server from the server pool”, make sure the “Windows Server 2012” OS is highlighted and select “Next”.
5. Tick “Application Server” and select “Next”.
6. Tick “.NET Framework 3.5 Features” and select “Next”.
7. Select “Next”.
8. Select “Next”.
9. Press “Specify an alternate source path” and define the “Path” as “D:\sources\sxs” and press “OK”.
10. Select “Install”.
11. Once the feature installation progress has “succeeded”, press the “Close” button.

[![5.5_W2K12_15](/wp-content/uploads/2014/07/5-5_w2k12_15.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_15.jpg)  [![5.5_W2K12_16](/wp-content/uploads/2014/07/5-5_w2k12_16.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_16.jpg) [![5.5_W2K12_17](/wp-content/uploads/2014/07/5-5_w2k12_17.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_17.jpg) [![5.5_W2K12_18](/wp-content/uploads/2014/07/5-5_w2k12_18.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_18.jpg) [![5.5_W2K12_19](/wp-content/uploads/2014/07/5-5_w2k12_19.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_19.jpg) [![5.5_W2K12_20](/wp-content/uploads/2014/07/5-5_w2k12_20.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_20.jpg) [![5.5_W2K12_21](/wp-content/uploads/2014/07/5-5_w2k12_21.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_21.jpg) [![5.5_W2K12_22](/wp-content/uploads/2014/07/5-5_w2k12_22.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_22.jpg) [![5.5_W2K12_23](/wp-content/uploads/2014/07/5-5_w2k12_23.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_23.jpg) [![5.5_W2K12_24](/wp-content/uploads/2014/07/5-5_w2k12_24.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_24.jpg) [![5.5_W2K12_25](/wp-content/uploads/2014/07/5-5_w2k12_25.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_25.jpg)

**Install and Configure the 64bit DSN**

1. Mount the Microsoft SQL Server 2008 R2 ISO image to the CDROM of the virtual machine.
2. Search for “sqlncli” or browse to D:\x64\setup\x64 and run “sqlncli.msi”.  Install the Microsoft SQL Server 2008 R2 Native 64-bit Client.
3. Unmount the ISO image.
4. Press the Windows “Start” button and run the “ODBC Data Sources (64-bit)” program.
5. Select the “System DSN” tab and then press “Add”.
6. Select the “SQL Server Native Client 10.0” driver and then press “Finish”.
7. Enter the name “VCENTERDB”, the description “VCENTERDB” and then select the name of the vCenter Database server (SQL Server 2008 R2) configured earlier from the “Server” list.  Press “Next”.
8. Select “With SQL Server authentication using a login ID and password assigned by the user”, use the “vpxuser” and password and press “Next”.
9. Tick “Change the default database to” the vCenter Database name recorded earlier.
10. Select “Finish”.
11. Select “Test Data Source”.  Verify “TESTS COMPLETED SUCCESSFULLY!” appears and select “OK”.  Then select “OK” again.
12. Verify that the “System DSN” tab now has a “VCENTERDB” System Data Source with a “SQL Server Native Client 10.0” driver.  Then select “OK”.

[![5.5_W2K12_33](/wp-content/uploads/2014/07/5-5_w2k12_33.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_33.jpg)[![5.5_ODBC_1](/wp-content/uploads/2014/07/5-5_odbc_1.jpg)](/wp-content/uploads/2014/07/5-5_odbc_1.jpg) [![5.5_ODBC_2](/wp-content/uploads/2014/07/5-5_odbc_2.jpg)](/wp-content/uploads/2014/07/5-5_odbc_2.jpg) [![5.5_ODBC_3](/wp-content/uploads/2014/07/5-5_odbc_3.jpg)](/wp-content/uploads/2014/07/5-5_odbc_3.jpg) [![5.5_ODBC_4](/wp-content/uploads/2014/07/5-5_odbc_4.jpg)](/wp-content/uploads/2014/07/5-5_odbc_4.jpg) [![5.5_ODBC_5](/wp-content/uploads/2014/07/5-5_odbc_51.jpg)](/wp-content/uploads/2014/07/5-5_odbc_51.jpg) [![5.5_ODBC_6](/wp-content/uploads/2014/07/5-5_odbc_6.jpg)](/wp-content/uploads/2014/07/5-5_odbc_6.jpg) [![5.5_ODBC_7](/wp-content/uploads/2014/07/5-5_odbc_7.jpg)](/wp-content/uploads/2014/07/5-5_odbc_7.jpg) [![5.5_ODBC_8](/wp-content/uploads/2014/07/5-5_odbc_8.jpg)](/wp-content/uploads/2014/07/5-5_odbc_8.jpg) [![5.5_ODBC_9](/wp-content/uploads/2014/07/5-5_odbc_9.jpg)](/wp-content/uploads/2014/07/5-5_odbc_9.jpg)

**Copy the SSL Directory from the old vCenter server**

1. Copy the SSL directory from the “C:\ProgramData\VMware\VMware VirtualCenter\SSL\” from the old vCenter server
2. Create a vSphere “Baseline” Snapshot.  This will be used for roll-back if the vCenter installation is corrupted in any way during Part 3.
3. Reboot server by opening a Power Shell window and typing “shutdown /r”.

[![5.5_W2K12_36](/wp-content/uploads/2014/07/5-5_w2k12_36.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_36.jpg) [![5.5_W2K12_37](/wp-content/uploads/2014/07/5-5_w2k12_37.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_37.jpg)[![5.5_W2K12_32](/wp-content/uploads/2014/07/5-5_w2k12_32.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_32.jpg) [![5.5_W2K12_34](/wp-content/uploads/2014/07/5-5_w2k12_34.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_34.jpg)

You can now move to [Part 3](https://vcdx133.com/2014/07/26/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-3-vcenter-install/) of the Configuration Guide.
