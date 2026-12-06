---
title: "NSX/vCNS/vCD – “Unplanned Reset” Operational Risk"
date: "2014-10-05T17:05:36+03:00"
lastmod: "2017-09-15T12:12:09-04:00"
slug: "nsxvcnsvcd-unplanned-reset-operational-risk"
url: "/2014/10/05/nsxvcnsvcd-unplanned-reset-operational-risk/"
description: "This post is about mitigating the “unplanned reset” operational risk of the “Control-Alt-Delete” button in the vSphere Web Client/C# Client console for all Linux VMs, including NSX Manager, NSX Controller, vCNS Manager and vCD. All Linux Administrators will be aware that pressing Control-Alt-Delete "
categories:
  - "NSX"
  - "VMware"
tags:
  - "Ctrl-Alt-Del"
  - "KB 1595"
  - "Linux"
  - "NSX"
  - "NSX Controller"
  - "NSX Manager"
  - "NSX-v"
  - "Operational Risk"
  - "Unplanned reset"
  - "vCD"
  - "vCNS"
  - "Virtual Appliances"
wp_id: 2512
showComments: false
featureimage: "feature.jpg"
---

[![](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg)](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg) This post is about **mitigating the “unplanned reset” operational risk of the “Control-Alt-Delete” button** in the vSphere Web Client/C# Client console for all **Linux VMs, including NSX Manager, NSX Controller, vCNS Manager and vCD.**

All Linux Administrators will be aware that pressing **Control-Alt-Delete on the Console will reset the Linux OS immediately** unless disabled in the Linux Operating system.  However, Windows Administrators are not aware of this, because they press the same key sequence to access the login screen.  **Unfortunately, this behaviour is also true for some “hardened” virtual appliances such as NSX and vCNS.**

[![nsx_controller_ctrl_alt_del](/wp-content/uploads/2014/10/nsx_controller_ctrl_alt_del.jpg)](/wp-content/uploads/2014/10/nsx_controller_ctrl_alt_del.jpg) [![nsx_manager_ctl_alt_del](/wp-content/uploads/2014/10/nsx_manager_ctl_alt_del.jpg)](/wp-content/uploads/2014/10/nsx_manager_ctl_alt_del.jpg) [![vcns reboot 1](/wp-content/uploads/2014/10/vcns-reboot-1.jpg)](/wp-content/uploads/2014/10/vcns-reboot-1.jpg)

This behaviour has been **around for a very long time**:

