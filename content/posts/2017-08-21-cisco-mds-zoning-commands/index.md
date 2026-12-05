---
title: "Cisco MDS Zoning Commands"
date: "2017-08-21T12:00:29-04:00"
lastmod: "2017-09-05T17:13:51-04:00"
slug: "cisco-mds-zoning-commands"
url: "/2017/08/21/cisco-mds-zoning-commands/"
description: "The RoundTower Demonstration Lab uses re-purposed Cisco UCS, Cisco MDS, Dell-EMC VNX and XtremIO storage. The next-generation HCI infrastructure resides in the Sandbox portion of the lab for performance testing and customer POCs. I do not touch the MDS often and each time I have to perform administr"
categories:
  - "Cisco"
tags:
  - "Cisco MDS"
  - "FC Zoning"
wp_id: 7258
showComments: true
---

[![](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg)](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg) The RoundTower Demonstration Lab uses re-purposed Cisco UCS, Cisco MDS, Dell-EMC VNX and XtremIO storage. The next-generation HCI infrastructure resides in the Sandbox portion of the lab for performance testing and customer POCs. I do not touch the MDS often and each time I have to perform administrator tasks, I search for the same commands, so here they are in one place.

I normally prepare the command set using a text editor and QA the configuration before I paste it into the terminal. I also make a copy of the configuration before I make any changes.

**Step-1 – Define Device-Aliases**

- SSH into the MDS A as “admin”
- Type **“Configure Terminal”**
- Type **“device-alias database”**
- Type **“device-alias name &lt;device name&gt; pwwn &lt;wwn&gt;”**
- Repeat for each new device you want to zone.
- Type **“exit”**
- Type **“device-alias commit”**
- Remember to do the same on MDS B.

**Step-2 – Define Zone Names**

- Type **“zone name &lt;HOSTNAME-HBA#\_ARRAYNAME-SP#-PORT#&gt; vsan &lt;VSAN#&gt;”**
- Type **“member device-alias &lt;device name HOSTNAME-HBA#&gt;”**
- Type **“member device-alias &lt;device name ARRAYNAME-SP#-PORT#&gt;”**
- Repeat for each new Initiator and Target pair you want to zone.
- Remember to do the same on MDS B.

**Step-3 – Add Zone Names to the Zone Set**

- Type **“zoneset name &lt;FABRIC NAME&gt; vsan &lt;VSAN#&gt;”**
- Type **“member &lt;HOSTNAME-HBA#\_ARRAYNAME-SP#-PORT#&gt;”**
- Repeat for each new zone defined in Step 2.
- Type **“exit”**
- Type **“zoneset activate name &lt;FABRIC NAME&gt; vsan &lt;VSAN#&gt;”**
- Type **“Control-Z”** to exit configuration mode.
- Type **“copy running-config startup-config”** to save the configuration.
- Remember to do the same on MDS B.
- Your initiators should now be able to discover your storage targets.
