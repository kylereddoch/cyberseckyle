---
date: 2026-12-11T09:00:00-06:00
title: "How to tell whether Windows LAPS actually rotated the password"
seoTitle: "Verify Windows LAPS Password Rotation in the Endpoint Log"
description: "Match the directory backup event with the local account update on the same Windows device to verify rotation without retrieving the administrator password."
searchIntent: "Which Windows LAPS events prove a password was backed up and the managed local administrator account was updated?"
slug: windows-laps-password-rotation-verification
featuredImage: /assets/images/windows-laps-rotation-events.webp
featuredImageAlt: "A Windows LAPS rotation pairs directory event 10018 or 10029 with local account update event 10020 in the same cycle."
featuredImageCaption: "Original CybersecKyle diagram, generated from Microsoft’s Windows LAPS event definitions."
tags: [cybersecurity, windows, identity-security, MSP]
social:
  post_to: [mastodon, linkedin]
  tags: [WindowsLAPS, SysAdmin, Intune]
  status:
    mastodon: |-
      If the newest Windows LAPS event is 10004, what can you put in the “last rotated” column? I’d look a little further back. Here’s how to find the directory write and local account change without opening the password.

      {url}

      #WindowsLAPS #SysAdmin
    linkedin: |-
      A fleet report can make a laptop look healthy by copying its last successful LAPS policy check into the password rotation column. Those timestamps can be days apart.

      I wrote through a device-level review that a service desk can repeat. It covers the Windows events to keep together, the timestamp to compare in Intune, and how to report a laptop whose logs have rolled over. The person preparing that report can leave the administrator password out of it.

      {url}

      #WindowsLAPS #Intune
  posts: {mastodon: {url: https://infosec.exchange/@cyberseckyle/117768290310871789}, linkedin: {url: https://www.linkedin.com/feed/update/urn:li:share:7537170685736128512, buffer_id: 6b1c111d4ecfa2391e1ec6ec}}
publishedAt: "2026-12-11T15:05:00.105Z"
---

Event 10004 looks like the answer when someone asks when a laptop last changed its local administrator password. It has a timestamp, a success message and the right source, Windows LAPS. But a laptop can log 10004 after checking its policy while the existing password is still within its allowed age. Copy that timestamp into a “last rotated” column and a routine policy check becomes a password change nobody observed.

Windows Local Administrator Password Solution (LAPS) leaves a more useful record on the managed device. When a rotation is due, the device saves the new password to its configured directory and updates the local account. You can verify both operations in Event Viewer without fetching the password or giving the person running the report permission to read it.

## Follow one cycle on one device

On the laptop, open **Event Viewer → Applications and Services Logs → Microsoft → Windows → LAPS → Operational**. Start with the device whose password you're checking. On a domain controller, this channel describes management of the controller’s own Directory Services Restore Mode account. It doesn't collect rotation events for every workstation joined to the domain. [Microsoft’s Windows LAPS event reference](https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-management-event-log).

Find event **10003**, the start of a policy processing cycle. Read forward in time to **10004** for success or **10005** for failure. The events between those boundaries tell you what Windows did. Check the effective directory and password age against the policy intended for this device, then look for the two writes.

| Expected backup destination | Effective policy | New password saved to directory | Managed local account updated |
| --- | --- | --- | --- |
| Windows Server Active Directory | 10021 | 10018 | 10020 |
| Microsoft Entra ID | 10022 | 10029 | 10020 |

For example, suppose an Entra-joined laptop logs 10022, then 10029 and 10020 within one successful cycle on Monday. On Tuesday it logs 10022 and finishes successfully again with no password update events. Monday is the last rotation those records demonstrate. Tuesday is the last successful policy check. Both timestamps are worth keeping if the service desk might need to explain the difference later.

## When one half of the record is missing

For a support ticket, PowerShell makes it easier to keep the events in order. This read-only example runs on the managed Windows device. It returns the cycle boundaries, configuration and update event IDs for the last 35 days, with the oldest first. Adjust the window to cover the device's configured password age. The record number helps distinguish events that share a timestamp.

```powershell
$filter = @{
    LogName   = 'Microsoft-Windows-LAPS/Operational'
    StartTime = (Get-Date).AddDays(-35)
    Id        = 10003, 10004, 10005, 10018, 10020, 10021, 10022, 10029
}
Get-WinEvent -FilterHashtable $filter -Oldest |
    Select-Object TimeCreated, RecordId, Id
```

The filter deliberately leaves out detailed diagnostic events. If it returns 10005, use its time and record number to reopen the **unfiltered** Operational log in Event Viewer. Read the intervening messages back to 10003 and capture the error that explains which step failed. If PowerShell reports no matching events, check the channel's retention and that you can read it before assigning the device a failure. An access-denied error belongs with whoever manages event collection.

If you see the directory backup event but can't find 10020 in that cycle, read the remaining events before calling the rotation complete. Keep any 10005 error code with the device and cycle time. For example, Microsoft documents 10012 on the Active Directory path when a device encounters a schema issue. Its troubleshooting guidance also lists replication as a possible cause. If one site begins failing while others still rotate, that distinction matters before anyone proposes a domain-wide schema change. [Microsoft’s Windows LAPS troubleshooting guide](https://learn.microsoft.com/en-us/troubleshoot/windows-server/windows-security/windows-laps-troubleshooting-guidance).

An empty search needs a different follow-up. Compare the oldest retained event with the configured password age. If the laptop keeps ten days of logs and rotates every thirty, a healthy change three weeks ago could already have fallen out of view. Record the gap and arrange to collect the next cycle or check retained endpoint events in your logging system. For an offline laptop, record its last check-in and who will verify it when it returns.

## Cross-check the directory without opening the password

For **Entra-backed devices**, Intune's **Local admin password** pane shows *Last password rotation* and *Next password rotation* in UTC. Compare the last rotation with the directory-write event on the same device, converting the endpoint time to UTC first. A laptop in Chicago in December can show 8:15 a.m. locally while Intune shows 14:15 UTC for the same change. Leave the password concealed. Microsoft audits password retrieval, and the timestamps are enough for this comparison. [Microsoft’s Intune LAPS guide](https://learn.microsoft.com/en-us/intune/device-security/laps/deploy-policy).

For **Active Directory**, Microsoft suggests checking the computer object's `msLAPS-PasswordExpirationTime` attribute during deployment. It holds the **scheduled expiration** in UTC. An administrator can bring that date forward to request a reset, and an offline laptop will only act on the request when it next processes policy. Subtracting the configured password age from the expiration date can therefore give the help desk a convincing but wrong “last changed” time. Use the endpoint's 10018 and 10020 for the completed rotation. [AD attribute definition](https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-technical-reference#mslaps-passwordexpirationtime) · [Microsoft’s AD rotation guidance](https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-scenarios-windows-server-active-directory).

## What to hand the next technician

Suppose a laptop has just come back online after three weeks away. Its overnight policy check succeeded, the endpoint log no longer goes back to its last rotation, and Intune still shows the previous directory timestamp. Record each observation with its source. Leave the endpoint rotation unverified and assign someone to collect the next due cycle. Counting it as a failed rotation would send a technician troubleshooting a password write the laptop might never have attempted.

If an approved pilot or recovery procedure calls for an immediate test, coordinate with anyone currently using the managed account before requesting rotation. For an Entra-joined device, Microsoft requires it to be online when the Intune manual rotation is requested. Record when the request was made, then look for 10029 and 10020 in the resulting cycle. The service desk can hand over a device, a time and a verified outcome without anyone copying the administrator password into a ticket. [Intune manual rotation requirements](https://learn.microsoft.com/en-us/intune/device-security/laps/deploy-policy).
