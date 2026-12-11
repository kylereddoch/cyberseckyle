---
date: 2026-12-11T09:14:16-06:00
title: "Introducing BudgetDenied: Free Tools for Hands-On IT"
seoTitle: "BudgetDenied: Free Browser Tools for IT Techs and MSPs"
description: "BudgetDenied is my growing toolbox for IT techs, MSPs, and internal IT teams: 25 free browser tools available now, with more in the works."
searchIntent: "Learn what BudgetDenied does, who its free IT tools are for, how local browser processing works, and which tools to try first."
slug: introducing-budget-denied
featuredImage: /assets/images/budget-denied-hero.png
featuredImageAlt: "BudgetDenied's yellow ticket logo and Underfunded. Well equipped. headline on a charcoal background, with $0. No account. No uploads. beneath."
featuredImageCaption: 'Official BudgetDenied launch artwork from my <a href="https://budgetdenied.relaybyte.dev/">RelayByte project</a>, using its current ticket logo and yellow-and-charcoal branding.'
tags: [projects, IT, MSP, cybersecurity, RelayByte]
publishedAt: "Fri Dec 11 2026 16:01:26 GMT+0000 (Coordinated Universal Time)"
social:
  post_to: [mastodon, x]
  tags: [IT, MSP, Cybersecurity]
  status:
    mastodon: |-
      I built BudgetDenied for IT techs, small MSPs and internal IT teams: 25 free browser tools available now, with more being planned as I type this.

      Compare data, plan maintenance, inspect links and untangle email headers. No account or paid unlock. Tool inputs stay in your browser.

      Check out the toolbox:
      {url}

      #IT #MSP
    x: |-
      I built BudgetDenied for you, IT techs and MSPs: inventory diffs, maintenance notices, suspicious links and more.

      25 free browser tools now. More in the works.
      No account. Tool inputs stay local.

      Check out the toolbox:
      {url}
  posts: {mastodon: {url: https://infosec.exchange/@cyberseckyle/117768533813804795}, x: {url: https://twitter.com/thecyberseckyle/status/2131420479810404726, buffer_id: 6b1c1fa0493a6639d480d73f}}
---

An inventory export needs comparing with last month's version. A maintenance notice needs a clear start time, an end time, and a calendar invite. Someone sends a suspicious link, and the first job is to understand what it actually points to.

Those are ordinary IT tasks. They still need doing when the team is small, the queue is busy, and there is no budget for another tool.

I built **[BudgetDenied](https://budgetdenied.relaybyte.dev/)** for that work. It is my new web app under [RelayByte](https://relaybyte.dev/), a growing toolbox for IT technicians, small MSPs, and internal IT teams. There are **25 free browser tools available now, with more in the works**. You open the tool you need, work with your text or file, and review the result. There is no account to create, software to install, or paid feature to unlock.

The line on the homepage says it best: **Underfunded. Well equipped.**

## A toolbox for the jobs between the bigger jobs

My focus with BudgetDenied is the practical work around a ticket, a change, or an investigation. A team might already have an RMM, a ticketing system, and a security stack. There is still room for a straightforward way to compare two lists, inspect a timestamp, or turn a maintenance window into something another person can understand.

I wanted those utilities in one place, with a consistent interface and a clear explanation of what each result means. The directory is searchable, tools can be marked as favorites, and there are light and dark themes. You can go straight to a tool's own URL when you already know which one you need.

BudgetDenied is particularly useful for the technician covering several roles, the MSP team moving between client tasks, and the internal IT team handling its own support and maintenance. Anyone with the same practical jobs can use it. You do not need a business email address or a company account.

## What is available now

The [live toolbox](https://budgetdenied.relaybyte.dev/#tools) includes inventory comparison, maintenance planning, data and text utilities, scheduling helpers, and security and email inspection tools. Here are the ones I would start with:

| Your task | A useful starting point |
| --- | --- |
| Inventory changes | [Inventory Diff](https://budgetdenied.relaybyte.dev/tools/inventory-diff/) compares two asset exports for new, missing, and changed records. Export the differences for review. |
| Planned maintenance | [Maintenance Window Builder](https://budgetdenied.relaybyte.dev/tools/maintenance-window/) creates a notice to copy and an `.ics` calendar file to download. |
| Suspicious links | [URL Breakdown](https://budgetdenied.relaybyte.dev/tools/url-breakdown/) separates the hostname, path, query, and other URL parts without visiting the link. |
| Email evidence | [Email Header Reader](https://budgetdenied.relaybyte.dev/tools/email-header-reader/) organizes message headers, claimed delivery hops, and reported authentication results. |
| Data preparation | [List Comparison](https://budgetdenied.relaybyte.dev/tools/list-comparison/) finds list differences. [JSON ↔ CSV](https://budgetdenied.relaybyte.dev/tools/json-csv/) converts exports for review and reuse. |

There are also password and passphrase generators, SHA-256 file hashing, EXIF inspection and removal, timestamp conversion, and other focused utilities. The [SPF / DMARC Explainer](https://budgetdenied.relaybyte.dev/tools/spf-dmarc-explainer/) explains a pasted record, while the [IOC List Cleaner](https://budgetdenied.relaybyte.dev/tools/ioc-list-cleaner/) normalizes, deduplicates, and optionally defangs indicators for sharing.

This is a starting collection, and I am continuing to build it out. The catalog shows upcoming additions labeled **Soon**, separately from the tools you can use today. Your suggestions will help shape what comes next.

## A practical example: where does this link really go?

Consider this synthetic, defanged URL:

```text
hxxps://accounts.example[.]com@review.example[.]net:8443/SignIn?user=demo
```

The beginning can draw your eye to `accounts.example.com`. In [URL Breakdown](https://budgetdenied.relaybyte.dev/tools/url-breakdown/), the hostname is shown separately as **`review.example.net`**. The text before the `@` is in the username portion, and the explicit port is `8443`. The tool parses the supplied text without opening the destination.

<figure>
  <img src="/assets/images/budget-denied-url-breakdown.png" alt="BudgetDenied URL Breakdown results for the synthetic example, identifying review.example.net as the hostname and flagging the username before the at sign." loading="lazy" width="873" height="625">
  <figcaption>URL Breakdown on the live BudgetDenied site, using only the synthetic example above. Screenshot by Kyle Reddoch. No client data or real suspicious destination is shown.</figcaption>
</figure>

That gives a technician a more useful starting point for explaining the link in a ticket or deciding what to investigate next.

{% articleCallout "Inspection has limits", "note" %}
URL Breakdown does not visit the destination or check its reputation. Email Header Reader displays claims in the supplied headers without verifying them, and decoding a token does not establish that its signature is valid. These are inspection aids; the result still needs your judgment and any further verification the task requires.
{% endarticleCallout %}

## Tool inputs stay in your browser

This is one of the central design choices. Files you choose and text you enter are processed on your device. BudgetDenied does not upload tool inputs or results to a processing server or an AI service. Tool contents stay in memory while the page is open, and the app does not save them in browser storage or a database. The [tool-data section of the privacy policy](https://budgetdenied.relaybyte.dev/privacy/#tool-data) explains the details.

Copying a result puts it on your clipboard. Downloading an export saves a file where you choose. Those copies remain under your control, and your original files are not modified. An already loaded tool can work offline, but loading another tool or refreshing the page still requires access to the site.

The website itself still needs hosting. It also uses Tinylytics for public page visits and selected navigation clicks, and has a separate, optional email signup. Those functions do not receive tool contents. I explain the distinction in the [privacy policy](https://budgetdenied.relaybyte.dev/privacy/#analytics) because “processed locally” should be a specific description of how the tools work.

For work or customer information, your organization's data-handling rules still apply. Start with synthetic data so you can understand the tool's settings and output before using it in your workflow.

## Free tools, with a way to support the work

All of the working tools are free. There is no subscription requirement or checkout step to get a result.

The site includes clearly labeled [direct sponsor spaces](https://budgetdenied.relaybyte.dev/#sponsors) and an optional [Buy me a coffee link](https://ko-fi.com/kylereddoch). Sponsor placements do not give sponsors access to files, pasted text, or results. There is no advertising network inside the tools.

If you want news about additions, the homepage has an optional tool-updates signup. You can also use **Request a tool** to tell me about a repetitive job that would make a useful addition. A small, specific task is exactly the kind of suggestion I want to hear.

## Try it on your next small IT task

Start with [the toolbox](https://budgetdenied.relaybyte.dev/), pick one job, and try it with a sample you understand. Compare two lists, build a maintenance notice, or inspect the example link above. Check the result, copy or export what you need, and see whether it earns a place in your bookmarks.

I have also added a [BudgetDenied app page](/apps/budget-denied/) here with a shorter overview and the main links.

BudgetDenied is built for the tech holding it all together. I am glad to have it out in the world, and I want to keep shaping it around work that makes an IT person's day a little easier.
