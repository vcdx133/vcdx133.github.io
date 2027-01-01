---
title: "Microsoft daily Dec 7, 2026"
date: "2026-12-07T15:00:00-05:00"
lastmod: "2026-12-07T15:00:00-05:00"
slug: "microsoft-daily-dec-7-2026"
url: "/2026/12/07/microsoft-daily-dec-7-2026/"
categories:
  - "Microsoft"
tags:
  - "Microsoft"
  - "AI Disclaimer"
showComments: false
---

Microsoft disclosed an actively exploited, critical Exchange Server Subscription Edition zero-day on Sunday with only an emergency mitigation and no patch, while MSFT shares fell 3.6% on Friday after a report that OpenAI missed its internal revenue target.

**MSFT:** closed at $450.00 on Dec 4, 2026 (−$17.11 / −3.66% on the day; −8.69% over the past week). [Yahoo Finance](https://finance.yahoo.com/quote/MSFT/history/)

### Top stories

- **Exchange OWA zero-day, no patch yet.** [CVE-2026-145693](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145693) is an Exchange Server spoofing (XSS) flaw rated Critical, CVSS 9.3, with exploitation detected. A crafted email opened in Outlook Web Access can run JavaScript in the user's browser. It affects Exchange SE at any update level; Exchange Online is not affected, and Exchange 2016/2019 are out of support and "permanently vulnerable" ([Exchange Team](https://techcommunity.microsoft.com/blog/exchange/addressing-the-exchange-server-december-2026-vulnerability-cve-2026-145693/4579588)).
- **Mitigation, not a fix.** Microsoft re-enabled the CVE-2026-42897 mitigation through the Exchange Emergency Mitigation Service (servers on June 2026 builds or newer) or the EOMT script. It does not protect OWA sessions in Internet Explorer or Edge IE mode. Shadowserver tracks nearly 5,000 internet-exposed Exchange servers still vulnerable to CVE-2026-42897 ([BleepingComputer](https://www.bleepingcomputer.com/news/microsoft/microsoft-warns-of-exchange-server-zero-day-exploited-in-attacks/)).

### Security

- Microsoft shipped out-of-band OOBE updates [KB5130475](https://www.neowin.net/news/microsoft-released-emergency-windows-11-26h2-kb5130475-oobe-initial-setup-update/) (Windows 11 24H2/25H2/26H2) and KB5137610 (26H1), dated November 30, with a generic changelog. December Patch Tuesday is December 8, and there will be no December non-security preview update ([uGetFix](https://ugetfix.com/news/microsoft-skips-december-windows-11-preview-update/)).

### Productivity and platforms

- Copilot Cowork can now apply existing Copilot Brand Kits to the documents and PowerPoint decks it creates (MC1579701). It is rolling out worldwide to eligible enterprise users in phases through December, with no admin action needed ([Windows Report](https://windowsreport.com/copilot-cowork-can-now-follow-your-companys-branding-without-extra-formatting/)).

### Developer

- From January 5, 2027, newly registered GitHub Apps and OAuth apps support only expiring user tokens, which last eight hours and renew with refresh tokens. Tokens already issued aren't affected ([GitHub Changelog](https://blog.github.com/changelog/2026-12-04-require-expiring-user-tokens-for-new-github-apps-and-oauth-apps-ga-ga/)).

### Business

- MSFT fell 3.6% to about $450 on Friday, from a $467.11 close ([MarketBeat](https://www.marketbeat.com/instant-alerts/price-microsoft-nasdaq-msft-stock-falls-36-whats-next-2026-12-04/)). The trigger was a WSJ report that OpenAI ended November at about $50B in annualized revenue, roughly 20% below its internal target. A November Outlook outage was also expected to cost close to $500M in revenue. Morgan Stanley kept an Overweight rating with a $650 target ([Investing.com](https://www.investing.com/news/stock-market-news/why-is-microsoft-stock-sliding-today-93CH-5067623)).
- Ekō and The Rights Forum are filing a complaint with the Dutch data protection authority. They allege that Palestinians' personal data processed in Microsoft's Middenmeer data center supports Israeli government surveillance. Microsoft said it will investigate and respond to regulators. Shareholders vote on human-rights motions at the December 8 meeting ([POLITICO](https://www.politico.eu/article/microsoft-israel-palestinian-surveillance-data-netherlands/)).

### Architect's assessment

On-premises Exchange is again an exposed edge service with no patch. Verify that EEMS is enabled and that servers are on June 2026 builds or newer, block IE-mode OWA access, and put a firm date on the move to Exchange Online or another platform for any remaining 2016/2019 servers. The GitHub token change pushes app teams toward refresh-token flows now, before new registrations break in January. OpenAI's revenue gap is a reminder to keep Azure AI designs model-portable through Foundry instead of tying them to one provider.

### Outlook

- December 8: Patch Tuesday (watch for a permanent CVE-2026-145693 fix) and Microsoft's shareholder meeting.
