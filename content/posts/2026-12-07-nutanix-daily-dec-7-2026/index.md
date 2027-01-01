---
title: "Nutanix daily Dec 7, 2026"
date: "2026-12-07T09:00:00-05:00"
lastmod: "2026-12-07T09:00:00-05:00"
slug: "nutanix-daily-dec-7-2026"
url: "/2026/12/07/nutanix-daily-dec-7-2026/"
categories:
  - "NPX"
tags:
  - "Nutanix"
  - "AI Disclaimer"
showComments: false
---

Nutanix's Critical NFS2ROOT advisory for Foundation Central (SA-0068) is still the newest item on its advisory list. Monday-morning (Dec 7) coverage focused on the channel-led delivery model for Nutanix Element and on AHV running against existing NetApp ONTAP arrays.

**NTNX:** closed at $48.07 on Dec 4, 2026 (+$0.49 / +1.03% on the day; +3.38% over the past week). [Yahoo Finance](https://finance.yahoo.com/quote/NTNX/history/)

### Top stories

1. **SA-0068 (Critical, December 5) is still the newest advisory.** It covers CVE-2026-99362 ("NFS2ROOT") in Foundation Central 1.x and 2.x, and no later advisory had been posted as of Monday morning. There is no published fixed Foundation Central release yet, so restrict access to TCP port 2049 on Foundation Central hosts. [Nutanix advisory list](https://portal.nutanix.com/page/security/security-advisories/list) · [U-M Safe Computing](https://safecomputing.umich.edu/security-alerts/nfs2root-linux-nfs-vulnerability-allows-remote-root-access)
2. **Element will be delivered through the channel.** Partners will handle deployment, migration and first-line support, and distributors will provide authorized support for smaller resellers, according to Nutanix EMEA channel VP Sven Schoenaerts. [IT Europa](https://www.iteuropa.com/news/nutanix-expands-channel-services-opportunity-smb-virtualisation-launch)
3. **AHV on existing NetApp ONTAP got renewed press attention.** ITdaily covered the NCI-with-ONTAP solution on December 7. Nutanix says it has been available since October 27, connecting AHV compute to AFF and FAS arrays over NFS. The integration needs NCI 7.6.0.50. ITdaily reports that Nutanix and NetApp are adding support for NetApp's Shift Toolkit for zero-copy disk conversion, alongside Nutanix Move. [ITdaily](https://itdaily.com/news/datacenter/nutanix-ahv-netapp-ontap-storage/) · [Nutanix blog](https://www.nutanix.com/blog/reclaiming-control-delivering-virtualization-freedom) · [NetApp blog](https://www.netapp.com/blog/simplify-virtualization-migration-modernization/)

### Security

SA-0067 (High, KVM INIT/MMU in AHV, AOS and Prism Central) and SA-0065 (High, OpenSSH authentication bypass in NCM 2.1.x), both from December 4, also remain open. [Nutanix advisory list](https://portal.nutanix.com/page/security/security-advisories/list)

### Products

Move 6.4's DirectPath method moves ESXi VM disks to AHV or NC2 without the VMware VDDK library. The Move appliance runs inside the source ESXi environment and needs NFS access to the target CVMs. The docs were updated December 4. [Nutanix Move 6.4 docs](https://portal.nutanix.com/page/documents/details?targetId=Nutanix-Move-v6_4%3Atop-directpath-mig-overview-c.html)

### Competitive position

Dataconomy compared Element with VMware's vSphere Express (up to 128 cores), Proxmox's enterprise features, and Yardi's Sidero Talos hypervisor, which Yardi made free for six months. [Dataconomy](https://dataconomy.com/2026/12/07/nutanix-launches-element-to-target-smaller-virtualization/)

### Architect's take

Treat Foundation Central as an exposed NFS server until Nutanix ships a fix. Isolate it on a management network now rather than waiting for break-fix guidance. With external storage (NetApp, Dell, Everpure) and DirectPath Move, a VMware exit becomes a compute-layer swap rather than a storage refresh. That lowers migration risk, but it keeps two operating teams and two support contracts in the design. For small sites, Element's partner-delivered support model means the reseller becomes part of your support chain, so evaluate that partner as carefully as the product.

### Outlook

- Watch for a fixed Foundation Central release under SA-0068.
- Watch for Element pricing before its early 2027 availability, and for news from the CEO search.
