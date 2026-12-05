---
title: "Intel NUC 9 Extreme for VMware ESXi"
date: "2021-01-10T12:17:53-05:00"
lastmod: "2022-12-03T14:51:15-05:00"
slug: "intel-nuc-9-extreme-for-vmware-esxi"
url: "/2021/01/10/intel-nuc-9-extreme-for-vmware-esxi/"
description: "I recently setup an Intel NUC 9 Extreme with ESXi and found the included printed instructions a little vague. Here are some photos to show what the internals look like and where to install the RAM and NVMe M.2 devices. What I like about the Intel NUC 9 Extreme: Very compact form factor with loads … "
categories:
  - "VCDX"
  - "VMware"
tags:
  - "Intel NUC 9"
  - "VSAN"
wp_id: 9453
showComments: false
featureimage: "feature.jpg"
---

I recently setup an Intel NUC 9 Extreme with ESXi and found the included printed instructions a little vague. Here are some photos to show what the internals look like and where to install the RAM and NVMe M.2 devices.

What I like about the [Intel NUC 9 Extreme](https://www.intel.com/content/www/us/en/products/boards-kits/nuc/kits/nuc9vxqnx.html):

- Very compact form factor with loads of options
- Has the NUC9VXQNX option for Intel Xeon E-2286M CPU 8 core (16 H/T) @ 2.4GHz Processor
- Has Slots for 3 NVMe M.2 Devices (needed for vSAN config)
  - 1 Baseboard slot for ESXi Boot (42/80/110mm slot)
  - 2 Intel CPU Module Slots for vSAN Cache and Capacity drives (42/80/110mm slot & 42/80mm slot)
- Supports up to 64GB SODIMM RAM
- Two additional PCIe Slots for GPU & more NICs, if required
- Has two USB-C ports for 10GbE adapters, if required
- Two onboard 1GbE ports for management vmnics
- ESXi 7.0.1 installs cleanly and runs without extra customization
- Only need a small Phillips head screw driver to disassemble the NUC and install the RAM and NVMe M.2 devices

Intel NUC 9 Front, Rear and with top cover off

[![](/wp-content/uploads/2021/01/intel-nuc-9-front.jpg)](/wp-content/uploads/2021/01/intel-nuc-9-front.jpg)[![](/wp-content/uploads/2021/01/intel-nuc-9-rear.jpg)](/wp-content/uploads/2021/01/intel-nuc-9-rear.jpg)[![](/wp-content/uploads/2021/01/intel-nuc-9-with-top-cover-off.jpg)](/wp-content/uploads/2021/01/intel-nuc-9-with-top-cover-off.jpg)

Intel NUC 9 sides with covers on and off

[![](/wp-content/uploads/2021/01/intel-nuc-9-side-1.jpg)](/wp-content/uploads/2021/01/intel-nuc-9-side-1.jpg)[![](/wp-content/uploads/2021/01/intel-nuc-9-site-1-with-cover-off.jpg)](/wp-content/uploads/2021/01/intel-nuc-9-site-1-with-cover-off.jpg)[![](/wp-content/uploads/2021/01/intel-nuc-9-side-2.jpg)](/wp-content/uploads/2021/01/intel-nuc-9-side-2.jpg)[![](/wp-content/uploads/2021/01/intel-nuc-9-side-2-with-cover-off.jpg)](/wp-content/uploads/2021/01/intel-nuc-9-side-2-with-cover-off.jpg)[![](/wp-content/uploads/2021/01/intel-nuc-9-side-1-with-brace-bar-off.jpg)](/wp-content/uploads/2021/01/intel-nuc-9-side-1-with-brace-bar-off.jpg)

Intel NUC 9 Baseboard (with NVMe M.2 device heat-sink removed) and Intel CPU Module with SODIMM RAM modules and NVMe M.2 devices installed

[![](/wp-content/uploads/2021/01/intel-nuc-9-base-board.jpg)](/wp-content/uploads/2021/01/intel-nuc-9-base-board.jpg)[![](/wp-content/uploads/2021/01/intel-nuc-9-intel-cpu-unit.jpg)](/wp-content/uploads/2021/01/intel-nuc-9-intel-cpu-unit.jpg) [![](/wp-content/uploads/2021/01/intel-nuc-9-intel-cpu-unit-with-cover-open-1-1.jpg)](/wp-content/uploads/2021/01/intel-nuc-9-intel-cpu-unit-with-cover-open-1-1.jpg)[![](/wp-content/uploads/2021/01/intel-nuc-9-intel-cpu-unit-with-cover-open-and-nvme-m.2-device-and-sodimm-ram-1-e1610298941365.jpg)](/wp-content/uploads/2021/01/intel-nuc-9-intel-cpu-unit-with-cover-open-and-nvme-m.2-device-and-sodimm-ram-1-e1610298941365.jpg)
