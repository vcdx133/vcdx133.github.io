---
title: "Nutanix XCP Deep-Dive – Part 1 – Overview"
date: "2015-06-18T12:37:14+03:00"
lastmod: "2017-09-08T10:50:07-04:00"
slug: "nutanix-xcp-deep-dive-part-1-overview"
url: "/2015/06/18/nutanix-xcp-deep-dive-part-1-overview/"
description: "You have been given the task of bringing a brand new Nutanix Xtreme Computing Platform (XCP) solution online. However, you are used to traditional server and storage infrastructure (eg. HP, IBM, EMC). If you are asking yourself, “What is hyper-converged infrastructure? How do I configure this thing?"
categories:
  - "NPX"
tags:
  - "Deep-Dive"
  - "Nutanix VCP"
  - "Nutanix XCP"
wp_id: 4801
showComments: false
featureimage: "feature.jpg"
---

You have been given the task of bringing a brand new **Nutanix Xtreme Computing Platform (XCP) solution** online.  However, you are used to traditional server and storage infrastructure (eg. HP, IBM, EMC).  If you are asking yourself, **“What is hyper-converged infrastructure? How do I configure this thing?”** Then this series of posts is for you.

This will be a multi-part series, describing how to design, install, configure and troubleshoot an advanced Nutanix XCP solution from start to finish for vSphere, AHV and Hyper-V deployments:

- [Nutanix XCP Deep-Dive – Part 1 – Overview](https://vcdx133.com/2015/06/18/nutanix-xcp-deep-dive-part-1-overview/)
- [Nutanix XCP Deep-Dive – Part 2 – Hardware Architecture](https://vcdx133.com/2015/06/19/nutanix-xcp-deep-dive-part-2-hardware-architecture/)
- [Nutanix XCP Deep-Dive – Part 3 – Platform Installation](https://vcdx133.com/2015/06/21/nutanix-xcp-deep-dive-part-3-platform-installation/)
- [Nutanix XCP Deep-Dive – Part 4 – Building a Nutanix SE Toolkit](https://vcdx133.com/2015/06/26/nutanix-xcp-deep-dive-part-4-nutanix-se-toolkit/)
- [Nutanix XCP Deep-Dive – Part 5 – Installing ESXi Manually with Phoenix](https://vcdx133.com/2015/07/22/nutanix-xcp-deep-dive-part-5-installing-esxi-manually-with-phoenix/)
- Nutanix XCP Deep-Dive – Part 6 – Installing ESXi with Foundation
- Nutanix XCP Deep-Dive – Part 7 – Installing AHV Manually
- Nutanix XCP Deep-Dive – Part 8 – Installing AHV with Foundation
- Nutanix XCP Deep-Dive – Part 9 – Installing Hyper-V Manually with Phoenix
- Nutanix XCP Deep-Dive – Part 10 – Installing Hyper-V with Foundation
- Nutanix XCP Deep-Dive – Part 11 – Benchmark Performance Testing
- [Nutanix XCP Deep-Dive – Part 12 – ESXi Design Considerations](https://vcdx133.com/2015/12/28/nutanix-xcp-deep-dive-part-12-esxi-design-considerations/)
- [Nutanix XCP Deep-Dive – Part 13 – AHV Design Considerations](https://vcdx133.com/2015/12/30/nutanix-xcp-deep-dive-part-13-ahv-design-considerations/)
- Nutanix XCP Deep-Dive – Part 14 – Hyper-V Design Considerations
- Nutanix XCP Deep-Dive – Part 15 – Data Center Facility Design Considerations
- [Nutanix XCP Deep-Dive – Part 16 – The Risks](https://vcdx133.com/2015/07/29/nutanix-xcp-deep-dive-part-16-the-risks/)
- [Nutanix XCP Deep-Dive – Part 17 – CVM Autopathing with ESXi](https://vcdx133.com/2015/07/19/nutanix-xcp-deep-dive-part-17-cvm-autopathing-with-esxi/)
- Nutanix XCP Deep-Dive – Part 18 – more to come as the series evolves (Cloud Connect to AWS and Azure, Prism Central, APIs, Metro, DR, etc.)

If you have just heard about Hyper-Converged infrastructure and Nutanix, read my [Tech101 – Nutanix Virtual Computing Platform](/2015/04/28/tech101-nutanix-virtual-computing-platform) article.

First point, Nutanix has just announced the name change of their **Virtual Computing Platform (VCP)** to **Xtreme Computing Platform (XCP)** with the release of Acropolis and their new “Invisible Infrastructure” paradigm during the Miami .Next 2015 conference.

If you are not a Nutanix Customer, Partner or Employee, it is going to be **very challenging getting your hands** on their technology, KB articles and documentation.  They have released the [Nutanix Community Edition](https://www.nutanix.com/products/community-edition/) to get you started, but it will provide limited value for their Enterprise platform.

Nutanix need to update their policies on who can access their binaries, KB articles and documentation.  Particularly if they want non-customers to investigate and become familiar with their technology.  I have been informed they are trying to fix this.  For example:

- If you take the Nutanix Virtual Computing Platform Administration 4.1.1 course for NPP, some of the training material links to Nutanix documents that require a valid support contract.
- You must be a Nutanix Partner or Employee to download the Foundation and Phoenix binaries.

The [Nutanix documentation (HTML, EPUB or PDF)](https://portal.nutanix.com/#/page/docs) you want to get your hands on for NOS 4.1:

- Setup Guide **(publicly available)**
- Advanced Setup Guide
- Field Installation Guide
- Hardware Administration and Reference
- Upgrade Guide
- Web Console Guide **(publicly available)**
- vSphere Administration Guide **(publicly available)**
- Acropolis Virtualisation Administration Guide **(publicly available – previously “KVM Administration Guide”)**
- Hyper-V Administration Guide **(publicly available)**
- NOS Advanced Administration Guide
- Nutanix Cluster Check (NCC) Guide
- Command Reference **(publicly available)**
- API Reference **(HTML only – publicly available)**

General observation, **Nutanix documentation is very well written** with an elegant font and format; very easy to read and understand.

The [Nutanix Portal](https://portal.nutanix.com) areas (HTML, EPUB or PDF) you want to checkout (if you have access):

- Knowledge Base Articles
- End of Life Bulletins (& Policy)
- Field Advisories
- Security Advisories
- Support (for Support Request creation and management)

General observation, **Nutanix support is very prompt and helpful**, even for low priority requests.

The **Nutanix hardware, software, binaries and licences** you will need to start your journey:

- Nutanix XCP block (any model), even as a PoC for a few months
- Foundation (2.1 at time of writing) with the embedded Phoenix images for ESXi, KVM and Hyper-V
- Nutanix Installer Package (2.1.3 at time of writing)
- Prism Central (4.1.3 at time of writing – separate Hyper-V and ESXi versions)
- Professional/Ultimate Edition Licences for your Cluster (for advanced features)
- Nutanix Cluster Check (NCC – 1.4.1 at time of writing)
- Nutanix Community Edition (with whitebox hardware or nested virtual)
- Nutanix supported version of ESXi ISO image from my.vmware.com
- Nutanix supported version of Hyper-V ISO image from microsoft.com
- Nutanix KVM Hypervisor upgrade bundle
- Various Tools and Firmware (eg. SCVMM Clone AddIn, SCOM Management Pack etc.)

**What can you do to get started:**

- Register for [Nutanix Training](http://www.nutanix.com/services/education/) and get certified (free and paid options)
- Register for the [Nutanix Next Community](https://next.nutanix.com/) to access Blogs, Activities and Forums
- Register for the [Nutanix Community Edition](https://www.nutanix.com/products/community-edition/) and deploy it in your lab (nested or physical)
- Contact your local [Nutanix office](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQCuAr7K-tlJQafbSAx98xqSAfBGO6G1euRt94ijw6GDrP8) and request a PoC for your company
- Work with a Nutanix SE to witness and participate in the deployment process in your PoC
- Become a Nutanix Customer
- Join a [Nutanix Partner](https://www.nutanix.com/partners/)
- [Join Nutanix](http://www.nutanix.com/company/current-openings/)

[![nutanix_portal](/wp-content/uploads/2015/06/nutanix_portal.jpg)](/wp-content/uploads/2015/06/nutanix_portal.jpg)

**Other Resources**

- [The Nutanix Bible by Steven Poitras](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQCMhMBH9fcxR4kzNDNka1HqAV7AVVVGjSOBPJrFqzpothA)
- [NutanixIndex.com by Andre Leibovici](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQApA2dZtpbbQ4ELZcmvWWwJASGhSngEipgawX6jMH6t3Ew)
- [NPX Link-O-Rama](https://vcdx133.com/2015/03/06/nutanix-platform-link-o-rama/)
