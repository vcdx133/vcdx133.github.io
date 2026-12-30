---
title: "VCDX – Troubleshooting Scenario Strategy"
date: "2014-06-20T00:28:14+03:00"
lastmod: "2017-09-26T18:30:12-04:00"
slug: "vcdx-troubleshooting-scenario-strategy"
url: "/2014/06/20/vcdx-troubleshooting-scenario-strategy/"
description: "D-day is nearly finished, you have just completed the 75 minute presentation and the 30 minute design scenario. With barely a pause you dive into the final 15 minute “Troubleshooting Scenario”. How should you handle this task? What should be your strategy?"
categories:
  - "VCDX"
tags:
  - "Compute"
  - "Network"
  - "Problem Resolution"
  - "Storage"
  - "Troubleshooting Scenario"
  - "VCDX"
wp_id: 586
showComments: true
featureimage: "feature.jpg"
---

D-day is nearly finished, you have just completed the 75 minute presentation and the 30 minute design scenario.  With barely a pause you dive into the final 15 minute “Troubleshooting Scenario”.  How should you handle this task?  What should be your strategy?

<div class="vcdx-badges">
<img src="/wp-content/uploads/2026/12/vcdx-badges-combined.png" alt="VMware Certified Design Expert (retired) and VMware Certified Distinguished Expert, VMware Cloud Foundation Architect (new)" width="928" height="195">
</div>

> **_NOTE:_** The **[VMware Certified Design Expert](https://docs.broadcom.com/doc/vmw-certified-design-expert-program-overview)** program has been retired and replaced by the **[VMware Certified Distinguished Expert](https://www.broadcom.com/support/education/vmware/certification/vcdx)** program. The **VCDX** acronym is retained, and has shifted from technology-based tracks to role-based VMware Cloud Foundation (VCF) tracks: Architect, Administrator, and Support. This content is still relevant if you are pursuing the VCDX VCF-Architect role certification.

[List of articles in my VCDX Deep-Dive series (more than 60 posts)](https://vcdx133.com/2015/01/27/vcdx-series/)

Some initial pointers:

- Segment the whiteboard into a template (Q&A, Compute, Network, Storage, VM, VIM).
- You are not being graded for fixing the issue, you are being marked on your troubleshooting methodology.
- You need to demonstrate a **systematic and reasoned approach** to problem resolution.
- **Do not skip from silo to silo**, start in the area where you suspect the issue lies, complete the “top-down” or “bottom-up” process and then move to the next silo.
- Do not expect to complete every silo.  The strategy below **MAY allow you to complete 2 silos.**
- 15 minutes is a very short amount of time, so move quickly and methodically through your process.
- The panelists want you to succeed, **listen carefully to their responses for clues and hints**.
- **R****eact to their answers if something does not make sense.**
- Each scenario has additional hidden bonus points; the panelists are following a script where you need to ferret out the information by asking the correct questions.
- **Reason out loud**, you cannot be graded on your thought process if you are silent.
- Be mindful of the 15 minute timer, stick to your strategy and be wary of the “Rabbit Hole” – do not get stuck in one section, spinning your wheels, asking questions that do not advance and improve your position.

[![Troubleshooting_Scenario](/wp-content/uploads/2014/06/troubleshooting_scenario.jpg)](/wp-content/uploads/2014/06/troubleshooting_scenario.jpg)

**Questions to Consider (1-5min)**

1. What is the Problem Description?
2. What is the Criticality of the system?
3. Has a Service Request been opened with the Vendor(s)?
4. Is the issue Continuous or Intermittent?
5. Is the issue System-wide or Localised?
6. Is the solution compliant with the VMware Compatibility Guide?
7. Have there been any recent changes?
8. What are the reported Alarms/Alerts/Logs?

Based upon the answers to the initial questions, you will have to pick the most likely silo where you think the problem(s) lie.

It is also worth being able to describe the vSphere stack as described in this [blog post;](/2014/05/02/tech101-vmware-vsphere-esxi/) in particular being able to draw it on a whiteboard very quickly and use it for the silos below.

**Compute & Availability (5min)**

- Extract the Compute & Availability Blueprint from the Panelists (basic block diagram – similar to the [Design scenario examples](/2014/06/16/vcdx-design-scenario-strategy/)).
- Investigate: VM -> Scheduler/Malloc, vSphere HA, vSphere DRS/DPM, Resource Pools, Reservations, Limits.
- Resolve: If you find settings that could be misconfigured, suggest a change, explain why and continue to move through the stack.
- Once you have finished the Compute & Availability stack analysis, select the next silo and move on.

**Storage (5min)**

- Extract the Storage Blueprint from the Panelists (basic block diagram – similar to the [Design scenario examples](/2014/06/16/vcdx-design-scenario-strategy/)).
- Investigate: VM -> VMM -> NMP (FC/FCoE/iSCSI) -> SIOC (iSCSI/NFS) -> SDRS -> Datastore -> HBA (FC/FCoE) -> SAN SW -> Storage Array -> Spindles.
- Resolve: If you find settings that could be misconfigured, suggest a change, explain why and continue to move through the stack.
- Once you have finished the Storage stack analysis, select the next silo and move on.

**Network (5min)**

- Extract the Network Blueprint from the Panelists (basic block diagram – similar to the [Design scenario examples](/2014/06/16/vcdx-design-scenario-strategy/)).
- Investigate: VM -> VMM -> vSwitch -> NIOC -> vmnic -> Access SW -> Core SW -> Router/Firewall.
- Resolve: If you find settings that could be misconfigured, suggest a change, explain why and continue to move through the stack.
- Once you have finished the Network stack analysis, select the next silo and move on.

**Virtual Infrastructure Management (Datacenter) (5min)**

- Extract the vCenter Blueprint from the Panelists (basic block diagram – similar to the [Design scenario examples](/2014/06/16/vcdx-design-scenario-strategy/)).
- Investigate (Datacenter): vSphere Client/Browser -> Web Client/vCenter -> Inventory Service -> SSO Service -> Database.
- Resolve: If you find settings that could be misconfigured, suggest a change, explain why and continue to move through the stack.
- Once you have finished the Virtual Infrastructure Management (Data Center) stack analysis, select the next silo and move on.

**Common Resolution & Test methods to Consider**

If you request information/tests/tool output, make sure you can explain how to access and use them and then interpret and explain the information returned.

- Change one thing at a time, test, leave/rollback, then propose the next step
- Move “problem VM” to another Host/Datastore/vSwitch
- Console access to “problem VM”: access application, storage, iometer, copy files, network, ping –t gateway, check event logs
- SSH access to ESXi host: vmkping neighbour hosts/iSCSI/NAS/vmk, esxtop analysis
- Check alarms and event logs of vCenter, reports of vCOPs (if used)

**Other reference sites:**

- [Josh Odgers](https://www.joshodgers.com/2014/03/10/vcdx-defence-essentials-part-3-preparing-for-the-troubleshooting-scenario/) VCDX Defence Essentials – Part 3- Preparing for the Troubleshooting Scenario
- [Wahl Network](https://web.archive.org/web/20140620205048/http://wahlnetwork.com/2014/06/16/using-sphere-elimination-troubleshooting/) – Using Sphere Elimination for Troubleshooting
- [Kepner-Tregoe Method of Root Cause Analysis](http://www.kepner-tregoe.com/training-workshops/our-workshops/root-cause-analysis/)
