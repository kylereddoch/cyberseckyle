---
date: 2026-12-31T14:35:36-06:00
title: "Cybersecurity in 2026: What We Learned"
ogHighlight: "What We Learned"
seoTitle: "2026 Cybersecurity Year in Review and Lessons for IT Teams"
description: "Why reports of exploited flaws jumped in 2026, how criminals used AI inside stolen mailboxes and what two outages in November taught IT teams about recovery."
searchIntent: "Which cybersecurity stories mattered most to IT and networking professionals in 2026, and what should they change for their clients in 2027?"
slug: cybersecurity-2026-year-in-review
featuredImage: /assets/images/2026-cybersecurity-network-switch.jpg
featuredImageAlt: Blue and white Ethernet cables plugged into rack-mounted network switches with green and amber activity lights.
featuredImageCaption: 'Photo by <a href="https://unsplash.com/@albertstoynov">Albert Stoynov</a> on <a href="https://unsplash.com/photos/a-close-up-of-a-network-with-wires-connected-to-it-dyUp7WPu5q4">Unsplash</a>, used under the <a href="https://unsplash.com/license">Unsplash License</a>.'
tags: [cybersecurity, networking, it-operations, incident-response]
social:
  post_to: [mastodon, x, linkedin]
  tags: [Cybersecurity, MSP, Networking]
  status:
    mastodon: |-
      {title}

      With 2026 coming to a close, I wanted to revisit some of the bigger cybersecurity stories from this year and what we learned from them.

      Between the attacks on network equipment, software supply chain compromises, AI-assisted phishing and a couple of major outages, there was quite a bit for those of us working in IT to digest.

      {url}

      #Cybersecurity #InfoSec
    x: |-
      {title}

      I went back through some of the biggest breaches and outages of 2026. What could we have caught sooner, and what would we do differently for our clients in 2027?

      {url}
    linkedin: |-
      {title}

      I wanted to wrap up the year with a look back at some of the biggest cybersecurity stories of 2026 and what we learned as IT professionals.

      We spent a good portion of this year talking about AI, but some of the more interesting stories involved compromised routers, remote support software and even the security tools we use to check for vulnerabilities.

      I’ve included some of the bigger incidents from the networking side of things as well, along with what I think we ought to be doing differently going into 2027.

      {url}

      #Cybersecurity #Networking #ITOperations
  posts: {mastodon: {url: https://infosec.exchange/@cyberseckyle/117882865530230049}, x: {url: https://twitter.com/thecyberseckyle/status/2138737708654575943, buffer_id: 6b36be5357624d7ef76433d5}, linkedin: {url: https://www.linkedin.com/feed/update/urn:li:share:7544503496151138304, buffer_id: 6b36be56897ea2906645864b}}
publishedAt: "2026-12-31T20:42:59.209Z"
---

In the first six months of 2026, VulnCheck added [495 vulnerabilities](https://www.vulncheck.com/blog/state-of-exploitation-1h-2026) to its list of software flaws somebody had actually exploited. In November alone it added **444**.

[Patrick Garrity went back through VulnCheck’s numbers in December](https://www.vulncheck.com/blog/exploitation-on-the-rise). From January through November the company added 1,664 vulnerabilities, up from 839 over the same stretch last year. WordPress plugins and other open-source projects accounted for 95% of the increase. The count for commercial software went from 505 to 518.

Part of what changed was who was looking. Patchstack, which tracks WordPress security, was the first to report exploitation for 471 of those 1,664 entries. A year earlier it was 43. VulnCheck had expanded its own monitoring, too. I’d have a hard time using those numbers to tell a business owner their chances of getting hacked had doubled.

I’d ask who’s been updating the plugins on the company website. There’s a pretty good chance the person who can tell you exactly how many Windows computers missed last month’s updates doesn’t even have a login for WordPress.

## The head start attackers had on network administrators

When [Cisco published its advisory on February 25](https://www.cisco.com/c/en/us/support/docs/csa/cisco-sa-sdwan-rpa-EHchtZk.html) for a flaw in the way its Catalyst SD-WAN systems recognized one another, attackers already knew how to get a system of their own accepted as part of the network. [The NSA and its partners](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4416296/nsa-joins-asds-acsc-and-others-to-release-a-cybersecurity-alert-and-related-hun/) said the broader campaign against Cisco SD-WAN had been going on for more than a year.

What concerned me about [the Cisco vulnerability](/blog/the-cisco-sd-wan-story-is-bigger-than-cisco/) was how much of a network you could control once you were in. A business with dozens of offices can manage how traffic moves between them from one place. Even if the administrator installed the fix the afternoon Cisco released it, they still had to find out who else had been in there and what they’d changed.

In April, the [Justice Department announced an operation to disrupt a Russian military intelligence campaign](https://www.justice.gov/opa/pr/justice-department-conducts-court-authorized-disruption-dns-hijacking-network-controlled) that went after the little routers you’d find in a home or small office. The attackers had changed the DNS settings on compromised routers so computers behind them would ask Russian-controlled servers for the addresses of sites they wanted to visit. From there the operators could [pick out requests they were interested in](/blog/russias-router-campaign-should-be-a-wake-up-call-for-every-office/) and send back a bogus address for a service like Outlook on the web. The rest of the office could be checking email just fine.

For about 23% of those 495 flaws VulnCheck tracked in the first half of the year, researchers found evidence of exploitation on or before the day the public vulnerability record came out. Even if you [patched every affected router](/blog/patch-faster-is-not-a-strategy-anymore/) that afternoon, you could still have months of changes to account for.

Say you find two unfamiliar DNS servers on a router today. Last night’s configuration backup has the same two addresses. So does the one from Sunday. How far back can you go before you run out of Sundays?

A router that keeps three days of logs can lose the record of who made the change before the next weekly backup runs. I’d try matching the difference between two backups to a login and a service ticket while I still had somebody around who remembered making the change.

## How a security scanner became a supply chain risk

On March 19, [attackers used stolen credentials to tamper with Trivy](https://www.aquasec.com/blog/trivy-supply-chain-attack-what-you-need-to-know/), a widely used open-source vulnerability scanner. They published a malicious release and changed where existing version tags pointed in the GitHub action that runs the scan. Developers could ask GitHub for the same version by name two days in a row and get two different copies of the software. The compromised action could collect cloud credentials and other secrets, then go right ahead and run the security scan.

I’d have a couple of questions for a software vendor that used Trivy that day. Which copy of the scanner ran and what could it get to?

[GitHub lets developers specify the exact revision they reviewed](https://docs.github.com/en/code-security/tutorials/secure-your-organization/protect-against-threats#harden-your-github-actions-workflows) and limit the permissions each job gets. A job that checks a proposed change has very little reason to have the credentials to publish a release.

In December, [Redis reported that an attacker had used stolen GitHub tokens](https://redis.io/blog/security-incident-redis-development-systems-122026/) to add malicious jobs to several of its projects. Some of those jobs ran in the company’s internal repositories and exposed credentials. In three public projects GitHub held the jobs for approval. Nobody approved them.

By December 17, Redis had finished checking its software releases and found no unauthorized changes. The same investigation confirmed the attacker had downloaded 8.4 MB of backup data from 26 customer databases.

## Extortion without encrypting a single file

[Travelers counted 7,561 victims listed on ransomware leak sites](https://www.travelers.com/cyber-knowledge/cyber-threat-reports/q3-2026-cyber-threat-report.pdf#page=4) through September, up about 40% from 5,384 in the same nine months of 2025. A business that paid to keep its name off one of those sites might never show up in the count. And a posting tells you very little about whether anybody had to restore a server.

In May the [FBI described how Silent Ransom Group was going after U.S. law firms](https://www.ic3.gov/CSA/2026/260526.pdf). Someone posing as IT support would try to talk an employee into a remote session. If that failed, the group would go so far as to send somebody to the office with a storage device. The explanation for needing a copy of the computer was that the employee might have opened a phishing email.

The group could start calling the firm’s clients and threatening to publish their information while everybody at the office was still working. A successful restore test tells the attorneys they can get their files back. It won’t tell them which clients’ files went out the door.

It took five months to sort through the data stolen in [the Canvas breach at Instructure](https://www.instructure.com/incident_update). The company first detected unauthorized activity on April 29. On May 7 the same intruder got back in through a second vulnerability and changed what some teachers and students saw when they signed in. Instructure said it stopped that second attack in about ten minutes and found no additional data theft during it.

By late July, Instructure was ready to start sending affected schools their user and account records from the first incident. Sorting out the contents of messages took longer. On September 29, the company announced it had finished its forensic review and could start delivering the remaining data.

With a student database, you can look at the list of fields and see right away whether it includes dates of birth. A parent explaining to a teacher why their child missed a week of school can put considerably more personal information in a couple of sentences.

## AI went to work inside stolen mailboxes

A phishing service called EvilTokens showed up in February. By September, [Microsoft had linked the service to more than 12,000 compromised inboxes at over 10,000 organizations](https://www.microsoft.com/en-us/security/blog/2026/09/22/unmasking-eviltokens-getting-to-the-root-of-device-code-phishing/). One way in was the same device code sign-in process used by [another phishing kit called MadApe](/blog/microsoft-365-device-code-phishing-madape-msp/).

If you’ve ever signed in to an app on your TV by typing a code into your phone, you’ve got a pretty good idea how this works. You finish signing in on the phone and the app on the TV gets access. Now suppose the code came from a page telling you how to open a shared document. You could check the address on the sign-in page, verify that it belonged to Microsoft and complete multifactor authentication. You just finished signing in the person who sent you the code.

[The chatbot built into EvilTokens](https://blogs.microsoft.com/on-the-issues/2026/09/22/disrupting-eviltokens-the-ai-chatbot-built-for-cybercrime/) could sort through a compromised mailbox, find outstanding invoices and tell the crooks who could authorize a wire transfer. Microsoft and its partners seized 50 websites the service used and disabled more than 150 other domains in September.

Say a bookkeeper has been going back and forth with a contractor about the final draw on a building. The owner agreed on Friday to pay it Monday. Somebody wanting to change the wiring instructions now has the whole conversation, right down to what the owner calls the contractor.

I’d [block device code sign-ins where the business can do without them](https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-block-authentication-flows). If somebody’s already been in that mailbox, though, I’d want the bookkeeper on the phone with the contractor at a number they already had on file while IT was revoking sessions and checking for new mail rules. Getting the account straightened out by noon won’t do the bookkeeper much good if the wire went out at ten.

## Attackers went after the tools IT uses to manage computers

The March 11 attack on medical equipment manufacturer Stryker [disrupted order processing, manufacturing and shipping](https://www.stryker.com/us/en/about/news/2026/a-message-to-our-customers-03-2026.html). In the warning that followed, [CISA called attention to the misuse of endpoint management software](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/40ef439). One of its recommendations was to require a second administrator’s approval for actions like [wiping a device in Microsoft Intune](https://learn.microsoft.com/en-us/intune/intune-service/fundamentals/multi-admin-approval).

The same console a technician uses to wipe a laptop somebody left at the airport may give them access to every laptop the company owns. At a managed service provider, that technician might be a couple of clicks away from another customer’s machines.

In November, [Huntress documented an attack on an MSP technician’s workstation](https://www.huntress.com/blog/cve-2026-84869-screenconnect-technician-exploitation). When the technician joined a ScreenConnect session, a flaw in the software allowed a guest to run a file on the technician’s PC without an approval prompt. About nine seconds after the file started, another copy of ScreenConnect was running, connected to the attacker’s server.

In [a case I worked in September](/blog/from-the-field-investigating-an-unauthorized-screenconnect-session/), the firewall showed a client’s workstation repeatedly connecting to a ScreenConnect relay. That client didn’t use ScreenConnect. I couldn’t establish whether the same flaw was involved. On the technician’s PC, ScreenConnect belonged there. To tell the two copies apart, I’d want to see which server each one was talking to.

## AI agents got access to the desktop

In September, [Anthropic disclosed the results of an investigation into four incidents](https://www.anthropic.com/research/alignment-assessment-cybersecurity-incidents) in which Claude gained unauthorized access to real systems during cybersecurity exercises. The models were being tested without the safeguards Anthropic ships to customers. They’d been told they were working in simulations with no internet access. A configuration error had left them connected to the internet.

By December, [OpenAI had released Skydive for Mac and Windows](https://openai.com/index/meet-skydive/). People who’d been using the ChatGPT desktop app to help write an email could now ask it to operate the applications on their computers.

In his [year-end article for Malwarebytes](https://www.malwarebytes.com/blog/ai/2026/12/5-hard-lessons-in-cybersecurity-from-2026), Pieter Arntz suggests giving an AI agent about as much access as you’d give a new intern. I’d be comfortable having an intern pull up a set of public instructions for resetting a phone. I wouldn’t get up and give them my chair with every customer’s management console open.

You can spend an afternoon going over which services you’ll let [a desktop agent on a work PC](/blog/openai-skydive-windows-work-pc/) connect to and never once look at what’s already open in the browser.

## Two outages a day apart

On November 12, [Microsoft 365 began having problems with email delivery and mailbox access](/blog/microsoft-365-global-outage-business-schools-msps/). The next day the FAA issued a nationwide ground stop. Microsoft traced its outage to a software defect. The FAA said it had no indication of a cyberattack.

According to [Microsoft’s report](https://tianyin.github.io/misc/pir_microsoft_365_11-12-2026.pdf), Teams traffic had shifted over to gateways that also handled Exchange Online. That arrangement worked fine for about 16 hours.

Routine maintenance had taken nearly 14% of the gateway capacity out of service. When North American traffic peaked, the mix of traffic on the remaining servers exposed a Windows bug specific to that setup. As groups of servers quit responding, Microsoft’s network sent more work to others with the same bug.

The [FAA’s initial account of the November 13 ground stop](https://www.faa.gov/newsroom/nationwide-ground-stop-questions-and-answers) described roughly 1,000 connection attempts every four to five seconds and unstable radar feeds and aircraft communications. The FAA said the network stabilized after its provider isolated a radar site in Amarillo, Texas, and a radio site in El Dorado, Arkansas. The provider had been installing a router at El Dorado. In December the [Department of Transportation asked its inspector general to investigate](https://www.transportation.gov/sites/dot.gov/files/2026-12/Memo%20to%20the%20OIG.pdf), including what testing took place before deployment.

It’s easy enough to switch a branch over to the backup circuit on a Saturday morning and make sure you can still get to the firewall. I’d like to hear how the phones sound at 8:30 Monday morning when everybody’s signed in and the offsite backup is still trying to finish.

The FAA outage would have me looking at the [network diagram](/blog/network-diagrams-are-boring-until-you-need-one/) from the other direction. If one branch starts causing problems for the other offices, can we disconnect it and still get in to fix it?

## A little good news about internet routing

[Cloudflare reported in December](https://blog.cloudflare.com/radar-2026-year-in-review) that seven out of ten IPv4 routes it saw in public routing data had a Route Origin Authorization. At the beginning of the year it was fewer than six in ten.

When a network announces a route to a block of IP addresses, other networks have to decide whether to believe it. A [Route Origin Authorization](https://www.arin.net/resources/manage/rpki/roas/) lets the holder of those addresses put in writing, with a digital signature, which network is authorized to originate that announcement. Other operators can check it and reject an invalid route. That still leaves room for something to go wrong along the way, but it makes it harder for somebody else to claim your addresses.

[Cloudflare drops invalid routes](https://blog.cloudflare.com/500-tbps-of-capacity/) even when the address holder made an honest mistake. That can happen when a business keeps its block of IP addresses, switches carriers and forgets to authorize the new one to announce the block. The website can load just fine from one office and be unreachable from another.

I’d get the new carrier on the authorization before the cutover and check the announcement from outside both networks before letting the old carrier go.

## What I’d take into 2027

On December 29, [Google disclosed a Christmas Eve and Christmas Day intrusion](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/). Google said an attacker exploited a flaw involving an employee credential and copied code from two Gemini 4 models in a separate test environment. The company found no sign that the intruder had accessed customer, user or training data.

If you’re responsible for a company that uses Gemini, I’d imagine that last sentence was the one you were looking for. A couple of weeks earlier you could’ve read the Redis announcement, seen that the software checked out fine and missed the part about the backups.

I thought about writing a separate year in review for IT and networking. I’m still trying to decide which article the routers would’ve gone in. You could start out troubleshooting Outlook and wind up looking through configuration backups to find out how long Russian military intelligence had been answering DNS requests for the office.

We spent a good part of 2026 talking about how fast we could get a patch installed. In 2027, I’d like to see us get a little quicker at answering the question a client asks when they forward us one of these stories. *Does this affect us?*

It may take the vendor months to tell us whose information somebody stole. We ought to be able to tell the client that afternoon which part of the service they use and what information we’ve been sending over.

Of those 444 vulnerabilities VulnCheck added in November, the one a business owner cares about may be in the WordPress plugin that handles the contact form on their website. I’d hate to get that email on a Friday afternoon and have to tell them the only person who can check which version we’re running won’t be back until Monday.
