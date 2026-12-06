---
title: "vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 8 – Upgrading and Integrating vCM"
date: "2014-09-07T19:00:11+03:00"
lastmod: "2017-09-15T12:17:27-04:00"
slug: "vcenter-5-5-upgrade-with-windows-server-2012-r2-part-8-upgrading-and-integrating-vcm"
url: "/2014/09/07/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-8-upgrading-and-integrating-vcm/"
description: "This is part 8 of the vCenter 5.1 to 5.5 Update 1c upgrade, detailing the upgrade and re-integration of vCenter Configuration Manager."
categories:
  - "VMware"
tags:
  - "Content Wizard"
  - "Integration"
  - "Upgrade"
  - "vCenter Configuration Manager"
  - "vCM"
wp_id: 1561
showComments: false
featureimage: "feature.jpg"
---

This is part 8 of the vCenter 5.1 to 5.5 Update 1c upgrade, detailing the upgrade and re-integration of vCenter Configuration Manager.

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

- You have a licenced, fully configured and functioning version of vCenter Configuration Manager.
- You have administrator access to vCenter and vCenter Configuration Manager.
- You have have the vCM 5.7.2.242 binaries.
- Backup the vCM servers (image level and DB consistent).

**Upgrade vCM to Version 5.7.2.242**

1. Mount the vCM 5.7.2.242 ISO image to the vCM application server.
2. Login as the vCM administrator user and run the “Setup.exe” binary with “Run as Administrator”.
3. In the “Introduction” screen, select “Upgrade” and press “Next”.
4. In the “Patent Information” screen, press “Next”.
5. In the “Licence Agreement” screen, accept the three EULA options and press “Next”.
6. In the “Select Installation Type” screen, press “Next”.
7. In the “Gather System Information” screen, verify the “Checks were successful!” message and press “Next”.
8. In the “Configure Components” screen, press “Next”.
9. In the second “Configure Components” screen, press “Validate” and press “OK” if the “Insecure state” message appears.  Then press “Next”.
10. In the third “Configure Components” screen, press “Next”.
11. In the fourth “Configure Components” screen, press “Next”.
12. In the fifth “Configure Components” screen, press “Next”.
13. In the sixth “Configure Components” screen, press “Next”.
14. In the seventh “Configure Components” screen, press “Next”.
15. In the eighth “Configure Components” screen, press “Next”.
16. In the ninth “Configure Components” screen, press “Next”.
17. In the tenth “Configure Components” screen, press “Next”.
18. In the eleventh “Configure Components” screen, press “Next”.
19. In the twelfth “Configure Components” screen, press “Next”.
20. In the “Install Components” screen, press “Upgrade”.
21. In the “Upgrade/Repair Complete” screen, press “Finish”.
22. Login to vCM as an Administrator and verify the version information from the “Administration”, “Settings”, “System Information”, “Current State” object.

