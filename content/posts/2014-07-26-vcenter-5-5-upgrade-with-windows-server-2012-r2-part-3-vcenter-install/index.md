---
title: "vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 3 – vCenter Install"
date: "2014-07-26T12:20:07+03:00"
lastmod: "2017-09-15T12:25:27-04:00"
slug: "vcenter-5-5-upgrade-with-windows-server-2012-r2-part-3-vcenter-install"
url: "/2014/07/26/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-3-vcenter-install/"
description: "This is part 3 of the vCenter 5.1 to 5.5 Update 1c upgrade, detailing the vCenter 5.5 Installation."
categories:
  - "VMware"
tags:
  - "Inventory Service"
  - "SSO"
  - "vCenter"
  - "VMware"
  - "VMware vSphere"
  - "vSphere 5.5"
  - "Web Client"
  - "Windows Server 2012 R2"
wp_id: 1015
showComments: false
featureimage: "feature.jpg"
---

This is part 3 of the vCenter 5.1 to 5.5 Update 1c upgrade, detailing the vCenter 5.5 Installation.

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

- Prepare the vSphere Management Cluster
- Shutdown the existing vCenter services and re-purpose the existing hybrid vCenter/Database server to be a dedicated Database server.
- Windows Server 2012 R2 server Operating System installation
- Customise the Windows Server 2012 R2 OS
- Install the .Net Framework 3.5 Features
- Install and Configure the 64-bit DSN
- Import the SSL directory from the original vCenter server
- If you used custom ports in vCenter 5.1, then make sure you know what they are, so that you can configure them here.  You will have to modify your firewall rules since the vCenter services are now centralised.

**Install the vCenter Single Sign-On Service**

1. Make sure the vCenter 5.5 Update 1 ISO image has been mounted to the CDROM of the Windows Server 2012 R2 Virtual Machine.
2. Open the console of the new vCenter VM running Windows Server 2012 R2 and login with the AD “vCenter” service account.
3. Browse to the CDROM and select the “autorun.exe” file and “Run as Administrator”.
4. In the VMware vSphere 5.5 vCenter Installer window, select “vCenter Single Sign-On” from the “Custom Install” and press “Install”.
5. Select “Next”.
6. Accept the licence agreement and select “Next”.
7. Make sure the “Host name” is displayed, “FQDN” is displayed, “IP Address” is displayed, “Machine is joined to &lt;domain&gt;” has a green tick and “DNS resolution is successful” has a green tick.
8. Make sure “Add &lt;domain&gt; as a native Active Directory identity source” is ticked and then press “Next”.
9. Select “vCenter Single Sign-On for your first vCenter Server” is selected and press “Next”.
10. Create the password for “administrator@vsphere.local”.  It should be complex, with upper case, lower case, numerals and one special character (recommend “!”, this is because in SSO 5.1 other special characters caused the SSO scripts to fail – not sure if this is true for 5.5).  **WARNING: record this password in a safe place, it is the master key to your entire vCenter infrastructure.**
11. Enter the “Site name” and press “Next”.
12. If you use custom ports, configure it here.  Select “Next”.
13. Change the “Destination folder” to E:\ and select “Next”.
14. Select “Install”.
15. Select “Finish”.
16. Open the Services application and verify that the VMware “Certificate”, “Directory”, “Identity Management”, “Kdc” and “Security Token” services are installed and running.

