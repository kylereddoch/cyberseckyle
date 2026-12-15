---
date: 2026-12-15T11:36:28-06:00
title: "What is NemesIIS, and what should IIS admins do about it?"
seoTitle: "What Is NemesIIS? How to Check and Patch Affected IIS Servers"
description: "Find out which IIS servers are affected by NemesIIS, how to verify the Windows and .NET Framework updates, and what to do if you find signs of compromise."
searchIntent: "What is NemesIIS (CVE-2026-142748), how do I check whether my IIS servers are affected, and when should I investigate a possible compromise?"
slug: nemesiis-iis-patching-network-investigation
featuredImage: /assets/images/nemesiis-iis-servers.webp
featuredImageAlt: "Two server racks side by side, one with amber status lights and the other with teal lights."
featuredImageCaption: "Editorial illustration generated with OpenAI for this article."
tags: [cybersecurity, windows, vulnerability-management, incident-response, networking]
social:
  post_to: [mastodon, x, linkedin]
  tags: [NemesIIS, IIS, IncidentResponse]
  status:
    mastodon: |-
      If you’re checking IIS servers for NemesIIS, look for the .NET Framework update in your patch report. The emergency Windows update fixed a separate IIS issue.

      I wrote about which servers to check, how to verify both updates and what I’d look for if a server was exposed before patching.

      {url}

      #NemesIIS #IncidentResponse
    x: |-
      Does the emergency Windows update cover #NemesIIS? The fix shipped separately in .NET Framework. Here’s how to check which IIS servers are affected and when to investigate.

      {url}
    linkedin: |-
      Ask who hosts a client’s website and you may get a different answer than if you ask who manages the portal where customers download invoices. That distinction matters when you’re checking for NemesIIS.

      I used a fictional invoice portal to show how to identify the IIS servers behind it, verify the separate Windows and .NET Framework updates and decide what to investigate if the portal was exposed before patching.

      {url}

      #NemesIIS #WindowsServer #MSP
  posts: {mastodon: {url: https://infosec.exchange/@cyberseckyle/117791563208711079}, x: {url: https://twitter.com/thecyberseckyle/status/2132894360962248893, buffer_id: 6b217c49de90c7e293e99643}, linkedin: {url: https://www.linkedin.com/feed/update/urn:li:share:7538660149947875330, buffer_id: 6b217c4c3a9d81d587fa1975}}
publishedAt: "2026-12-15T17:43:36.344Z"
---

NemesIIS is the name for [CVE-2026-142748](https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/), a vulnerability in classic ASP\.NET that can let someone run code on a web server without signing in. If you manage Microsoft Internet Information Services (IIS), the fix is easy to miss in last week's patch reports. It shipped in the **December 8 .NET Framework update**.

I covered NemesIIS and a second, actively exploited IIS vulnerability in [Friday's Security Signal Weekly](/blog/security-signal-weekly-december-5-11-2026/). The following day, [Microsoft clarified what the December 10 emergency Windows update included](https://www.microsoft.com/en-us/msrc/blog/2026/12/customer-guidance-for-the-out-of-band-IIS-security-update-cve-2026-105519). You could install that update, reboot the server and still be missing the fix for NemesIIS.

The first thing I'd check is which applications on the server use classic ASP\.NET. Get the applicable updates installed promptly and check who could reach those applications before the fixes took effect. Finding an exposed server gives you a reason to review its logs. It doesn't establish that anyone got in.

## How NemesIIS works

When a page needs to be compiled, ASP\.NET generates source code, compiles it and loads the result into the IIS worker process, `w3wp.exe`. The flaw allowed part of the path in a web request to become executable code in that generated source.

Think about the login page for a customer portal. The web server has to process the request for that page before the customer can even enter a password. With NemesIIS, the attacker's code can run with the application's permissions. What does that application have permission to read? On a billing system, I'd start with the database and wherever the PDFs are stored.

[CISA added NemesIIS to its Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-142748) on December 9, a day after Microsoft released the fix. By 21:16 UTC on December 10, [Huntress had counted 3,247 affected servers](https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet) across roughly 2,945 organizations it monitors. On December 12, [Palo Alto Networks' Unit 42 reported](https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/) that an attacker used NemesIIS to deploy ransomware on an Exchange server.

## How to tell which IIS servers are affected

[Microsoft identifies ASP\.NET on .NET Framework 3.5 and 4.x](https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/) as affected. [CERT-EU points out](https://cert.europa.eu/publications/security-advisories/2026-024) that researchers reproduced the issue on a default IIS installation with ASP\.NET enabled. ASP\.NET Core itself is outside the scope of NemesIIS. If the vendor tells you their current application runs on Core, check what else is enabled on that Windows server, including the root of the site and any older applications still running alongside it.

Say a client calls about their invoice portal. The vendor supports the application, the MSP manages the Windows servers and another company hosts the client's public website. Asking the website host if they patched IIS could get you a perfectly accurate answer about the wrong server.

Back in March I wrote about [how boring network diagrams are until you need one](/blog/network-diagrams-are-boring-until-you-need-one/). This is one of those times. Start with the address on the customer's invoice email. Follow the public DNS record to the firewall's NAT rule or reverse proxy. Match the listener and routing rule to the backend servers, then the IIS site binding to the application and its pool. In this example, the load balancer sends requests to `WEB01` and `WEB02`.

Check the load balancer's configuration history along with the current pool membership. If someone removed `WEB02` on Thursday morning because it was throwing errors, it won't show up in today's list of healthy servers. It still belongs on the list of machines to check if it was serving customers Wednesday night.

{% articleCallout "Check the old port forward", "example" %}
Suppose the client put a web application firewall (WAF) in front of the portal in October. DNS now points to the WAF, but the old public IP still forwards HTTPS directly to `WEB02`. The WAF has no record of requests that took that route. Check the old rule's traffic logs and close the direct path once you've accounted for legitimate traffic. Where the proxy is the only intended entry point, restrict the origin to that proxy.
{% endarticleCallout %}

If you can't patch immediately, take the exposed application offline or limit access upstream to the networks that need it. [Microsoft's interim guidance](https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/) lists separate Azure WAF rules for NemesIIS and the December 10 IIS flaw. Verify which policy is attached to the listener and whether it's blocking or just logging. Keep the server on the patch list either way.

Work back through the Windows inventory as well. The person who manages Exchange, SharePoint or a vendor's internal management portal may never describe it as a web server. Include those systems and get a remediation date from the provider for anything you can't update yourself. Isolate unsupported installations that have no available fix.

## Which Windows and .NET Framework updates do you need?

A remote monitoring and management (RMM) report showing a successful Windows update job leaves out the one detail I'd want first. Which package did it install? [CERT-EU's advisory](https://cert.europa.eu/publications/security-advisories/2026-024) breaks down the three flaws that showed up in IIS coverage last week.

| Vulnerability | Where the fix shipped |
| --- | --- |
| **NemesIIS** (CVE-2026-142748) allows code execution through ASP\.NET compilation. | December 8 **.NET Framework** update. |
| **iis2bleed** (CVE-2026-145705) is an over-read in HTTP.sys, the Windows HTTP driver. It can expose `web.config` under certain conditions. | December 8 **Windows** update, included in the December 10 release. |
| **CVE-2026-105519** can bypass access restrictions when IIS checks permissions against one path and serves another. | December 10 **Windows** out-of-band update. |

[Microsoft confirmed exploitation of the IIS bypass](https://www.microsoft.com/en-us/msrc/blog/2026/12/customer-guidance-for-the-out-of-band-IIS-security-update-cve-2026-105519), too. If you installed Tuesday's Windows update, you still need Thursday's. If you missed Tuesday entirely, you can go straight to Thursday's cumulative Windows update. In either case, check the [December .NET Framework release table](https://learn.microsoft.com/en-us/dotnet/framework/release-notes/2026/12-08-december-cumulative-update) against the operating system and Framework version on each host. Use a later package when Microsoft documents that it supersedes the one you're looking for.

### A Windows Server 2022 example

Suppose the RMM shows both web servers running Windows Server 2022 build `20348.6019`. That's the build from [KB5143584](https://support.microsoft.com/help/5143584), the December 10 Windows update. Now open the .NET Framework inventory for each server.

Microsoft groups the Server 2022 .NET updates under [KB5139776](https://support.microsoft.com/help/5139776). On a server running .NET Framework 4.8, look for [KB5137287](https://support.microsoft.com/help/5137287). For 4.8.1, the corresponding package is [KB5137284](https://support.microsoft.com/help/5137284). Both cover 3.5 as well. Requiring all three KB numbers in a compliance report will send a technician looking for a package that doesn't apply.

For a routine update on a healthy farm, drain one node at a time and allow active requests to finish. [Microsoft says one full server restart covers both updates](https://www.microsoft.com/en-us/msrc/blog/2026/12/customer-guidance-for-the-out-of-band-IIS-security-update-cve-2026-105519) if you install both first. Recycling the application pool or restarting IIS leaves that work incomplete. For Hotpatch systems, follow the applicable package's release notes.

Compare the last boot time with **both** installation times. If the Windows update finished at 9:15 p.m., the server came back up at 9:30 and the .NET update installed at 9:45, that 9:30 reboot came too early. Refresh the vulnerability assessment or installed update inventory after the required restart. [Microsoft shows where to find the .NET update history](https://learn.microsoft.com/en-us/dotnet/framework/install/how-to-determine-which-net-framework-updates-are-installed) if your report only gives you an OS build.

{% articleDetails "A Configuration Manager cloud management gateway exception" %}
[Microsoft documents a specific exception](https://learn.microsoft.com/en-us/troubleshoot/mem/configmgr/cloud-services/cve-remediation-site-systems-cmg) for cloud management gateway instances upgraded through its serviced image procedure. That image includes both fixes. A fresh `CloudMgr.log` entry showing `10.0.20348.6019` for each upgraded instance verifies the image. The same build on a server where you deploy Windows and .NET updates separately tells you about Windows alone.
{% endarticleDetails %}

## When to investigate possible exploitation

If an affected application was reachable from the internet or another untrusted network before the fix took effect, review that period even if the server is fully patched today. Preserve the logs while you restrict access and apply the updates. If you already have evidence that an attacker ran code, isolate the host and involve your incident response team before a routine reboot costs you evidence in memory.

One detail in [Field Effect's investigation](https://fieldeffect.com/blog/nemesiis-how-the-campaign-evolved) is worth keeping in mind when you pull the IIS logs. On December 11, IIS returned an HTTP 500 error even though `cmd.exe` had started on the server. Field Effect saw the same thing on a second server on December 14. That time, an endpoint security policy blocked the command. You couldn't tell that from the HTTP status code.

In both cases, the command was in a request header the default IIS log didn't capture. In an earlier case, the researchers saw code run inside the worker process without starting a child process at all. I'd pull records from three places while they're still available.

- **At the proxy or load balancer**, find the original request, the action taken, the backend address and a request ID if available. If the proxy forwarded it, keep the upstream response alongside the status the client received. Check whether the proxy retained the relevant header before assuming you can recover the command there.
- **On the IIS server**, check the `#Fields` line in the W3C log before assuming it includes the hostname, query string or original client address. [W3C timestamps are in UTC](https://learn.microsoft.com/en-us/iis/configuration/system.applicationhost/sites/sitedefaults/logfile/). A request at 11:45 p.m. Central on December 9 shows up at 05:45 UTC on December 10. Behind a proxy, the client IP field may contain the proxy's address.
- **In your endpoint detection and response (EDR) console**, open the process history for that backend. [Microsoft observed](https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/) the same `w3wp.exe` process starting the Visual Basic compiler (`vbc.exe`), loading a newly compiled assembly and then launching a command shell. ASP\.NET routinely compiles pages. A shell starting from that worker seconds later deserves an explanation. Compare new or changed web files with the last deployment and look for unexpected outbound connections.

Preserve the original records off the server. If the only thing you find is a request the WAF blocked, document the block and check for related requests that reached a backend. If your EDR agent was offline for six hours, [check when it last reported](/blog/inactive-edr-agents-visibility-exceptions-msp/) and record the gap. An empty search covering those six hours can't tell you whether anything ran.

## What could the application reach on the network?

[Microsoft's investigation](https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/) gives you an idea of how little time there was to catch this. On one server, about a second separated compilation from a command that checked whether execution worked. Over the next 21 minutes, the attacker looked for machine keys and tried to query account data in the database. On another server, a search for application secrets was followed by attempts to access Windows domain shares.

You can check the application's network access as part of routine maintenance. If you find evidence of unauthorized code execution, those same connections give you a starting point for deciding which other systems to investigate.

Say the portal reads PDFs over SMB from `FILE01`. A connection from `WEB02` to `FILE01` on TCP 445 is ordinary traffic for that application. A rule allowing the entire web subnet to reach every file server on 445 is a different matter. For this dependency, limit SMB to the web servers and the file server they actually use, then check the share and NTFS permissions. A portal that only displays invoices has little reason to be able to overwrite them.

The local worker might run as `IIS APPPOOL\Invoices`. On a domain-joined server using [ApplicationPoolIdentity](https://learn.microsoft.com/en-us/iis/manage/configuring-security/application-pool-identities), network access under that identity uses the server's computer account. Look on `FILE01` for **`CONTOSO\WEB02$`**. If the application uses a domain service account, explicit credentials or impersonation, establish which identity actually made the connection. Several pools on one host can present the same computer account to the file server.

If Detailed File Share auditing was enabled, [Windows Security event 5145](https://learn.microsoft.com/en-us/windows/security/threat-protection/auditing/event-5145) can give you the source address, account, share, relative filename and access requested. That's a share access check. With file system auditing and the appropriate audit entry on the file, [event 4663](https://learn.microsoft.com/en-us/windows/security/threat-protection/auditing/event-4663) can show that the account used a right such as `ReadData` on that PDF.

Suppose the portal shows a customer opening one invoice at 10:03. At 10:04 the file server records reads of hundreds of PDFs under `WEB02$`. Check for a scheduled export or indexing job, compare the activity with the other node and preserve the relevant application, file and network records. If nobody can account for those reads, expand the investigation to the affected files and customers. To tell the client those PDFs left the network, I'd want evidence of a transfer, too.

## What to do if ASP\.NET machine keys may have been exposed

An ASP\.NET Web Forms application can send page state to the browser and accept it back when the user submits a form. The server uses a machine key to verify that the returned ViewState hasn't been tampered with. [Microsoft has documented attacks using exposed machine keys](https://www.microsoft.com/en-us/security/blog/2025/02/06/code-injection-attacks-using-publicly-disclosed-asp-net-machine-keys/) to get malicious data past that check. Installing the December updates won't change a fixed key an attacker already copied.

If you suspect compromise, keep the server isolated while responders establish what ran, remove persistence and rebuild from a trusted source where necessary. [CERT-EU recommends rotating machine keys and other application secrets](https://cert.europa.eu/publications/security-advisories/2026-024) on servers that were reachable from untrusted networks before patching. Include database passwords and credentials the worker could read. Generate replacements on a trusted system and keep the new values off any server the attacker may still control.

For a farm using fixed keys, [Microsoft's recovery guidance](https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/) calls for one fresh validation and decryption key pair shared across the nodes serving that application. Check inherited settings and plan for users to sign in again. For automatically generated keys and vendor-managed applications, follow the supported recovery procedure. Deleting a line from `web.config` doesn't establish that the underlying keys changed.

Before putting each node back in rotation, have the application owner sign in with a test account and open a sample invoice. Record the node, both installed updates, restart time, test result and who's following up on any gaps in the investigation. Leave the keys out of the ticket.

On this portal, I'd also open a Web Forms page on `WEB01` and have the load balancer send the form submission to `WEB02`. Confirm in the backend logs that the request actually changed servers. If session affinity keeps sending you back to the same machine, you can spend an hour testing a perfectly good login and leave it to the first customer who changes servers during maintenance to find out the keys don't match.