[![vcm_2](/wp-content/uploads/2014/08/vcm_2.jpg)](/wp-content/uploads/2014/08/vcm_2.jpg) [![vcm_3](/wp-content/uploads/2014/08/vcm_3.jpg)](/wp-content/uploads/2014/08/vcm_3.jpg) [![vcm_4](/wp-content/uploads/2014/08/vcm_4.jpg)](/wp-content/uploads/2014/08/vcm_4.jpg) [![vcm_5](/wp-content/uploads/2014/08/vcm_5.jpg)](/wp-content/uploads/2014/08/vcm_5.jpg) [![vcm_6](/wp-content/uploads/2014/08/vcm_6.jpg)](/wp-content/uploads/2014/08/vcm_6.jpg) [![vcm_7](/wp-content/uploads/2014/08/vcm_7.jpg)](/wp-content/uploads/2014/08/vcm_7.jpg) [![vcm_8](/wp-content/uploads/2014/08/vcm_8.jpg)](/wp-content/uploads/2014/08/vcm_8.jpg) [![vcm_9](/wp-content/uploads/2014/08/vcm_9.jpg)](/wp-content/uploads/2014/08/vcm_9.jpg) [![vcm_10](/wp-content/uploads/2014/09/vcm_10.jpg)](/wp-content/uploads/2014/09/vcm_10.jpg)[![vcm_11](/wp-content/uploads/2014/08/vcm_11.jpg)](/wp-content/uploads/2014/08/vcm_11.jpg) [![vcm_12](/wp-content/uploads/2014/08/vcm_12.jpg)](/wp-content/uploads/2014/08/vcm_12.jpg) [![vcm_13](/wp-content/uploads/2014/08/vcm_13.jpg)](/wp-content/uploads/2014/08/vcm_13.jpg) [![vcm_14](/wp-content/uploads/2014/08/vcm_14.jpg)](/wp-content/uploads/2014/08/vcm_14.jpg) [![vcm_15](/wp-content/uploads/2014/08/vcm_15.jpg)](/wp-content/uploads/2014/08/vcm_15.jpg) [![vcm_16](/wp-content/uploads/2014/08/vcm_16.jpg)](/wp-content/uploads/2014/08/vcm_16.jpg) [![vcm_17](/wp-content/uploads/2014/08/vcm_17.jpg)](/wp-content/uploads/2014/08/vcm_17.jpg) [![vcm_18](/wp-content/uploads/2014/08/vcm_18.jpg)](/wp-content/uploads/2014/08/vcm_18.jpg) [![vcm_19](/wp-content/uploads/2014/08/vcm_19.jpg)](/wp-content/uploads/2014/08/vcm_19.jpg) [![vcm_20](/wp-content/uploads/2014/08/vcm_20.jpg)](/wp-content/uploads/2014/08/vcm_20.jpg) [![vcm_21](/wp-content/uploads/2014/08/vcm_21.jpg)](/wp-content/uploads/2014/08/vcm_21.jpg) [![vcm_22](/wp-content/uploads/2014/08/vcm_22.jpg)](/wp-content/uploads/2014/08/vcm_22.jpg) [![vcm_23](/wp-content/uploads/2014/08/vcm_23.jpg)](/wp-content/uploads/2014/08/vcm_23.jpg)

**Use Content Wizard Tool to Update Compliance Templates**

1. Execute the “Content Wizard Tool”
2. In the “Select Update Source” screen, select “Get Updates from the Internet” and press “Next”.
3. In the “Welcome ot the Content Wizard” screen, select the updates required and press “Install”.
4. If required, enter the Proxy details.
5. In the second “Welcome to the Content Wizard” screen, press “Next”.
6. Wait for the “Processing Updates” screen to complete.
7. When the “Event Log Results” window appears, press “Close”.
8. Then press “Exit” on the “Update Finished” screen.
9. Login to vCM as an Administrator and verify that the updated compliance templates appear in the “Compliance”, “Templates” window.

[![vcm_content_wizard_1](/wp-content/uploads/2014/08/vcm_content_wizard_1.jpg)](/wp-content/uploads/2014/08/vcm_content_wizard_1.jpg) [![vcm_content_wizard_2](/wp-content/uploads/2014/08/vcm_content_wizard_2.jpg)](/wp-content/uploads/2014/08/vcm_content_wizard_2.jpg) [![vcm_content_wizard_3](/wp-content/uploads/2014/08/vcm_content_wizard_3.jpg)](/wp-content/uploads/2014/08/vcm_content_wizard_3.jpg)  [![vcm_content_wizard_5](/wp-content/uploads/2014/08/vcm_content_wizard_5.jpg)](/wp-content/uploads/2014/08/vcm_content_wizard_5.jpg) [![vcm_content_wizard_6](/wp-content/uploads/2014/08/vcm_content_wizard_6.jpg)](/wp-content/uploads/2014/08/vcm_content_wizard_6.jpg)[![vcm_content_wizard_4](/wp-content/uploads/2014/08/vcm_content_wizard_4.jpg)](/wp-content/uploads/2014/08/vcm_content_wizard_4.jpg) [![vcm_content_wizard_7](/wp-content/uploads/2014/08/vcm_content_wizard_7.jpg)](/wp-content/uploads/2014/08/vcm_content_wizard_7.jpg) [![vcm_content_wizard_8](/wp-content/uploads/2014/08/vcm_content_wizard_8.jpg)](/wp-content/uploads/2014/08/vcm_content_wizard_8.jpg)

