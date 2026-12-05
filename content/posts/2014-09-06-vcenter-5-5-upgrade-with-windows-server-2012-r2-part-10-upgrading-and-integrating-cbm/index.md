---
title: "vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 10 – Upgrading and Integrating CBM"
date: "2014-09-06T19:28:19+03:00"
lastmod: "2017-09-15T12:17:35-04:00"
slug: "vcenter-5-5-upgrade-with-windows-server-2012-r2-part-10-upgrading-and-integrating-cbm"
url: "/2014/09/06/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-10-upgrading-and-integrating-cbm/"
description: "This is part 10 of the vCenter 5.1 to 5.5 Update 1c upgrade, detailing the upgrade and re-integration of vCenter Chargeback Manger."
categories:
  - "VMware"
tags:
  - "CBM"
  - "Upgrade"
  - "vCenter 5.5"
  - "vCenter Chargeback Manager"
wp_id: 1863
showComments: false
featureimage: "feature.jpg"
---

[![](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg)](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg) This is part 10 of the vCenter 5.1 to 5.5 Update 1c upgrade, detailing the upgrade and re-integration of vCenter Chargeback Manger.

This is an eleven part series, describing how to upgrade from vCenter 5.1 to vCenter 5.5:

- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 1 – Preparation](http://wp.me/p4znjP-gh)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 2 – OS Build](http://wp.me/p4znjP-gl)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 3 – vCenter Install](http://wp.me/p4znjP-gn)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 4 – Cleanup](http://wp.me/p4znjP-hJ)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 5 – Integrating vUM and Syslog](http://wp.me/p4znjP-pm)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 6 – Integrating vC Ops](http://wp.me/p4znjP-p9)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 7 – Integrating vIN](http://wp.me/p4znjP-p2)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 8 – Upgrading and Integrating vCM](http://wp.me/p4znjP-pb)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 9 – Upgrading and Integrating vCO Appliance](http://wp.me/p4znjP-po)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 10 – Upgrading and Integrating CBM](http://wp.me/p4znjP-u3)
- [vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 11 – Upgrading ESXi](http://wp.me/p4znjP-pd)

**Prerequisites**

- You have a licenced, fully configured and functioning version of vCenter Chargeback Manager.
- You have administrator access to vCenter and vCenter Chargeback Manager.
- You have have the CBM 2.5.1.0 binaries (Build 1131433).
- Backup the CBM server (image level and DB consistent).

**Upgrade CBM to Version 2.5.1.0**

1. Copy the CBM 2.5.1.0 binaries to the CBM server and extract them to a temporary directory.
2. Execute the CBM setup binary as Administrator.
3. At the “Introduction” screen, press “Next”.
4. Select the “I accept the terms of the License Agreement” option and press “Next”.
5. At the “Found an older version of the product. 2.x.x.x already installed”, press “Upgrade to 2.5.1.0”.
6. Press the “Test Connection” button and at the “Connection Successful” screen, press OK and then “Next”.
7. At the “vCenter Chargeback database performs better with partitions” message, press “Next”.
8. Depending upon your CBM configuration, the installer will skip over the “Load Balancer”, “Server Configuration” and “Authentication Details” screens.
9. At the “Do you want to install a data collector?” screen, press “Next”.  Assumption: you do not have vCD or vShield Manager.
10. At the “Pre-Installation Summary” screen, press “Install”.
11. At the “Install Complete” screen, press “Done”.

[![CBM_1](/wp-content/uploads/2014/09/cbm_1.jpg)](/wp-content/uploads/2014/09/cbm_1.jpg) [![CBM_2](/wp-content/uploads/2014/09/cbm_2.jpg)](/wp-content/uploads/2014/09/cbm_2.jpg) [![CBM_3](/wp-content/uploads/2014/09/cbm_3.jpg)](/wp-content/uploads/2014/09/cbm_3.jpg) [![CBM_4](/wp-content/uploads/2014/09/cbm_4.jpg)](/wp-content/uploads/2014/09/cbm_4.jpg) [![CBM_5](/wp-content/uploads/2014/09/cbm_5.jpg)](/wp-content/uploads/2014/09/cbm_5.jpg) [![CBM_6](/wp-content/uploads/2014/09/cbm_6.jpg)](/wp-content/uploads/2014/09/cbm_6.jpg) [![CBM_7](/wp-content/uploads/2014/09/cbm_7.jpg)](/wp-content/uploads/2014/09/cbm_7.jpg) [![CBM_8](/wp-content/uploads/2014/09/cbm_8.jpg)](/wp-content/uploads/2014/09/cbm_8.jpg) [![CBM_9](/wp-content/uploads/2014/09/cbm_9.jpg)](/wp-content/uploads/2014/09/cbm_9.jpg) [![CBM_10](/wp-content/uploads/2014/09/cbm_10.jpg)](/wp-content/uploads/2014/09/cbm_10.jpg)

**Reintegrate vCenter 5.5 with CBM Version 2.5.1.0**

1. Launch the vCenter Chargeback Manager homepage and login as “admin”: http://&lt;CBM IP Address&gt;:8080/cbmui.
2. Select the “Settings” tab and then press the “vCenter Servers” button.
3. Select the vCenter 5.1 server that has been upgraded to 5.5 and press the “Edit” button.
4. Update the “Database URL” and click “Save”.
5. When the “Accept SSL certificate” message is displayed, press “Install”.
6. The vCenter version should now be version “5.5.0”.
7. Execute any CBM report to verify vCenter communications and CBM functionality is working.

[![CBM_vCenter_1](/wp-content/uploads/2014/09/cbm_vcenter_1.jpg)](/wp-content/uploads/2014/09/cbm_vcenter_1.jpg) [![CBM_vCenter_2](/wp-content/uploads/2014/09/cbm_vcenter_2.jpg)](/wp-content/uploads/2014/09/cbm_vcenter_2.jpg) [![CBM_vCenter_3](/wp-content/uploads/2014/09/cbm_vcenter_3.jpg)](/wp-content/uploads/2014/09/cbm_vcenter_3.jpg) [![CBM_vCenter_4](/wp-content/uploads/2014/09/cbm_vcenter_4.jpg)](/wp-content/uploads/2014/09/cbm_vcenter_4.jpg)
