---
title: "vCenter-as-a-Service"
date: "2015-01-07T09:15:51+03:00"
lastmod: "2017-09-15T12:05:36-04:00"
slug: "vcenter-as-a-service"
url: "/2015/01/07/vcenter-as-a-service/"
description: "I was listening to the latest vSoup podcast (#53) yesterday and it crystallised my thoughts on the availability options of vCenter that I have been ruminating about over the last few months."
categories:
  - "VMware"
tags:
  - "Next Generation vCenter"
  - "vCenter 5.5"
  - "vCenter Server Appliance"
  - "vCenter-as-a-Service"
wp_id: 3264
showComments: true
featureimage: "feature.jpg"
---

[![](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg)](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg) I was listening to the latest [vSoup podcast (#53)](http://vsoup.net/2015/01/vsoup-filer-swinger-parties-53/) yesterday and it crystallised my thoughts on the availability options of vCenter that I have been ruminating about over the last few months.

Those of you who use VMware products extensively know that vSphere is the bedrock of the entire VMware eco-system.  Without the simplicity, reliability and performance of vSphere, it all collapses like a house of cards in a light breeze (read vCAC, vCAD, vCD, NSX, Horizon, Pivotal, etc.).

**So why is vCenter Server still so complicated?**  VMware are moving in the right direction with increased configuration limits for the vCenter Server Appliance, but they still have a long way to go.

[Your availability options as of vSphere 5.5](https://web.archive.org/web/20150310051621/http://kb.vmware.com/selfservice/microsites/search.do?language=en_US&cmd=displayKC&externalId=1024051) ([vSphere 6 is still out of bounds](/2014/10/03/vsphere-6-0-rc-still-under-nda/)):

- **vSphere HA – Host, VM and App protection** – provides better than three 9s of availability, albeit with a vCenter restart and protecting yourself during upgrades is complicated.
- **[Continue to use vCenter Heart Beat](https://web.archive.org/web/20150110153535/http://www.vmware.com/products/vcenter-server-heartbeat)** (assuming you already own it – End of Sale 06/14, End of Support 09/18) – better than four 9s of availability, expensive and complicated.
- **Buy Neverfail to protect vCenter** (this is under the hood of vCHB) – same comments as previous point.
- **Use Microsoft Clustering, Microsoft SQL Server 2012 Always-On (DB protection) or Veritas Cluster Services (VCS)** – better than four 9s of availabilty, but complicated and expensive!  (Disclaimer – I have never used VCS).

**The Next Generation of vCenter Server (aka “vCenter-as-a-Service” On-Prem or Off-Prem)**

[![vCenter_as_a_Service](/wp-content/uploads/2015/01/vcenter_as_a_service.jpg)](/wp-content/uploads/2015/01/vcenter_as_a_service.jpg)

VMware, here are my **Business Requirements**:

- Simple to use.
- Easy to deploy.
- Protects me during planned and unplanned downtime (particularly during upgrades – I always maintain the latest ESXi patches, but my vCenter Server patches always lag more than a year behind because I cannot upgrade vCenter without downtime and risk, I want to maintain the latest vCenter Server Patches as well as ESXi).
- Provide better than five 9s of availability for the vCenter service.
- No additional licencing fees.

Bottom line: I do not want to install and configure an Operating System, Database, vCenter Server or Clustering software.  I want a virtual appliance with a Web Interface that has point and click functionality.  I want you to apply what you did with Virtual SAN and EVO to vCenter.

Which translates into the following **Technical Requirements**:

- Included under the **vCenter Server Standard licence**.
- vCenter Server Appliance becomes the **mainstream choice for deploying vCenter Server**.
- **vCenter Server Appliance** supports the **configuration maximums of vSphere**.
- vCSA supports **1+1 and 1+2 clustering scenarios** (for 2 host and 3 host cloud management pods).
- vCenter **Application & Database clustering natively supported and completely under the hood**.
- Including an **elegant protection method against Database corruption** and an **upgrade rollback button**.
- **Active-Active clustering is preferred**, but **Active-Passive clustering is acceptable** with point and click switchover with a **few seconds of interrupted service**.
- **vSphere DRS anti-affinity rules** for the vCenter Server Appliance cluster are **configured automatically** (assuming DRS is configured, if not an alarm is generated)
- The ability to place a **clustered vCenter Server Appliance in “Maintenance Mode”**.
- **VUM, SRM and Linked Mode** must be supported.
- **“vCenter-as-a-Service” from vCloud Air** – the vSoup guys mentioned it, sounds cool, so here it is.

Additional Resources:

- [What VMware’s EOL of vCenter Server Heartbeat means for availability? by Julian Wood (coincidentally a guest on this vSoup Podcast episode)](http://www.wooditwork.com/2014/06/06/vmwares-eol-vcenter-server-heartbeat-means-availability/)
- [vCenter Server – Solutions to increase the availability by Andrea Mauro](https://web.archive.org/web/20150128052731/http://vinfrastructure.it/vdesign/vcenter-server-solutions-to-increase-the-availability/)
- [Protecting vCenter Server – HA or Heartbeat? by Duncan Epping](http://www.yellow-bricks.com/2012/09/19/protecting-vcenter-server-ha-or-heartbeat/)
- [VMware vCenter Server 5.5 Deployment Guide White Paper by Justin King of VMware](https://web.archive.org/web/20150209024901/http://www.vmware.com/files/pdf/vcenter/VMware-vCenter-Server-5.5-Technical-Whitepaper.pdf)