[![5.5_VIM_SSO_1](/wp-content/uploads/2014/07/5-5_vim_sso_1-e1406282740326.jpg)](/wp-content/uploads/2014/07/5-5_vim_sso_1.jpg) [![5.5_VIM_SSO_2](/wp-content/uploads/2014/07/5-5_vim_sso_2.jpg)](/wp-content/uploads/2014/07/5-5_vim_sso_2.jpg) [![5.5_VIM_SSO_3](/wp-content/uploads/2014/07/5-5_vim_sso_3.jpg)](/wp-content/uploads/2014/07/5-5_vim_sso_3.jpg) [![5.5_VIM_SSO_4](/wp-content/uploads/2014/07/5-5_vim_sso_4.jpg)](/wp-content/uploads/2014/07/5-5_vim_sso_4.jpg) [![5.5_VIM_SSO_5](/wp-content/uploads/2014/07/5-5_vim_sso_5.jpg)](/wp-content/uploads/2014/07/5-5_vim_sso_5.jpg) [![5.5_VIM_SSO_6](/wp-content/uploads/2014/07/5-5_vim_sso_6.jpg)](/wp-content/uploads/2014/07/5-5_vim_sso_6.jpg) [![5.5_VIM_SSO_7](/wp-content/uploads/2014/07/5-5_vim_sso_71.jpg)](/wp-content/uploads/2014/07/5-5_vim_sso_71.jpg)[![5.5_VIM_SSO_8](/wp-content/uploads/2014/07/5-5_vim_sso_8.jpg)](/wp-content/uploads/2014/07/5-5_vim_sso_8.jpg) [![5.5_VIM_SSO_9](/wp-content/uploads/2014/07/5-5_vim_sso_9.jpg)](/wp-content/uploads/2014/07/5-5_vim_sso_9.jpg) [![5.5_VIM_SSO_10](/wp-content/uploads/2014/07/5-5_vim_sso_10.jpg)](/wp-content/uploads/2014/07/5-5_vim_sso_10.jpg) [![5.5_VIM_SSO_11](/wp-content/uploads/2014/07/5-5_vim_sso_11.jpg)](/wp-content/uploads/2014/07/5-5_vim_sso_11.jpg) [![5.5_VIM_SSO_12](/wp-content/uploads/2014/07/5-5_vim_sso_12.jpg)](/wp-content/uploads/2014/07/5-5_vim_sso_12.jpg) [![5.5_VIM_SSO_13](/wp-content/uploads/2014/07/5-5_vim_sso_13.jpg)](/wp-content/uploads/2014/07/5-5_vim_sso_13.jpg)

**Install the vSphere Web Client Service**

1. In the VMware vSphere 5.5 vCenter Installer window, select “vSphere Web Client” from the “Custom Install” and press “Install”.
2. Select “OK”.
3. Select “Next”.
4. Accept the licence agreement and select “Next”.
5. Leave the “Destination folder” as C:\ and select “Next”.  If you change this, then the Web Client will not function, you will have to uninstall the vSphere Web Client and reinstall it with the default destination folder.
6. If you use custom ports, configure it here.  Select “Next”.
7. Enter the “administrator@vsphere.local” password and select “Next”.
8. Accept the SSO leaf certification by pressing “Yes”.
9. Select the “Install certificates” button.
10. Select “Install”.
11. Select “Finish”.
12. Press “OK”.
13. Open the Services application and verify that the VMware “vSphere Web Client” service is installed and running.

