---
title: "Nutanix partners with IBM for non-x86 HCI"
date: "2017-05-16T07:58:23-04:00"
lastmod: "2017-05-18T09:28:18-04:00"
slug: "nutanix-partners-with-ibm-for-non-x86-hci"
url: "/2017/05/16/nutanix-partners-with-ibm-for-non-x86-hci/"
description: "Nutanix has partnered with IBM to bring their Enterprise Cloud Platform software to the IBM Power System eco-system by supporting Acropolis and AHV on IBM OpenPOWER LC server hardware. For those of you that wrestle with the transformation of non-x86 to x86 platforms, you will appreciate how this wil"
categories:
  - "Architecture Design & Strategy"
  - "NPX"
tags:
  - "Acropolis"
  - "AHV"
  - "CVM"
  - "Nutanix"
  - "Power Linux"
wp_id: 7042
showComments: false
featureimage: "feature.jpg"
---

<div class="vcdx-badges">
<img src="/wp-content/uploads/2027/01/ibm-linux-nutanix-combined.png" alt="Linux and Nutanix logos" width="928" height="195">
</div>

Nutanix has partnered with IBM to bring their Enterprise Cloud Platform software to the IBM Power System eco-system by supporting Acropolis and AHV on [IBM OpenPOWER LC server hardware](/events/watch/?v=IQD1j95aefB-TIvDbT7HOVABAaE2mlv5eKB8f8tzMVQhpjc).

For those of you that wrestle with the transformation of non-x86 to x86 platforms, you will appreciate how this will simplify the consolidation process. In particular, this will allow you to simplify from an Application Transformation, Database or Guest OS migration to a Hypervisor/Hardware Migration. Which reduces risk, complexity, timeline and cost. The diagram below illustrates an example of non-x86 to x86 transformation.

[![](/wp-content/uploads/2017/05/app-transformation-dark.png)](/wp-content/uploads/2017/05/app-transformation-dark.png)

This partnership has the following preliminary information:

- Will use the current IBM OpenPOWER LC platform hardware.
- Quotable in Q2/Q3 and Orderable/GA in Q3.
- AHV and Acropolis (CVM) have been compiled for the Power processor.
- Current cluster licensing will be valid for non-x86 and x86 clusters.
- Will support separate non-x86 and x86 clusters within the same Prism Pro instance.
- non-x86 and x86 AHV/CVM code will follow the same feature roadmap.
- All of the features in AHV/CVM will be available to the non-x86 cluster.
- Migrations from current IBM Power Linux systems to Power Linux on Nutanix will be using current methods, Nutanix will not be providing any custom migration tools.
- [The “big endian/little endian” is not relevant here, since it is a Power System to Power System migration.](https://en.wikipedia.org/wiki/Endianness)
- Currently, Power Linux will be the only Guest OS supported. AIX is not supported at this time.

**Additional Resources**

- [Press Release](https://www.nutanix.com/press-releases/2017/05/16/ibm-nutanix-launch-hyperconverged-initiative-bring-enterprises-cognitive-era/)
- [Partnership Page](https://www.nutanix.com/ibm/)
- [Announcement Blog](/events/watch/?v=IQBePac1YCCvSo9Prd1bpgT8AdRh8uywrM-R7-fQGJ4aXLE)
- [Announcement Infographic](/events/watch/?v=IQDFz2OHd4b6Qa9XyNmLwn3rAfwaxpstFfBi3ON_SRKO5uM)
