---
title: "KB 2050288: vCenter Log Export – NMI reset of Responsive Windows Server 2012 or Windows 8 VM"
date: "2014-05-05T21:00:02+03:00"
lastmod: "2017-09-26T18:32:38-04:00"
slug: "vcenter-log-export-nmi-reset-of-responsive-windows-server-2012-or-windows-8-vm"
url: "/2014/05/05/vcenter-log-export-nmi-reset-of-responsive-windows-server-2012-or-windows-8-vm/"
description: "Here is an Operational Risk that should be mitigated with an update of your Operational Procedures and Administrator training/awareness. This exact issue impacted my organisation recently."
categories:
  - "VMware"
tags:
  - "Non-Maskable Interrupts"
  - "Operational Risk"
  - "Windows 8"
  - "Windows Server 2012"
wp_id: 261
showComments: false
featureimage: "feature.jpg"
---

[![](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg)](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg) Here is an **Operational Risk** that should be mitigated with an update of your Operational Procedures and Administrator training/awareness.  This exact issue impacted my organisation recently.

[Windows Server 2012 and Windows 8](http://support.microsoft.com/kb/2750146) now process NMIs (Non-Maskable Interrupts) differently from previous versions.  NMI processing is now hard-coded and cannot be modified, as compared to previous versions (by setting the Registry key “NMICrashDump”).

**Where is the risk?**  When your administrators generate the [system logs](https://web.archive.org/web/20140208005022/http://kb.vmware.com/selfservice/microsites/search.do?language=en_US&cmd=displayKC&externalId=2050288) for a **responsive VM** via the vSphere C#/Web Client, there is a “Send\_NMI\_To\_Guest” sub-option to the “HungVM” option (**should only be used for unresponsive/hung VMs**).  If your administrators have been in the habit of selecting these options due to misunderstanding or by mistake, then these VMs will be reset for Windows Server 2012 and Windows 8 Guest Operating Systems.

In previous versions, this setting would only reset the Guest OS if the default “NMICrashDump” registry value had been changed.  *That is, you were avoiding a responsive VM reset even though you were selecting the wrong options.*

**Not a big deal in a Test and Development environment, but a major issue for Business Critical Applications.**

What are the steps of this process?  In the vSphere C# client: Highlight the VM under investigation, Select File, Export, Export System Logs.

[![vcenter export system logs menu option](/wp-content/uploads/2014/05/vcenter-export-system-logs-menu-option.jpg)](/wp-content/uploads/2014/05/vcenter-export-system-logs-menu-option.jpg)

In the Export System Logs window, make sure the “HungVM” options and sub-options are DESELECTED (unless you want to perform a crash log collection of a HUNG VM).

[![vcenter export system logs screen](/wp-content/uploads/2014/05/vcenter-export-system-logs-screen.jpg)](/wp-content/uploads/2014/05/vcenter-export-system-logs-screen.jpg)
