---
title: "vSphere Feature Request – Skyline Health for 3rd Party Arrays"
date: "2020-02-17T10:00:27-05:00"
lastmod: "2022-12-11T13:39:28-05:00"
slug: "vsphere-feature-request-skyline-health-for-3rd-party-af-arrays"
url: "/2020/02/17/vsphere-feature-request-skyline-health-for-3rd-party-af-arrays/"
description: "As an Enterprise Architect working for a VMware Partner, I am involved in many vSphere Health Checks. One of the most common problems we report are incorrectly configured ESXi Advanced settings. In particular, the optimized configuration for legacy 3-Tier All-Flash storage. And the customer wonders "
categories:
  - "VMware"
tags:
  - "Skyline Health"
wp_id: 9045
showComments: false
---

As an Enterprise Architect working for a VMware Partner, I am involved in many vSphere Health Checks. One of the most common problems we report are incorrectly configured ESXi Advanced settings. In particular, the optimized configuration for legacy 3-Tier All-Flash storage. And the customer wonders why there are performance issues on their brand new All-Flash hardware platform?

It would be great if vSphere would allow Operators and Administrators to get this data from Skyline Health. VMware has already provided this for vSAN (ESXi Cluster object, Monitor, vSAN, Skyline Health) and general vSphere settings (vCenter Server object, Monitor, Skyline Health). Obviously the storage vendor would be responsible for providing those optimized settings, but it could be a part of the VMware Compatibility Guide certification process and added to Skyline Health?

Settings such as:

- Storage Multipathing Policy
- Host HBA Queue Depths
- LUN Queue Depths

If you want to know more, go to your favorite storage vendor website and download their best practices guide for VMware vSphere:

- [Pure Storage FlashArray with VMware vSphere Best Practices](https://support.purestorage.com/Solutions/VMware_Platform_Guide/001VMwareBestPractices)
- [Dell-EMC VMAX & PowerMax with VMware vSphere Best Practices](https://www.dellemc.com/en-us/collaterals/unauth/technical-guides-support-information/products/storage-2/h2529-vmware-esx-svr-w-symmetrix-wp-ldv.pdf)
- [Dell-EMC Unity with VMware vSphere Best Practices](https://www.dellemc.com/en-us/collaterals/unauth/white-papers/products/storage/h16391-dellemc-unity-storage-vmware-vsphere.pdf)
- [HPE 3PAR StoreServ Storage with VMware vSphere 6.5 Best Practices](https://h20195.www2.hpe.com/v2/GetDocument.aspx?docname=4aa4-3286enw)
