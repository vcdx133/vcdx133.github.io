---
title: "EMC XtremIO – Dedupe: Replace a VMAX?"
date: "2014-09-16T07:08:46+03:00"
lastmod: "2014-09-19T05:21:50+03:00"
slug: "emc-xtremio-dedupe-replace-a-vmax"
url: "/2014/09/16/emc-xtremio-dedupe-replace-a-vmax/"
description: "I am currently testing my EMC XtremIO PoC system with EMC. One of the great benefits of XtremIO is the Deduplication feature, which at a minimum will be 10:1, so the experts tell me and will be even better in version 3.0. My current Symmetrix VMAX configurations are 250TB and 350TB of tiered SSD, 15"
categories:
  - "Dell-EMC"
tags:
  - "Capacity"
  - "Dedupe"
  - "Performance"
  - "Symmetrix VMAX"
  - "XtremIO"
wp_id: 2114
showComments: false
featureimage: "feature.jpg"
---

[![XTremIO](/wp-content/uploads/2014/09/xtremio.jpg)](/wp-content/uploads/2014/09/xtremio.jpg) I am currently testing my **EMC XtremIO PoC** system with EMC.  One of the great benefits of XtremIO is the Deduplication feature, which at a minimum will be 10:1, so the experts tell me and will be even better in version 3.0.  My current Symmetrix VMAX configurations are 250TB and 350TB of tiered SSD, 15KFC and SATA storage for 2 sites.  So assuming a 10:1 dedupe ratio, could I replace my two Symmetrix VMAX solutions with two XtremIO systems of 2 X-bricks (with 20TB model)?  **It almost seems too good to be true!**  From a price perspective, the XtremIO cost would be slightly cheaper than the VMAX **(after the highly combative process of vendor bashing, sorry – negotiation, in my region)** and from a space perspective 1/3rd the size (with SAN Fabric).  [No need to state the obvious about performance.](https://vcdx133.com/2014/09/15/emc-extremio-performance-testing/)

**UPDATE: 10:1 is too good to be true, EMC experts tell me 1.x-2:1 is more realistic for business critical databases.  V3.0 will add compression, which will increase space efficiency by a small percentage also.  So hold your plans to drop spinning disks from your data center.**

The picture below shows my VNX VG8 NAS Gateway with a 3 bay, 2 Engine Symmetrix VMAX 20K on the left (yes, I run entirely with **NFSv3 and am 99% virtualised with vSphere 5.5 on Cisco UCS – I built my own vBlock!**) and my **XtremIO PoC** system on the right (with two X-bricks, but can handle four 20TB X-bricks in the same rack).  Could this be my new motto?  **“Spinning disks are a waste of space, flash is packed!”**

[![SymmetrixVMAXtoXtremIO](/wp-content/uploads/2014/09/symmetrixvmaxtoxtremio.jpg)](/wp-content/uploads/2014/09/symmetrixvmaxtoxtremio.jpg)

**Additional Resources**

- [EMC XtremIO – Provisioning a LUN](https://vcdx133.com/2014/09/14/emc-xtremio-provisioning-a-lun/)
- [EMC XtremIO – Performance Testing](https://vcdx133.com/2014/09/15/emc-extremio-performance-testing/)
- [EMC XtremIO Datasheets and Whitepapers](http://xtremio.com/white-papers-data-sheets)
- [Pluralsight EMC XtremIO Implementation Training by Jason Nash](http://pluralsight.com/training/Courses/TableOfContents/emc-xtremio-implementation)
- [XtremIO: The Out of the Box Experience by Jason Nash](https://web.archive.org/web/20141006072042/http://jasonnash.com/2014/03/31/xtremio-the-out-of-the-box-experience/)
- [XtremIO Gotcha by Andrew Dauncey](https://www.theoddangryshot.com/2014/09/xtremio-gotcha.html)
- [EMC XtremIO management console walkthrough by Brian Suhr](https://web.archive.org/web/20140812160202/http://www.virtualizetips.com/2013/12/09/emc-xtremio-management-console-walkthrough/)
- [XtremIO (xmcli) – Creating Initiator Groups and Mapping LUNs by David Ring](https://davidring.ie/2014/07/30/xtremio-xmcli-creating-initiator-groups-and-mapping-luns/)
- [On disruptive storage upgrades… by Chad Sakac](http://virtualgeek.typepad.com/virtual_geek/2014/09/on-disruptive-upgrades.html)
- [EMC XtremIO – Setting Disk.SchedNumReqOutstanding On vSphere 5.5 (PowerCLI) by David Ring](https://davidring.ie/2014/09/08/emc-xtremio-setting-disk-schednumreqoutstanding-on-vsphere-5-5-powercli/)