[![5.5_VIM_WEB_1](/wp-content/uploads/2014/07/5-5_vim_web_1.jpg)](/wp-content/uploads/2014/07/5-5_vim_web_1.jpg) [![5.5_VIM_WEB_2](/wp-content/uploads/2014/07/5-5_vim_web_2.jpg)](/wp-content/uploads/2014/07/5-5_vim_web_2.jpg) [![5.5_VIM_WEB_3](/wp-content/uploads/2014/07/5-5_vim_web_3.jpg)](/wp-content/uploads/2014/07/5-5_vim_web_3.jpg) [![5.5_VIM_WEB_4](/wp-content/uploads/2014/07/5-5_vim_web_4.jpg)](/wp-content/uploads/2014/07/5-5_vim_web_4.jpg) [![5.5_VIM_WEB_5](/wp-content/uploads/2014/07/5-5_vim_web_5.jpg)](/wp-content/uploads/2014/07/5-5_vim_web_5.jpg) [![5.5_VIM_WEB_6](/wp-content/uploads/2014/07/5-5_vim_web_6.jpg)](/wp-content/uploads/2014/07/5-5_vim_web_6.jpg) [![5.5_VIM_WEB_7](/wp-content/uploads/2014/07/5-5_vim_web_7.jpg)](/wp-content/uploads/2014/07/5-5_vim_web_7.jpg) [![5.5_VIM_WEB_8](/wp-content/uploads/2014/07/5-5_vim_web_8.jpg)](/wp-content/uploads/2014/07/5-5_vim_web_8.jpg) [![5.5_VIM_WEB_9](/wp-content/uploads/2014/07/5-5_vim_web_9.jpg)](/wp-content/uploads/2014/07/5-5_vim_web_9.jpg) [![5.5_VIM_WEB_10](/wp-content/uploads/2014/07/5-5_vim_web_10.jpg)](/wp-content/uploads/2014/07/5-5_vim_web_10.jpg) [![5.5_VIM_WEB_11](/wp-content/uploads/2014/07/5-5_vim_web_11.jpg)](/wp-content/uploads/2014/07/5-5_vim_web_11.jpg) [![5.5_VIM_WEB_12](/wp-content/uploads/2014/07/5-5_vim_web_12.jpg)](/wp-content/uploads/2014/07/5-5_vim_web_12.jpg) [![5.5_VIM_WEB_13](/wp-content/uploads/2014/07/5-5_vim_web_13.jpg)](/wp-content/uploads/2014/07/5-5_vim_web_13.jpg)

**Install the vCenter Inventory Service**

1. In the VMware vSphere 5.5 vCenter Installer window, select “vCenter Inventory Service” from the “Custom Install” and press “Install”.
2. Select “OK”.
3. Select “Next”.
4. Accept the licence agreement and select “Next”.
5. Change the “Destination folder” to E:\ and select “Next”.
6. Select “Next”.
7. If you use custom ports, configure it here.  Select “Next”.
8. Select the “Inventory Size” and press “Next”.  “Small” is used in this case.
9. Enter the “administrator@vsphere.local” password and select “Next”.
10. Accept the SSO leaf certification by pressing “Yes”.
11. Select “Install”.
12. Select “Finish”.
13. Open the Services application and verify that the VMware “vCenter Inventory” service is installed and running.

[![5.5_VIM_INV_1](/wp-content/uploads/2014/07/5-5_vim_inv_1.jpg)](/wp-content/uploads/2014/07/5-5_vim_inv_1.jpg) [![5.5_VIM_INV_2](/wp-content/uploads/2014/07/5-5_vim_inv_2.jpg)](/wp-content/uploads/2014/07/5-5_vim_inv_2.jpg) [![5.5_VIM_INV_3](/wp-content/uploads/2014/07/5-5_vim_inv_3.jpg)](/wp-content/uploads/2014/07/5-5_vim_inv_3.jpg) [![5.5_VIM_INV_4](/wp-content/uploads/2014/07/5-5_vim_inv_4.jpg)](/wp-content/uploads/2014/07/5-5_vim_inv_4.jpg) [![5.5_VIM_INV_5](/wp-content/uploads/2014/07/5-5_vim_inv_5.jpg)](/wp-content/uploads/2014/07/5-5_vim_inv_5.jpg) [![5.5_VIM_INV_6](/wp-content/uploads/2014/07/5-5_vim_inv_6.jpg)](/wp-content/uploads/2014/07/5-5_vim_inv_6.jpg) [![5.5_VIM_INV_7](/wp-content/uploads/2014/07/5-5_vim_inv_7.jpg)](/wp-content/uploads/2014/07/5-5_vim_inv_7.jpg) [![5.5_VIM_INV_8](/wp-content/uploads/2014/07/5-5_vim_inv_8.jpg)](/wp-content/uploads/2014/07/5-5_vim_inv_8.jpg) [![5.5_VIM_INV_9](/wp-content/uploads/2014/07/5-5_vim_inv_9.jpg)](/wp-content/uploads/2014/07/5-5_vim_inv_9.jpg) [![5.5_VIM_INV_10](/wp-content/uploads/2014/07/5-5_vim_inv_10.jpg)](/wp-content/uploads/2014/07/5-5_vim_inv_10.jpg) [![5.5_VIM_INV_11](/wp-content/uploads/2014/07/5-5_vim_inv_11.jpg)](/wp-content/uploads/2014/07/5-5_vim_inv_11.jpg) [![5.5_VIM_INV_12](/wp-content/uploads/2014/07/5-5_vim_inv_12.jpg)](/wp-content/uploads/2014/07/5-5_vim_inv_12.jpg) [![5.5_VIM_INV_13](/wp-content/uploads/2014/07/5-5_vim_inv_13.jpg)](/wp-content/uploads/2014/07/5-5_vim_inv_13.jpg)

