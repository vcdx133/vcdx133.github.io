---
title: "NSX Console – Ping Forever?"
date: "2014-10-07T09:18:13+03:00"
lastmod: "2017-09-15T12:11:25-04:00"
slug: "nsx-console-ping-forever"
url: "/2014/10/07/nsx-console-ping-forever/"
description: "The Problem: From the vSphere Web Client Console (with OS X Safari) to the NSX Manager, NSX Controller, NSX Edge Services Gateway, NSX Logical Distributed Router Virtual Appliance or any Linux Guest OS, if I use the “ping <IP Address>” command, the “Control-C” key sequence is not received by the VM "
categories:
  - "NSX"
tags:
  - "C#"
  - "Control-C"
  - "Edge Gateway Services"
  - "Firefox"
  - "Logical Distributed Router"
  - "NSX"
  - "OS X"
  - "ping -c"
  - "Safari"
  - "vSphere Web Client Console"
wp_id: 2652
showComments: false
featureimage: "feature.jpg"
---

**The Problem:** From the vSphere Web Client Console (with OS X Safari) to the NSX Manager, NSX Controller, NSX Edge Services Gateway, NSX Logical Distributed Router Virtual Appliance or any Linux Guest OS, if I use the “ping &lt;IP Address&gt;” command, the “Control-C” key sequence is not received by the VM Console to escape the ping sequence.

**Workarounds**

- Close the vSphere Web Client Console and connect with the **C# Client Console** or the **vSphere Web Client with OS X Firefox** .  The **“Control-C” sequence will work** from there.
- When using the vSphere Web Client Console with OS X Safari, use the command **“ping &lt;IP Address&gt; -c &lt;Number of pings&gt;”** to mitigate the issue **(if supported, see next section)**.
- Brute force option – reboot the virtual appliance.

NOTE: I could not test Internet Explorer, I was having problems with IE vSphere Web Client Console access via Parallels on my Mac.

The two images below illustrate the behaviour for the NSX Edge Services Gateway Console with Safari and Firefox.

[![nsx_esg_ping_forever_killed_firefox](/wp-content/uploads/2014/10/nsx_esg_ping_forever_killed_firefox.jpg)](/wp-content/uploads/2014/10/nsx_esg_ping_forever_killed_firefox.jpg) [![nsx_esg_ping_forever_safari](/wp-content/uploads/2014/10/nsx_esg_ping_forever_safari.jpg)](/wp-content/uploads/2014/10/nsx_esg_ping_forever_safari.jpg)

**Which NSX Virtual Appliances support “ping -c”?**

Short answer to the question, only the **NSX Controller with the command format “ping &lt;IP Address/Hostname&gt; &lt;Desired Count&gt;”**.  The NSX Manager, Edge Services Gateway and Logical Distributed Router only support “ping &lt;IP Address/Hostname&gt;” or “ping ip &lt;IP Address/Hostname&gt;” or “ping ipv6 &lt;IP Address/Hostname&gt;”.  So use the Mozilla browser with the vSphere Web Client for the “Control-C” exit sequence to work.

**VMware: It would be nice to have command consistency across all NSX virtual appliances.  [I have only scratched the surface, what else am I going to find when I deep dive?](https://vcdx133.com/2014/10/05/nsxvcnsvcd-unplanned-reset-operational-risk/)**

As an honourable mention, RHELS 6.3 does support the command **“ping &lt;IP Address/Hostname&gt; -c &lt;Desired Count&gt;”**.

[![nsx_controller_ping_-c](/wp-content/uploads/2014/10/nsx_controller_ping_-c.jpg)](/wp-content/uploads/2014/10/nsx_controller_ping_-c.jpg) [![nsx_esg_ping_-c](/wp-content/uploads/2014/10/nsx_esg_ping_-c.jpg)](/wp-content/uploads/2014/10/nsx_esg_ping_-c.jpg) [![nsx_ldr_ping_-c](/wp-content/uploads/2014/10/nsx_ldr_ping_-c.jpg)](/wp-content/uploads/2014/10/nsx_ldr_ping_-c.jpg) [![nsx_manager_ping_-c](/wp-content/uploads/2014/10/nsx_manager_ping_-c.jpg)](/wp-content/uploads/2014/10/nsx_manager_ping_-c.jpg) [![rhels_6.3_ping_-c](/wp-content/uploads/2014/10/rhels_6-3_ping_-c.jpg)](/wp-content/uploads/2014/10/rhels_6-3_ping_-c.jpg)

**Other Resources**

- [NSX Link-O-Rama](https://vcdx133.com/2014/10/05/nsx-link-o-rama/)
- [NSX Manager – Deploy, Upgrade and Configure – 3 Part series](https://vcdx133.com/2014/10/05/nsx-manager-part-1-deploy-ova/)
- [NSX/vCNS/vCD – “Unplanned Reset” Operational Risk](https://vcdx133.com/2014/10/05/nsxvcnsvcd-unplanned-reset-operational-risk/)
