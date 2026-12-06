---
title: "vCD Installation Guide – Part 3 – SQL Server 2012"
date: "2014-09-27T19:41:57+03:00"
lastmod: "2017-09-15T12:14:10-04:00"
slug: "vcd-installation-guide-part-3-sql-server-2012"
url: "/2014/09/27/vcd-installation-guide-part-3-sql-server-2012/"
description: "This is part 3 of the vCD Installation guide, describing the installation of the vCloud Director Database: SQL Server 2012 running on Windows Server 2012."
categories:
  - "Microsoft"
  - "VMware"
tags:
  - "SQL Server 2012"
  - "vCloud Director Database"
  - "Windows Server 2012 R2"
wp_id: 2166
showComments: false
featureimage: "feature.jpg"
---

This is part 3 of the vCD Installation guide, describing the installation of the vCloud Director Database: SQL Server 2012 running on Windows Server 2012.

This is a five part series describing the steps to install and configure the components of vCloud Director 5.1:

- [vCD Installation Guide – Part 1 – Preparation](https://vcdx133.com/2014/09/20/vcd-installation-guide-part-1-preparation/)
- [vCD Installation Guide – Part 2 – vCNS](https://vcdx133.com/2014/09/20/vcd-installation-guide-part-2-vcns/)
- [vCD Installation Guide – Part 3 – SQL Server 2012](https://vcdx133.com/2014/09/27/vcd-installation-guide-part-3-sql-server-2012/)
- [vCD Installation Guide – Part 4 – RHELS 6.3](https://vcdx133.com/2014/09/30/vcd-installation-guide-part-4-rhels-6-3/)
- [vCD Installation Guide – Part 5 – Application](https://vcdx133.com/2014/10/01/vcd-installation-guide-part-5-application/)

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
5. Configure the vNIC: IP Address, Netmask, Gateway and DNS servers.
6. Disable Internet Explorer Enhanced Security.
7. Change the computer name and add to Active Directory.
8. Move the Computer object to the “vCD” OU in AD (Domain Admin task).
9. Install Anti-Virus and set the “vCD” AV policy (Information Security task).
10. Check that the server licence is activated from the KMS server.
11. Check that the server has been updated with the latest patches from the WSUS server.
12. From “Server Manager”, select “Tools” and then “Computer Management”.
13. Within the “Computer Management” window, select the “Disk Management” object.  Browse to the “Unknown” 40GB Disk and place it “Online”, then “Initialise” with “GPT” and finally create a “Simple Volume” that will map to E:.
14. Within the “Computer Management” window, select the “Local Users & Groups” object.  Browse to the “Administrator” Group and add the administrator groups and users that will manage this vCenter.  In particular, your service account for vCenter must be added.

[![5.5_W2K12_10](/wp-content/uploads/2014/07/5-5_w2k12_10.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_10.jpg) [![5.5_W2K12_11](/wp-content/uploads/2014/07/5-5_w2k12_11.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_11.jpg) [![5.5_W2K12_12](/wp-content/uploads/2014/07/5-5_w2k12_12.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_12.jpg) [![5.5_W2K12_13](/wp-content/uploads/2014/07/5-5_w2k12_13.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_13.jpg) [![5.5_W2K12_14](/wp-content/uploads/2014/07/5-5_w2k12_14.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_14.jpg) [![5.5_W2K12_26](/wp-content/uploads/2014/07/5-5_w2k12_26.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_26.jpg) [![5.5_W2K12_27](/wp-content/uploads/2014/07/5-5_w2k12_27.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_27.jpg) [![5.5_W2K12_28](/wp-content/uploads/2014/07/5-5_w2k12_28.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_28.jpg) [![5.5_W2K12_29](/wp-content/uploads/2014/07/5-5_w2k12_29.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_29.jpg) [![5.5_W2K12_30](/wp-content/uploads/2014/07/5-5_w2k12_30.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_30.jpg) [![5.5_W2K12_31](/wp-content/uploads/2014/07/5-5_w2k12_31.jpg)](/wp-content/uploads/2014/07/5-5_w2k12_31.jpg)

**Install SQL Server 2012**

1. Check that the SQL Server 2012 ISO image is connected to the CDROM of the vCD DB Virtual Machine.
2. Open the DVD Drive and run “Setup.exe” with the “Run as administrator” option.
3. In the “Installation” window, select the “New SQL Server stand-alone installation or add features to an existing installation”.
4. In the “Setup Support Rules”, verify all operations have completed with “Passes” and then press the “OK” button.
5. In the “Product Key” window, select the valid licencing option and press the “Next” button.
6. In the “Licence Terms” window, accept the licence terms and press the “Next” button.
7. In the “Product Updates” window, press the “Next” button.
8. In the “Setup Support Rules” window, verify all operations have completed with “Passes” and then press the “Next” button.
9. In the “Setup Role” window, select “SQL Server Feature Installation” and press “Next”.
10. In the “Feature Selection” window, select “Database Engine Services”, “Client Tools Connectivity”, “Integration Services” and “Management Tools Complete” and then press “Next”.
11. In the “Installation Rules” window, verify all operations have completed with “Passes” and then press the “Next” button.
12. In the “Instance Configuration” window, select “Default Instance” and then press the “Next” button.
13. In the “Disk Space Requirements” window, press the “Next” button.
14. In the “Server Configuration” window, select the “Service Accounts” tab and set the “SQL Server Agent”, “SQL Server Database Engine” and “SQL Server Integration Services 11.0” to “Automatic.  Then press “Next”.
15. In the “Database Engine Configuration” window, select the “Server Configuration” tab and select “Mixed Mode” and set the “sa” account password.  Then “Add Current User” and press the “Next” button.
16. In the “Error Reporting” window, press the “Next” button.
17. In the “Installation Configuration Rules” window, verify all operations have completed with “Passes” and then press the “Next” button.
18. In the “Ready to Install” window, press the “Install” button.
19. In the “Complete” window, verify the message “Your SQL Server 2012 installation completed successfully with product updates” is present and then press the “Close” button.

[![SQL_Server_2012_Install_1](/wp-content/uploads/2014/09/sql_server_2012_install_1.jpg)](/wp-content/uploads/2014/09/sql_server_2012_install_1.jpg) [![SQL_Server_2012_Install_2](/wp-content/uploads/2014/09/sql_server_2012_install_2.jpg)](/wp-content/uploads/2014/09/sql_server_2012_install_2.jpg) [![SQL_Server_2012_Install_3](/wp-content/uploads/2014/09/sql_server_2012_install_3.jpg)](/wp-content/uploads/2014/09/sql_server_2012_install_3.jpg) [![SQL_Server_2012_Install_4](/wp-content/uploads/2014/09/sql_server_2012_install_4.jpg)](/wp-content/uploads/2014/09/sql_server_2012_install_4.jpg) [![SQL_Server_2012_Install_5](/wp-content/uploads/2014/09/sql_server_2012_install_5.jpg)](/wp-content/uploads/2014/09/sql_server_2012_install_5.jpg) [![SQL_Server_2012_Install_6](/wp-content/uploads/2014/09/sql_server_2012_install_6.jpg)](/wp-content/uploads/2014/09/sql_server_2012_install_6.jpg) [![SQL_Server_2012_Install_7](/wp-content/uploads/2014/09/sql_server_2012_install_7.jpg)](/wp-content/uploads/2014/09/sql_server_2012_install_7.jpg) [![SQL_Server_2012_Install_8](/wp-content/uploads/2014/09/sql_server_2012_install_8.jpg)](/wp-content/uploads/2014/09/sql_server_2012_install_8.jpg) [![SQL_Server_2012_Install_9](/wp-content/uploads/2014/09/sql_server_2012_install_9.jpg)](/wp-content/uploads/2014/09/sql_server_2012_install_9.jpg) [![SQL_Server_2012_Install_10](/wp-content/uploads/2014/09/sql_server_2012_install_10.jpg)](/wp-content/uploads/2014/09/sql_server_2012_install_10.jpg) [![SQL_Server_2012_Install_11](/wp-content/uploads/2014/09/sql_server_2012_install_11.jpg)](/wp-content/uploads/2014/09/sql_server_2012_install_11.jpg) [![SQL_Server_2012_Install_12](/wp-content/uploads/2014/09/sql_server_2012_install_12.jpg)](/wp-content/uploads/2014/09/sql_server_2012_install_12.jpg) [![SQL_Server_2012_Install_13](/wp-content/uploads/2014/09/sql_server_2012_install_13.jpg)](/wp-content/uploads/2014/09/sql_server_2012_install_13.jpg) [![SQL_Server_2012_Install_14](/wp-content/uploads/2014/09/sql_server_2012_install_14.jpg)](/wp-content/uploads/2014/09/sql_server_2012_install_14.jpg) [![SQL_Server_2012_Install_15](/wp-content/uploads/2014/09/sql_server_2012_install_15.jpg)](/wp-content/uploads/2014/09/sql_server_2012_install_15.jpg) [![SQL_Server_2012_Install_16](/wp-content/uploads/2014/09/sql_server_2012_install_16.jpg)](/wp-content/uploads/2014/09/sql_server_2012_install_16.jpg) [![SQL_Server_2012_Install_17](/wp-content/uploads/2014/09/sql_server_2012_install_17.jpg)](/wp-content/uploads/2014/09/sql_server_2012_install_17.jpg) [![SQL_Server_2012_Install_18](/wp-content/uploads/2014/09/sql_server_2012_install_18.jpg)](/wp-content/uploads/2014/09/sql_server_2012_install_18.jpg) [![SQL_Server_2012_Install_19](/wp-content/uploads/2014/09/sql_server_2012_install_19.jpg)](/wp-content/uploads/2014/09/sql_server_2012_install_19.jpg)

**Configure SQL Server 2012 for vCloud Director 5.1**

1. Press the Start button of Windows Server and select the “SQL Server Management Studio” icon.
2. Access the Database server with “SQL Server Authentication” and the “sa” login by pressing “Connect”.
3. Press the “New Query” button.
4. Access the following “Configure a Microsoft SQL Server Database” page of the [VMware vCD documentation site](https://web.archive.org/web/20140925235945/http://pubs.vmware.com/vcd-51/index.jsp#com.vmware.vcloud.install.doc_51/GUID-C3C2E2DA-D760-413A-AA8A-A4BC674C068F.html) and paste the defined queries into the “SQL Query” window and press “Execute”. Check the following settings before executing the query: vCloud Database and Log Filenames and the vCloud user Password.

[![SQL_Server_2012_Config_1](/wp-content/uploads/2014/09/sql_server_2012_config_1.jpg)](/wp-content/uploads/2014/09/sql_server_2012_config_1.jpg) [![SQL_Server_2012_Config_2](/wp-content/uploads/2014/09/sql_server_2012_config_2.jpg)](/wp-content/uploads/2014/09/sql_server_2012_config_2.jpg) [![SQL_Server_2012_Config_3](/wp-content/uploads/2014/09/sql_server_2012_config_3.jpg)](/wp-content/uploads/2014/09/sql_server_2012_config_3.jpg) [![SQL_Server_2012_Config_4](/wp-content/uploads/2014/09/sql_server_2012_config_4.jpg)](/wp-content/uploads/2014/09/sql_server_2012_config_4.jpg)

You are now ready to begin with the vCD Application RHEL Server build in [Part 4](https://vcdx133.com/2014/09/30/vcd-installation-guide-part-4-rhels-6-3/).

**Other Resources**

- [Pluralsight courses “vCloud Director 5.1 – Install and Configure” and “vCloud Director 5.1 – Manage & Monitor” by Chris Wahl](http://pluralsight.com/training/Authors/Details/chris-wahl)
- [vCloud Director 101 series by David Hill](http://www.davidhill.co/2012/02/vmware-vcloud-director-101-overview-part-1/)
- [vCloud Director Journey series by Mike Laverick](http://www.mikelaverick.com/cloud-journal-archive/)
- [vCloud Director Installation Guide by Brian Smith](https://web.archive.org/web/20141215050950/http://bsmith9999.blogspot.com/2012/09/buildinstall-vmware-vcloud-51-on-rhel-62.html)
