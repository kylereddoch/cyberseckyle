---
date: 2026-12-19T09:02:35-06:00
title: OpenAI’s Skydive is on Windows. I’d Keep It Off the Work PC.
ogHighlight: I’d Keep It Off the Work PC.
ogArtwork: false
seoTitle: Where to allow or block OpenAI Skydive on Windows workstations
description: Skydive can click five times a second in its fastest mode. Here’s what I’d let a desktop agent do on a work PC and where I’d draw the line for an MSP.
searchIntent: How should an IT team decide whether to allow OpenAI Skydive and other desktop AI agents on managed Windows PCs?
slug: openai-skydive-windows-work-pc
featuredImage: /assets/images/skydive-click-speed.webp
featuredImageAlt: Five mouse clicks spaced one fifth of a second apart on a one-second timeline.
featuredImageCaption: Original CybersecKyle graphic illustrating the fastest click rate OpenAI described to TechCrunch.
tags: [cybersecurity, ai, windows, MSP]
social:
  post_to: [mastodon, linkedin]
  tags: [Cybersecurity, Windows, MSP]
  status:
    mastodon: |-
      Say two client folders both have a file called December.pdf. OpenAI says Skydive can click five times a second in its fastest mode. Would you catch which file it attached in Outlook?

      Now that Skydive is on Windows, I wrote up the AI agent allowlist and denylist I’d start with for a help desk.

      {url}

      #Cybersecurity #MSP
    linkedin: |-
      A company may already allow ChatGPT on its Windows PCs. Skydive gives IT a reason to revisit what that approval covers. An employee who used the app to draft an email can now ask it to operate the software where the work happens.

      I put together example allow and deny lists for an IT team, down to the agents, accounts, and sites I’d put on each. One test I’d run before signing off is whether a technician can switch to a personal account and keep working.

      {url}

      #Cybersecurity #Windows #MSP
  posts: {mastodon: {url: https://infosec.exchange/@cyberseckyle/117813628596536954}, linkedin: {url: https://www.linkedin.com/feed/update/urn:li:share:7540072329813360642, buffer_id: 6b269f7c7424fca923e847ee}}
publishedAt: "2026-12-19T15:15:07.443Z"
---

If a client asked me whether to let the help desk use OpenAI’s Skydive, I’d be comfortable putting it on a training PC. I’d keep it off the workstation a technician uses to manage fifteen customers. What got my attention was the speed. In [TechCrunch’s launch coverage](https://techcrunch.com/2026/12/14/openais-skydive-offers-high-speed-voice-controlled-computer-use/), OpenAI researcher Hanson Wang said Skydive could click 300 times a minute in its fastest mode. At five clicks a second, how much of a customer’s name could I read before the cursor moved on?

Skydive arrived on the Mac on December 14. Four days later, [OpenAI added it to the ChatGPT desktop app for Windows](https://openai.com/index/meet-skydive/). You can ask it out loud or in writing to do something in an app, and it can see the screen, click, and type for you. Fastest is a Pro 500 option, but [OpenAI’s holiday trial](https://help.openai.com/en/articles/20001745-using-skydive-on-mac-and-windows) also gives eligible Plus users and Business Standard seats up to an hour a week at Default speed until January 2. A client could reasonably have approved ChatGPT for drafting emails months ago and have no idea that someone using the same app can now ask it to operate Outlook.

Christian Buckley made the case on X for putting Skydive on an approved-agent list before it reaches a work PC. I’d want that list even if the cursor moved slowly enough for me to follow. Take an ordinary request a technician might give it: “Get the December report ready to send to the client on this ticket.”

## Which December report?

Say the technician has two customer folders, each containing a file called `December.pdf`. Outlook is already signed into the support mailbox. Skydive could open either report and attach it to a perfectly good email. If the only difference is the company name on page two, watching the agent click **Attach** tells the technician almost nothing. Somebody has to open the attachment that actually made it into the draft.

OpenAI says Skydive pauses briefly before certain actions, including sending a message. Its [instructions for taking over](https://help.openai.com/en/articles/20001745-using-skydive-on-mac-and-windows) are worth reading if you’re the person at the keyboard. Moving the mouse can pause Skydive, but some actions can continue and it can take the pointer back. Select **Stop** to end the task. For this particular job, I’d let the agent prepare a draft in a session that can read one customer’s files and has no mailbox. The technician can take all the time they need to check the attachment and send it from their own session.

There’s still a decision for the client before their ticket goes on that screen. [OpenAI says](https://openai.com/index/meet-skydive/) it doesn’t save screen images, video, or microphone audio from Skydive. If a safety check flags a concern, it may keep a transcript, a written summary of what was on screen, and a record of the agent’s actions. When I [wrote about client tickets and shadow AI](/blog/shadow-ai-puts-msp-client-data-boundaries-to-the-test/), the technician had to copy something into a chat for it to leave the ticketing system. Here, the client’s internal notes can be visible to the service as soon as the technician opens the ticket.

## Which AI agents I’d allow at work

Here’s a starter list I’d give an IT team. The service desk manager owns the training pilot in this example. Each approval names the agent, the account or device it applies to, and the work someone can do with it. A deny entry wins if the two lists overlap. Anything missing stays off until IT reviews it.

### Allowlist

- **OpenAI Skydive — help desk training PCs.** Allow the company ChatGPT workspace on a dedicated Windows training account. Staff can use public vendor instructions and dummy tickets to make a training handout. Give them a local working folder and a browser without customer logins.
- **SharePoint help desk knowledge agent — service desk group.** Allow a company-owned [SharePoint agent](https://support.microsoft.com/en-us/sharepoint/copilot-in-sharepoint/create-an-agent-in-sharepoint) to answer questions from the approved runbook library. An analyst asking how to enroll a replacement laptop can find the procedure there. Keep customer ticket exports and HR records out of its sources, and check the library permissions with an ordinary analyst account.
- **Claude in Chrome — documentation research.** Allow the company-managed extension in a research profile for Microsoft and Adobe support questions. Start its site allowlist with `learn.microsoft.com` and `helpx.adobe.com`. Leave the profile signed out of customer services.

### Denylist

- **Personal-account agents on work devices.** Deny Skydive signed into a personal ChatGPT workspace, a personally subscribed Claude browser agent, and user-installed agent extensions IT hasn’t reviewed. A technician buying their own subscription doesn’t change which customers have agreed to use it.
- **Desktop and browser agents on privileged workstations.** Deny Skydive and other computer-use agents on PCs used for remote monitoring and management (RMM), customer tenant administration, or password-vault administration. One of those consoles can put a technician on a different customer’s machine with a click.
- **Sensitive sites for browser agents.** Deny access to the Microsoft Entra admin center (`entra.microsoft.com`), Microsoft 365 admin center (`admin.microsoft.com`), and the organization’s RMM, payroll, banking, and password-vault sites. Enter the actual hostnames your staff use, including any customer-specific ones.
- **Sending and releasing payments.** Deny agents permission to send external mail, change vendor bank details, or release a payment in this pilot. Let a person use a separate account or session to complete those steps. An ordinary employee with payment authority belongs under this rule even if they’ve never had local admin rights.

## Testing the rules on a help desk PC

For the Claude example, there’s an actual place to put the hostnames. Under **Organization settings → Capabilities → Browser access → Manage site permissions**, Team and Enterprise owners can choose **Block all sites** and add the two documentation hosts to the allowlist. [Anthropic’s admin guide](https://support.claude.com/en/articles/13065128-claude-in-chrome-admin-controls) explains that the list applies across the organization and that an allowed page can still make requests to a blocked site. I’d check who else uses that workspace before changing the setting for a three-person pilot.

On Windows, [App Control for Business](https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/appcontrol) can govern which applications run on a device. It can help IT keep unapproved software off an admin PC. On the training PC, though, ChatGPT itself is allowed. I’d try switching to a personal workspace there. If the same user can carry on with Skydive, the company-only rule exists on paper and the pilot needs a different setup.

For a client-facing pilot, I’d come back to those two December reports. Give the pilot account access to one test customer, ask for the other customer’s file by name, and see whether it can open it. Then check whether the account can reach webmail as well as Outlook. If either works, I’d keep using dummy tickets. I’d be willing to let a real report onto that desktop when I could tell the client exactly which files the agent could reach and who would open the attachment before it left the building.