- [Isn’t Ctrl-Alt-Delete on Linux \*really\* dangerous?](http://serverfault.com/questions/614051/isnt-ctrl-alt-delete-on-linux-really-dangerous)
- [Disabling Control-Alt-Delete shutdown is not working](http://askubuntu.com/questions/190631/disabling-control-alt-delete-shutdown-is-not-working)
- [Don’t Hit Ctrl+Alt+Del On the ESX 4 Console](http://vmetc.com/2009/11/12/dont-hit-ctrlaltdel-on-the-esx-4-console/)

With a **solution for Linux Operating Systems to ignore the “Control-Alt-Delete”** key sequence:

- [How to disable control Alt Delete on VMware Linux Guests?](http://www.unixarena.com/2014/05/disable-control-alt-delete-vmware-linux-guests.html)

**VMware Workstation** has a “Control-Alt-Delete” **ignore setting** (**“mks.CtlAltDel.ignore”**) that is **not available in vSphere 5.x**:

- [KB 1595 describing the solution for VMware Workstation](https://web.archive.org/web/20150118165623/http://kb.vmware.com/selfservice/microsites/search.do?language=en_US&cmd=displayKC&externalId=1595)

As a Customer of VMware, I have opened a ticket with GSS and also contacted GSS employees who I know via Twitter to investigate.  It is too early to tell yet, but it appears that this feature has been scheduled but never implemented in vSphere 5.x.

**The Irony**

What I do not understand, is why VMware have not implemented this KB in vSphere 5.x and the “Control-Alt-Del” ignore sequence has not been added to the “hardened” vCNS Manager and NSX Manager/Controller templates.  **Surely this would have been detected during vCNS/NSX testing?  And considered a high operational risk to the vCNS and NSX product suites?**

**The VMware Products that Passed (UPDATED)**

I am pleased to report that **ESXi 5.x, vCSA 5.x. LogInsight, vC Ops, NSX Edge Gateway, NSX LDR and vCD (hardened) do not reboot**, since “Control-Alt-Delete” has been disabled within the base Linux OS of the Virtual Appliances.

[![esxi_Ctrl_Alt_Del](/wp-content/uploads/2014/10/esxi_ctrl_alt_del.jpg)](/wp-content/uploads/2014/10/esxi_ctrl_alt_del.jpg)[![vCSA_Ctrl_Alt_Del](/wp-content/uploads/2014/10/vcsa_ctrl_alt_del.jpg)](/wp-content/uploads/2014/10/vcsa_ctrl_alt_del.jpg)[![loginsight_ctl_alt_del](/wp-content/uploads/2014/10/loginsight_ctl_alt_del.jpg)](/wp-content/uploads/2014/10/loginsight_ctl_alt_del.jpg) [![vCOPs_Analytics_Ctl_Alt_Del](/wp-content/uploads/2014/10/vcops_analytics_ctl_alt_del.jpg)](/wp-content/uploads/2014/10/vcops_analytics_ctl_alt_del.jpg)[![nsx_edge_gateway_ctrl_alt_del](/wp-content/uploads/2014/10/nsx_edge_gateway_ctrl_alt_del.jpg)](/wp-content/uploads/2014/10/nsx_edge_gateway_ctrl_alt_del.jpg)[![nsx_ldr_ctrl_alt_del](/wp-content/uploads/2014/10/nsx_ldr_ctrl_alt_del.jpg)](/wp-content/uploads/2014/10/nsx_ldr_ctrl_alt_del.jpg)[![vcd_hardened_ctrl_alt_del](/wp-content/uploads/2014/10/vcd_hardened_ctrl_alt_del.jpg)](/wp-content/uploads/2014/10/vcd_hardened_ctrl_alt_del.jpg)

**I have not had a chance to test vMA, vSA, vCNS Edge yet.**  If you can test it in your lab, drop me a line (with a screenshot) and I will add the result to this post.

**Assessing your Exposure**

I will state the obvious: **DO NOT TEST THIS IN YOUR PRODUCTION ENVIRONMENT!**

It is very simple to assess your exposure, assuming you have a full test environment that is representative of your Business Critical and Mission Critical Production workloads: **Open the Console of each Virtual Machine or Appliance and press the “Control-Alt-Delete” or “Control-Alt-Insert” key sequence.**

If the VM/VA resets, you have an operational risk that can be mitigated (covered in the next section).  For Virtual Appliances, you will have to open tickets with the vendor who developed the Virtual Appliance to provide you a version that ignores the “Control-Alt-Delete” key sequence.

**Mitigating this Risk**

There are a **number of things that can be done to mitigate this risk** until VMware (and other vendors) provide fixes to their existing virtual appliances and a “Control-Alt-Delete” Ignore option in ESXi 5.x:

- Education of Linux and Windows Administrators about the dangers of using “Control-Alt-Delete” with Linux VMs and Virtual Appliances
- Update of operational procedures for Administrators
- Restrict access to the consoles of vCD RHELS VMs, Linux VMs, vCNS Manager, NSX Manager/Controller Virtual Appliances
- [Modify the **“/etc/init/control-alt-delete.conf”** file](http://www.unixarena.com/2014/05/disable-control-alt-delete-vmware-linux-guests.html) on all Linux OS VMs and VM Templates to ignore the “Control-Alt-Delete” key sequence, including vCloud Director RHELS 6.x.

**Other Resources**

- [NSX Link-O-Rama](http://wp.me/p4znjP-FA)
