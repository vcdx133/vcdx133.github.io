---
title: "Cisco UCS Configuration Guide for vSphere – Part 6 – Admin"
date: "2014-09-29T19:20:33+03:00"
lastmod: "2018-01-22T09:01:20-05:00"
slug: "cisco-ucs-configuration-guide-for-vsphere-part-6-admin"
url: "/2014/09/29/cisco-ucs-configuration-guide-for-vsphere-part-6-admin/"
description: "This is part 6 of the Cisco UCS Configuration Guide, covering the advanced management features of the Cisco UCS (AD integration, DNS, Cisco Call Home, UCS Central integration, Time Zone, NTP & Port Licencing)."
categories:
  - "Cisco"
tags:
  - "AD"
  - "Callhome"
  - "Cisco UCS"
  - "Communication Management"
  - "DNS"
  - "License Management"
  - "NTP"
  - "Port Licence"
  - "Time Zone Management"
  - "UCS Central"
  - "User Management"
wp_id: 685
showComments: false
featureimage: "feature.jpg"
---

This is part 6 of the Cisco UCS Configuration Guide, covering the advanced management features of the Cisco UCS (AD integration, DNS, Cisco Call Home, UCS Central integration, Time Zone, NTP & Port Licencing).

Eight part series, describing how to configure a Cisco UCS from start to finish for a vSphere deployment:

