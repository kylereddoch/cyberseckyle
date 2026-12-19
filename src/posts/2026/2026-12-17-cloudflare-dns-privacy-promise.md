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
lastModified: 2026-12-18T21:11:03-06:00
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

Cloudflare emailed me about its privacy policy, so I pulled up the part about 1.1.1.1. There’s a sentence in there I’d want handy if a client asked what Cloudflare could do with the names their network looks up. When the new policy takes effect on January 15, 2027, I’ll have to give them a different answer.

Under the [current policy](https://www.cloudflare.com/privacypolicy/), Cloudflare promises it won’t combine information from those DNS queries with data from elsewhere at Cloudflare or from a third party in a way that could identify the person making the request. Here’s what [section 10 of the January policy](https://www.cloudflare.com/privacypolicy-update/) says instead: “Our 1.1.1.1 resolver does not log personal data, and we do not use this data to identify the individuals making queries.”

Say a computer in an office looks up the name of a medical portal. From the DNS request you can tell which portal it was. Good luck picking out one employee from an IP address the whole office shares. What made the old promise worth having was that it covered what happens if someone puts that lookup alongside another record. Even if nobody goes looking for the patient, the company had ruled out combining the two in a way that *could* identify them.

## Cloudflare addressed this back in April

When Cloudflare [published the results of its resolver privacy examination](https://blog.cloudflare.com/1111-privacy-examination-2026/), it went out of its way to repeat that particular promise. Eight months later, its [explanation of the policy update](https://blog.cloudflare.com/terms-and-privacy-policy-update/) says the company still handles the same kinds of data and uses what it learns from an attack on one customer to protect others. I can see why an attack on one site might tell Cloudflare something useful about traffic hitting another. I still don’t know why the sentence about 1.1.1.1 came out.

There’s still quite a bit I *can* point a client to. Cloudflare’s [documentation for the public resolver](https://developers.cloudflare.com/1.1.1.1/privacy/public-dns-resolver/) explains how it cuts off part of the source IP address and deletes the shortened address within 25 hours. Its resolver logs have the same 25-hour window, with a limited sample kept without those addresses to produce statistics. A regional count of lookups for a domain, for instance, can stick around indefinitely. If what you liked about 1.1.1.1 was how quickly your address drops out of the logs, you still have that in writing. A 25-hour clock tells me very little about what can happen to a lookup in the first five minutes.

## Would I change DNS?

At home, I’d leave the router alone long enough to read what the replacement provider keeps. Switching because a sentence disappeared from Cloudflare’s policy makes little sense if the next service keeps a longer history of the sites my household looks up.

On a client network, I’d start by asking how 1.1.1.1 got there. Maybe somebody typed it into a firewall years ago because the ISP’s DNS kept timing out and four ones were easy to remember. That calls for a different conversation from one where the client deliberately chose Cloudflare because of its privacy promise. In that second case, I’d bring them the two passages now. They deserve a say in whether the January wording works for them.

If they do want to switch, one detail is worth checking before anybody touches DHCP. In an office with Active Directory, the workstations may be asking an internal DNS server for everything. That server knows where the company’s applications live and forwards outside lookups to Cloudflare. The forwarder is where I’d make the change on that setup. Hand a workstation a public resolver directly and you can spend the afternoon wondering why Microsoft 365 loads just fine while the accounting app can’t find its server. [Microsoft’s DNS guidance for domain members](https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/best-practices-for-dns-client-settings) walks through that configuration.

I’d love to be able to send a client the January policy and point to the same assurance Cloudflare gave them in April. If Cloudflare still stands by that sentence, there’s an easy place to say so. Put it back in the section on 1.1.1.1.
