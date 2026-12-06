---
title: "vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 5 – Integrating vUM and Syslog"
date: "2014-08-15T14:20:35+03:00"
lastmod: "2017-09-15T12:21:42-04:00"
slug: "vcenter-5-5-upgrade-with-windows-server-2012-r2-part-5-integrating-vum-syslog"
url: "/2014/08/15/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-5-integrating-vum-syslog/"
description: "This is part 5 of the vCenter 5.1 to 5.5 Update 1c upgrade, detailing the installation of vSphere Update Manager and vSphere Syslog Collector for vCenter 5.5."
categories:
  - "VMware"
tags:
  - "32bit DSN"
  - "32bit ODBC"
  - "Syslog"
  - "vCenter 5.5"
  - "vSphere Syslog Collector"
  - "vSphere Update Manager"
  - "vUM"
wp_id: 1572
showComments: false
featureimage: "feature.jpg"
---

This is part 5 of the vCenter 5.1 to 5.5 Update 1c upgrade, detailing the installation of vSphere Update Manager and vSphere Syslog Collector for vCenter 5.5.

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

- You have completed steps 1 to 4.
- You have administrator access to vCenter and the vCenter Database server.
- You have mounted the vCenter installation ISO image to the vCenter server.
- Extend E: of the vCenter server to handle the Patch repository (120GB).
- Add F: to the vCenter server to be the Syslog repository (40GB).

**Prepare the vCenter Update Manager Database on the existing vCenter Database Server**

1. RDP or open the console to the vCenter SQL Server and run the Microsoft SQL Server Management Studio.
2. Login as “sa”.
3. Select the “Databases” folder and right mouse click.  Select “New Database”.
4. Enter the “Database name” and make sure the owner is “sa”.
5. Select the “Options” tab and set the “Recovery Model” to “Simple”.  Then press “OK”.
6. Select the “Security” folder and then the “Logins” sub-folder and select “vpxuser”.  Right mouse click and press the “Properties” option.
7. Select the “User Mapping” object and tick the new vUM database you just created.
8. Then tick the “db\_owner” role in the “Database role membership” window and make sure the “Default Schema” is set to “dbo”.
9. Press “OK”.
10. Then access the “Database Properties” of the vUM database and select the “Permissions” object.  Make sure that the “vpxuser” is listed as a “User”.  Press “OK”.

[![5.5_VUM_DB_1](/wp-content/uploads/2014/08/5-5_vum_db_1.jpg)](/wp-content/uploads/2014/08/5-5_vum_db_1.jpg) [![5.5_VUM_DB_2](/wp-content/uploads/2014/08/5-5_vum_db_2.jpg)](/wp-content/uploads/2014/08/5-5_vum_db_2.jpg) [![5.5_VUM_DB_3](/wp-content/uploads/2014/08/5-5_vum_db_3.jpg)](/wp-content/uploads/2014/08/5-5_vum_db_3.jpg) [![5.5_VUM_DB_4](/wp-content/uploads/2014/08/5-5_vum_db_4.jpg)](/wp-content/uploads/2014/08/5-5_vum_db_4.jpg) [![5.5_VUM_DB_5](/wp-content/uploads/2014/08/5-5_vum_db_5.jpg)](/wp-content/uploads/2014/08/5-5_vum_db_5.jpg) [![5.5_VUM_DB_6](/wp-content/uploads/2014/08/5-5_vum_db_6.jpg)](/wp-content/uploads/2014/08/5-5_vum_db_6.jpg)

**Install and Configure the 32bit DSN for the vUM Database**

1. Press the Windows “Start” button and run the “ODBC Data Sources (32-bit)” program.
2. Select the “System DSN” tab and then press “Add”.  Note the existing 64bit DSN for the vCenter DB already configured in Part 2.
3. Scroll down to the bottom and select the “SQL Server Native Client 10.0” driver and then press “Finish”.
4. Enter the name “VUMDB”, the description “VUMDB” and then select the name of the vCenter Database server (SQL Server 2008 R2) configured earlier from the “Server” list.  Press “Next”.
5. Select “With SQL Server authentication using a login ID and password assigned by the user”, use the “vpxuser” and password and press “Next”.
6. Tick “Change the default database to” the vCenter Database name recorded earlier.
7. Select “Finish”.
8. Select “Test Data Source”.  Verify “TESTS COMPLETED SUCCESSFULLY!” appears and select “OK”.  Then select “OK” again.
9. Verify that the “System DSN” tab now has a 32bit “VUMDB” System Data Source with a “SQL Server Native Client 10.0” driver.  Then select “OK”.

