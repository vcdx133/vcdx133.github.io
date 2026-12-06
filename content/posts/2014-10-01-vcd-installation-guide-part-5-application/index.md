---
title: "vCD Installation Guide – Part 5 – Application"
date: "2014-10-01T12:48:24+03:00"
lastmod: "2017-09-15T12:13:07-04:00"
slug: "vcd-installation-guide-part-5-application"
url: "/2014/10/01/vcd-installation-guide-part-5-application/"
description: "This is part 5 of the vCD Installation guide, describing the installation of the vCloud Director Application binaries upon the RHELS 6.3 OS."
categories:
  - "VMware"
tags:
  - "binaries"
  - "SSL certificates"
  - "vCloud Director installation"
  - "vCloud Director Setup Wizard"
wp_id: 2171
showComments: false
featureimage: "feature.jpg"
---

This is part 5 of the vCD Installation guide, describing the installation of the vCloud Director Application binaries upon the RHELS 6.3 OS.

This is a five part series describing the steps to install and configure the components of vCloud Director 5.1:

- [vCD Installation Guide – Part 1 – Preparation](https://vcdx133.com/2014/09/20/vcd-installation-guide-part-1-preparation/)
- [vCD Installation Guide – Part 2 – vCNS](https://vcdx133.com/2014/09/20/vcd-installation-guide-part-2-vcns/)
- [vCD Installation Guide – Part 3 – SQL Server 2012](https://vcdx133.com/2014/09/27/vcd-installation-guide-part-3-sql-server-2012/)
- [vCD Installation Guide – Part 4 – RHELS 6.3](https://vcdx133.com/2014/09/30/vcd-installation-guide-part-4-rhels-6-3/)
- [vCD Installation Guide – Part 5 – Application](https://vcdx133.com/2014/10/01/vcd-installation-guide-part-5-application/)

**Installing the vCloud Director 5.1 Application Binary**

1. Use FTP or WinSCP to copy the “vmware-vcloud-director-5.1.3-1881640.bin” file to the “install\_files” directory.
2. Install the vCD Application: **“./vmware-vcloud-director-5.1.3-1881640.bin”**
3. When the question **“Would you like to run the script now?”** appears, type “y” and press “Enter”.
4. When the message **“Please enter your choice for the HTTP service IP address:”** appears, type your choice (1 or 2) and press “Enter”.
5. When the message **“Please enter your choice for the remote console proxy IP address:”** appears, type your choice (1 or 2) and press “Enter”.
6. When the message **“Please enter the path to the Java keystore containing your SSL certificates and private keys:”** appears, type **“/install\_files/certificates.ks”** and press “Enter”.
7. When the message **“Please enter the password for the keystore:”** appears, type **“123456”** and press “Enter”.
8. When the message **“Syslog host name or IP address [press Enter to skip]:”** appears, press “Enter” to skip or type the Syslog IP address (and then the Syslog UDP port).
9. When the message **“Enter the database type:”** appears, type **“2”** and press “Enter”.
10. When the message **“Enter the database port:”** appears, press “Enter” to accept the default port 1433.
11. When the message **“Enter the database name:”** appears, press “Enter” to accept the default database name “vcloud”.
12. When the message **“Enter the database instance:”** appears, press “Enter” to accept the default database instance.
13. When the message **“Enter the database username:”** appears, type **“vcloud”** and press “Enter”.
14. When the message **“Enter the database password:”** appears, type **“@Vmware12”** and press “Enter”.
15. Expect to see the message “**vCloud Director configuration is now complete.”**
16. When the message **“Start it now?”** appears, type **“y”** and press “Enter”.
17. Expect to see the messages **“Starting vmware-vcd-watchdog”** and **“Starting vmware-vcd-cell”** and the status **“OK”** for each.
18. The installation has completed successfully and you will now be returned to the prompt.
19. Clean up the installation file: **“rm vmware-vcloud-director-5.1.3-1881640.bin”**

[![vCD_bin_1](/wp-content/uploads/2014/10/vcd_bin_1.jpg)](/wp-content/uploads/2014/10/vcd_bin_1.jpg) [![vCD_bin_2](/wp-content/uploads/2014/10/vcd_bin_2.jpg)](/wp-content/uploads/2014/10/vcd_bin_2.jpg) [![vCD_bin_3](/wp-content/uploads/2014/10/vcd_bin_31.jpg)](/wp-content/uploads/2014/10/vcd_bin_31.jpg)[![vCD_bin_4](/wp-content/uploads/2014/10/vcd_bin_41.jpg)](/wp-content/uploads/2014/10/vcd_bin_41.jpg)[![vCD_bin_5](/wp-content/uploads/2014/10/vcd_bin_5.jpg)](/wp-content/uploads/2014/10/vcd_bin_5.jpg) [![vCD_bin_6](/wp-content/uploads/2014/10/vcd_bin_6.jpg)](/wp-content/uploads/2014/10/vcd_bin_6.jpg)

**Complete the “vCloud Director Setup Wizard”**

1. Open a Firefox or IE browser and access the vCloud Director Setup Wizard URL: https://&lt;HTTP Server IP Address&gt;
2. In the “Welcome” screen, press the “Next” button.
3. In the “Licence Agreement” screen, select “Yes, I accept the terms in the licence agreement” and press “Next”.
4. In the “Licencing” screen, enter the “Licence key” and press “Next”.
5. In the “Create an Administrator Account” screen, enter the “administrator” “Password”, “Contact info” and press “Next”.
6. In the “System Settings” screen, enter the “System Name”, “Installation ID” (first vCD Cell – leave as 1) and press “Next”.
7. In the “Ready to Complete” screen,  press “Finish”.
8. vCloud Directory is now ready to provision via the URL: https://&lt;HTTP Server IP Address&gt;/cloud
9. **NOTE:** vCloud Director requires a vCenter, Provider VDC, External Network, Network Pool, Organisation, Resources & Catalog for the Organisation before you can start providing cloud services via vCloud Director.

[![vCD_initial_config_1](/wp-content/uploads/2014/10/vcd_initial_config_1.jpg)](/wp-content/uploads/2014/10/vcd_initial_config_1.jpg) [![vCD_initial_config_2](/wp-content/uploads/2014/10/vcd_initial_config_2.jpg)](/wp-content/uploads/2014/10/vcd_initial_config_2.jpg) [![vCD_initial_config_3](/wp-content/uploads/2014/10/vcd_initial_config_3.jpg)](/wp-content/uploads/2014/10/vcd_initial_config_3.jpg) [![vCD_initial_config_4](/wp-content/uploads/2014/10/vcd_initial_config_4.jpg)](/wp-content/uploads/2014/10/vcd_initial_config_4.jpg) [![vCD_initial_config_5](/wp-content/uploads/2014/10/vcd_initial_config_5.jpg)](/wp-content/uploads/2014/10/vcd_initial_config_5.jpg) [![vCD_initial_config_6](/wp-content/uploads/2014/10/vcd_initial_config_6.jpg)](/wp-content/uploads/2014/10/vcd_initial_config_6.jpg) [![vCD_initial_config_7](/wp-content/uploads/2014/10/vcd_initial_config_7.jpg)](/wp-content/uploads/2014/10/vcd_initial_config_7.jpg)

vCloud Director is now installed and ready to be configured.

**Other Resources**

- [Pluralsight courses “vCloud Director 5.1 – Install and Configure” and “vCloud Director 5.1 – Manage & Monitor” by Chris Wahl](http://pluralsight.com/training/Authors/Details/chris-wahl)
- [vCloud Director 101 series by David Hill](http://www.davidhill.co/2012/02/vmware-vcloud-director-101-overview-part-1/)
- [vCloud Director Journey series by Mike Laverick](http://www.mikelaverick.com/cloud-journal-archive/)
- [vCloud Director Installation Guide by Brian Smith](https://web.archive.org/web/20141215050950/http://bsmith9999.blogspot.com/2012/09/buildinstall-vmware-vcloud-51-on-rhel-62.html)
