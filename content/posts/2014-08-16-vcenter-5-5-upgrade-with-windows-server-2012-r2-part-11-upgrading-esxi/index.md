---
title: "vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 11 – Upgrading ESXi"
date: "2014-08-16T13:00:06+03:00"
lastmod: "2017-09-15T12:20:32-04:00"
slug: "vcenter-5-5-upgrade-with-windows-server-2012-r2-part-11-upgrading-esxi"
url: "/2014/08/16/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-11-upgrading-esxi/"
description: "This is part 11 of the vCenter 5.1 to 5.5 Update 1c upgrade, detailing the upgrade of ESXi 5.1 to 5.5 and host remediation with vUM."
categories:
  - "VMware"
tags:
  - "ESXi"
  - "Upgrade"
  - "vSphere 5.5"
  - "vUM"
wp_id: 1563
showComments: false
featureimage: "feature.jpg"
---

This is part 11 of the vCenter 5.1 to 5.5 Update 1c upgrade, detailing the upgrade of ESXi 5.1 to 5.5 and host remediation with vUM.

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

- You have a licenced and functioning version of vCenter 5.5 with vUM.
- You have administrator access to vCenter and ESXi (root account).
- You have have the ESXi 5.5 Update 1 Driver Rollup 2 ISO image.
- You are booting from DAS, SAN or USB.  You are not using AutoDeploy (PXE boot).

**Upgrade ESXi 5.1 to 5.5 Update 1**

1. Place the ESXi 5.1 host in “Maintenance Mode”.
2. Mount the ESXi 5.5 Update 1 Driver Rollup 2 ISO image to the host.
3. Connect to the DCUI console of the host.
4. Reboot the ESXi 5.1 host and allow the host to boot from the ISO image.
5. Wait for the “Welcome to VMware ESXi 5.5.0 Installation” message to appear.  Press “Enter” to continue.
6. Press “F11” to accept the EULA.
7. Select your boot “Storage Device” and press “Enter” to continue.
8. Select “Upgrade ESXi, preserve VMFS datastore” and press “Enter”.
9. Press “F11” to upgrade from ESXi 5.1 to ESXi 5.5.
10. Press “Enter” to reboot the ESXi host.
11. After the ESXi host has booted, verify that the message “VMware ESXi 5.5.0 (VMKernel Release Build xyz)” appears on the DCUI Console.

[![esxi5.5upgrade_0](/wp-content/uploads/2014/08/esxi5-5upgrade_0.jpg)](/wp-content/uploads/2014/08/esxi5-5upgrade_0.jpg)[![esxi5.5upgrade_1](/wp-content/uploads/2014/08/esxi5-5upgrade_1.jpg)](/wp-content/uploads/2014/08/esxi5-5upgrade_1.jpg) [![esxi5.5upgrade_2](/wp-content/uploads/2014/08/esxi5-5upgrade_2.jpg)](/wp-content/uploads/2014/08/esxi5-5upgrade_2.jpg) [![esxi5.5upgrade_3](/wp-content/uploads/2014/08/esxi5-5upgrade_3.jpg)](/wp-content/uploads/2014/08/esxi5-5upgrade_3.jpg) [![esxi5.5upgrade_4](/wp-content/uploads/2014/08/esxi5-5upgrade_4.jpg)](/wp-content/uploads/2014/08/esxi5-5upgrade_4.jpg) [![esxi5.5upgrade_5](/wp-content/uploads/2014/08/esxi5-5upgrade_5.jpg)](/wp-content/uploads/2014/08/esxi5-5upgrade_5.jpg) [![esxi5.5upgrade_6](/wp-content/uploads/2014/08/esxi5-5upgrade_6.jpg)](/wp-content/uploads/2014/08/esxi5-5upgrade_6.jpg) [![esxi5.5upgrade_7](/wp-content/uploads/2014/08/esxi5-5upgrade_7.jpg)](/wp-content/uploads/2014/08/esxi5-5upgrade_7.jpg)

**Use vUM to apply the latest ESXi 5.5 Patches**

1. Connect to vCenter using the vSphere C# Client as an administrator.  You currently cannot use the vSphere Web Client to Remediate hosts with vUM.
2. Make sure that the ESXi 5.5 host you just upgraded is connected to vCenter.  If the host has not connected, select the host and right mouse click and select “Connect”.
3. Select the upgraded host and verify that the window shows the version as “VMware ESXi, 5.5.0, xyz”.
4. Verify that the host is still in “Maintenance Mode”.
5. Select the “Update Manager” tab and press the “Scan” button.
6. Ensure that “Scan the selected hosts for:” “Patches and Extensions” and “Upgrades” is selected.  Press the “Scan” button.
7. After the scan is complete, the “Host Compliance” should be “Non-Compliant”.
8. Press the “Remediate” button.
9. Ensure that “Critical Host Patches (Predefined)” and “Non-Critical Host Patches (Predefined)” is selected and press the “Next” button.
10. Ensure that all of the “Patches” are selected and press the “Next” button.
11. Select “Immediately” for “Remediate the selected hosts:” and press “Next”.
12. Press “Next”.
13. Select “Disable High Availability admission control if it is enabled for any of the selected clusters” and press “Next”.
14. Press “Finish”.
15. Wait for the “Remediate entity” task to complete (ESXi host will reboot during this process).
16. Verify that the build number has increased and that the “Host Compliance” state is now “Compliant”.
17. The ESXi 5.5 upgrade process is now complete, exit “Maintenance Mode” and allow DRS to move workloads to this host.

[![esxi5.5upgrade_vum_1](/wp-content/uploads/2014/08/esxi5-5upgrade_vum_1.jpg)](/wp-content/uploads/2014/08/esxi5-5upgrade_vum_1.jpg) [![esxi5.5upgrade_vum_2](/wp-content/uploads/2014/08/esxi5-5upgrade_vum_2.jpg)](/wp-content/uploads/2014/08/esxi5-5upgrade_vum_2.jpg) [![esxi5.5upgrade_vum_3](/wp-content/uploads/2014/08/esxi5-5upgrade_vum_3.jpg)](/wp-content/uploads/2014/08/esxi5-5upgrade_vum_3.jpg) [![esxi5.5upgrade_vum_4](/wp-content/uploads/2014/08/esxi5-5upgrade_vum_4.jpg)](/wp-content/uploads/2014/08/esxi5-5upgrade_vum_4.jpg) [![esxi5.5upgrade_vum_5](/wp-content/uploads/2014/08/esxi5-5upgrade_vum_5.jpg)](/wp-content/uploads/2014/08/esxi5-5upgrade_vum_5.jpg) [![esxi5.5upgrade_vum_6](/wp-content/uploads/2014/08/esxi5-5upgrade_vum_6.jpg)](/wp-content/uploads/2014/08/esxi5-5upgrade_vum_6.jpg) [![esxi5.5upgrade_vum_7](/wp-content/uploads/2014/08/esxi5-5upgrade_vum_7.jpg)](/wp-content/uploads/2014/08/esxi5-5upgrade_vum_7.jpg) [![esxi5.5upgrade_vum_8](/wp-content/uploads/2014/08/esxi5-5upgrade_vum_8.jpg)](/wp-content/uploads/2014/08/esxi5-5upgrade_vum_8.jpg) [![esxi5.5upgrade_vum_9](/wp-content/uploads/2014/08/esxi5-5upgrade_vum_9.jpg)](/wp-content/uploads/2014/08/esxi5-5upgrade_vum_9.jpg)
