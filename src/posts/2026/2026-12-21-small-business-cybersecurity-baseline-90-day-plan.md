---
date: 2026-12-21T11:39:00-06:00
title: Small Business Cybersecurity Needs a Baseline People Can Actually Maintain
ogHighlight: People Can Actually Maintain
seoTitle: A Small Business Cybersecurity Baseline You Can Actually Maintain
description: A 90-day plan for a small business and its IT provider to check who has access, test a restore, and settle who answers the phone when payroll is due.
searchIntent: How can a small business with limited IT staff prioritize security work over 90 days and verify that the basics still work afterward?
slug: small-business-cybersecurity-baseline-90-day-plan
featuredImage: /assets/images/small-business-cybersecurity-baseline.webp
featuredImageAlt: A three-column paper planner and a keypad-protected drive on a small office desk.
featuredImageCaption: Editorial illustration generated with OpenAI for this article.
tags: [cybersecurity, IT, MSP, risk-management]
social:
  post_to: [mastodon, linkedin]
  tags: [SmallBusiness, Cybersecurity, MSP]
  status:
    mastodon: |-
      If I had 90 days to help a small business get the security basics in order, I’d start with one job the office can’t afford to miss. Who has access to the systems it depends on? When did someone last restore the files? Who gets the call if it goes down?

      Here’s how I’d split that work between the owner and their IT provider, including what I’d check again next month.

      {url}

      #SmallBusiness #Cybersecurity
    linkedin: |-
      A customer sends over a security questionnaire asking whether your business tests its backups. Your IT provider has a ticket showing they restored the payroll spreadsheet in ten minutes. Would you check the box?

      I’d call the bookkeeper first. If the restored file is missing a day’s corrections, they’re the person who can tell you whether everyone will get paid the right amount by noon.

      I wrote up how I’d spend 90 days with a small business and its IT provider, starting with one job the office can’t afford to miss. One question I’d settle early is who can call the payroll vendor and put a payment on hold when the owner is away. Opening a support ticket and having the authority to stop a payment are two different things.

      {url}

      #SmallBusiness #Cybersecurity #MSP
  posts: {mastodon: {url: https://infosec.exchange/@cyberseckyle/117825775862222262}, linkedin: {url: https://www.linkedin.com/feed/update/urn:li:share:7540849754960945152, buffer_id: 6b2973863a7452f35c53f171}}
publishedAt: "2026-12-21T18:44:20.007Z"
---

Say a customer sends your business a security questionnaire. One question asks whether you test your backups. You call your IT provider, who pulls up last Thursday’s ticket. A technician restored the payroll spreadsheet in ten minutes. Would you put a check in the box?

I’d want to hear from the bookkeeper first. If the technician handed back Tuesday’s copy and six supervisors turned in corrections on Wednesday, the ten minutes might be the least interesting thing about that ticket. The bookkeeper knows how much work it would take to get from that file to a payroll they could submit by noon.

There’s a passage on page seven of the [G7 Cybersecurity Working Group’s December 14 statement](https://cyber.gouv.fr/en/publications/jointly-led-international-publications/statement-on-strengthening-small-and-medium-sized-enterprises-cybersecurity-capabilities/) that puts some responsibility on the customer sending that form. The group asks large businesses to avoid burdening small suppliers with expensive, duplicative questionnaires. The [Canadian Centre for Cyber Security’s summary](https://www.cyber.gc.ca/en/news-events/g7-cybersecurity-working-group-statement-strengthening-small-medium-sized-enterprises-cybersecurity-capabilities) also points to the value of a common way to assess how a business is doing. I’d like the owner to be able to answer the next customer from the work they already do to keep the office running. For backups, that starts with getting the rest of the story into Thursday’s ticket.

Here’s how I’d spend 90 days getting there. That schedule is mine. If the office has an incident underway or an urgent fix for an exposed firewall, deal with that now.

## The first month starts at the bookkeeper’s desk

Ask the person who runs payroll to walk you through the last run. Where did the hours come from? At what point could they still make a correction? A list of servers might get you as far as the shared drive. It probably won’t tell you that one supervisor phones in changes from a job site or that the payroll service will only discuss a late submission with the owner. Write those details beside the equipment and accounts the job depends on. In a shop that can make payroll by hand but can’t send a truck out without its dispatch system, I’d start at the dispatcher’s desk instead.

Back at the shared drive, have IT restore an agreed version of the hours file somewhere only the people authorized to see payroll can open it. Have the bookkeeper compare it with the approved time sheets. If all six corrections are on paper or in email, time how long it takes to put them back. If two came in by phone and nobody wrote them down, running backups every hour still leaves a window in which those hours can disappear. Getting the supervisors to send corrections in writing might do more for this particular problem than paying for another backup job.

There’s a separate question for the technician. Where would that copy come from if the file server itself were gone? If the only copy lives on a drive beside the server, last Thursday’s test tells you what happens when somebody deletes a file. A fire in that office takes both drives. The [Cyber Centre’s backup guide](https://www.cyber.gc.ca/en/guidance/tips-backing-your-information-itsap40002) explains the reasons for keeping a copy offsite and for keeping one offline. I’d put the location of the copy used in the test, its date and the bookkeeper’s result in the ticket. Keep the actual pay records out of it.

While you have the bookkeeper there, find out how they sign in to payroll. Company email and remote access may be covered by your IT provider. The payroll service may have a separate login that the owner set up years ago. When someone leaves, who disables that one? Pull up the user list with whoever handles departures. If a former employee still appears, have the payroll administrator check whether that login is active and add the service to the offboarding ticket. Include the outside accountant if they have their own login.

I’d check multifactor authentication (MFA) first on email, payroll, remote access and the accounts that can reset other people’s passwords. [NIST recommends phishing-resistant MFA](https://www.nist.gov/itl/smallbusinesscyber/cybersecurity-basics) wherever it’s offered. An administrator should have a separate account for that work. And if the evidence for MFA is a list of people who registered a key, there’s one more thing to look up. Does the sign-in rule actually cover the account and the application? In Microsoft Entra, an administrator can [open a sign-in record and see which Conditional Access policies applied](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/how-to-view-applied-conditional-access-policies). For a separate payroll login, you’ll need the settings on the payroll service.

## Days 31–60 are where I’d bring in the service agreement

A useful document to bring to the IT provider is the office firewall renewal. Somewhere between paying that invoice and getting the latest security fix onto the box, a person has to do the work. Ask for the last change ticket and the version the firewall is running. If an update is waiting because a restart will disconnect the remote staff, the owner can approve a window. If both sides thought the other was handling firmware, booking one restart still leaves next month’s update up in the air. Put the ongoing assignment in the agreement or the maintenance schedule both sides use.

A replacement laptop is another place the paperwork can get ahead of the work. A device count can come out exactly right while the security console is still counting the computer the supervisor handed back. Match the replacement to its own recent check-in. I went into the details of [reconciling an inactive security agent with the device inventory](/blog/inactive-edr-agents-visibility-exceptions-msp/) because it matters which machine the technician can actually see.

I’d pay particular attention to the jobs where the office, the IT provider and a software vendor are all involved. Say the payroll vendor hosts the application, the bookkeeper manages its users and the IT provider backs up the shared drive. The owner now has three perfectly plausible people to call about a deleted payroll run. Only the vendor can say what it can recover inside its service, how far back it can go and who is authorized to request it. Get that answer while the account is healthy. Restoring the hours spreadsheet gives the bookkeeper the input to a run. Whether the vendor already accepted that run is something to establish before anybody submits it again.

## By day 90, try reaching the person who can hold payroll

For a short rehearsal, suppose the bookkeeper notices an unfamiliar sign-in an hour before payroll is due. The usual approver is away. Leave the live account alone and let the people in the room use whatever instructions they’d have on a Thursday morning. Where does the bookkeeper find a trusted number if they’re worried about using email? The IT provider may be able to secure the mailbox straight away. Who has the authority to ask the payroll vendor to hold a payment?

I’d spend the rest of the exercise on the first answer nobody can give. Suppose the owner is the only person the vendor will speak to. Printing another copy of the owner’s number won’t help much when the owner is on a plane. Have the owner arrange an alternate through the vendor’s normal process, then let that person call support and verify what they’re authorized to do. It’s worth finding out now if they can open a ticket but can’t put a hold on a run. The [Cyber Centre’s incident planning guide](https://www.cyber.gc.ca/en/guidance/develop-incident-response-plan) gives the office a place to start with roles and contacts. Keep the number and the instructions somewhere the designated people can reach if company email is down.

## What I’d bring to the monthly review

The owner doesn’t need a copy of every log. I’d keep the supporting records with IT and bring this much to the meeting. A failed backup needs attention when it happens. If failures went to an unmonitored inbox all week, I’d want the name of the technician changing the alert recipient and confirmation from the person who gets the next test.

| Check | What the owner should be able to find out |
| --- | --- |
| Account access | Which privileged or remote logins still have an MFA exception, who approved it and when it comes up for review. |
| Equipment | Which machines in use are missing from management or have reached the end of vendor support. |
| Updates | What’s still exposed, which fix is waiting and who can approve the downtime. |
| Recovery | Which copy was restored, who opened it and how much work they had to reconstruct. |
| Monitoring | Which devices have stopped reporting and who actually received the last test alert. |
| Incident response | Who can act if the usual contact is away, and what the last rehearsal left unresolved. |

If one row comes up blank, put a name and a date beside it while everyone is still there. For that customer questionnaire, I’d be comfortable saying the office tested recovery of its payroll spreadsheet once the bookkeeper has checked the figures. If the customer asks how quickly the *whole payroll service* can be recovered, Thursday’s ten-minute restore doesn’t answer that. I’d have the owner take that question to the vendor before putting a time on the form.