[![5.5_VUM_32bit_ODBC_1](/wp-content/uploads/2014/08/5-5_vum_32bit_odbc_1.jpg)](/wp-content/uploads/2014/08/5-5_vum_32bit_odbc_1.jpg) [![5.5_VUM_32bit_ODBC_2](/wp-content/uploads/2014/08/5-5_vum_32bit_odbc_2.jpg)](/wp-content/uploads/2014/08/5-5_vum_32bit_odbc_2.jpg) [![5.5_VUM_32bit_ODBC_3](/wp-content/uploads/2014/08/5-5_vum_32bit_odbc_3.jpg)](/wp-content/uploads/2014/08/5-5_vum_32bit_odbc_3.jpg) [![5.5_VUM_32bit_ODBC_4](/wp-content/uploads/2014/08/5-5_vum_32bit_odbc_4.jpg)](/wp-content/uploads/2014/08/5-5_vum_32bit_odbc_4.jpg) [![5.5_VUM_32bit_ODBC_5](/wp-content/uploads/2014/08/5-5_vum_32bit_odbc_5.jpg)](/wp-content/uploads/2014/08/5-5_vum_32bit_odbc_5.jpg) [![5.5_VUM_32bit_ODBC_6](/wp-content/uploads/2014/08/5-5_vum_32bit_odbc_6.jpg)](/wp-content/uploads/2014/08/5-5_vum_32bit_odbc_6.jpg) [![5.5_VUM_32bit_ODBC_7](/wp-content/uploads/2014/08/5-5_vum_32bit_odbc_7.jpg)](/wp-content/uploads/2014/08/5-5_vum_32bit_odbc_7.jpg) [![5.5_VUM_32bit_ODBC_8](/wp-content/uploads/2014/08/5-5_vum_32bit_odbc_8.jpg)](/wp-content/uploads/2014/08/5-5_vum_32bit_odbc_8.jpg) [![5.5_VUM_32bit_ODBC_9](/wp-content/uploads/2014/08/5-5_vum_32bit_odbc_9.jpg)](/wp-content/uploads/2014/08/5-5_vum_32bit_odbc_9.jpg) [![5.5_VUM_32bit_ODBC_10](/wp-content/uploads/2014/08/5-5_vum_32bit_odbc_10.jpg)](/wp-content/uploads/2014/08/5-5_vum_32bit_odbc_10.jpg)

**Install vSphere Update Manager**

1. Make sure the vCenter 5.5 Update 1 ISO image has been mounted to the CDROM of the Windows Server 2012 R2 Virtual Machine.
2. Open the console of the new vCenter VM running Windows Server 2012 R2 and login with the AD “vCenter” service account.
3. Browse to the CDROM and select the “autorun.exe” file and “Run as Administrator”.
4. In the VMware vSphere 5.5 vCenter Installer window, select “vSphere Update Manager” from the “VMware vCenter Support Tools” and press “Install”.
5. Select “OK”.
6. Press “Next”.
7. Select “I accept the terms in the license agreement” and press “Next”.
8. Deselect “Download updates from default sources immediately after installation” and press “Next”.
9. Enter the vCenter “IP Address”, “Username” (service account) and “Password” and press “Next”.
10. Select “Use an existing supported database” and select “VUMDB” from the “DSN” drop down menu.  Press “Next”.
11. Enter the “vpxuser” as the “Database Username” and the “Database Password” and then press “Next”.
12. Select the vCenter IP Address from the drop down menu and select “Yes, I have Internet connection and I want to configure proxy settings now” if you have a proxy.  Then press “Next”.
13. Enter the proxy settings and then press “Next”.
14. Change the Install and Patch locations to “E:” and press “Next”.  Make sure E: has enough capacity for storing patches (120GB).
15. Press “Install”.
16. After the installation has completed, press “Finish”.
17. You now have to enable the vUM plugin from your vSphere C# client and configure the baselines, then attach them to hosts and VMs for scanning and remediation.  An example of this is detailed in Part 10.

