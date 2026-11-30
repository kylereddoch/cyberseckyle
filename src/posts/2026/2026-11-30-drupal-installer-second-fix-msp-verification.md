---
date: 2026-11-30T11:10:00-06:00
title: "Drupal's Second Installer Fix Changes What a Closed Ticket Means"
seoTitle: "Drupal CVE-2026-136716: Verify the Second Installer Fix"
description: "Drupal's second installer advisory requires more than a code update. Verify exposure, database updates, and administrator activity before closing the ticket."
searchIntent: "Help Drupal administrators and MSPs verify remediation and investigate possible compromise after CVE-2026-136716."
slug: drupal-installer-second-fix-msp-verification
featuredImage: /assets/images/drupal-installer-verification.webp
featuredImageAlt: "An illustrated deployment checklist on a dark desk with symbols for code, a database, and access controls."
featuredImageCaption: "Editorial illustration generated with OpenAI for this article."
tags: [cybersecurity, vulnerability-management, incident-response, MSP]
social:
  post_to: [mastodon, x, linkedin]
  tags: [Drupal, Cybersecurity, MSP]
  status:
    mastodon: |-
      A Drupal site can be running the first installer security release and still need another fix. The second advisory also changes what I'd want to see in the ticket: exposure history, database updates, and an investigation where the installer was reachable.

      {url}

      #Drupal #IncidentResponse
    x: |-
      Drupal's second installer fix requires a database update, and patching won't remove an attacker. Here's what to check before closing the ticket.

      {url}

      #Drupal #MSP
    linkedin: |-
      A closed patch ticket can become incomplete when a second advisory changes the picture. Drupal's installer issue is a useful example: the November 18 release did not address every affected installation state, and the follow-up requires a database update as well as a review of possible exposure.

      I walked through the checks I'd want documented for each site, including what changes if the database update has already run.

      {url}

      #Drupal #Cybersecurity #MSP
  posts: {mastodon: {url: https://infosec.exchange/@cyberseckyle/117706767474502095}, x: {url: https://twitter.com/thecyberseckyle/status/2127467434542051624, buffer_id: 6b0dbe119c86623073ec5f92}, linkedin: {url: https://www.linkedin.com/feed/update/urn:li:share:7533233222013620225, buffer_id: 6b0dbe130ed57c27225bc5e0}}
publishedAt: "2026-11-30T18:18:56.121Z"
---

If you closed a Drupal patch ticket after installing the November 18 security release, it is time to open it again. Drupal has since issued a second installer advisory, and a site that looks normal in the administration interface can still have been exposed.

I covered the first issue, [SA-CORE-2026-017](https://www.drupal.org/sa-core-2026-017), in [last week's Security Signal Weekly](/blog/security-signal-weekly-november-21-27-2026/). Under specific conditions, an attacker could use the installer to attempt a reinstall, leading to site takeover or remote code execution. Drupal subsequently received a report that it had been exploited on live sites.

On November 25, Drupal published [SA-CORE-2026-019](https://www.drupal.org/node/3641220), covering CVE-2026-136716. The first fixes left some sites in unusual or incomplete installation states vulnerable to takeover, including working production sites. Drupal says the second issue is also being exploited. The earlier patched version is not enough to close out this follow-up, and a successful update cannot tell you whether someone got in beforehand.

## Block the installer and establish exposure

Start by identifying the sites you actually manage: production and staging, forgotten instances, and each site in a multisite deployment. Establish who owns the hosting, application, and database work. If a provider manages the web server, ask them to confirm the controls and when they were active.

Drupal's [investigation guide](https://www.drupal.org/docs/administering-a-drupal-site/security-in-drupal/checking-whether-your-site-was-compromised-through-the-installer), updated November 30, says to block or remove `core/install.php` first, following its [installer hardening instructions](https://www.drupal.org/docs/administering-a-drupal-site/security-in-drupal/securing-the-installer-installphp). The guide calls for checks on sites where the installer was reachable from the internet at any time since November 18. Validate restrictions through an authorized, non-destructive request; don't try to reinstall the site as a test.

Drupal says sites with the installer secured were not vulnerable to this issue, and sites using the recommended Drupal Steward mitigations were protected against known attack paths. It still recommends updating. A restriction added today reduces current exposure, but it does not establish whether the same restriction was in place last week. Preserve the relevant web, proxy, CDN, application, and hosting logs while they are still available.

## Investigate before the database update when possible

The order matters. Drupal recommends checking for signs of compromise before running the database update because the update changes some installation-state values. Blocking the installer comes first; follow the full vendor guide for the checks and the update. Don't leave an exposed installer open while gathering evidence.

Look for installer requests in retained access logs and review their methods, response codes, and sizes in context. Automated requests alone are common and do not establish a successful attack. Drupal identifies changes to the original administrator, **user 1**, as another strong signal: verify its email address and review unfamiliar sessions or activity. Check for unknown administrator accounts, unexpected site or notification settings, and an installation time that does not fit the deployment history. Compare against a trusted backup from before November 18 where available.

If the database update has already run, the investigation still matters. Drupal says the update sets `install_task` to `done` and may set an empty `install_time` to the update time. A timestamp matching that update is therefore not, by itself, evidence of an attack. Use deployment records and an older backup to interpret those values, and continue the other checks in the guide. A `done` state after the update cannot prove the site was safe before it.

An unfamiliar administrator or unexplained change deserves investigation, not an automatic attribution to this CVE. If evidence suggests compromise, follow the incident-response process, preserve evidence, establish scope, and work with the owner on a trusted rebuild or restore and rotation of affected secrets. Missing logs are a limit on the conclusion, not proof that nothing happened. That distinction also comes up when [a security tool quarantines a file](/blog/endpoint-quarantine-investigation-checklist-msp/): containment changes the immediate risk, but the ticket still needs an account of what happened around it.

## Verify both the code and database update

The November 25 advisory identifies Drupal **10.6.23, 11.3.23, and 11.4.14** as the fixed releases for the branches listed. Check the current advisory for the appropriate supported release; older unsupported branches need a supported upgrade path. The prior releases—10.6.22, 11.3.22, and 11.4.13—do not fix the second issue.

After the investigation steps, update the code and run `update.php` as directed by Drupal. The vendor explains that the code update blocks this attack, while the database update repairs the recorded installation state on affected production sites. Both matter. Coordinate backups, maintenance, and rollback with the application owner, and verify each site in a multisite installation rather than assuming one successful deployment covered every database.

For the closing note, I would record the deployed core version and deployment identifier, the database-update result, the installer restriction and when it was verified, the exposure window, and the investigation's disposition. If a hosting provider supplied part of that evidence, include their confirmation. Assign an owner to gaps such as missing logs or a site that still needs a supported upgrade.

That record gives the next person something more useful than a screenshot of the version: it shows what was fixed, what was checked, and what remains unknown.
