---
date: 2026-12-17T15:31:30-06:00
title: "Cloudflare changed its 1.1.1.1 privacy promise. Should you change DNS?"
seoTitle: "Cloudflare 1.1.1.1 Privacy Change: What DNS Users Should Know"
description: "Cloudflare's next privacy policy removes a specific promise about combining 1.1.1.1 DNS data. Here's what remains, what is uncertain, and how I'd assess the resolver on home and client networks."
searchIntent: "What changed in Cloudflare's 1.1.1.1 privacy policy, and should home users or IT teams change their DNS resolver?"
slug: cloudflare-1111-privacy-policy-dns-decision
featuredImage: /assets/images/cloudflare-dns-privacy-promise.png
featuredImageAlt: "A router sends DNS requests through a resolver toward websites beneath a document with one erased line."
featuredImageCaption: "Editorial illustration generated with OpenAI for this article."
tags: [cybersecurity, privacy, networking, dns]
social:
  post_to: [mastodon, linkedin]
  tags: [DNS, Privacy, Cloudflare]
  status:
    mastodon: |-
      Cloudflare's next privacy policy drops a specific promise about combining 1.1.1.1 DNS data with other data. Its short retention window and IP truncation remain.

      I looked at what the wording actually changes and how I'd assess DNS on a home or client network.

      {url}

      #DNS #Privacy
    linkedin: |-
      A DNS setting can sit on a router for years because name resolution keeps working. That makes a resolver's privacy terms an IT decision, even when nobody remembers making it.

      Cloudflare's January 2027 policy removes its express promise not to combine 1.1.1.1 query data with other data in a way that could identify users. Other resolver safeguards remain. I compared the two policies and wrote about the questions I'd ask before keeping or changing DNS across a client network.

      {url}

      #DNS #Privacy #MSP
  posts: {mastodon: {url: https://infosec.exchange/@cyberseckyle/117803803639454219}, linkedin: {url: https://www.linkedin.com/feed/update/urn:li:share:7539443528935051265, buffer_id: 6b2455e01944729d888b9b3c}}
publishedAt: "2026-12-17T21:36:30.495Z"
---

Cloudflare sent me an email about its upcoming privacy policy update, so I read the current policy and the January 15, 2027 version side by side. A specific promise about its `1.1.1.1` public DNS resolver is missing. I wanted to flag that for anyone who put `1.1.1.1` on a home router or client network and may not revisit the choice while DNS keeps working.

The [current policy](https://www.cloudflare.com/privacypolicy/) says Cloudflare will not combine information from 1.1.1.1 DNS queries with other Cloudflare or third-party data in a way that can identify an individual user. The [replacement policy](https://www.cloudflare.com/privacypolicy-update/) says it processes limited data to answer queries, does not log personal data from the resolver and does not use that data to identify the people making queries. It no longer states the specific no-combination promise.

That is a meaningful change to the written boundary. It is not evidence that Cloudflare has begun building profiles of 1.1.1.1 users. I would want more than a deleted sentence before making that accusation. The question is what the company is still promising *not* to do with a stream of DNS queries that arrives every time a device looks up a name.

## What a resolver can actually learn

When a laptop looks up `payroll.example.com`, the resolver needs the requested name and a way to return the answer. It can also observe when the request arrived and which network sent it. The lookup does not reveal the full URL, the page contents or what the employee typed after the page loaded. It may still disclose that someone on that network used a payroll service. Queries for a medical portal, a union site or a competitor's domain can be sensitive without containing a person's name.

A public resolver usually sees the office's public address when requests come through a router or local DNS server. That address can represent dozens of people, so a query from the office does not identify one employee. At home, the same address may narrow the request to a household. A resolver used directly by a phone on mobile data sees a different network again. The degree of privacy depends partly on the path the query takes and what other information the operator has, not just whether it stores a full IP address in its long-term logs.

Changing a resolver also changes *who* receives those queries. Plain DNS can be visible along the network path; DNS over HTTPS or DNS over TLS encrypts that leg of the trip, but the resolver still needs to read the name to answer it. Cloudflare's [WARP documentation](https://developers.cloudflare.com/warp-client/warp-modes/) distinguishes DNS-only mode from the mode that tunnels device traffic. A router set to `1.1.1.1` is not the same privacy control as a device using WARP, and neither is a promise that websites cannot see the user's connection.

## What is still protected

Cloudflare's [public resolver commitments](https://developers.cloudflare.com/1.1.1.1/privacy/public-dns-resolver/) still say it truncates the last octet of IPv4 addresses and the last 80 bits of IPv6 addresses, then deletes the truncated addresses and public resolver logs within 25 hours. It says it does not sell or share resolver users' personal data or use it for targeted ads. APNIC gets limited access to anonymized data for DNS research. Cloudflare also describes an exception for network packets sampled from at most 0.05% of traffic for troubleshooting and denial-of-service mitigation.

The commitments page also [lists the fields in its public resolver logs](https://developers.cloudflare.com/1.1.1.1/privacy/public-dns-resolver/#data-in-public-resolver-logs), including query names, query types, timestamps, response codes and resolver location. It permits certain aggregated statistics, including domain counts by region, to be kept indefinitely for Cloudflare Radar, resolver improvement and security work. Those aggregates are a different thing from a per-person history, but "logs deleted within 25 hours" is not the whole data-retention story.

These controls matter. So does the distinction between them and the deleted promise. Removing a query log within 25 hours limits how long it can be retained; it does not, by itself, say what analysis can be done during those 25 hours. Truncating an IP address makes it harder to tie a query to a person. It does not answer whether resolver data can be compared with traffic Cloudflare processes elsewhere while those records exist. Whether Cloudflare actually makes that comparison is not established by the new wording.

The original sentence addressed that last question directly. It prohibited combining resolver-query information with Cloudflare or third-party data **in a way that could identify individual users**. The replacement says Cloudflare does not *use* resolver data to identify them. I read that as a narrower written commitment: it speaks to an outcome, while the older language also constrained one route to that outcome. I cannot tell from the two documents whether Cloudflare intends to change the practice or thought the old sentence was redundant. That is precisely why an explanation matters.

Cloudflare says the broader update clarifies its use of network data for real-time defense. Its [December 14 explanation](https://blog.cloudflare.com/terms-and-privacy-policy-update/) names DNS data and JA4 fingerprints among the technical signals in its revised definitions, and says its fundamental privacy commitments have not changed. Security teams do benefit from seeing related malicious activity across many sites. But a policy definition that names DNS data does not tell us whether public 1.1.1.1 queries will be joined to other Cloudflare traffic, or how. Ordinary DNS sent over UDP does not itself carry a TLS JA4 fingerprint; I would not treat the two terms appearing in one definition as proof of a matching system.

The audit history deserves a closer look too. In [April's privacy-examination announcement](https://blog.cloudflare.com/1111-privacy-examination-2026/), Cloudflare reaffirmed the no-combination language. It also said the 2026 examination focused on privacy commitments, whereas the first examination covered all of its representations about resolver logs as well. An independent examination is useful evidence for the controls it actually checked. It cannot answer an omitted policy question without a stated scope and test for it. I would like Cloudflare to say whether the old no-combination boundary still applies to public resolver queries and whether future examinations will test it.

## DNS is an IT decision, not just a privacy toggle

I can see why 1.1.1.1 ends up in small businesses. A technician needs a reliable external resolver, the ISP's DNS is acting up, and Cloudflare is easy to remember. The problem comes later, when the setting is copied to another firewall or handed out through DHCP without a record of what the network needs from DNS.

Suppose an office has two domain controllers that also host DNS. Workstations receive those internal DNS addresses through DHCP. The DNS servers answer for the Active Directory domain and forward outside names to a public resolver. If a technician changes the forwarders, the client still asks its domain DNS server first. If the technician instead changes DHCP to hand every workstation `1.1.1.1`, public websites may continue to load while domain-controller discovery and internal application names fail. [Microsoft's DNS client guidance](https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/best-practices-for-dns-client-settings) specifically recommends internal DNS for domain members and forwarders for outside names.

Putting an internal DNS server first and `1.1.1.1` second on the workstation is not a safe compromise. The alternate is used when the preferred server does not respond; once selected, a Windows client may continue using it for a period. The public resolver cannot supply the private domain records. A single outage can therefore produce intermittent sign-in and application failures that look unrelated to the DNS change. Microsoft's guidance explains that [receiving a wrong answer also does not make the client try another server](https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/best-practices-for-dns-client-settings).

Security monitoring is another tradeoff. If an MSP depends on a managed DNS filter to block known malicious domains and record which device requested them, sending clients straight to an unrelated public resolver may bypass that control. Cloudflare's ordinary `1.1.1.1` resolver [does not filter content](https://developers.cloudflare.com/1.1.1.1/privacy/public-dns-resolver/#what-about-requests-for-content-blocking); its Families addresses provide different filtering. A resolver change can therefore be a security-policy change even when both services answer ordinary DNS queries correctly.

Conversely, detailed per-device DNS logs can be useful in an investigation while creating a privacy and retention obligation of their own. I would document the purpose, who can see the logs, how long they stay and whether the provider can use them for anything else. That is a more honest conversation with a client than saying one resolver is simply "private" and another is "secure."

There is also a configuration question people miss: what is *actually* resolving the requests? Router DHCP settings, statically configured devices, IPv6 advertisements, browser DNS-over-HTTPS settings, VPN clients and security agents can point to different resolvers on the same network. Changing the router's primary IPv4 DNS address alone does not prove every device moved. It also does not guarantee the backup resolver has the same filtering or privacy behavior.

On a Windows client, I would start with the read-only `Get-DnsClientServerAddress` command to list IPv4 and IPv6 DNS servers on each interface. Then I would query a known public name and an internal name through the expected DNS server using `Resolve-DnsName -Name <name> -Server <server-address> -DnsOnly`. [Microsoft documents both commands](https://learn.microsoft.com/en-us/powershell/module/dnsclient/get-dnsclientserveraddress) and the [`-Server` option](https://learn.microsoft.com/en-us/powershell/module/dnsclient/resolve-dnsname). This checks the configured address and that a specified server gives the expected answer. It does **not** prove which upstream forwarder an internal DNS server used; its cache, a conditional forwarder or root-hint fallback may have supplied the result. Review the DNS server's forwarder settings and logs or the egress path when that distinction matters. [Microsoft's forwarding guide](https://learn.microsoft.com/en-us/windows-server/networking/dns/configure-dns-forwarding) makes the same distinction.

For browsers, review their secure-DNS configuration separately. A browser using its own DNS-over-HTTPS endpoint may bypass the DNS filter the OS receives through DHCP. On a managed network, I would test one normal workstation and one remote or VPN-connected workstation before calling the resolver inventory complete. This is the same sort of coverage problem I wrote about with [iCloud Private Relay's bypass paths](/blog/apples-icloud-private-relay-isnt-really-that-private/): an architecture diagram can show the intended path while an application takes another.

My [earlier look at router DNS hijacking](/blog/russias-router-campaign-should-be-a-wake-up-call-for-every-office/) was about an attacker changing where queries went. This is a vendor policy change, a different problem. The operational habit is the same: know the expected resolver, verify the path and record who owns the choice. If a client calls after a switch because Microsoft 365 works but a line-of-business app cannot find its server, the person troubleshooting needs that record.

## Would I switch away from 1.1.1.1?

For a home network, I would not call this an emergency migration. Cloudflare's short retention and IP truncation commitments are still in writing. I would compare the new terms with the policies and filtering behavior of any alternative I was considering, then check whether my devices use the resolver I think they use. The questions I would ask are concrete: Does the provider keep query logs? For how long? Does it retain aggregates? Does it combine resolver data with other services? Is there an independent review, and what did it examine? Does the service filter malicious domains, and do I want that filtering? The answers may lead different households to different choices.

For a business or MSP client, I would put 1.1.1.1 on a resolver inventory review rather than issue a blanket replacement order. Record where it is configured, why it is there, whether internal names and security filtering depend on another path, and whether the client has a written privacy requirement the new language no longer satisfies. If that requirement matters, ask Cloudflare for a direct explanation or evaluate a resolver whose current commitments fit it. Pilot any change, including IPv6 and browser behavior, before rolling it across sites. Keep a rollback record of the old forwarders and DHCP settings so the help desk can distinguish a bad DNS answer from a broader outage.

My concern is the loss of a clear promise. I can accept that a security provider needs network signals to stop abuse. I also expect a provider selling a privacy-first resolver to say plainly whether it may connect that resolver's queries to data from the rest of its network. Cloudflare has time before January 15 to clarify that boundary. If it does not, I would stop citing the old no-combination guarantee as a reason to recommend 1.1.1.1. A client who chose the resolver for that guarantee deserves to know it is no longer in the policy before the next routine network change carries the setting forward.
