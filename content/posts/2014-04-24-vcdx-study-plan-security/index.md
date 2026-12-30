---
title: "VCDX Study Plan – Security"
date: "2014-04-24T09:38:17+03:00"
lastmod: "2017-09-26T18:36:04-04:00"
slug: "vcdx-study-plan-security"
url: "/2014/04/24/vcdx-study-plan-security/"
description: "The essential VCDX study plan for security."
categories:
  - "VCDX"
tags:
  - "Security"
  - "Study"
  - "VCAP"
  - "VCDX"
  - "VCP"
wp_id: 9
showComments: false
---

The essential VCDX study plan for security.

<div class="vcdx-badges">
<img src="/wp-content/uploads/2026/12/vcdx-badges-combined.png" alt="VMware Certified Design Expert (retired) and VMware Certified Distinguished Expert, VMware Cloud Foundation Architect (new)" width="928" height="195">
</div>

> **_NOTE:_** The **[VMware Certified Design Expert](https://docs.broadcom.com/doc/vmw-certified-design-expert-program-overview)** program has been retired and replaced by the **[VMware Certified Distinguished Expert](https://www.broadcom.com/support/education/vmware/certification/vcdx)** program. The **VCDX** acronym is retained, and has shifted from technology-based tracks to role-based VMware Cloud Foundation (VCF) tracks: Architect, Administrator, and Support. This content is still relevant if you are pursuing the VCDX VCF-Architect role certification.

[List of articles in my VCDX Deep-Dive series (more than 60 posts)](https://vcdx133.com/2015/01/27/vcdx-series/)

Here is the list (in no particular order, I typed them as they occurred to me):

- Compliance – PCI DSS, HIPAA, Sarbanes-Oxley etc. – How will it impact your design?
- Network Filtering
- Application Filtering
- IPS/IDS/HIDS
- SMTP Gateways
- Web Proxy
- Defence in Depth and Layering
- Network Segmentation
- DMZ
- RBAC
- Restricted Networks
- Anti-Virus and EndPoint Protection
- vCNS/vShield
- UTM
- HSM
- Data Encryption
- DLP
- MFA
- ACLs on Routers
- Identity Management
- Port Security – NAP/NAC
- vSphere security mechanisms
- How to secure iSCSI, NAS?
- Wireless Security for VDI
- IPSec/SSL VPNs
- SSL Security/PKI
- Physical Security
- Hardening processes
- Security Testing
- Separation of IT Governance/Information Security and Security Operations
- Identity and Access Management/Directory Services/Kerberos/LDAP
- Security Event Monitoring
- Configuration compliance
- Security Incident Management
- Types of Threats and Threat Matrices – what am I protecting against?
- Who are the major vendors for security products?

Resources you may want to consider:

- [Security of the VMware vSphere Hypervisor Whitepaper](http://blogs.vmware.com/vsphere/2014/02/security-vmware-hypervisor-whitepaper.html) (recently updated by Mike Foley of VMware)
- [VMware Free Compliance Checkers for VCM](https://my.vmware.com/web/vmware/evalcenter?p=compliance-chk)
- Mike Foley’s [blog](http://blogs.vmware.com/vsphere/author/mfoley)
- Security blog launch [point](http://www.gfi.com/blog/15-great-security-blogs-to-check-out/)
- Another Security blog [collation](https://web.archive.org/web/20140422211726/http://ddosattackprotection.org/blog/cyber-security-blogs/)

Validate these scenarios:

- My customer is a hospital and they have a HIPAA compliance requirement.  My plan is to use a common vSphere HA/DRS/SDRS cluster for all workloads.  Will the HIPAA Auditor approve my design?
- My design places the vSphere management interfaces in a common subnet with Production workloads.  Is this a good idea?
- My customer has a requirement for NAS storage.  I am going to secure the NAS by filtering host NFS traffic through a firewall.  Will I have performance issues?
