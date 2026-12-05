---
title: "vSphere 6.5 – vCSA Update Root Password Expiry"
date: "2017-09-25T10:00:46-04:00"
lastmod: "2017-12-21T13:56:33-05:00"
slug: "vsphere-6-5-vcsa-update-root-password-expiry"
url: "/2017/09/25/vsphere-6-5-vcsa-update-root-password-expiry/"
description: "This post is applicable to customers using VMware vCenter Server Appliance 6.5. Problem: You update your vCSA 6.5 instance to 6.5 U1a. After the update is completed successfully, the root Password Expiry Policy is enabled with 365 days, when it was previously disabled. This introduces operational ri"
categories:
  - "VMware"
tags:
  - "Root Password Expiry"
  - "vCSA Update"
  - "vSphere 6.5"
wp_id: 7747
showComments: true
featureimage: "feature.jpg"
---

[![](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg)](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg) This post is applicable to customers using VMware vCenter Server Appliance 6.5.

**Problem:**

1. You update your vCSA 6.5 instance to 6.5 U1a.
2. After the update is completed successfully, the root Password Expiry Policy is enabled with 365 days, when it was previously disabled.
3. This introduces operational risk to your environment where you could be locked out of the root account after a year has elapsed.

**Update: As of 19 December 2017, this issue has been corrected in 6.5.0.13000.**

**Solution:**

1. Login to the vCSA VAMI on Port 5480.
2. Select the Administration object on the left and verify that the Password Expiration Settings policy is Enabled with a period of 365 days.
3. Set the **“Root Password Expires”** to **“No”** and press Submit.
4. Note: if you have an Information Security Policy that requires password expiry, then make sure the **“Email for expiration warning”** is configured with a monitored account.

**Background:**

I noticed this after I updated from vCSA 6.5 U1 to U1a. I also verified this behaviour updating from vCSA 6.5 GA to U1a. I have not had time to check if every vCSA 6.5 update behaves this way.

[![](/wp-content/uploads/2017/09/vcsa_root_pwd_expiry_1.jpeg)](/wp-content/uploads/2017/09/vcsa_root_pwd_expiry_1.jpeg) [![](/wp-content/uploads/2017/09/vcsa_root_pwd_expiry_2.jpeg)](/wp-content/uploads/2017/09/vcsa_root_pwd_expiry_2.jpeg)
