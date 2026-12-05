---
title: "EMC Symmetrix VMAX – Provisioning a LUN"
date: "2014-09-09T07:03:56+03:00"
lastmod: "2017-09-15T12:17:19-04:00"
slug: "emc-symmetrix-vmax-provisioning-a-lun"
url: "/2014/09/09/emc-symmetrix-vmax-provisioning-a-lun/"
description: "This post covers how to provision a LUN (less than 239GB) for vSphere on an EMC Symmetrix VMAX using the Unisphere for VMAX GUI. The basic architecture of the VMAX is covered here. If you want to build LUNs greater than 238GB, you follow the same procedure, but with the additional step of creating a"
categories:
  - "Dell-EMC"
tags:
  - "239GB"
  - "Boot LUN"
  - "Initiator Group"
  - "Masking View"
  - "Meta Volume"
  - "Port Group"
  - "Set Port Attributes"
  - "Storage Group"
  - "Symmetrix"
  - "TDEV"
  - "UniSphere for VMAX"
  - "VMAX"
  - "vSphere"
wp_id: 1508
showComments: false
featureimage: "feature.jpg"
---

[![](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg)](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg) This post covers how to provision a LUN (less than 239GB) for vSphere on an EMC Symmetrix VMAX using the Unisphere for VMAX GUI.  The basic architecture of the [VMAX is covered here](http://wp.me/p4znjP-4b).  If you want to build LUNs greater than 238GB, you follow the same procedure, but with the additional step of creating a “Meta Volume” (multiple TDEVs bound to a single logical volume).

**Summary**

- Create the “LUN” – TDEV (Thin Device)
- Create the Storage Group and bind the TDEV to it
- Create the Initiator Group with the ESXi HBA WWPNs
- Create the Masking View and bind the Storage Group, Port Group and Initiator Group to it
- Appendix – “Set Port Attributes” for vSphere

**Prerequisites**

- You have administrator access to the EMC Symmetrix VMAX and Unisphere for VMAX GUI.
- EMC Symmetrix VMAX Enginuity code 5876.268.174 with EMC Unisphere for VMAX version 1.6.0.8.
- Symmetrix VMAX is being configured for Virtual Volumes with FAST-VP, not Regular Volumes and FAST-DP.
- You know your storage environment, in particular, how to zone the SAN Fabric and which VMAX Front End Ports are being used for your ESXi hosts.
- This procedure breaks the tasks into their most basic steps, you can also use the “Provision Storage” wizard in the “Common Tasks” section on the right of the GUI.  Symmetrix VMAX gurus also use “symcli” to script via CLI – not covered here.

**Create the “LUN” – TDEV (Thin Device)**

1. Open a Web Browser and connect to the Unisphere for VMAX GUI: http://&lt;IP Address&gt;:8443/univmax/
2. Login as administrator (default login “smc”).
3. Select the Symmetrix VMAX to be configured.
4. Press the “Storage” icon and then the “Volumes” object.
5. Expand the “Virtual Volume” folder, select “TDEV” and then press the “View” button.
6. Press the “Create” button.
7. In the “Create Volume” window, press “Virtual” Volume Type, Configuration “TDEV”, Emulation “FBA”, Number of Volumes “1”, Volume Capacity 1 GB (for ESXi Boot LUN) and Bind to Pool “FC R10 or R6”.  Then select “Run Now”.
8. Record the serial number (“0C08” in this example) of the volume when the “Successfully created” window appears.  Press the “Close” button.

[![Unisphere_for_VMAX_1](/wp-content/uploads/2014/09/unisphere_for_vmax_1.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_1.jpg)[![Unisphere_for_VMAX_2](/wp-content/uploads/2014/09/unisphere_for_vmax_2.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_2.jpg)[![Unisphere_for_VMAX_3](/wp-content/uploads/2014/09/unisphere_for_vmax_3.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_3.jpg)[![Unisphere_for_VMAX_4](/wp-content/uploads/2014/09/unisphere_for_vmax_4.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_4.jpg)[![Unisphere_for_VMAX_5](/wp-content/uploads/2014/09/unisphere_for_vmax_5.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_5.jpg)[![Unisphere_for_VMAX_6](/wp-content/uploads/2014/09/unisphere_for_vmax_6.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_6.jpg)[![Unisphere_for_VMAX_7](/wp-content/uploads/2014/09/unisphere_for_vmax_71.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_71.jpg)

**Create the Storage Group**

1. Press the “Storage” icon and then the “Storage Groups” object.
2. In the “Storage Groups” window, press the “Create” button.
3. In the “Create Storage Group” window, enter the Storage Group Name (end with “\_SG” for clarity) and the Storage Group Type “Empty Storage Group”.  Then press the “Finish” button.  Then press the “Close” button.
4. Press the “Filter” button to search for the new “Storage Group”, select it and then press the “View Details” button.
5. In the “Storage Group Details” window, select the appropriate FAST Policy and press the “Volumes Empty” link to assign the TDEV.
6. In the “Volumes” window, press the “Add” button.
7. In the “Add Volumes to Storage Group” window, press the “Filter” button and then expand the “Volume Identifier” object and enter the TDEV serial number (“0C08” in this example) in the “Volume ID” field.  Then press “OK”.
8. Select the filtered TDEV and press “OK”.
9. In the “Storage Group Details” window, verify that the “Related Objects” contains “Volumes – 1”.

[![Unisphere_for_VMAX_8](/wp-content/uploads/2014/09/unisphere_for_vmax_81.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_81.jpg)[![Unisphere_for_VMAX_9](/wp-content/uploads/2014/09/unisphere_for_vmax_91.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_91.jpg)[![Unisphere_for_VMAX_10](/wp-content/uploads/2014/09/unisphere_for_vmax_101.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_101.jpg)[![Unisphere_for_VMAX_11](/wp-content/uploads/2014/09/unisphere_for_vmax_111.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_111.jpg)[![Unisphere_for_VMAX_12](/wp-content/uploads/2014/09/unisphere_for_vmax_121.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_121.jpg)[![Unisphere_for_VMAX_13](/wp-content/uploads/2014/09/unisphere_for_vmax_131.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_131.jpg)[![Unisphere_for_VMAX_14](/wp-content/uploads/2014/09/unisphere_for_vmax_141.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_141.jpg)[![Unisphere_for_VMAX_15](/wp-content/uploads/2014/09/unisphere_for_vmax_151.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_151.jpg)[![Unisphere_for_VMAX_16](/wp-content/uploads/2014/09/unisphere_for_vmax_161.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_161.jpg)[![Unisphere_for_VMAX_17](/wp-content/uploads/2014/09/unisphere_for_vmax_171.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_171.jpg)[![Unisphere_for_VMAX_18](/wp-content/uploads/2014/09/unisphere_for_vmax_181.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_181.jpg)

**Create the Initiator Group**

1. Press the “Hosts” icon and then the “Initiator Groups” object.
2. In the “Initiator Groups” window, press the “Create” button.
3. In the “Host Management – Create Host” window, select the relevant Symmetrix “Serial Number”, Host “Name” (end with “\_IG” for clarity), select the Initiator WWPNs of the ESXi Host HBAs and “Add” them to the “Initiatior Group”.  Then press “Finish” and then “Close”.

[![Unisphere_for_VMAX_19](/wp-content/uploads/2014/09/unisphere_for_vmax_191.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_191.jpg)[![Unisphere_for_VMAX_20](/wp-content/uploads/2014/09/unisphere_for_vmax_201.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_201.jpg)[![Unisphere_for_VMAX_21](/wp-content/uploads/2014/09/unisphere_for_vmax_211.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_211.jpg)[![Unisphere_for_VMAX_22](/wp-content/uploads/2014/09/unisphere_for_vmax_221.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_221.jpg)

**Create the Masking View and link to the SG, PG and IG**

1. Press the “Hosts” icon and then the “Masking Views” object.
2. In the “Masking Views” window, press the “Create” button.
3. In the “Create Masking View” window, enter the Masking View Name (add “\_MV” for clarity), Initiator Group name from the previous step, the selected Port Group that is zoned to the ESXi Host and the Storage Group name from the previous step.  Then press “OK” and then press “Close”.
4. You LUN (TDEV) is now ready for use.  Make sure your SAN fabric has zoned the ESXi Host HBAs to the Front End ports of the VMAX as per the Masking View just configured.

[![Unisphere_for_VMAX_23](/wp-content/uploads/2014/09/unisphere_for_vmax_231.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_231.jpg) [![Unisphere_for_VMAX_24](/wp-content/uploads/2014/09/unisphere_for_vmax_241.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_241.jpg) [![Unisphere_for_VMAX_25](/wp-content/uploads/2014/09/unisphere_for_vmax_251.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_251.jpg) [![Unisphere_for_VMAX_26](/wp-content/uploads/2014/09/unisphere_for_vmax_261.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_261.jpg)

**Appendix – EMC Symmetrix VMAX – “Set Port Attributes” for vSphere**

The Front End Ports of the VMAX require a specific set of “Port Attributes” to be configured to function with vSphere.  This should already be configured as part of the Symmetrix implementation, but here it is anyway.

1. Press the “System” icon and then the “Front End Directors” link in the “Hardware” section.
2. Select each of the Front End Director objects that is being used with vSphere “FA-xxy” and press the “Set Port Attributes” button.
3. **Make sure the following Port Attributes are “Ticked”: “ACLX”, “Common Serial Number”, “SCSI 3” and “SPC2 Protocol Version”.**

[![Unisphere_for_VMAX_27](/wp-content/uploads/2014/09/unisphere_for_vmax_271.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_271.jpg) [![Unisphere_for_VMAX_28](/wp-content/uploads/2014/09/unisphere_for_vmax_281.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_281.jpg)[![Unisphere_for_VMAX_29](/wp-content/uploads/2014/09/unisphere_for_vmax_291.jpg)](/wp-content/uploads/2014/09/unisphere_for_vmax_291.jpg)
