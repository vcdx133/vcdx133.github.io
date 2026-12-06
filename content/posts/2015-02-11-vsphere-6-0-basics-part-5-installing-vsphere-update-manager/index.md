---
title: "vSphere 6.0 Basics – Part 5 – Installing vSphere Update Manager"
date: "2015-02-11T15:36:43+03:00"
lastmod: "2017-09-08T10:56:49-04:00"
slug: "vsphere-6-0-basics-part-5-installing-vsphere-update-manager"
url: "/2015/02/11/vsphere-6-0-basics-part-5-installing-vsphere-update-manager/"
description: "This is part 5 of the vSphere 6.0 Basics, detailing the installation of vSphere Update Manager on Windows Server 2012 R2."
categories:
  - "VMware"
tags:
  - "vSphere 6.0"
  - "vSphere Update Manager 6.0"
  - "vSphere Update Manager Client"
  - "vSphere Update Manager Download Service"
  - "vSphere Update Manager Server"
wp_id: 3580
showComments: true
featureimage: "feature.jpg"
---

This is part 5 of the vSphere 6.0 Basics, detailing the installation of vSphere Update Manager on Windows Server 2012 R2.

This is a 6 part series, describing the installation basics of vSphere 6.0:

1. [vSphere 6.0 Basics – Part 1 – ESXi Install](https://vcdx133.com/2015/02/04/vsphere-6-0-basics-part-1-esxi-install/)
2. [vSphere 6.0 Basics – Part 2 – vSphere Client Install](https://vcdx133.com/2015/02/05/vsphere-6-0-basics-part-2-vsphere-client-install/)
3. [vSphere 6.0 Basics – Part 3 – vCenter Server Appliance Install](https://vcdx133.com/2015/02/06/vsphere-6-0-basics-part-3-vcenter-server-appliance-install/)
4. [vSphere 6.0 Basics – Part 4 – vCenter Server Install with Windows Server 2012 R2](https://vcdx133.com/2015/02/10/vsphere-6-0-basics-part-4-installing-vcenter-server-with-windows-server-2012-r2/)
5. [vSphere 6.0 Basics – Part 5 – vSphere Update Manager](https://vcdx133.com/2015/02/11/vsphere-6-0-basics-part-5-installing-vsphere-update-manager/)
6. [vSphere 6.0 Basics – Part 6 – vSphere Authentication Proxy](https://vcdx133.com/2015/02/12/vsphere-6-0-basics-part-6-installing-vsphere-authentication-proxy/)

This post has been constructed using the vSphere 6.0 Release Candidate (RC – Build 2172336)

*vSphere Update Manager has become more complicated from an installation perspective, you have to install the vUM Server, Download Service (optional – UMDS – previously not listed in the GUI) and Client as separate binaries.  If deployed, the Server and Download Service instances must be on separate servers.*

*The RC version of the vSphere Client does not support vSphere Update Manager, you must use the vSphere Update Manager Client to configure vUM.*

*As in previous versions, the **optional** vUM Download Service is used to provide a **central repository** for multiple vCenter Servers with vSphere Update Manager Server.*

*If you use vCSA and want vUM, you will have to install the vUM service on Windows Server 2012 R2 infrastructure and specify the vCSA details during the vUM install.*

**Prerequisites**

- Functioning vCenter Server 6.0 (Windows Server 2012 R2 install or vCSA)
- [Two Customised Windows Server 2012 R2 server Operating System (for vSphere 5.5, but applicable to vSphere 6.0 also)](https://vcdx133.com/2014/07/26/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-2-os-build/)
- You have the vSphere Infrastructure Management Release Candidate (RC – Build 2172336) or the General Availability (GA – March 2015) ISO image.

**Install the vSphere Update Manager Server**

1. Mount or extract the VIM 6.0 ISO image to the Microsoft Windows Server 2012 R2 system.
2. Execute the **“autorun.exe”** file.
3. In the **“VMware vCenter Installer”** window, select the **“Server”** object under the **“vSphere Update Manager”** option.  Tick the **“Embedded Database Option”** and press the **“Install”** button.
4. Select your language (default “English (United States)”) and press **“OK”**.
5. In the **“VMware vSphere Update Manager”** window, press **“Next”**.
6. Accept the licence agreement and select **“Next”**.
7. In the **“Support Information”** window, deselect the **“Download updates”** option and press **“Next”**.
8. In the **“vCenter Server Information”** window, enter the vCenter server **“Name”**, **“HTTP Port”**, **“Username”**, **“Password”** and then press **“Next”**.
9. In the **“VMware vSphere Update Manager Port Settings”** window, select the vUM identity, ports, proxy settings and then press **“Next”**.
10. In the **“Destination Folder”** window, change the destination folders if required and then press **“Next”**.
11. Press **“OK”** to the **“Free space on the selected drive is less than 120GB”** message.
12. In the **“Ready to Install the Program”** window, press **“Install”**.
13. In the **“InstallShield Wizard Completed”** window, press **“Finish”**.

[![vUM_6.0_Server_1](/wp-content/uploads/2015/02/vum_6-0_server_1.jpg)](/wp-content/uploads/2015/02/vum_6-0_server_1.jpg) [![vUM_6.0_Server_2](/wp-content/uploads/2015/02/vum_6-0_server_2.jpg)](/wp-content/uploads/2015/02/vum_6-0_server_2.jpg) [![vUM_6.0_Server_3](/wp-content/uploads/2015/02/vum_6-0_server_3.jpg)](/wp-content/uploads/2015/02/vum_6-0_server_3.jpg) [![vUM_6.0_Server_4](/wp-content/uploads/2015/02/vum_6-0_server_4.jpg)](/wp-content/uploads/2015/02/vum_6-0_server_4.jpg) [![vUM_6.0_Server_5](/wp-content/uploads/2015/02/vum_6-0_server_5.jpg)](/wp-content/uploads/2015/02/vum_6-0_server_5.jpg) [![vUM_6.0_Server_6](/wp-content/uploads/2015/02/vum_6-0_server_6.jpg)](/wp-content/uploads/2015/02/vum_6-0_server_6.jpg) [![vUM_6.0_Server_7](/wp-content/uploads/2015/02/vum_6-0_server_7.jpg)](/wp-content/uploads/2015/02/vum_6-0_server_7.jpg) [![vUM_6.0_Server_8](/wp-content/uploads/2015/02/vum_6-0_server_8.jpg)](/wp-content/uploads/2015/02/vum_6-0_server_8.jpg) [![vUM_6.0_Server_9](/wp-content/uploads/2015/02/vum_6-0_server_9.jpg)](/wp-content/uploads/2015/02/vum_6-0_server_9.jpg) [![vUM_6.0_Server_10](/wp-content/uploads/2015/02/vum_6-0_server_10.jpg)](/wp-content/uploads/2015/02/vum_6-0_server_10.jpg) [![vUM_6.0_Server_11](/wp-content/uploads/2015/02/vum_6-0_server_11.jpg)](/wp-content/uploads/2015/02/vum_6-0_server_11.jpg)

**Install the vSphere Update Manager Download Service (UMDS)**

1. Mount or extract the VIM 6.0 ISO image to the Microsoft Windows Server 2012 R2 system that will be used for the **“Download Service”**.  Note: the Microsoft .NET Framework 3.5 SP1 is required to be installed before you begin, there is an install option built-in, but it requires access to the Internet.
2. Execute the **“autorun.exe”** file.
3. In the **“VMware vCenter Installer”** window, select the **“Download Service”** object under the **“vSphere Update Manager”** option.  Tick the **“Embedded Database Option”** and press the **“Install”** button.
4. Wait for the automated **“SQL Server 2012 Setup”** to complete.
5. Select your language (default “English (United States)”) and press **“OK”**.
6. In the **“License Agreement”** window, accept the licence agreement and select ****“Next”****.
7. In the **“Proxy Settings”** window, configure the proxy settings if necessary and select ****“Next”****.
8. In the **“Destination Folder”** window, change the destination folders if required and then press **“Next”**.
9. Press **“OK”** to the **“Free space on the selected drive is less than 120GB”** message.
10. In the **“Ready to Install the Program”** window, press **“Install”**.
11. In the **“InstallShield Wizard Completed”** window, press **“Finish”**.
12. Open a Windows Command Prompt and change directory to **“&lt;Install Drive&gt;/Program Files x86/VMware/Infrastructure/Update Manager”** and run the **“vmware-umds.exe”** command with options to configure the repository and URL (this URL will be used in the next section).  Test the URL from the UMDS server **IE browser** to ensure that it functions.

[![vUM_6.0_Download_1](/wp-content/uploads/2015/02/vum_6-0_download_1.jpg)](/wp-content/uploads/2015/02/vum_6-0_download_1.jpg) [![vUM_6.0_Download_2](/wp-content/uploads/2015/02/vum_6-0_download_2.jpg)](/wp-content/uploads/2015/02/vum_6-0_download_2.jpg) [![vUM_6.0_Download_3](/wp-content/uploads/2015/02/vum_6-0_download_3.jpg)](/wp-content/uploads/2015/02/vum_6-0_download_3.jpg) [![vUM_6.0_Download_4](/wp-content/uploads/2015/02/vum_6-0_download_4.jpg)](/wp-content/uploads/2015/02/vum_6-0_download_4.jpg) [![vUM_6.0_Download_5](/wp-content/uploads/2015/02/vum_6-0_download_5.jpg)](/wp-content/uploads/2015/02/vum_6-0_download_5.jpg) [![vUM_6.0_Download_6](/wp-content/uploads/2015/02/vum_6-0_download_6.jpg)](/wp-content/uploads/2015/02/vum_6-0_download_6.jpg) [![vUM_6.0_Download_7](/wp-content/uploads/2015/02/vum_6-0_download_7.jpg)](/wp-content/uploads/2015/02/vum_6-0_download_7.jpg) [![vUM_6.0_Download_8](/wp-content/uploads/2015/02/vum_6-0_download_8.jpg)](/wp-content/uploads/2015/02/vum_6-0_download_8.jpg) [![vUM_6.0_Download_9](/wp-content/uploads/2015/02/vum_6-0_download_9.jpg)](/wp-content/uploads/2015/02/vum_6-0_download_9.jpg) [![vUM_6.0_Download_10](/wp-content/uploads/2015/02/vum_6-0_download_10.jpg)](/wp-content/uploads/2015/02/vum_6-0_download_10.jpg)[![vUM_6.0_Download_11](/wp-content/uploads/2015/02/vum_6-0_download_11.jpg)](/wp-content/uploads/2015/02/vum_6-0_download_11.jpg)

**Install the vSphere Update Manager Client**

1. Mount or extract the VIM 6.0 ISO image to the Microsoft Windows Server 2012 R2 system that will be used for the **“Client”**.
2. Execute the **“autorun.exe”** file.
3. In the **“VMware vCenter Installer”** window, select the **“Client”** object under the **“vSphere Update Manager”** option and press the **“Install”** button.
4. Select your language (default “English (United States)”) and press **“OK”**.
5. In the **“Welcome to the installation wizard for vSphere Update Manager Client”** window, press **“Next”**.
6. In the **“End User License Agreement”** window, accept the licence agreement and select **“Next”**.
7. In the **“Destination Folder”** window, change the destination folders if required and then press **“Next”**.
8. In the **“Ready to Install the Program”** window, press **“Install”**.
9. In the **“Installation Completed”** window, press **“Finish”**.
10. From the Desktop, double-click on the **“VMware vSphere Update Manager Client”** icon.
11. In the **“VUM Client”** login window, enter the vCenter Server details, username and password and press **“Login”**.
12. If the vCenter Server has the vUM service configured, the main VUM Client window will have an **“Update Manager”** tab.  If there is no vUM service configured, the main VUM Client window will only have the **“Permissions”** and **“Tasks & Events”** tabs.
13. Select the **“Admin View”,** then select the **“Configuration”** tab and the “Download Settings” object.
14. Use the **“Download Sources”** **“Direct Connection to Internet”** for non-UMDS topologies.  Select **“Use a shared repository”** if the vSphere Update Manager Download Service (UMDS) has been configured.  Enter the **UMDS URL** configured in the previous section, press the **“Validate URL”** button and then press **“Apply”**.  Do this for each individual vCenter Server that has the vUM Server installed.

[![vUM_6.0_Client_1](/wp-content/uploads/2015/02/vum_6-0_client_1.jpg)](/wp-content/uploads/2015/02/vum_6-0_client_1.jpg) [![vUM_6.0_Client_2](/wp-content/uploads/2015/02/vum_6-0_client_2.jpg)](/wp-content/uploads/2015/02/vum_6-0_client_2.jpg) [![vUM_6.0_Client_3](/wp-content/uploads/2015/02/vum_6-0_client_3.jpg)](/wp-content/uploads/2015/02/vum_6-0_client_3.jpg) [![vUM_6.0_Client_4](/wp-content/uploads/2015/02/vum_6-0_client_4.jpg)](/wp-content/uploads/2015/02/vum_6-0_client_4.jpg) [![vUM_6.0_Client_5](/wp-content/uploads/2015/02/vum_6-0_client_5.jpg)](/wp-content/uploads/2015/02/vum_6-0_client_5.jpg) [![vUM_6.0_Client_6](/wp-content/uploads/2015/02/vum_6-0_client_6.jpg)](/wp-content/uploads/2015/02/vum_6-0_client_6.jpg) [![vUM_6.0_Client_7](/wp-content/uploads/2015/02/vum_6-0_client_7.jpg)](/wp-content/uploads/2015/02/vum_6-0_client_7.jpg)[![vUM_6.0_Client_11](/wp-content/uploads/2015/02/vum_6-0_client_111.jpg)](/wp-content/uploads/2015/02/vum_6-0_client_111.jpg) [![vUM_6.0_Client_8](/wp-content/uploads/2015/02/vum_6-0_client_8.jpg)](/wp-content/uploads/2015/02/vum_6-0_client_8.jpg) [![vUM_6.0_Client_9](/wp-content/uploads/2015/02/vum_6-0_client_9.jpg)](/wp-content/uploads/2015/02/vum_6-0_client_9.jpg) [![vUM_6.0_Client_10](/wp-content/uploads/2015/02/vum_6-0_client_10.jpg)](/wp-content/uploads/2015/02/vum_6-0_client_10.jpg)[![vUM_6.0_Client_12](/wp-content/uploads/2015/02/vum_6-0_client_12.jpg)](/wp-content/uploads/2015/02/vum_6-0_client_12.jpg) [![vUM_6.0_Client_13](/wp-content/uploads/2015/02/vum_6-0_client_13.jpg)](/wp-content/uploads/2015/02/vum_6-0_client_13.jpg)
