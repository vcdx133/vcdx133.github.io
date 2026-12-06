---
title: "vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 9 – Upgrading and Integrating vCO Appliance"
date: "2014-08-20T00:41:40+03:00"
lastmod: "2017-09-15T12:20:24-04:00"
slug: "vcenter-5-5-upgrade-with-windows-server-2012-r2-part-9-upgrading-and-integrating-vco-appliance"
url: "/2014/08/20/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-9-upgrading-and-integrating-vco-appliance/"
description: "This is part 9 of the vCenter 5.1 to 5.5 Update 1c upgrade, detailing the upgrade and reintegration of vCO Appliance."
categories:
  - "VMware"
tags:
  - "vCenter 5.5"
  - "vCO Appliance"
wp_id: 1574
showComments: false
featureimage: "feature.jpg"
---

This is part 9 of the vCenter 5.1 to 5.5 Update 1c upgrade, detailing the upgrade and reintegration of vCO Appliance.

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

- You have a licenced and functioning version of vCO Appliance.
- You have administrator access to vCenter and vCO (root & vmware accounts).
- You have have the vCO Appliance update ISO image.

**Reintegrate vCO Appliance with vCenter 5.5**

1. Connect to the vCO Appliance with a Web Browser: http://&lt;vCO IP Address&gt;/.
2. Press the “Orchestrator Configuration” link which will connect to http://&lt;vCO IP Address&gt;:8283/.
3. Login as “vmware” with the correct password.
4. Select the “Network” object and then the “SSL Trust Manager” tab and delete the “vCenter Server”, “SSO” and “Web Client” SSL certificates.
5. Enter the new vCenter server URLs for vCenter Server, SSO and vSphere Web Client within the “URL from which to import a certificate” field and press the “Import” button.
6. Then press the “Import” button.
7. Select the “vCenter Server” object and press the “Hosts” tab.  Delete the registered vCenter objects by pressing the “Delete” buttons.
8. Select the “New vCenter Server Host” tab and enter each vCenter 5.5 host by completing the “Host” field and entering the administrator service account in the “Username” and “Password” fields.  Then press “Apply Changes”.
9. You can test that the integration is complete by running a vCO workflow and verifying it connects to vCenter and executes the workflow tasks.

[![vCO_Configuration_0](/wp-content/uploads/2014/08/vco_configuration_0.jpg)](/wp-content/uploads/2014/08/vco_configuration_0.jpg) [![vCO_Configuration_1](/wp-content/uploads/2014/08/vco_configuration_1.jpg)](/wp-content/uploads/2014/08/vco_configuration_1.jpg) [![vCO_Configuration_2](/wp-content/uploads/2014/08/vco_configuration_2.jpg)](/wp-content/uploads/2014/08/vco_configuration_2.jpg) [![vCO_Configuration_3](/wp-content/uploads/2014/08/vco_configuration_3.jpg)](/wp-content/uploads/2014/08/vco_configuration_3.jpg) [![vCO_Configuration_4](/wp-content/uploads/2014/08/vco_configuration_4.jpg)](/wp-content/uploads/2014/08/vco_configuration_4.jpg) [![vCO_Configuration_5](/wp-content/uploads/2014/08/vco_configuration_5.jpg)](/wp-content/uploads/2014/08/vco_configuration_5.jpg) [![vCO_Configuration_6](/wp-content/uploads/2014/08/vco_configuration_6.jpg)](/wp-content/uploads/2014/08/vco_configuration_6.jpg)

**Upgrade vCO Appliance to 5.5**

1. Mount the vCO update ISO image to the CDROM of the vCO Appliance.
2. Connect to the vCO Appliance with a Web Browser: http://&lt;vCO IP Address&gt;/.
3. Press the “Appliance Configuration” link which will connect to http://&lt;vCO IP Address&gt;:5480/.
4. Login as “root” with the correct password.
5. Press the “System” tab and check the vCO version under the “Information” object.
6. Press the “Update” tab and then the “Settings” button and set the “Update Repository” to “Use CDROM Updates” and press “Save Settings”.
7. The press the “Status” button and “Check Updates”.  Once the “Available Updates” message appears, press “Install Updates”.
8. When the “EULA” appears, press “Accept”.
9. Press “OK” to “Do you want to install updates?”.
10. Wait for the “Installing Updates” message to complete.
11. Reboot the vCO Appliance by pushing the “Reboot” button under the “System” tab.
12. Login and verify that the version information has updated to 5.5.1.0 under the “System” tab.
13. Check that vCO is still alarm free by logging into the “Orchestration  Configuration” interface.
14. Test that workflows still execute by running a vCO workflow and verifying that vCenter executes the workflow tasks.

[![vCO_Upgrade_0](/wp-content/uploads/2014/08/vco_upgrade_0.jpg)](/wp-content/uploads/2014/08/vco_upgrade_0.jpg) [![vCO_Upgrade_1](/wp-content/uploads/2014/08/vco_upgrade_1.jpg)](/wp-content/uploads/2014/08/vco_upgrade_1.jpg) [![vCO_Upgrade_2](/wp-content/uploads/2014/08/vco_upgrade_2.jpg)](/wp-content/uploads/2014/08/vco_upgrade_2.jpg) [![vCO_Upgrade_3](/wp-content/uploads/2014/08/vco_upgrade_3.jpg)](/wp-content/uploads/2014/08/vco_upgrade_3.jpg) [![vCO_Upgrade_4](/wp-content/uploads/2014/08/vco_upgrade_4.jpg)](/wp-content/uploads/2014/08/vco_upgrade_4.jpg) [![vCO_Upgrade_5](/wp-content/uploads/2014/08/vco_upgrade_5.jpg)](/wp-content/uploads/2014/08/vco_upgrade_5.jpg) [![vCO_Upgrade_6](/wp-content/uploads/2014/08/vco_upgrade_6.jpg)](/wp-content/uploads/2014/08/vco_upgrade_6.jpg) [![vCO_Upgrade_7](/wp-content/uploads/2014/08/vco_upgrade_7.jpg)](/wp-content/uploads/2014/08/vco_upgrade_7.jpg) [![vCO_Upgrade_8](/wp-content/uploads/2014/08/vco_upgrade_8.jpg)](/wp-content/uploads/2014/08/vco_upgrade_8.jpg)
