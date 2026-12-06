---
title: "vCD Installation Guide – Part 2 – vCNS"
date: "2014-09-20T15:52:07+03:00"
lastmod: "2017-09-15T12:14:26-04:00"
slug: "vcd-installation-guide-part-2-vcns"
url: "/2014/09/20/vcd-installation-guide-part-2-vcns/"
description: "This is part 2 of the vCD Installation guide, describing the installation of the vCloud Networking and Security Manager."
categories:
  - "VMware"
tags:
  - "vCNS"
  - "vShield Manager"
wp_id: 2164
showComments: false
featureimage: "feature.jpg"
---

This is part 2 of the vCD Installation guide, describing the installation of the vCloud Networking and Security Manager.

This is part of a five post series describing the steps to install and configure the various components of **vCloud Director 5.1**:

- [vCD Installation Guide – Part 1 – Preparation](https://vcdx133.com/2014/09/20/vcd-installation-guide-part-1-preparation/)
- [vCD Installation Guide – Part 2 – vCNS](https://vcdx133.com/2014/09/20/vcd-installation-guide-part-2-vcns/)
- [vCD Installation Guide – Part 3 – SQL Server 2012](https://vcdx133.com/2014/09/27/vcd-installation-guide-part-3-sql-server-2012/)
- [vCD Installation Guide – Part 4 – RHELS 6.3](https://vcdx133.com/2014/09/30/vcd-installation-guide-part-4-rhels-6-3/)
- [vCD Installation Guide – Part 5 – Application](https://vcdx133.com/2014/10/01/vcd-installation-guide-part-5-application/)

**Prerequisites**

- Have the vCNS 5.1.4 OVA file ready
- Have Administrator access to the vSphere Web Client

**Deploy the vCloud Networking and Security Manager OVA file**

1. Select “Deploy OVF Template” from the vSphere Web Client.
2. Browse to the “VMware-vShield-Manager-5.1.4-1912202.ova” file and press “Next”.
3. Select the “Accept extra configuration options” and then press “Next”.
4. Accept the “EULA” and then press “Next”.
5. Enter the name of the vCNS Manager in the “Name” field and select the “Datacenter” to deploy the virtual appliance.  Then press “Next”.
6. Select the “VM Storage Policy” and the “Destination Datastore”.  Then press “Next”.
7. Select the Network Portgroup and then press “Next”.
8. Enter the “CLI Admin User” and “CLI Privilege Mode” passwords and press “Next”.
9. Review the configuration, select “Power on after deployment” and then press “Finish”.
10. After the vCNS Manager OVA file has deployed, vCenter Server will power it on.

[![vCNS_Install_1](/wp-content/uploads/2014/09/vcns_install_1.jpg)](/wp-content/uploads/2014/09/vcns_install_1.jpg) [![vCNS_Install_2](/wp-content/uploads/2014/09/vcns_install_2.jpg)](/wp-content/uploads/2014/09/vcns_install_2.jpg) [![vCNS_Install_3](/wp-content/uploads/2014/09/vcns_install_3.jpg)](/wp-content/uploads/2014/09/vcns_install_3.jpg) [![vCNS_Install_4](/wp-content/uploads/2014/09/vcns_install_4.jpg)](/wp-content/uploads/2014/09/vcns_install_4.jpg) [![vCNS_Install_5](/wp-content/uploads/2014/09/vcns_install_5.jpg)](/wp-content/uploads/2014/09/vcns_install_5.jpg) [![vCNS_Install_6](/wp-content/uploads/2014/09/vcns_install_6.jpg)](/wp-content/uploads/2014/09/vcns_install_6.jpg) [![vCNS_Install_7](/wp-content/uploads/2014/09/vcns_install_7.jpg)](/wp-content/uploads/2014/09/vcns_install_7.jpg) [![vCNS_Install_8](/wp-content/uploads/2014/09/vcns_install_8.jpg)](/wp-content/uploads/2014/09/vcns_install_8.jpg)

**Integrate the vCNS Manager with vCenter Server**

1. Access the console of the vCNS Manager virtual appliance and login as **“admin”** with the password defined earlier.
2. At the **“manager&gt;”** prompt, type **“enable”** and enter the “Privileged Mode” password defined earlier.
3. At the **“manager#”** prompt, type **“setup”** and enter the **“IP Address”, “Subnet Mask”, “Default Gateway”, “Primary DNS”, “DNS Domain Search”** and save the configuration.  Logout and close the console.
4. Open a Web Browser and access the vCNS Manager admin URL: **http://&lt;IP Address&gt;** and login as **“admin”** with password **“default”**.
5. In the vCNS Manager administration screen, select the “Host & Cluster” View, the “Settings & Reports” object and then the “Configuration” tab.
6. Select the “Lookup Service” Edit button and configure the “Lookup Service Host” and enter the “SSO Administrator” master credentials and then press “OK”.
7. Accept the SSL Security Warning by pressing “OK”.
8. Select the “vCenter Server” Edit button and configure the “vCenter Server” and enter the vCenter “Administrator” service account.  Also select the “Assign vShield Enterprise Administrator role to this user” option.  Then press “OK”.
9. Accept the SSL Security Warning by pressing “OK”.
10. Select the “NTP Server” Edit button and enter the same NTP server IP address that vCenter and the ESXi hosts use.  Then press “OK”.
11. Select the “Syslog Server” Edit button and enter the same “Syslog Server” and “Port” that vCenter and the ESXi hosts use.  Then press “OK”.
12. Select the “Change Password” link in the top right hand corner of the screen and change the default password.
13. Login to the vSphere Web Client and access the “Licences” screen of the “Administration” window.  Select the “Solutions” object and “Assign Licence Key” to the “vCloud Networking and Security” item in the Solutions list.
14. vCNS Manager is now integrated with vCenter Server and you are ready to proceed to part 3.

[![vCNS_Config_1](/wp-content/uploads/2014/09/vcns_config_1.jpg)](/wp-content/uploads/2014/09/vcns_config_1.jpg) [![vCNS_Config_2](/wp-content/uploads/2014/09/vcns_config_2.jpg)](/wp-content/uploads/2014/09/vcns_config_2.jpg) [![vCNS_Config_3](/wp-content/uploads/2014/09/vcns_config_3.jpg)](/wp-content/uploads/2014/09/vcns_config_3.jpg) [![vCNS_Config_4](/wp-content/uploads/2014/09/vcns_config_4.jpg)](/wp-content/uploads/2014/09/vcns_config_4.jpg) [![vCNS_Config_5](/wp-content/uploads/2014/09/vcns_config_5.jpg)](/wp-content/uploads/2014/09/vcns_config_5.jpg) [![vCNS_Config_6](/wp-content/uploads/2014/09/vcns_config_6.jpg)](/wp-content/uploads/2014/09/vcns_config_6.jpg) [![vCNS_Config_7](/wp-content/uploads/2014/09/vcns_config_7.jpg)](/wp-content/uploads/2014/09/vcns_config_7.jpg) [![vCNS_Config_8](/wp-content/uploads/2014/09/vcns_config_8.jpg)](/wp-content/uploads/2014/09/vcns_config_8.jpg) [![vCNS_Config_9](/wp-content/uploads/2014/09/vcns_config_9.jpg)](/wp-content/uploads/2014/09/vcns_config_9.jpg) [![vCNS_Config_10](/wp-content/uploads/2014/09/vcns_config_10.jpg)](/wp-content/uploads/2014/09/vcns_config_10.jpg) [![vCNS_Config_11](/wp-content/uploads/2014/09/vcns_config_11.jpg)](/wp-content/uploads/2014/09/vcns_config_11.jpg) [![vCNS_Config_12](/wp-content/uploads/2014/09/vcns_config_12.jpg)](/wp-content/uploads/2014/09/vcns_config_12.jpg)

You are now ready to being the vCD Database server OS and Database build with [part 3](https://vcdx133.com/2014/09/27/vcd-installation-guide-part-3-sql-server-2012/).

**Other Resources**

- [Pluralsight courses “vCloud Director 5.1 – Install and Configure” and “vCloud Director 5.1 – Manage & Monitor” by Chris Wahl](http://pluralsight.com/training/Authors/Details/chris-wahl)
- [vCloud Director 101 series by David Hill](http://www.davidhill.co/2012/02/vmware-vcloud-director-101-overview-part-1/)
- [vCloud Director Journey series by Mike Laverick](http://www.mikelaverick.com/cloud-journal-archive/)
- [vCloud Director Installation Guide by Brian Smith](https://web.archive.org/web/20141215050950/http://bsmith9999.blogspot.com/2012/09/buildinstall-vmware-vcloud-51-on-rhel-62.html)
