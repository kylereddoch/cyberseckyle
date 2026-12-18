---
date: 2026-12-18T15:05:31-06:00
title: "Security Signal Weekly: December 12-18, 2026"
description: "The week's biggest cybersecurity stories, filtered for defender impact, patch urgency, active exploitation, and what IT teams should actually do next."
featuredImage: /assets/images/security-signal-weekly.png
featuredImageAlt: "Security Signal Weekly editorial graphic with the series title, signal bars, and cybersecurity alert panels in the CybersecKyle site colors."
tags: [cybersecurity, infosec, security-signal-weekly, vulnerability-management, incident-response, threat-intel, news]
social:
  post_to: [mastodon, x, linkedin]
  tags: [Cybersecurity, InfoSec, ThreatIntel, WeeklySecurity]
  posts: {mastodon: {url: https://infosec.exchange/@cyberseckyle/117809371935545873}, x: {url: https://twitter.com/thecyberseckyle/status/2134034119818408133, buffer_id: 6b25a1c4a59049041a60679e}, linkedin: {url: https://www.linkedin.com/feed/update/urn:li:share:7539799905385504768, buffer_id: 6b25a1c754df89886e62bba9}}
publishedAt: "2026-12-18T21:12:35.951Z"
---

## Overview

This week's urgent list is dominated by systems that concentrate authority: email and web security appliances, remote-access gateways, collaboration servers, SAP authentication, vCenter, a document portal, and a hosting backup plugin. Barracuda, FortiWeb, Mitel, SAP, VMware, ONLYOFFICE, and Acronis all moved from advisory work to exploitation or observed attack activity. SonicWall has seen suspected attempts against another SMA 1000 management flaw, but has not confirmed a customer compromise. That distinction matters even when the operational response is still urgent.

The two incident reports show how attackers reach those control planes. Redis traced malicious GitHub Actions workflows back to compromised tokens and found that some customer backups were downloaded. 1Password's completed investigation starts with a fake job interview on a developer's personal computer and ends with malicious code reaching a production service. In both cases, the useful controls sit across endpoint management, repository permissions, release approval, short-lived credentials, signing, and customer notification.

> **Reality check:** Several fixes below stop the original entry path without removing a rogue administrator, persistent file, copied signing key, stolen API credential, or malicious release. Record the version change and the evidence that the system is still trustworthy.

## Top 10 Security Signals

### 1. Barracuda ESG attackers reached root and removed log entries

**What happened:** Barracuda says attackers exploited CVE-2026-151754, an unauthenticated command-injection flaw in the Email Security Gateway web interface. Crafted data placed in the appliance's own logs could be passed to a vulnerable component and executed as commands. In the limited activity Barracuda investigated, attackers obtained root, installed persistent files, and removed log entries. The [Barracuda advisory](https://trust.barracuda.com/security/cve-2026-151754) says patch BNSF-40690 covers supported 9.2.x through 9.4.x firmware, while 9.1.x and earlier must move to 9.4.0.033. [CISA added the flaw to its Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-151754) on December 17.

**Why it matters:** An email gateway processes untrusted content by design and often connects to directory, mail, and management systems. Root access plus deleted local logs means a clean-looking appliance cannot establish that exploitation failed, and applying the patch does not remove persistence or configuration changes already made.

**Action:**

- Restrict the ESG web interface to trusted administration networks, verify the running firmware, and confirm BNSF-40690 is applied rather than assuming automatic patching completed.
- Preserve appliance and external network telemetry before making changes; look for unexpected files, scheduled tasks, configuration changes, and unexplained gaps in local logs.
- Contact Barracuda Support for any appliance with compromise indicators and review connected directory, mail, certificate, and management credentials for rotation based on the exposure found.

### 2. FortiWeb exploitation planted administrator accounts that survive the update

**What happened:** CVE-2026-142383 is a path-confusion flaw in the FortiWeb management GUI that can let an unauthenticated attacker send requests as an administrator. [CISA's exploited-vulnerability entry](https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-142383) requires both remediation and forensic triage. Researchers observed attackers creating administrator accounts, downloading configuration backups, and using recovered credentials against internal applications; the [Bangladesh e-GOV CIRT advisory](https://dev.cirt.gov.bd/advisories/critical-auth-bypass-fortinet-fortiweb) summarizes that observed chain and the fixed releases. FortiWeb 8.0.6, 7.6.10, 7.4.14, and 7.2.13 correct the affected branches.

**Why it matters:** The WAF sits in front of the applications it is meant to protect and may store backend credentials and TLS private keys. Updating closes the authentication bypass, but a planted administrator remains valid and copied secrets remain usable until they are revoked.

**Action:**

- Remove public reachability from the FortiWeb GUI, API, and SSH paths, then update every appliance to the fixed release for its branch and verify the running build.
- Compare administrator accounts, API users, policy changes, configuration exports, and management logins with a known-good record; remove accounts that do not have a confirmed owner.
- If the management interface was exposed or suspicious activity is present, rotate stored service credentials and TLS keys and review authentication logs on the internal applications the appliance could reach.

### 3. Mitel confirms eight MiCollab and MiVoice flaws are under attack

**What happened:** Mitel's December 17 update to [MISA-2026-0015](https://www.mitel.com/support/security-advisories/mitel-product-security-advisory-misa-2026-0015) confirms active exploitation of eight vulnerabilities affecting MiCollab and the MiCollab Client Service component in MiVoice Business Solution Virtual Instance. The set includes command injection, hard-coded credentials, file upload, and other paths that can lead to unauthorized access or code execution. Mitel has released security updates and an additional hardening script that restricts selected interfaces from untrusted networks, while warning that the hardening can affect service.

**Why it matters:** Collaboration and voice systems are easy to overlook in ordinary server patch reports, yet they can expose conferencing, directory, messaging, and administrative functions. The number of exploited paths also makes a single CVE check a poor completion test.

**Action:**

- Inventory MiCollab and MiVB SVI deployments, including systems managed by a telecom partner, and apply every solution listed in the current Mitel advisory.
- Evaluate and deploy Mitel's hardening measures with the voice team, testing the documented service impact instead of leaving the interfaces reachable by default.
- Review web, conferencing, administrator, file-upload, and operating-system activity across the exposure window; isolate systems with unexplained accounts, files, processes, or outbound connections.

### 4. SAP NetWeaver SAML bypass is impersonating privileged users

**What happened:** Attackers are exploiting CVE-2026-120017 in the SAML 2.0 Service Provider used by SAP NetWeaver AS ABAP and ABAP Platform. The flaw fails to verify the cryptographic signature on some SAML responses, allowing an unauthenticated attacker to impersonate users, including privileged built-in accounts, when SAML single sign-on is configured with a trusted identity provider. [CISA added the flaw to its exploited catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-120017) on December 16, while the [California Cybersecurity Integration Center advisory](https://www.caloes.ca.gov/wp-content/uploads/CSIC_Cyber_Advisory_Authentication-Bypass-Vulnerability-in-SAP-NetWeaver-AS-ABAP-and-ABAP-Platform.pdf) points administrators to SAP Security Note 3849308.

**Why it matters:** SAP systems often hold finance, payroll, procurement, and supply-chain data. An attacker who arrives as a privileged account can change business records and reach connected SAP systems without first stealing that user's password or completing the normal identity-provider flow.

**Action:**

- Identify ABAP systems with SAML 2.0 enabled, apply SAP Security Note 3849308 and the applicable November security update, and confirm the corrected component level on every instance.
- Review SAP Security Audit Log, web dispatcher or ICM logs, SAML activity, privileged logons, new users, and role changes for sessions that do not match identity-provider records.
- Restrict network access to SAP authentication endpoints and invalidate suspicious sessions or credentials found during the review; involve business owners before reversing questionable transactions.

### 5. vCenter authentication bypass turns the virtualization control plane into the target

**What happened:** CISA says CVE-2026-123903 is being exploited against VMware vCenter Server. The critical flaw sits in VMware Directory Service and can let an unauthenticated attacker with network access bypass authentication and gain unauthorized vCenter access. [Broadcom's VMSA-2026-0011](https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/39626) lists no workaround and provides fixes in vCenter 9.1.2, 9.0.2.0300, and 8.0 U3m, plus the corresponding product releases. [CISA added it to KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-123903) on December 15.

**Why it matters:** vCenter can administer clusters, hosts, virtual machines, templates, and credentials. A bypass at that layer can turn one reachable management service into control over a large part of the server environment, including systems used for monitoring and recovery.

**Action:**

- Map every vCenter and embedded vCenter deployment to the Broadcom response matrix, install the fixed release, and use Broadcom Support for version 7.0 or other extended-support cases.
- Limit vCenter and VMware Directory Service reachability to named management networks and hosts; do not expose them directly to user or internet-facing networks.
- Review SSO administrator accounts, directory operations, appliance shell activity, file access, and changes to hosts or virtual machines for the period before the update was verified.

### 6. ONLYOFFICE Workspace flaw gives unauthenticated attackers command execution

**What happened:** CVE-2026-142119 affects ONLYOFFICE Workspace 12.8 and earlier on Linux systems running Mono. The authentication page did not validate ViewState integrity, allowing unauthenticated commands to run with the ONLYOFFICE service account's privileges. [CISA added the flaw to its exploited catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=CVE-2026-142119) on December 15. [ONLYOFFICE Workspace 12.9.0](https://www.onlyoffice.com/blog/2026/11/onlyoffice-workspace-12-9) enables ViewState MAC validation on Mono, generates a unique key for each installation, and requires users to sign in again after the update.

**Why it matters:** A self-hosted document portal can hold files, directory connections, database credentials, and integrations that are valuable beyond the portal itself. The vulnerable page needs no account, and the service account may provide a path to secrets or further privilege inside a container or server.

**Action:**

- Find every self-hosted Workspace or Community Server instance on Linux or Docker, upgrade affected systems to 12.9.0 or later, and verify the deployed version and ViewState protection.
- Check the Node.js requirement and back up the portal before upgrading; prepare the help desk for the required sign-in reset after the per-installation key changes.
- Review web requests to authentication pages, service-account child processes, new files, scheduled jobs, outbound connections, and the credentials readable by the ONLYOFFICE service during the exposure window.

### 7. SonicWall sees suspected attacks against a new SMA 1000 management bypass

**What happened:** SonicWall disclosed CVE-2026-152654, a 9.8-rated authentication bypass in the management-console REST API of SMA 1000 Series appliances running affected 12.4.x firmware. A remote unauthenticated attacker who can reach the interface can read or change security-relevant configuration and may take control of the operating system when SSH is reachable. The [SonicWall advisory](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0024) says it has seen suspected exploitation attempts, but customer compromise remains unconfirmed. SonicWall says the issue does not affect the named models on 12.5.x firmware.

**Why it matters:** The management plane controls remote access at the network edge. Even without a confirmed victim, an exposed interface plus suspected exploitation attempts is enough reason to shorten the update window and preserve evidence before making the device harder to examine.

**Action:**

- Identify SMA 6210, 7210, and 8200v appliances on 12.4.x, move them to the fixed release SonicWall lists, and verify the running platform hotfix after restart.
- Restrict management and SSH access to dedicated administration paths and follow SonicWall's network-configuration hardening guidance.
- Review configuration exports, administrator activity, SSH access, authentication changes, and external network telemetry while recording exploitation as suspected, not confirmed.

### 8. Acronis confirms two more cPanel backup plugin flaws are being exploited

**What happened:** Acronis says attackers used CVE-2026-152070 and CVE-2026-152079 in limited, targeted attacks against its Backup plugin for cPanel and WHM. Both flaws let a low-privileged local user escalate access on the Linux hosting server. The [Acronis security update](https://security-advisory.acronis.com/UPD-2612-a721-d5bc) fixes the 1.9.3 branch in build 1.9.3.1039 and tells 1.9.4 users to downgrade to that fixed build until a 1.9.4 correction is ready. These are additional flaws beyond the plugin issue [covered here last week](/blog/acronis-backup-hosting-plugin-cve-2026-87887/).

**Why it matters:** The attacker needs an initial low-privileged foothold, but shared hosting servers are designed to contain many such accounts beside customer websites, databases, mailboxes, and backup operations. A plugin that bridges the hosting panel and backup platform creates useful paths for privilege escalation and credential theft.

**Action:**

- Update 1.9.3 installations to build 1.9.3.1039; follow Acronis's documented temporary downgrade path for 1.9.4 and watch the advisory for the fixed 1.9.4 build.
- Check for unexpected protection-plan changes, unknown pre- or post-backup commands, plugin files, privileged processes, and activity from hosting accounts that should not administer backups.
- Replace the local API client credentials using Acronis's procedure when compromise is suspected, then verify that the retired client can no longer authenticate.

### 9. Redis incident reached build systems and a small set of customer backups

**What happened:** Redis says an attacker compromised a service used to manage software test results, obtained stored credentials, and used stolen GitHub tokens to add malicious workflows to public and internal repositories. The workflows ran unauthorized code and exposed additional credentials. In its [December 16 incident report](https://redis.io/blog/security-incident-redis-development-systems-122026/), Redis also confirms that the attacker retrieved 8.4 MB of backup data from 26 entry-level databases purchased through third-party services. Redis found no confirmed package or container-image tampering in the records reviewed so far, replaced its package-signing key, and re-signed APT metadata and RPM packages while the release review continued.

**Why it matters:** The incident crossed development, CI, release, and customer-data boundaries. The absence of confirmed package tampering narrows the current finding, but it does not make old repository credentials or package-signing configuration safe to keep using.

**Action:**

- If packages.redis.io is in use, replace the old repository key with Redis's new APT or RPM key before the next update and keep signature verification enabled.
- Check whether Redis sent an affected-database notice; notified owners should follow the tenant-specific guidance and review what data and credentials were present in the exposed backup.
- Record the source and digest of Redis packages, images, Helm charts, and Terraform providers deployed during the incident window, and follow the Redis report until its release review is complete.

### 10. A fake job interview became a 1Password production release

**What happened:** 1Password's completed investigation says a developer ran a malicious coding challenge from a fraudulent recruiter on a personal computer. The attacker used an SSH connection from that computer to reach a corporate Linux device, stole a GitHub token, pushed malicious code, and tagged it for release. The resulting production service downloaded account records for a subset of U.S. users before 1Password rolled it back 24 minutes later. The [1Password root-cause report](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026) says vault contents and the keys protecting them were not accessed; affected data included names, email addresses, account metadata, SRP verifiers, and some invitation or recovery tokens.

**Why it matters:** The breach did not require defeating 1Password's vault encryption. It used a personal device, an allowed remote path, an incompletely managed corporate endpoint, a reusable repository token, and a release process that accepted an unreviewed tag. Each control looked separate until the attacker chained them.

**Action:**

- Customers should treat unexpected 1Password invitations, recovery messages, recruiter contact, and requests for an Account Password or Secret Key as phishing; affected users should keep the direct notice for incident records.
- Development teams should block inbound remote access to corporate devices, require the full security stack for every endpoint that reaches source control, and separate personal-device testing from corporate access.
- Require reviewed pull requests before release tags can deploy, issue publishing credentials only to approved jobs, and alert on workflow, environment, secret, and release-rule changes.

## Closing Notes

Start with Barracuda ESG and exposed FortiWeb because confirmed exploitation reached root or administrator control and can leave persistence that the update does not remove. Mitel, SAP, vCenter, and ONLYOFFICE also need patch-and-investigate work, not a version-only closure. SonicWall belongs in the same short operational queue, with its current status kept precise: suspected exploitation attempts, no confirmed affected customer systems.

Hosting providers should treat the new Acronis flaws as a continuation of the cPanel plugin problem rather than a duplicate advisory. Redis and 1Password need a different group in the room. Their reports are about how test services, developer endpoints, GitHub tokens, CI jobs, release tags, package keys, and production access connect. The practical question is not whether each control exists. It is whether one stolen token or one partially managed device can cross enough of them to ship code or expose customer data.