**Install the vCenter Server**

1. In the VMware vSphere 5.5 vCenter Installer window, select “vCenter Server” from the “Custom Install” and press “Install”.
2. Select “OK”.
3. Select “Next”.
4. Accept the licence agreement and select “Next”.
5. Skip the “Licence key” and press “Next”.  The licence key is already stored in the SQL Server Database.
6. Select “Use an existing supported database” and select “VCENTERDB (MS SQL)” from the DSN list.  Then press “Next”.
7. Enter the “vpxuser” “Database password” and press “Next”.
8. Press “OK” for the VUM “registered extensions” message.
9. Select “Do not overwrite. Leave my existing database in place” and press “Next”.
10. Select “Next”.
11. If you use custom ports, configure it here.  Select “Next”.
12. Select the “Inventory Size” and press “Next”.  “Small” is used in this case.
13. Enter the “administrator@vsphere.local” password and select “Next”.
14. Accept the SSO leaf certification by pressing “Yes”.
15. Enter the Active Directory username or group that will be configured as an administrator of vCenter.  Select “Next”.
16. Select “Next”.
17. Change the “Destination folder” to E:\ and select “Next”.
18. Select “Install”.
19. Select “Finish”.
20. Open the Services application and verify that the VMware “VirtualCenter Server” service is installed and running.

