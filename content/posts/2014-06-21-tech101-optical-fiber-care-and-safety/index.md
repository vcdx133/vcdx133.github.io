---
title: "Tech101 – Optical Fiber – Care and Safety"
date: "2014-06-21T09:43:26+03:00"
lastmod: "2017-09-26T18:29:44-04:00"
slug: "tech101-optical-fiber-care-and-safety"
url: "/2014/06/21/tech101-optical-fiber-care-and-safety/"
description: "Optical Fiber is what connects the Internet and our Data Centers, it is everywhere and it is important to know how to correctly handle it. This post is about how to care for optical fiber and how it can injure you."
categories:
  - "Tech101"
tags:
  - "Cabling"
  - "CAT5E"
  - "CAT6A"
  - "CAT7"
  - "Ethernet"
  - "Fiber"
  - "Fibre"
  - "Optical"
  - "Power Meter"
  - "Tech101"
wp_id: 616
showComments: false
featureimage: "feature.jpg"
---

[![](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg)](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg) Optical Fiber is what connects the Internet and our Data Centers, it is everywhere and it is important to know how to correctly handle it.  This post is about how to care for optical fiber and how it can injure you.

In a Nutshell:

- Transmitter Wavelengths: 850nm (Multi-Mode – Cheap – 20m to 300m), 1310nm (Single-Mode Short Haul – Expensive – 10+ km), 1550nm (Single-Mode Long Haul – Very Expensive – 80+ km).
- Transmitter Power: -1 dBm (Multi-Mode 850nm) to +20 dBm (Single-Mode 1550nm)
- Fiber Types: Multi-Mode (62.5 to 50 microns diameter – Orange or Blue Plastic Sheath – Cheap – Short distances), Single-Mode (50 microns diameter – Yellow Sheath – Expensive – Long distances).
- Multi-Mode is used in the Data Center (short distances) for connecting routers, switches, storage and servers together (so you would see a lot of Blue and Orange fibers in your overhead cabling trays).
- Single-Mode is used by Service Providers (for the greater distance) for connecting SDH, SONET, DWDM, CDWDM, Metro-Ethernet, Internet Routers and Underground/Submarine Cable systems together (so you would see a lot of Yellow fibers in your overhead cabling trays).
- In the Enterprise Data Center, any yellow fibers that you would see will probably connect to your Service Provider or your own dark fiber equipment.
- Optical Fiber Connector types: LC, SC, MTRJ, ST and FC

**Optical Fiber Safety**

- **NEVER, EVER PUT AN OPTICAL FIBER TO YOUR EYE TO “SEE” IF A SIGNAL IS THERE!**
- This is because optical fibers connect to active laser transmitters that will burn your retina and damage your eyesight.
- It is also possible for a sliver of optical fiber glass (from poor termination procedures) to transfer from your fingers into your eyeball (I have never witnessed this, but on many master cabling courses, it is mentioned).
- Checking for Signal – Use an Optical Power meter that measures the received power to ensure it is within specification
- Poor man’s Power Meter, use the Camera Function of your Smart Phone to see if there is a signal (I think this only works for Multi-Mode 850nm)

**Optical Fiber Care and Handling**

- If you have fiber in your Data Center and you are managing that fiber (and copper cabling) using cable ties (plastic zip lock type) that pack the fiber into tight bundles under the tiles, then you may want to consider overhead cable trays, patch panels and Velcro fasteners.
- Optical fiber is incredibly strong, durable and flexible (particularly when longitudinal forces are applied), however extreme lateral forces will break the fiber.  So it needs to be handled gently and installed with a turn radius of 7+ cm.
- The worst thing that you can do to a fiber is create a loop and pull both ends until the loop disappears, this will shear the glass.
- I mention copper Ethernet cabling (eg. CAT5E, CAT6A, CAT7) because when you crush or pinch the cable, you increase cross-talk and reduce the functional throughput of the cable.  This is because an Ethernet cable is constructed of four twisted pairs with different twist rates to reduce cross-talk between them, if you damage the physical twist construction, it reduces the electrical performance of the cable.
- Wiping the end of an optical fiber connector on your trousers or shirt is not going to clean it, in fact, it will make it worse.
- Cleanliness – use the proper fiber cleaning kits (eg. [CLETOP](http://www.cletop.com/)) for cleaning the male and female connectors of optical fibers and transceivers.
- Use Optical Microscopes with FILTERS and/or FILTERED safety classes when inspecting fibers with an UNFILTERED scope.
- When connecting systems together using Optical Fiber, you need to ensure that the transmitted power does not exceed the “Maximum Receive Power” of the equipment.  If it does, you need to install an Attenuator or risk degrading the receiver.  This is particularly true for Service Provider equipment (Yellow Fiber).

Here is a picture of CLETOP fiber cleaners (male and female) and a WWG Optical Power meter:

[![Optical_Fiber](/wp-content/uploads/2014/06/optical_fiber.jpg)](/wp-content/uploads/2014/06/optical_fiber.jpg)

**Additional Information:**

- [Cisco 10Gigabit Ethernet SFP Module Data Sheet](http://www.cisco.com/c/en/us/products/collateral/interfaces-modules/transceiver-modules/data_sheet_c78-455693.pdf)
- [Modulation techniques for 100Gb systems](http://www.ece.queensu.ca/Current-Students/Graduate/Course-Homepages/ELEC863_Winter2011/files/Lach_OFT_2011a.pdf)
- [RP Photonics Encyclopedia](http://www.rp-photonics.com/fibers.html)
- [Alcatel-Lucent DWDM Article](http://www.google.com.sa/url?sa=t&rct=j&q=&esrc=s&source=web&cd=1&cad=rja&uact=8&ved=0CBwQFjAA&url=http%3A%2F%2Falcatel-lucent.com%2Fwps%2FDocumentStreamerServlet%3FLMSG_CABINET%3DDocs_and_Resource_Ctr%26LMSG_CONTENT_FILE%3DCase_Studies%2FLH__DWDM_HeavyReading.pdf%26lu_lang_code%3Den_WW&ei=ihClU__vJoHkOr-igYgG&usg=AFQjCNFTAlDRi8uECODRlcnrmt0enhksDg)
- [HubTechInsight](http://hubtechinsider.wordpress.com/2009/06/04/the-advantages-and-disadvantages-of-fiber-optics/) – Advantages and Disadvantages of Fiber Optics
- [Cross-section of Submarine Fiber Cable](http://assets2.motherboard.tv/content-images/contentimage/no-slug/284ccab4ca387be16caa273652d018c2.jpg)
