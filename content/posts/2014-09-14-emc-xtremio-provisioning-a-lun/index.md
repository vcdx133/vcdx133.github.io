---
title: "EMC XtremIO – Provisioning a LUN"
date: "2014-09-14T19:55:32+03:00"
lastmod: "2014-09-16T18:39:48+03:00"
slug: "emc-xtremio-provisioning-a-lun"
url: "/2014/09/14/emc-xtremio-provisioning-a-lun/"
description: "This post covers how to provision a LUN for vSphere on an EMC XtremIO brick. Compared to provisioning the same on an EMC Symmetrix VMAX, it is very, very simple."
categories:
  - "Dell-EMC"
tags:
  - "FC Port Status"
  - "Initiator Group"
  - "iSCSI Port Status"
  - "LUN"
  - "LUN Mapping Configuration"
  - "Volume"
  - "vxms"
  - "XtremIO"
  - "XtremIO Training"
  - "XtremIO version"
wp_id: 2051
showComments: false
featureimage: "feature.jpg"
---

[![XTremIO](/wp-content/uploads/2014/09/xtremio.jpg)](/wp-content/uploads/2014/09/xtremio.jpg) This post covers how to provision a LUN for vSphere on an EMC XtremIO brick.  Compared to [provisioning the same on an EMC Symmetrix VMAX](https://vcdx133.com/2014/09/09/emc-symmetrix-vmax-provisioning-a-lun/), it is very, very simple.

**Summary**

- Create the “LUN” (Volume)
- Create the Initiator Group with the ESXi Host HBA WWPNs
- Create the LUN Mapping Configuration to bind the Volume and Initiator Group together
- Appendix – Check the XtremIO version
- Appendix – Check the XtremIO FC/iSCSI port status

**Prerequisites**

- You have administrator access to the EMC XtremeIO system.
- You have EMC XtremIO version 2.4.1 with EMC XtremIO Storage Management Application version 2.4.1.
- You know your storage environment, in particular, how to zone the SAN Fabric that connects your ESXi hosts and XtremIO bricks.

**Create the “LUN” (Volume)**

1. Open a Web Browser and connect to the EMC XtremIO Storage Management Application (Virtual Appliance) GUI: https://&lt;IP Address/ and press the “Launch” button.
2. Login as administrator (default login “admin”).
3. Select the “Configuration” object and press the “Add” button in the “Volumes” section.
4. In the “Add New Volumes” window, press the “Add Multiple” button.
5. In the “Add Multiple Volumes” window, select the “Number of Volumes” to create, enter the “Name”, the “Size” (with MB, GB, TB designated), the “Type” (“Normal 512 LBs” for vSphere) and tick the three options (“Enable Small IO Alerts”, “Enable Unaligned IO Alerts” and “Enable VAAI TP Alerts”).  Then press the “OK” button.
6. Verify that the new “Volumes” are listed in the “Add New Volumes” window and press “Next”.
7. Press the “New Folder” button and define a meaningful “Folder Name” to group the Volumes and then press “OK”.  A logical folder name could be by vSphere SDRS group.
8. In the “Add New Volumes” window, press “Finish”.
9. In the main “Configuration” window, verify that the new “Volumes” are listed under the “Volumes” section.
10. In the “Initiator Group” section press the “Add” button.
11. In the “Add New Initiator Group” window, enter the “Initiator Group Name” and press the “Add” button.  One “Initiator Group” corresponds to one ESXi host.
12. In the “Add Initiator” window, enter the “Initiator Name” and select the “Initiator Port Address” from the drop down list.  If the ESXi hosts and XtremIO FC ports have not been zoned, then you will have to manually enter the ESXi HBA WWPN.  Press “OK”.
13. In the “Add New Initiator Group” window, verify that the “Initiator” names are present.  Perform step 12 until each HBA of the ESXi host is added.  Then press the “Next” button.
14. Press the “New Folder” button and define a meaningful “Folder Name” to group the “Initiator Groups” and then press “OK”.  A logical folder name could be by vSphere HA/DRS group.
15. In the “Add New Initiator Group” window, press “Finish”.
16. In the main “Configuration” window, select the “Volumes” and “Initiator Groups” to be mapped.
17. Then press the “Map All” button and then press the “Apply” button.
18. Storage is now ready to be discovered and provisioned as Datastores in vSphere.

[![XTremIO_0](/wp-content/uploads/2014/09/xtremio_0.jpg)](/wp-content/uploads/2014/09/xtremio_0.jpg)[![XTremIO_1](/wp-content/uploads/2014/09/xtremio_1.jpg)](/wp-content/uploads/2014/09/xtremio_1.jpg) [![XTremIO_2](/wp-content/uploads/2014/09/xtremio_2.jpg)](/wp-content/uploads/2014/09/xtremio_2.jpg)[![XTremIO_3](/wp-content/uploads/2014/09/xtremio_3.jpg)](/wp-content/uploads/2014/09/xtremio_3.jpg)[![XTremIO_7](/wp-content/uploads/2014/09/xtremio_7.jpg)](/wp-content/uploads/2014/09/xtremio_7.jpg) [![XTremIO_8](/wp-content/uploads/2014/09/xtremio_8.jpg)](/wp-content/uploads/2014/09/xtremio_8.jpg) [![XTremIO_9](/wp-content/uploads/2014/09/xtremio_9.jpg)](/wp-content/uploads/2014/09/xtremio_9.jpg) [![XTremIO_10](/wp-content/uploads/2014/09/xtremio_10.jpg)](/wp-content/uploads/2014/09/xtremio_10.jpg) [![XTremIO_11](/wp-content/uploads/2014/09/xtremio_11.jpg)](/wp-content/uploads/2014/09/xtremio_11.jpg) [![XTremIO_12](/wp-content/uploads/2014/09/xtremio_12.jpg)](/wp-content/uploads/2014/09/xtremio_12.jpg) [![XTremIO_13](/wp-content/uploads/2014/09/xtremio_13.jpg)](/wp-content/uploads/2014/09/xtremio_13.jpg) [![XTremIO_14](/wp-content/uploads/2014/09/xtremio_14.jpg)](/wp-content/uploads/2014/09/xtremio_14.jpg) [![XTremIO_15](/wp-content/uploads/2014/09/xtremio_15.jpg)](/wp-content/uploads/2014/09/xtremio_15.jpg) [![XTremIO_16](/wp-content/uploads/2014/09/xtremio_16.jpg)](/wp-content/uploads/2014/09/xtremio_16.jpg) [![XTremIO_17](/wp-content/uploads/2014/09/xtremio_17.jpg)](/wp-content/uploads/2014/09/xtremio_17.jpg) [![XTremIO_18](/wp-content/uploads/2014/09/xtremio_18.jpg)](/wp-content/uploads/2014/09/xtremio_18.jpg) [![XTremIO_19](/wp-content/uploads/2014/09/xtremio_19.jpg)](/wp-content/uploads/2014/09/xtremio_19.jpg) [![XTremIO_20](/wp-content/uploads/2014/09/xtremio_20.jpg)](/wp-content/uploads/2014/09/xtremio_20.jpg) [![XTremIO_21](/wp-content/uploads/2014/09/xtremio_21.jpg)](/wp-content/uploads/2014/09/xtremio_21.jpg)

**Check the XtremIO Version**

1. In the main XtremIO Storage Management Application window, press the “About” button.
2. The “About” window will popup and list the “Version” and “Build” information.

[![XTremIO_22](/wp-content/uploads/2014/09/xtremio_22.jpg)](/wp-content/uploads/2014/09/xtremio_22.jpg)

**Check the XtremIO FC/iSCSI Interface Status**

1. In the main XtremIO Storage Management Application window, press the “Hardware” button.
2. In the “Cluster” section of the “Hardware” window, select the “SSD” X-Brick icon: “X1” to “Xn”.
3. By default the “Front View” is listed, press the “Show Back” object.
4. In the “Xn-SCn” part of the “X-Brick” view, the “FC” and “iSCSI” port states are displayed.  If they are “RED” then the physical interfaces are not connected upstream.  If the interface is “GREY”, then the “Port State” is “Up”.  This can also be verified by hovering the mouse over each interface, which will also provide the “Port Address” (WWPN).

[![XTremIO_4](/wp-content/uploads/2014/09/xtremio_4.jpg)](/wp-content/uploads/2014/09/xtremio_4.jpg) [![XTremIO_5](/wp-content/uploads/2014/09/xtremio_5.jpg)](/wp-content/uploads/2014/09/xtremio_5.jpg) [![XTremIO_6](/wp-content/uploads/2014/09/xtremio_6.jpg)](/wp-content/uploads/2014/09/xtremio_6.jpg) [![XTremIO_7](/wp-content/uploads/2014/09/xtremio_71.jpg)](/wp-content/uploads/2014/09/xtremio_71.jpg)

**Additional Resources**

- [EMC XtremIO – Performance Testing](https://vcdx133.com/2014/09/15/emc-extremio-performance-testing/)
- [EMC XtremIO – Dedupe: Replace a VMAX?](https://vcdx133.com/2014/09/16/emc-xtremio-dedupe-replace-a-vmax/)
- [Pluralsight EMC XtremIO Implementation Training by Jason Nash](http://pluralsight.com/training/Courses/TableOfContents/emc-xtremio-implementation)
- [XtremIO: The Out of the Box Experience by Jason Nash](https://web.archive.org/web/20141006072042/http://jasonnash.com/2014/03/31/xtremio-the-out-of-the-box-experience/)
- [XtremIO Gotcha by Andrew Dauncey](https://www.theoddangryshot.com/2014/09/xtremio-gotcha.html)
- [EMC XtremIO management console walkthrough by Brian Suhr](https://web.archive.org/web/20140812160202/http://www.virtualizetips.com/2013/12/09/emc-xtremio-management-console-walkthrough/)
- [XtremIO (xmcli) – Creating Initiator Groups and Mapping LUNs by David Ring](https://davidring.ie/2014/07/30/xtremio-xmcli-creating-initiator-groups-and-mapping-luns/)
- [On disruptive storage upgrades… by Chad Sakac](http://virtualgeek.typepad.com/virtual_geek/2014/09/on-disruptive-upgrades.html)
- [EMC XtremIO – Setting Disk.SchedNumReqOutstanding On vSphere 5.5 (PowerCLI) by David Ring](https://davidring.ie/2014/09/08/emc-xtremio-setting-disk-schednumreqoutstanding-on-vsphere-5-5-powercli/)