[![5.5_VIM_VC_1](/wp-content/uploads/2014/07/5-5_vim_vc_1.jpg)](/wp-content/uploads/2014/07/5-5_vim_vc_1.jpg) [![5.5_VIM_VC_2](/wp-content/uploads/2014/07/5-5_vim_vc_2.jpg)](/wp-content/uploads/2014/07/5-5_vim_vc_2.jpg) [![5.5_VIM_VC_3](/wp-content/uploads/2014/07/5-5_vim_vc_3.jpg)](/wp-content/uploads/2014/07/5-5_vim_vc_3.jpg) [![5.5_VIM_VC_4](/wp-content/uploads/2014/07/5-5_vim_vc_4.jpg)](/wp-content/uploads/2014/07/5-5_vim_vc_4.jpg) [![5.5_VIM_VC_5](/wp-content/uploads/2014/07/5-5_vim_vc_5.jpg)](/wp-content/uploads/2014/07/5-5_vim_vc_5.jpg) [![5.5_VIM_VC_6](/wp-content/uploads/2014/07/5-5_vim_vc_6.jpg)](/wp-content/uploads/2014/07/5-5_vim_vc_6.jpg) [![5.5_VIM_VC_7](/wp-content/uploads/2014/07/5-5_vim_vc_7.jpg)](/wp-content/uploads/2014/07/5-5_vim_vc_7.jpg) [![5.5_VIM_VC_8](/wp-content/uploads/2014/07/5-5_vim_vc_8.jpg)](/wp-content/uploads/2014/07/5-5_vim_vc_8.jpg) [![5.5_VIM_VC_9](/wp-content/uploads/2014/07/5-5_vim_vc_9.jpg)](/wp-content/uploads/2014/07/5-5_vim_vc_9.jpg) [![5.5_VIM_VC_10](/wp-content/uploads/2014/07/5-5_vim_vc_10.jpg)](/wp-content/uploads/2014/07/5-5_vim_vc_10.jpg) [![5.5_VIM_VC_11](/wp-content/uploads/2014/07/5-5_vim_vc_11.jpg)](/wp-content/uploads/2014/07/5-5_vim_vc_11.jpg) [![5.5_VIM_VC_12](/wp-content/uploads/2014/07/5-5_vim_vc_12.jpg)](/wp-content/uploads/2014/07/5-5_vim_vc_12.jpg) [![5.5_VIM_VC_13](/wp-content/uploads/2014/07/5-5_vim_vc_13.jpg)](/wp-content/uploads/2014/07/5-5_vim_vc_13.jpg) [![5.5_VIM_VC_14](/wp-content/uploads/2014/07/5-5_vim_vc_14.jpg)](/wp-content/uploads/2014/07/5-5_vim_vc_14.jpg) [![5.5_VIM_VC_15](/wp-content/uploads/2014/07/5-5_vim_vc_15.jpg)](/wp-content/uploads/2014/07/5-5_vim_vc_15.jpg) [![5.5_VIM_VC_16](/wp-content/uploads/2014/07/5-5_vim_vc_16.jpg)](/wp-content/uploads/2014/07/5-5_vim_vc_16.jpg) [![5.5_VIM_VC_17](/wp-content/uploads/2014/07/5-5_vim_vc_17.jpg)](/wp-content/uploads/2014/07/5-5_vim_vc_17.jpg) [![5.5_VIM_VC_18](/wp-content/uploads/2014/07/5-5_vim_vc_18.jpg)](/wp-content/uploads/2014/07/5-5_vim_vc_18.jpg) [![5.5_VIM_VC_19](/wp-content/uploads/2014/07/5-5_vim_vc_19.jpg)](/wp-content/uploads/2014/07/5-5_vim_vc_19.jpg) [![5.5_VIM_VC_20](/wp-content/uploads/2014/07/5-5_vim_vc_20.jpg)](/wp-content/uploads/2014/07/5-5_vim_vc_20.jpg)

**Install the vSphere Client**

1. 1. In the VMware vSphere 5.5 vCenter Installer window, select “VMware vSphere Client” from the “VMware vCenter Desktop Client” and press “Install”.
   2. Complete the vSphere Client installation and run the vSphere Client.
   3. Connect to the vCenter server with the vCenter server 5.5 hostname and login.
   4. Check that all hosts are connected and that all alarms are accounted for.
   5. Recreate the original RBAC permissions that were recorded from the vCenter 5.1 server.
   6. From the Windows Server Start menu, select the vSphere Web Client and login.
   7. Verify that the vSphere Web Client is functioning correctly.
   8. On your Desktop close all consoles and disconnect the vSphere Client from the Management host.
   9. Install the vSphere Client 5.5 on your Desktop and connect to the vCenter server 5.5 and login.
   10. Take a vSphere Snapshot of the vCenter and Database servers.  This provides a roll-back if any part of the Cloud Management re-integration process fails.

[![5.5_VIM_VSPC_1](/wp-content/uploads/2014/07/5-5_vim_vspc_1.jpg)](/wp-content/uploads/2014/07/5-5_vim_vspc_1.jpg) [![5.5_VIM_VSPC_2](/wp-content/uploads/2014/07/5-5_vim_vspc_2.jpg)](/wp-content/uploads/2014/07/5-5_vim_vspc_2.jpg) [![5.5_VIM_VSPC_3](/wp-content/uploads/2014/07/5-5_vim_vspc_3.jpg)](/wp-content/uploads/2014/07/5-5_vim_vspc_3.jpg)

You can now move to [Part 4](https://vcdx133.com/2014/07/26/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-4-cleanup/) of the Configuration Guide.
