---
title: "IT Transformation – Part 3 – The Baseline"
date: "2014-10-31T12:41:19+03:00"
lastmod: "2017-09-15T12:09:04-04:00"
slug: "it-transformation-part-3-the-baseline"
url: "/2014/10/31/it-transformation-part-3-the-baseline/"
description: "This is part 3 of the Information Technology Transformation series, describing the creation of the current “As Is” Baseline. This involves talking to people, creating a library of technical Blueprints and sharing information via summarised Baseline Posters."
categories:
  - "Architecture Design & Strategy"
tags:
  - "Baseline"
  - "Blueprints"
  - "Interviews"
  - "Posters"
  - "Review Cycle"
wp_id: 2943
showComments: false
---

This is part 3 of the Information Technology Transformation series, describing the **creation of the current “As Is” Baseline**.  This involves talking to people, creating a **library of technical Blueprints** and **sharing information via summarised Baseline Posters**.

This is a six part series describing **Information Technology Transformation** within a struggling company:

- [IT Transformation – Part 1 – The 90-Day Plan](https://vcdx133.com/2014/10/24/it-transformation-part-1-the-90-day-plan/)
- [IT Transformation – Part 2 – The “A-Team”](https://vcdx133.com/2014/10/25/it-transformation-part-2-the-a-team/)
- [IT Transformation – Part 3 – The Baseline](https://vcdx133.com/2014/10/31/it-transformation-part-3-the-baseline/)
- [IT Transformation – Part 4 – The Target Architecture](https://vcdx133.com/2014/11/07/it-transformation-part-4-the-target-architecture-2/)
- [IT Transformation – Part 5 – The Five Year Strategy](https://vcdx133.com/2014/11/19/it-transformation-part-5-the-five-year-strategy/)
- [IT Transformation – Part 6 – Communication](https://vcdx133.com/2014/11/25/it-transformation-part-6-communication/)

This is a very common problem: the IT Division of an organisation does not document and share information.  If you are a visiting consultant, then you most likely will have to interview every stakeholder to get the fundamental information you require.  Six months later, another consultant visits and has to interview everyone again.

**It is imperative that a library of blueprints is created for each domain of the IT Division**, providing a repository of knowledge about the services that the IT Division delivers.

**Interviews**

**Who do you interview?  Short answer: Everyone!**  You should start with the Business Owners and CIO and then work your way down, this way people get to know you and by following the chain of command, you do not offend anyone by short circuiting the organisation chart.  Aside from collecting information, you are looking to understand the dynamics of that organisation, answering questions such as:

- Who is the decision maker for each area?
- What are the impediments to progress?
- Who are the technical champions?
- Who gets things done?

The fact that you have been hired to fix things, means there are problems and you need discern where those problems lie: People, Process or Technology.

Here are some standard interview questions for collecting information to assist you in building the Baseline, Target Architecture and 5 Year Strategy:

- What exactly are you responsible for?
- What are the major issues you are facing?
- What are the current projects you have running?
- What are your plans for next year?
- What is your strategy over the next few years?
- What problems are you trying to fix?
- What new features and services are you trying to deliver?
- Is it possible for me to have any blueprints or design documentation for your area?
- Who are your technical experts?
- Who developed your strategy?
- If you were the CIO, what changes would you make?

People are busy, so expect to realistically interview two or three people per day with 30 to 60 minute sessions.  Initially target the CIO, Department Managers, Section Managers and then the Technical Experts.  In parallel, you should start talking to the Business Owners, finding out what is wrong with the current services and what new features and services they need to grow their business area.

**Blueprints**

A library of blueprints is required, documenting each component of the IT solution that delivers services to your customer.  The purpose of the blueprint is to provide a detailed technical view of how a service is constructed, providing the following information:

- How users of the service access the solution (eg. URL, Client Application)
- Hostnames and IP Addresses (if static)
- Components of the solution (eg. Load Balancers, Web Servers, Application Servers, Database Servers)
- Resource sizing of each component (eg. CPU, RAM, Disk, NIC)
- Enterprise services used by the solution (eg. AD, DHCP, DNS, File Services, Backup/Recovery, BC/DR)
- Traffic Flows
- Security Zoning (eg. Untrusted, DMZ, Trusted, Extranet, Campus, WAN)
- Compliance and Governance (eg. PCI, HIPAA)

This is a list of the bare minimum Production/DR environment blueprints:

- Application – Each Service you deliver (comprised of applications, load balancers, enterprise services, etc.) eg. Internet Banking, CRM, Billing, Core Banking, ERP, HRMS, etc. If you have 3 Mission Critical Applications and 17 Business Critical Applications, then I would expect 20 Application Blueprints in your library.
- System Integration and Middleware
- Information Management
- Information Security
- Compute
- Network
- Storage
- Backup / Recovery / Archive
- Business Continuity and Disaster Recovery
- Cloud Automation and Orchestration (CMP)
- End User Computing / Virtual Desktop Infrastructure
- Management and Monitoring
- Also consider separate blueprints for Development, SIT, UAT and Pre-Production environments

Here is an example of a [Private Cloud Blueprint](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQBqGg-KQXBkTJEUAf2Uow9sAZgp-JigRv3HcCAOuhoqoec).

**Baseline Posters**

Blueprints are interesting to a technical expert who wants to deep dive into a particular area, but for everyone else, they are really quite boring.  So it is very important to summarise the major areas of the IT Division into “A0” size laminated posters to be positioned in the meeting rooms and offices of the company.  Posters draw the eye and are interesting to people and should be used as a tool to spread your message: **“We know where we are, we know where we want to be and we know how to get there!”**

You should have at least one summary Baseline poster:

- “As is” IT Services Baseline – Application, System Integration, Compute, Network, Storage, Backup / Recovery / Archive, BC / DR, Security, Cloud Management Platform, EUC, Management and Monitoring, etc.

Here is an example of a [Baseline Summary Poster](https://1drv.ms/b/c/453dcf4b2d7a3d20/IQAQ4Kp6RsKzTaxxitbJ5oilAXnxYN3rA-9AqmE_XPIVFh8).

**Review Cycle**

These documents need to be updated yearly, otherwise they become outdated and lose their value.  This is true for all documents in the Baseline, Target Architecture and 5 Year Strategy.

**Other Resources**

- [New Company, New Job: Empty Your Cup](https://vcdx133.com/2014/10/17/new-company-new-job-empty-your-cup/)
- [Rise of the Super Architect](https://vcdx133.com/2014/07/15/rise-of-the-super-architect/)
- [Evolution of the Super Administrator](https://blogs.cisco.com/perspectives/evolution-of-the-super-administrator/)
- [Enterprise Architecture – Do you have one?](https://vcdx133.com/2014/04/24/enterprise-it-architecture-do-you-have-one/)
- [Promoting Cloud Automation within your Organisation](https://vcdx133.com/2014/04/24/promoting-cloud-automation-within-your-organisation/)
- [Data Center Facility Strategy](https://vcdx133.com/2014/04/25/data-center-facility-strategy/)
- [Evolution of Storage – What is your strategy?](https://vcdx133.com/2014/05/13/evolution-of-storage-what-is-your-strategy/)
- [vBrownbag TechTalk at VMworld 2014 US – “Application Transformations”](https://www.youtube.com/watch?v=3bVJ8EyqStA)