[![5.5_VUM_1](/wp-content/uploads/2014/08/5-5_vum_1.jpg)](/wp-content/uploads/2014/08/5-5_vum_1.jpg) [![5.5_VUM_2](/wp-content/uploads/2014/08/5-5_vum_2.jpg)](/wp-content/uploads/2014/08/5-5_vum_2.jpg) [![5.5_VUM_3](/wp-content/uploads/2014/08/5-5_vum_3.jpg)](/wp-content/uploads/2014/08/5-5_vum_3.jpg) [![5.5_VUM_4](/wp-content/uploads/2014/08/5-5_vum_4.jpg)](/wp-content/uploads/2014/08/5-5_vum_4.jpg) [![5.5_VUM_5](/wp-content/uploads/2014/08/5-5_vum_5.jpg)](/wp-content/uploads/2014/08/5-5_vum_5.jpg) [![5.5_VUM_6](/wp-content/uploads/2014/08/5-5_vum_6.jpg)](/wp-content/uploads/2014/08/5-5_vum_6.jpg) [![5.5_VUM_7](/wp-content/uploads/2014/08/5-5_vum_7.jpg)](/wp-content/uploads/2014/08/5-5_vum_7.jpg) [![5.5_VUM_8](/wp-content/uploads/2014/08/5-5_vum_8.jpg)](/wp-content/uploads/2014/08/5-5_vum_8.jpg) [![5.5_VUM_9](/wp-content/uploads/2014/08/5-5_vum_9.jpg)](/wp-content/uploads/2014/08/5-5_vum_9.jpg) [![5.5_VUM_10](/wp-content/uploads/2014/08/5-5_vum_10.jpg)](/wp-content/uploads/2014/08/5-5_vum_10.jpg) [![5.5_VUM_11](/wp-content/uploads/2014/08/5-5_vum_11.jpg)](/wp-content/uploads/2014/08/5-5_vum_11.jpg) [![5.5_VUM_12](/wp-content/uploads/2014/08/5-5_vum_12.jpg)](/wp-content/uploads/2014/08/5-5_vum_12.jpg) [![5.5_VUM_13](/wp-content/uploads/2014/08/5-5_vum_13.jpg)](/wp-content/uploads/2014/08/5-5_vum_13.jpg)

**Install vSphere Syslog Collector**

1. In the VMware vSphere 5.5 vCenter Installer window, select “vSphere Syslog Collector” from the “VMware vCenter Support Tools” and press “Install”.
2. Select “OK”.
3. Press “Next”.
4. Change the Install and Repository locations to “F:” and press “Next”.  Make sure F: has enough capacity for storing logs (40GB).  This will vary based upon the size of the log rotation and number of log rotations to keep.
5. Press “Next”.
6. Select “VMware vCenter Server installation” and then press “Next”.
7. Enter the vCenter “IP Address”, “Username” (service account) and “Password” and press “Next”.
8. Press “Yes” to accept the vCenter Server SSL Certificate.
9. Press “Next”.
10. Select the vCenter IP Address from the drop down menu and press “Next”.
11. Press “Install”.
12. After the installation has completed, press “Finish”.

[![5.5_Syslog_1](/wp-content/uploads/2014/08/5-5_syslog_1.jpg)](/wp-content/uploads/2014/08/5-5_syslog_1.jpg) [![5.5_Syslog_2](/wp-content/uploads/2014/08/5-5_syslog_2.jpg)](/wp-content/uploads/2014/08/5-5_syslog_2.jpg) [![5.5_Syslog_3](/wp-content/uploads/2014/08/5-5_syslog_3.jpg)](/wp-content/uploads/2014/08/5-5_syslog_3.jpg) [![5.5_Syslog_4](/wp-content/uploads/2014/08/5-5_syslog_4.jpg)](/wp-content/uploads/2014/08/5-5_syslog_4.jpg) [![5.5_Syslog_5](/wp-content/uploads/2014/08/5-5_syslog_5.jpg)](/wp-content/uploads/2014/08/5-5_syslog_5.jpg) [![5.5_Syslog_6](/wp-content/uploads/2014/08/5-5_syslog_6.jpg)](/wp-content/uploads/2014/08/5-5_syslog_6.jpg) [![5.5_Syslog_7](/wp-content/uploads/2014/08/5-5_syslog_7.jpg)](/wp-content/uploads/2014/08/5-5_syslog_7.jpg) [![5.5_Syslog_8](/wp-content/uploads/2014/08/5-5_syslog_8.jpg)](/wp-content/uploads/2014/08/5-5_syslog_8.jpg) [![5.5_Syslog_9](/wp-content/uploads/2014/08/5-5_syslog_9.jpg)](/wp-content/uploads/2014/08/5-5_syslog_9.jpg) [![5.5_Syslog_10](/wp-content/uploads/2014/08/5-5_syslog_10.jpg)](/wp-content/uploads/2014/08/5-5_syslog_10.jpg) [![5.5_Syslog_11](/wp-content/uploads/2014/08/5-5_syslog_11.jpg)](/wp-content/uploads/2014/08/5-5_syslog_11.jpg)

**Update the Syslog configuration on each ESXi Host**

1. Open the Web Client of vCenter 5.5 and login as an administrator.
2. Select each host and press the “Manage” object.  Then “Settings” and the “Advanced System Settings”.
3. Scroll down to the “Syslog” area.
4. Set “Syslog.global.logDirUnique” to “True”.
5. Set “Syslog.global.logHost” to “tcp://&lt;IP Address of vCenter Server&gt;:514”
6. Once you have configured each host, browse to the vCenter Repository Directory configured earlier and verify each host has a directory with log files in it.

[![ESXi_Syslog_1](/wp-content/uploads/2014/08/esxi_syslog_1.jpg)](/wp-content/uploads/2014/08/esxi_syslog_1.jpg)
