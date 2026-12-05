---
title: "Nutanix AOS 5.9 Released"
date: "2018-10-04T12:00:37-04:00"
lastmod: "2018-10-04T18:47:05-04:00"
slug: "nutanix-aos-5-9-released"
url: "/2018/10/04/nutanix-aos-5-9-released/"
description: "Nutanix has released version 5.9 of their Acropolis Operating System (AOS). This obviously also means that many of the supporting components of the Nutanix eco-system also have new releases to complement AOS, namely AHV & Prism Central. Please refer to the resources section at the end for links to d"
categories:
  - "NPX"
tags:
  - "5.9"
  - "AOS"
wp_id: 8566
showComments: false
---

[![](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg)](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg) Nutanix has released version 5.9 of their Acropolis Operating System (AOS).

This obviously also means that many of the supporting components of the Nutanix eco-system also have new releases to complement AOS, namely AHV & Prism Central. Please refer to the resources section at the end for links to downloads and release notes.

**In a nutshell:**

- Increased resilience with Rack Awareness, you will now be able to tolerate rack failures for multi-rack clusters.
- Increased resilience with NearSync enhancements: Async and NearSync to different clusters from the same Protection Domain is now supported, NearSync enabled Protection Domains now support application consistent snapshots & 3rd party solutions can now backup NearSync enabled Protection Domains.
- Simpler security: Existing data can be encrypted non-disruptively as a background process and existing Self-Encrypting Drives can be converted to Software-based encryption. The KMS is now a native local Key Manager.
- Micrsoft support: Nutanix Calm now supports deployments to Azure, this complements the existing supported endpoints of AHV, ESXi, GCP and AWS. Nutanix Metro Availability now supports Hyper-V, this complements the existing supported hypervisors of ESXi and AHV.

**Resources:**

- [Download Prism Central](https://portal.nutanix.com/#/page/releases/prismDetails)
- [Prism Central Release Notes](https://portal.nutanix.com/#/page/docs/details?targetId=Release-Notes-Prism-Central-v59:Release-Notes-Prism-Central-v59)
- [Download AOS](https://portal.nutanix.com/#/page/releases/nosDetails?targetId=5.9&targetVal=GA)
- [AOS Release Notes](https://portal.nutanix.com/#/page/docs/details?targetId=Release-Notes-Acr-v59:Release-Notes-Acr-v59)
- [Download AHV](https://portal.nutanix.com/#/page/static/hypervisorDetails)
- [AHV Release Notes](https://portal.nutanix.com/#/page/docs/details?targetId=Release-Notes-AHV-20170830-171:Release-Notes-AHV-20170830-171)
