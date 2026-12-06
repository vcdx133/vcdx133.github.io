---
title: "KB 2040375: vCPU Hot-Plug disables vNUMA"
date: "2014-05-06T21:35:04+03:00"
lastmod: "2017-09-26T18:32:30-04:00"
slug: "kb-2040375-cpu-hot-plug-disables-vnuma"
url: "/2014/05/06/kb-2040375-cpu-hot-plug-disables-vnuma/"
description: "This operational risk/misconfiguration was detected by a visiting SQL server consultant from Microsoft at my organisation recently. Just goes to show how you can achieve the VCDX and still know nothing."
categories:
  - "VMware"
tags:
  - "Hot-Plug"
  - "SQL Server"
  - "vCPU"
  - "vNUMA"
  - "Windows Server 2012"
wp_id: 307
showComments: true
---

[![](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg)](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg) This operational risk/misconfiguration was detected by a visiting SQL server consultant from Microsoft at my organisation recently.  Just goes to show how you can achieve the VCDX and still know nothing.

Use Case: SQL Server 2012 running on Windows Server 2012 with vSphere 5.1 configured for 16 vCPU/128GB RAM on an ESXi host with 2 x 10 Core sockets and 512GB RAM.

vCPU Hot-plug is configured and since the VM has more than 8 vCPU, **we ASSUMED that vNUMA was enabled and did not check it**.  **[WRONG](https://web.archive.org/web/20140301062843/http://kb.vmware.com/selfservice/microsites/search.do?language=en_US&cmd=displayKC&externalId=2040375)!** When CPU Hot-plug is enabled, vNUMA is disabled and reverts to Uniform Memory Access with interleaving.  [SQLPerformance](http://sqlperformance.com/2013/12/system-configuration/vmware-cpu-hot-plug-vnuma-effects-on-sql-server) also has a good write-up.

If you have large VMs with modern applications and operating systems that you ASSUME are using vNUMA, check them just to be sure.