**Reintegrate vCenter 5.5 with vCM 5.7.2.242**

1. Login to vCM as an Administrator and go to the “Administration”, “Machines Manager”, “Licenced Machines”, “Licenced Windows Machines” section.
2. Upgrade the vCenter 5.5 server object “Agent State” by selecting the object and pressing the “Upgrade Agent” option from right mouse click.
3. Verify that the vCenter server object now shows Type “2012 R2/vCenter” and the “Agent Version” is “5.7.2.44”.
4. Also add the separate vCenter Database server (if applicable) using the “Add Machines” option.
5. Then visit the “Administration”, “Machines Manager”, “Licenced Machines”, “Licenced Virtual Environments” page.
6. Check that each vCenter has an entry with the “Type” as vCenter.  Also ensure that the “Green” LED is present for each vCenter.
7. If any vCenter entries are missing, use the “Add Machines” object to add them.  Also use the “Configure Settings” object to update the “Managing Agent” settings.

[![vCM_vCenter_1](/wp-content/uploads/2014/08/vcm_vcenter_1.jpg)](/wp-content/uploads/2014/08/vcm_vcenter_1.jpg) [![vCM_Add_Windows_Machine_1](/wp-content/uploads/2014/08/vcm_add_windows_machine_1.jpg)](/wp-content/uploads/2014/08/vcm_add_windows_machine_1.jpg)[![vCM_Add_Windows_Machine_2](/wp-content/uploads/2014/08/vcm_add_windows_machine_2.jpg)](/wp-content/uploads/2014/08/vcm_add_windows_machine_2.jpg)[![vCM_Add_Windows_Machine_3](/wp-content/uploads/2014/08/vcm_add_windows_machine_3.jpg)](/wp-content/uploads/2014/08/vcm_add_windows_machine_3.jpg)[![vCM_vCenter_2](/wp-content/uploads/2014/08/vcm_vcenter_2.jpg)](/wp-content/uploads/2014/08/vcm_vcenter_2.jpg) [![vCM_vCenter_3](/wp-content/uploads/2014/08/vcm_vcenter_3.jpg)](/wp-content/uploads/2014/08/vcm_vcenter_3.jpg) [![vCM_vCenter_4](/wp-content/uploads/2014/08/vcm_vcenter_4.jpg)](/wp-content/uploads/2014/08/vcm_vcenter_4.jpg) [![vCM_vCenter_5](/wp-content/uploads/2014/08/vcm_vcenter_5.jpg)](/wp-content/uploads/2014/08/vcm_vcenter_5.jpg) [![vCM_vCenter_6](/wp-content/uploads/2014/08/vcm_vcenter_6.jpg)](/wp-content/uploads/2014/08/vcm_vcenter_6.jpg) [![vCM_vCenter_7](/wp-content/uploads/2014/08/vcm_vcenter_7.jpg)](/wp-content/uploads/2014/08/vcm_vcenter_7.jpg) [![vCM_vCenter_8](/wp-content/uploads/2014/08/vcm_vcenter_8.jpg)](/wp-content/uploads/2014/08/vcm_vcenter_8.jpg) [![vCM_vCenter_9](/wp-content/uploads/2014/08/vcm_vcenter_9.jpg)](/wp-content/uploads/2014/08/vcm_vcenter_9.jpg)