- [Cisco UCS Configuration Guide – Part 1 – Overview](https://vcdx133.com/2014/06/25/cisco-ucs-configuration-guide-for-vsphere-part-1-overview/)
- [Cisco UCS Configuration Guide – Part 2 – Equipment](https://vcdx133.com/2014/06/27/cisco-ucs-configuration-guide-for-vsphere-part-2-equipment/)
- [Cisco UCS Configuration Guide – Part 3 – LAN](https://vcdx133.com/2014/07/18/cisco-ucs-configuration-guide-for-vsphere-part-3-lan/)
- [Cisco UCS Configuration Guide – Part 4 – SAN](https://vcdx133.com/2014/09/05/cisco-ucs-configuration-guide-for-vsphere-part-4-san/)
- [Cisco UCS Configuration Guide – Part 5 – Server](https://vcdx133.com/2014/09/27/cisco-ucs-configuration-guide-for-vsphere-part-5-server/)
- [Cisco UCS Configuration Guide – Part 6 – Admin](https://vcdx133.com/2014/09/29/cisco-ucs-configuration-guide-for-vsphere-part-6-admin/)
- [Cisco UCS Configuration Guide – Part 7 – Firmware Upgrade](https://vcdx133.com/2014/08/06/cisco-ucs-configuration-guide-for-vsphere-part-7-firmware-upgrade/)
- [Cisco UCS Configuration Guide – Part 8 – ESXi Driver Upgrade](https://vcdx133.com/2018/01/22/cisco-ucs-configuration-guide-part-8-esxi-driver-upgrade/)

The UCS Manager Admin configuration has nine areas: Faults, Events & Audit Log, User Management, Key Management, Communication Management, Stats Management, Time Zone Management, Capability Catalog, Management Extension & Licence Management.

[![UCS Admin Overview](/wp-content/uploads/2014/09/ucs-admin-overview.jpg)](/wp-content/uploads/2014/09/ucs-admin-overview.jpg)

**DNS**

1. In the “Communications Management” section of the “Admin” tab, select the “DNS Management” object, right mouse click and select “Specify DNS Server”.  Enter the “DNS Server” IP Address and then press “OK”.

[![UCS_Admin_Communication_Management_1](/wp-content/uploads/2014/09/ucs_admin_communication_management_1.jpg)](/wp-content/uploads/2014/09/ucs_admin_communication_management_1.jpg)

2. Perform this step for each DNS server in your network.

3. Press the “Save Changes” button.

**NTP & Time Zone**

1. In the “Time Zone Management” section of the “Admin” tab, select the “General” tab and select you time zone from the “Time Zone” drop-down list.

[![UCS_Admin_Time_Zone_Management_1](/wp-content/uploads/2014/09/ucs_admin_time_zone_management_1.jpg)](/wp-content/uploads/2014/09/ucs_admin_time_zone_management_1.jpg)

2. In the “NTP Servers” window, select the green “+” button and enter the “NTP Server” IP Address in the “Add NTP Server” window that appears.  Then press “OK” and repeat for each NTP server in your network.

3. Press the “Save Changes” button.

**AD Integration**

1. In the “User Management” section of the “Admin” tab, select the “LDAP Provider” object, right mouse click and select “Create LDAP Provider”.

[![UCS_Admin_User_Management_1](/wp-content/uploads/2014/09/ucs_admin_user_management_1.jpg)](/wp-content/uploads/2014/09/ucs_admin_user_management_1.jpg)

2. In the “Create LDAP Provider” screen, enter the “Hostname”, “Order”, “Bind DN”, “Base DN”, “Port”/”SSL”, “Filter”, “Attribute” and “Password”.  For Active Directory integration, make sure the “Vendor” is set to “MS AD”.  Press the “Next” button.

3. Configure the “LDAP Group Rules” for “Group” Authorisation and Recursion with the “Target Attribute”.  Repeat this for each Active Directory server in your network for redundancy.

[![UCS_Admin_User_Management_2](/wp-content/uploads/2014/09/ucs_admin_user_management_2.jpg)](/wp-content/uploads/2014/09/ucs_admin_user_management_2.jpg)

4. In the “User Management” section of the “Admin” tab, select the “LDAP Provider Groups” object, right mouse click and select “Create LDAP Provider Group”.

[![UCS_Admin_User_Management_3](/wp-content/uploads/2014/09/ucs_admin_user_management_3.jpg)](/wp-content/uploads/2014/09/ucs_admin_user_management_3.jpg)

5. In the “Create LDAP Provider Group” screen, enter the “Name”, select the “LDAP Providers” and press the “&gt;&gt;” button to map them to the “Included Providers” section.  Press the “OK” button.

[![UCS_Admin_User_Management_4](/wp-content/uploads/2014/09/ucs_admin_user_management_4.jpg)](/wp-content/uploads/2014/09/ucs_admin_user_management_4.jpg)

6. In the “User Management” section of the “Admin” tab, select the “Authentication Domain” object, right mouse click and select “Create a Domain”.

[![UCS_Admin_User_Management_5](/wp-content/uploads/2014/09/ucs_admin_user_management_5.jpg)](/wp-content/uploads/2014/09/ucs_admin_user_management_5.jpg)

7. In the “Create a Domain” screen, enter the “Name” of the AD Domain, select the “LDAP” “Realm” and select the “LDAP Provider Group” from the “Provider Group” drop-down list.  Press the “OK” button.

[![UCS_Admin_User_Management_6](/wp-content/uploads/2014/09/ucs_admin_user_management_6.jpg)](/wp-content/uploads/2014/09/ucs_admin_user_management_6.jpg)

8. In the “User Management” section of the “Admin” tab, select the “LDAP Group Map” object, right mouse click and select “Create LDAP Group Map”.

[![UCS_Admin_User_Management_7](/wp-content/uploads/2014/09/ucs_admin_user_management_7.jpg)](/wp-content/uploads/2014/09/ucs_admin_user_management_7.jpg)

9. In the “Create LDAP Group Map” screen, enter the “LDAP Group DN” and select the equivalent “Role” for that DN.  Press the “OK” button.  At a minimum, you should have “Admin” and “Read-Only” LDAP Group Maps.

10. When you login to the UCS Manager, enter your AD credentials and select the AD “Domain” from the drop-down list.

[![UCS_Admin_User_Management_8](/wp-content/uploads/2014/09/ucs_admin_user_management_8.jpg)](/wp-content/uploads/2014/09/ucs_admin_user_management_8.jpg)

**Cisco Call Home**

1. In the “Communication Management” section of the “Admin” tab, select the “Call Home” object and select the “General” tab.  Set the “Admin” “State” to “On”.  Enter the “Contact Information”, “Ids” (Cisco Contract information) and “SMTP Server”/”Email” information.

2. Press the “Save Changes” button.

[![UCS_Admin_Communication_Management_2](/wp-content/uploads/2014/09/ucs_admin_communication_management_2.jpg)](/wp-content/uploads/2014/09/ucs_admin_communication_management_2.jpg)

3. In the “Communication Management” section of the “Admin” tab, select the “Call Home” object and select the “Profiles” tab.  Press the green “+” button with the “Create Call Home Profile” option.

[![UCS_Admin_Communication_Management_3](/wp-content/uploads/2014/09/ucs_admin_communication_management_3.jpg)](/wp-content/uploads/2014/09/ucs_admin_communication_management_3.jpg)

4. In the “Create Call Home Profile” screen, enter the “Name” (eg. Cisco TAC), “Level” “Normal”, select “Alert Group” “Cisco TAC” and press the green “+” button within the “Recipients” area.

5. In the “Add Email Recipients” screen, enter the “Email” “callhome@cisco.com”.

6. Press the “Save Changes” button.

[![UCS_Admin_Communication_Management_4](/wp-content/uploads/2014/09/ucs_admin_communication_management_4.jpg)](/wp-content/uploads/2014/09/ucs_admin_communication_management_4.jpg)

**UCS Central Integration**

1. In the “Communication Management” section of the “Admin” tab, select the “UCS Central” object and select the “UCS Central” tab.  Press the “Register with UCS Central” action.

2. In the “Register with UCS Central” screen, enter the “Hostname/IP Address” and “Shared Secret” for the UCS Central virtual appliance.  Also set the “Policy Resolution Control” and then press “OK”.

3. Press the “Save Changes” button.  This UCS Manager should now appear within UCS Central.

[![UCS_Admin_Communication_Management_5](/wp-content/uploads/2014/09/ucs_admin_communication_management_5.jpg)](/wp-content/uploads/2014/09/ucs_admin_communication_management_5.jpg)

**Licence Management**

1. In the “Licence Management” section of the “Admin” tab, select the “Fabric Interconnect A” tab and then the “General” sub-tab.  This page displays your total port licence status.  Be mindful that you need to purchase additional port licences as your Fabric Interconnect grows in capacity.

[![UCS_Admin_Licence_Management_4](/wp-content/uploads/2014/09/ucs_admin_licence_management_4.jpg)](/wp-content/uploads/2014/09/ucs_admin_licence_management_4.jpg)

2. The “Download Tasks” sub-tab has the “Download Licence” button, which is used to upload the “UCSFEATnnnnnnn.lic” files to the Fabric Interconnect.  These licences must be purchased from Cisco and then downloaded from the Cisco “TAC tool” portal.

[![UCS_Admin_Licence_Management_5](/wp-content/uploads/2014/09/ucs_admin_licence_management_5.jpg)![UCS_Admin_Licence_Management_2](/wp-content/uploads/2014/09/ucs_admin_licence_management_2.jpg)](/wp-content/uploads/2014/09/ucs_admin_licence_management_2.jpg)

3. In the “Downloaded Licence Files” sub-tab, each downloaded “Licence File ID” must be selected and the “Install Licence” button pressed.  Answer “Yes” to “Are you sure you want to install File?”

[![UCS_Admin_Licence_Management_1](/wp-content/uploads/2014/09/ucs_admin_licence_management_1.jpg)](/wp-content/uploads/2014/09/ucs_admin_licence_management_1.jpg)

[![UCS_Admin_Licence_Management_3](/wp-content/uploads/2014/09/ucs_admin_licence_management_3.jpg)](/wp-content/uploads/2014/09/ucs_admin_licence_management_3.jpg)

4. Press the “Save Changes” button.
