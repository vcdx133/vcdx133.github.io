---
title: "vCenter 5.5 Upgrade with Windows Server 2012 R2 – Part 1 – Preparation"
date: "2014-07-26T12:00:08+03:00"
lastmod: "2017-09-15T12:25:44-04:00"
slug: "vcenter-5-5-upgrade-with-windows-server-2012-r2-part-1-preparation"
url: "/2014/07/26/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-1-preparation/"
description: "This Upgrade Guide details the step-by-step process for upgrading your vCenter Server from 5.1 to 5.5 Update 1c. Also included is the build of a new Windows Server 2012 R2 OS for the vCenter 5.5 services whilst maintaining a separate SQL Server 2008 R2 Database."
categories:
  - "VMware"
tags:
  - "Database server"
  - "Inventory Service"
  - "SSO"
  - "vCenter"
  - "VMware"
  - "vSphere 5.5"
  - "Web Client"
  - "Windows Server 2012 R2"
wp_id: 1009
showComments: false
featureimage: "feature.jpg"
---

This Upgrade Guide details the step-by-step process for upgrading your vCenter Server from 5.1 to 5.5 Update 1c.  Also included is the build of a new Windows Server 2012 R2 OS for the vCenter 5.5 services whilst maintaining a separate SQL Server 2008 R2 Database.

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

I was unfortunate enough to make the decision to deploy the distributed vCenter model in vSphere 5.0, which I maintained through to vSphere 5.1 with SSO 5.1, which has been an operational nightmare to manage.  This post also covers the consolidation of the distributed model to a centralised vCenter setup with an existing, separate Database server.

[![vSphere 5.1 to 5.5 upgrade](/wp-content/uploads/2014/07/vsphere-5-1-to-5-5-upgrade.jpg)](/wp-content/uploads/2014/07/vsphere-5-1-to-5-5-upgrade.jpg)

**Overview of the process**

- Preparation & Planning
- Prepare the vSphere Management Cluster
- Shutdown the existing vCenter services and re-purpose the existing hybrid vCenter/Database server to be a dedicated Database server.
- Windows Server 2012 R2 server Operating System installation
- Customise the Windows Server 2012 R2 OS
- Install the .Net Framework 3.5 Features
- Install and Configure the 64-bit DSN
- Import the SSL directory from the original vCenter server
- Install the vCenter Single Sign-On, vSphere Web Client, Inventory Service and vCenter Server
- Post Installation Cleanup – **including re-integration of Cloud Management Infrastructure (some are covered in this series, but most is out of scope)**

**Preparation & Planning**

1. This process takes approximately 3 hours.
2. Download the Binaries for Windows Server 2012 R2, SQL Server 2008 R2 & VMware vCenter 5.5 Update 1c (Build 1945270).  Copy these binaries to a Datastore that is accessible by the Management hosts.
3. Configure a DRS VM-Host rule that places all vCenter infrastructure on the same Management host, this way you will only need one vSphere Client connection during the upgrade.
4. Take vSphere Snapshots of all vCenter server infrastructure VMs, including vUM, vC Ops, vIN, vCM, CBM, etc.  This will allow you to roll-back quickly if things go wrong.
5. Take a full database consistent backup of your vCenter Database server.
6. Document the RBAC configuration for the entire vCenter hierarchy.  This will be recreated manually.  **NOTE: if your vCenter server and SSO service are on the same VM, then the upgrade process will upgrade the service, maintaining the RBAC configuration (see Alternatives heading below).**
7. The SSO 5.1 user “admin@SYSTEM-DOMAIN” has changed to “administrator@vsphere.local” in SSO 5.5.

**Assumptions**

- You know what you are doing and have the ability to make changes to vCenter, Active Directory, DNS, etc. (directly or indirectly).
- **You have checked that all of your vCenter plugins and third party services support vSphere 5.5 Update 1c.  You have the necessary procedures for any re-integration tasks.**
- You have a fully functioning vSphere environment with virtual machines running.  No Physical vCenter servers.

**Risks**

- This process does not migrate the vCenter 5.1 SSO server data to vCenter 5.5.  All permissions will be recreated from scratch.
- Roll-back – original vSphere infrastructure is a “snapshot restore” away if the upgrade process fails.

**Alternatives**

- [Migrate the SSO 5.1 service to the Windows 2012 R2 server and then upgrade the SSO 5.1 service to SSO 5.5.](https://web.archive.org/web/20140123042845/http://kb.vmware.com/selfservice/microsites/search.do?language=en_US&cmd=displayKC&externalId=2057258)
- Upgrade the existing vCenter 5.1/DB server from 5.1 to 5.5 U1c.  **WARNING: Inventory service installation failed with “Expired SSL Certificate” errors, even though the certificates had been regenerated and were valid.**

**Other resources**

- [VMware vSphere Installation & Setup Guide](https://web.archive.org/web/20140823233112/http://pubs.vmware.com/vsphere-55/topic/com.vmware.ICbase/PDF/vsphere-esxi-vcenter-server-55-installation-setup-guide.pdf)
- [Wahl Network – Migrating a vCenter Server Installation? Don’t Forget Your SSL Certificates!](https://web.archive.org/web/20140720035229/http://wahlnetwork.com/2014/04/30/migrating-vcenter-server-installation-dont-forget-ssl-certificates/)

You can now move to [Part 2](https://vcdx133.com/2014/07/26/vcenter-5-5-upgrade-with-windows-server-2012-r2-part-2-os-build/) of the Configuration Guide.
