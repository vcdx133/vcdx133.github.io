---
title: "vSphere Feature Request – VM Hardware Wizard"
date: "2019-11-16T12:03:04-05:00"
lastmod: "2022-12-11T13:39:42-05:00"
slug: "vsphere-feature-request-vm-hardware-wizard"
url: "/2019/11/16/vsphere-feature-request-vm-hardware-wizard/"
description: "As an Enterprise Architect working for a VMware Partner, I am involved in many vSphere Health Checks. One of the most common mistakes we report are incorrectly configured Virtual Machine Hardware settings. In particular, business critical databases built with LSI Logic SAS with a single VMDK and an "
categories:
  - "VMware"
wp_id: 9038
showComments: false
---

As an Enterprise Architect working for a VMware Partner, I am involved in many vSphere Health Checks. One of the most common mistakes we report are incorrectly configured Virtual Machine Hardware settings.

In particular, business critical databases built with LSI Logic SAS with a single VMDK and an E1000 vNIC and NUMA boundaries exceeded. And the customer wonders why there are performance issues on their brand new hardware platform or VMConAWS SDDC?

It would be great if vSphere would allow Operators to follow a wizard for this type of build and not be an expert on the nerd-knobs of VM Hardware. Envision a “Business Critical App” option added to the “New Virtual Machine” Wizard. This removes the need for vSphere customers to have to read the best practices guides for Oracle Databases, MS-SQL Server, Cisco UC, SAP, EPIC, MediTech, etc. This would take care of the ParaVirtual vNIC, ParaVirtual vSCSI configuration, dedicated VMDKs for OS/APP/DB/LOG/TEMP, respecting NUMA boundaries, VM Latency setting, etc.

Imagine the tens of thousands of man-hours and open tickets saved by customers, partners and VMware if we had this feature?
