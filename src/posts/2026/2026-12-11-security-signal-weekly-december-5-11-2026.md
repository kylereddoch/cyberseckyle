---
date: 2026-12-11T15:01:35-06:00
title: "Security Signal Weekly: December 5-11, 2026"
description: "The week's biggest cybersecurity stories, filtered for defender impact, patch urgency, active exploitation, and what IT teams should actually do next."
featuredImage: /assets/images/security-signal-weekly.png
featuredImageAlt: "Security Signal Weekly editorial graphic with the series title, signal bars, and cybersecurity alert panels in the CybersecKyle site colors."
tags: [cybersecurity, infosec, security-signal-weekly, vulnerability-management, incident-response, threat-intel, news]
social:
  post_to: [mastodon, x, linkedin]
  tags: [Cybersecurity, InfoSec, ThreatIntel, WeeklySecurity]
  posts: {mastodon: {url: https://infosec.exchange/@cyberseckyle/117769728729230676}, x: {url: https://twitter.com/thecyberseckyle/status/2131496953988927706, buffer_id: 6b1c66d98f298016c6623744}, linkedin: {url: https://www.linkedin.com/feed/update/urn:li:share:7537262739745075200, buffer_id: 6b1c66db493a6639d496f054}}
publishedAt: "2026-12-11T21:10:48.628Z"
---

## Overview

Microsoft made administrators revisit IIS twice in three days: Tuesday's .NET and Windows fixes covered NemesIIS and iis2bleed, then an actively exploited IIS access-control flaw forced an out-of-band Windows update on Thursday. Exchange, Cisco Secure Email Gateway, and Azure API Management added three more exploited paths through systems that process mail or hold application secrets. The priority is smaller than the week's record vulnerability count suggests: find the exposed control planes, apply the exact update or mitigation each one needs, and investigate the period before protection was in place.

The incident reports make the downstream work just as important. Apereo CAS attackers took authentication material that can survive a server update. HashiCorp suspended HCP Terraform after finding unauthorized access while it investigated separate malicious CI activity. TURNTAG changed industrial controller values without exploiting a vulnerability at all. LG Energy Solution's precautionary shutdown then showed how quickly a corporate-network incident can become a production problem.

> **Reality check:** A green patch dashboard is only one piece of this week's response. IIS machine keys, API secrets, SSO signing material, CI credentials, controller values, and production dependencies all need their own verification.

## Top 10 Security Signals

### 1. IIS administrators received two urgent update rounds in three days

**What happened:** Microsoft's December 8 releases addressed CVE-2026-142748, the pre-authentication ASP.NET remote-code-execution flaw known as NemesIIS, and CVE-2026-145705, an HTTP.sys over-read that can expose web.config contents under specific conditions. Exploitation of NemesIIS followed quickly. On December 10, Microsoft issued a separate out-of-band Windows update for CVE-2026-105519, an IIS path-equivalence flaw that can bypass application access restrictions and has also been exploited. The updated [CERT-EU advisory](https://www.cert.europa.eu/publications/security-advisories/2026-024/) distinguishes the three flaws and says internet-facing servers need both the current Windows and .NET Framework updates; [Microsoft's out-of-band guidance](https://www.microsoft.com/en-us/msrc/blog/2026/12/customer-guidance-for-the-out-of-band-iis-security-update-cve-2026-105519) confirms that Thursday's update is a separate requirement.

**Why it matters:** A server patched during Tuesday's maintenance window can still be missing Thursday's Windows update. NemesIIS exploitation has also included web shells and theft of ASP.NET machine keys, so installing the newest packages does not invalidate material already copied from the host.

**Action:**

- Inventory IIS and classic ASP.NET across public servers, vendor applications, management portals, and appliances; install the latest applicable Windows and .NET Framework updates, restart, and verify the resulting builds.
- Investigate internet-reachable hosts for unexpected w3wp.exe child processes, new or changed web files, suspicious IIS requests, and outbound connections before treating the update as closure.
- After patching, rotate exposed machine keys, connection-string passwords, and other web.config secrets in a coordinated way across every node in a web farm; isolate or retire unsupported Server 2012 and 2012 R2 hosts.

### 2. Exchange OWA zero-day still depends on an emergency mitigation

**What happened:** Microsoft disclosed active exploitation of CVE-2026-145693, a cross-site scripting flaw in on-premises Exchange Outlook on the web. A crafted email opened in OWA can run JavaScript in the user's browser context and let the attacker read or send mail as that user. [Microsoft's Exchange guidance](https://techcommunity.microsoft.com/blog/exchange/addressing-the-exchange-server-december-2026-vulnerability-cve-2026-145693/4579588) directs eligible servers to the Exchange Emergency Mitigation Service or the Exchange On-premises Mitigation Tool. The [Cyber Security Agency of Singapore](https://www.csa.gov.sg/alerts-and-advisories/alerts/al-2026-178/) says the mitigation remains necessary pending a permanent security update.

**Why it matters:** December's Exchange security update and the separate OWA mitigation are different controls. An organization can finish Patch Tuesday, see no failed update jobs, and still leave OWA exposed because the emergency mitigation never arrived or was not verified.

**Action:**

- Run the current Exchange Health Checker on every in-scope on-premises Exchange node and confirm the CVE-2026-145693 mitigation is applied; use the latest EOMT when EEMS is unavailable, and isolate or retire unsupported releases.
- Verify that the server can retrieve current EEMS definitions and record the mitigation state per node instead of assuming one successful result covers the organization.
- Review OWA, mailbox, sign-in, inbox-rule, forwarding, and sent-mail activity for affected users, and preserve suspicious messages that may have triggered the browser-side code.

### 3. A crafted email can reach root on Cisco Secure Email Gateway

**What happened:** Cisco reported active exploitation of CVE-2026-131530 in the Anti-Spam engine used by physical and virtual Secure Email Gateway appliances. A crafted SMTP header can inject code and, when chained with other weaknesses, execute commands as root. Cisco rates the combined impact Critical even though the individual CVE scores 6.5. [CERT-EU's advisory](https://cert.europa.eu/publications/security-advisories/2026-026) says every configuration is affected when the Anti-Spam engine is older than 3.13.3-118; Cisco has already updated its cloud service.

**Why it matters:** The vulnerable component processes untrusted email by design, and root access gives an attacker the ability to hide local evidence. A clean appliance scan is useful, but it cannot prove that an attacker with root did not alter or remove the evidence it checks.

**Action:**

- Preserve logs and run Cisco's compromise check on every gateway and cluster member before changing the appliance, then correlate the result with firewall, proxy, DNS, and other external telemetry.
- Update the Anti-Spam engine to 3.13.3-118 or later and confirm the running engine version with antispamstatus; do not substitute an AsyncOS version assumption for that check.
- Contact Cisco TAC for suspicious physical appliances; for a compromised virtual appliance, preserve forensic data, deploy a clean VM, rebuild the configuration, and renew credentials and cryptographic material.

### 4. Azure API Management remediation did not revoke exposed secrets

**What happened:** Microsoft says CVE-2026-139934 allowed an unauthorized attacker to perform administrative operations, including secrets management, against Azure API Management Classic Developer, Basic, Standard, and Premium tiers. Microsoft remediated the platform issue on November 19, but its [security record](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139934) says that action did not invalidate credentials already exposed. The [Singapore government alert](https://www.csa.gov.sg/alerts-and-advisories/alerts/al-2026-178/) confirms active exploitation and excludes the v2 and Consumption tiers from the listed scope.

**Why it matters:** There is no server patch for the customer to deploy. The remaining work sits in Azure Service Health notifications, APIM named values, Key Vault references, backend credentials, and the activity logs of systems those secrets could access.

**Action:**

- Map every APIM instance to its tier and review the November 21 and November 24 Azure Service Health notifications, including tracking ID MZK9-GH0, to determine tenant-specific exposure.
- For exposed Classic instances, rotate credentials stored in APIM and referenced Key Vault secrets, then update dependent applications in a controlled order and confirm the old values no longer work.
- Review APIM administrative activity and the authentication and data-access logs of each backend reached by those secrets for unexpected use during the exposure window.

### 5. HashiCorp suspended HCP Terraform after unauthorized access

**What happened:** HashiCorp detected malicious activity in its CI systems on December 5 and later identified unauthorized access inside HCP Terraform. Its [updated HCSEC-2026-64 bulletin](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-11-2026/78844/1) says a small subset of HCP Terraform customers was affected and notified directly; service remained suspended on December 11 while hardening continued. HashiCorp found no evidence that published releases were compromised and verified its maintained releases and providers. Separately, [Aikido's investigation](https://www.aikido.dev/blog/stolen-hashicorp-release-keys-users-at-risk) documented secret-stealing workflows pushed by two HashiCorp bot accounts into 12 repositories, while HashiCorp says its Signore signing key was not compromised or exfiltrated.

**Why it matters:** This incident crosses two trust boundaries: the pipeline used to build and sign infrastructure software and the hosted service that can hold state, variables, and credentials for customer cloud environments. The current evidence narrows the release risk, but affected HCP customers still have tenant-specific investigation and credential work.

**Action:**

- Check whether HashiCorp sent the organization a direct affected-customer notice and preserve HCP Terraform audit, run, state-access, token, and workspace records as they become available.
- Rotate HCP user, team, and agent tokens plus cloud credentials or secrets stored in affected workspaces when the notice or investigation scope requires it; review downstream cloud logs for their use.
- Keep dependency lock files committed, obtain maintained providers from official channels, verify release signatures, and follow HCSEC-2026-64 for service restoration and any change to HashiCorp's release-integrity findings.

### 6. Apereo CAS attackers stole MFA seeds and signing keys

**What happened:** CrowdStrike described three October intrusions into Apereo CAS single sign-on deployments using a likely unauthenticated expression-injection flaw that Apereo had patched in September. In one insurer, the attacker removed about 9,000 TOTP seeds along with Kerberos keytabs, SAML signing keys, and OAuth and JWT signing material. [CrowdStrike's report](https://www.crowdstrike.com/en-us/blog/crowdstrike-observed-llm-assisted-campaign-against-apereo-cas/) says the operator used LLM-assisted workflows and recommends CAS 7.3.8.3 or later. [Apereo's response](https://www.apereo.org/news/2026/apereo-foundation-response-crowdstrikes-december-7-security-report) notes that the project released its patch four days after the initial September report, before the observed incidents.

**Why it matters:** The stolen material can support token forgery and MFA bypass across services that trust CAS. Updating the SSO server closes the likely entry path but does not revoke a copied seed, keytab, private key, or token-signing key.

**Action:**

- Upgrade CAS to 7.3.8.3 or later, then confirm the deployed artifact rather than only the build configuration; examine CAS Java child processes, outbound traffic, SSH keys, and CrowdStrike's indicators from September 8 onward.
- Inventory and replace TOTP seeds, SAML and OAuth signing keys, Kerberos keytabs, LDAP bind credentials, TLS keys, and other secrets readable by the CAS service when exposure is possible.
- Restrict CAS egress to required destinations, remove unneeded interpreters and tools from the runtime, and validate how each federated service handles key rollover and session invalidation.

### 7. TURNTAG changed industrial controller values without an exploit

**What happened:** Dragos identified TURNTAG as the tenth known ICS malware after connecting it to July attacks against internet-exposed Rockwell Automation controllers. [Its December 9 report](https://www.dragos.com/blog/turntag-ics-malware-struvite) says the STRUVITE group used the tool against more than 300 CompactLogix controllers, while an earlier wave locked operators out of nearly 2,000 MicroLogix controllers at more than 100 U.S. water utilities. TURNTAG used normal industrial protocols to overwrite controller values and needed neither a software exploit nor credentials.

**Why it matters:** Vulnerability scanning cannot find an exposure created by a controller's public reachability and a protocol that accepts unauthenticated writes. An altered controller may keep running until the changed value affects the physical process, leaving operators without an obvious security alarm.

**Action:**

- Inventory Rockwell Automation PLCs by model, firmware, public reachability, cellular or vendor remote-access path, and responsible owner; remove direct internet exposure immediately.
- Compare running logic, network settings, passwords, tags, alarm limits, and operating values with a known-good engineering record, and involve operations staff before restoring changed values.
- Monitor EtherNet/IP and CIP traffic for external sources and write operations, use secured remote access with explicit allowlists, and maintain an offline recovery copy of controller programs and configuration.

### 8. TeamViewer patched a maximum-severity client RCE chain

**What happened:** TeamViewer fixed CVE-2026-125690, a vulnerability chain that can let an attacker execute code over a network on TeamViewer Remote, Tensor, and ONE clients. The [TeamViewer bulletin](https://www.teamviewer.com/en-us/resources/trust-center/security-bulletins/tv-2026-1017/) assigns a 10.0 CVSS score, says there was no indication of exploitation at publication, and withholds technical details while users update. Desktop Full Client, Host, QuickSupport, and Portable builds are fixed in 15.84.7, with separate fixed versions for mobile and legacy clients.

**Why it matters:** Remote-support software is deployed broadly and often runs with privileges intended to help technicians control a device. TeamViewer's temporary server-side restriction blocks first-time partners from connecting to affected versions, but the vendor explicitly says it does not replace the client update.

**Action:**

- Inventory every TeamViewer client type and platform, including portable tools, mobile hosts, customized modules, offline devices, and legacy Windows 7 or 8 systems.
- Deploy the fixed version for each client family, verify the running build after restart where applicable, and treat devices that remain offline as unresolved rather than compliant.
- Review unattended-access assignments, allowlists, account MFA, and recent connection history while technical details remain limited; keep exploitation status recorded as not observed, not impossible.

### 9. WatchGuard fixes require separate firewall and management updates

**What happened:** WatchGuard published a large December advisory set for Fireware OS and WatchGuard System Manager. The [WatchGuard PSIRT index](https://psirt.watchguard.com/) includes pre-authentication VPN memory-corruption flaws and CVE-2026-142511, a 9.9-rated missing-authentication flaw in the Management Server agent interface. The [CVE-2026-142511 advisory](https://psirt.watchguard.com/CVE-2026-142511/) says an unauthenticated attacker who can reach the endpoint can retrieve configuration data and modify server configuration or credential-store entries. WatchGuard reports no known exploitation, and System Manager versions before 2026.5 are affected.

**Why it matters:** Updating Firebox firmware does not update the Windows-based System Manager deployment that centrally manages it. An MSP can therefore finish a firewall rollout while leaving the management server on an exposed build with access to configurations and stored credentials.

**Action:**

- Inventory Fireware OS and WatchGuard System Manager separately, map each Firebox model to its supported fixed branch, and update WSM to 2026.5 or later.
- Restrict the Management Server agent interface and firewall management paths to named administration networks, VPNs, and hosts; remove any public or broadly routed reachability.
- Review WSM configuration changes, credential-store activity, certificate access, administrator logins, and management traffic; replace stored credentials if the interface was reachable from an untrusted network.

### 10. LG battery production stopped worldwide after a corporate-network attack

**What happened:** LG Energy Solution shut down network systems and suspended production at all 15 factories after detecting an external cyberattack on December 6. [Associated Press reporting](https://apnews.com/article/korea-lg-battery-cyberattack-hack-ec86433b2652a0286e93b670fc0fda2b) says 10 plants had resumed after inspections by late December 7 and the others were expected to return in phases. LG had not identified the attack type or confirmed damage or a data breach, so public claims that it was ransomware remain unconfirmed.

**Why it matters:** The company chose a global production interruption to contain uncertainty in corporate systems. That is a business-continuity decision as much as a malware decision: plant restart depended on safety checks, shared services, and confidence that reconnecting would not spread the incident.

**Action:**

- Map which corporate identity, DNS, remote-access, file, scheduling, and engineering services each production site needs, and document which plant functions can continue safely when those services are isolated.
- Test a staged shutdown and restart process with operations, safety, IT, vendors, and leadership, including the evidence and approvals required before a site reconnects.
- Keep the incident classification, entry path, data impact, and attacker identity marked as unknown until LG or investigators publish evidence; use the event to test supplier and customer communication rather than guessing at attribution.

## Closing Notes

Start with the systems under active attack: apply both current IIS update families, verify the Exchange OWA mitigation, inspect Cisco Secure Email Gateway before updating its Anti-Spam engine, and complete the credential work Microsoft assigned to exposed Azure API Management tenants. Those four queues have different completion evidence. A Windows build, an Exchange Health Checker result, an Anti-Spam engine version, and a set of revoked secrets are not interchangeable.

HashiCorp and Apereo CAS need identity and software-supply-chain owners in the room, not only server administrators. TURNTAG belongs with operations staff who can distinguish a legitimate controller value from a dangerous one. TeamViewer and WatchGuard are strong inventory tests for MSPs because the vulnerable client or management component may not be the product name the normal patch report shows. LG's factory shutdown is the reminder at the end of the list: knowing what can be disconnected safely, and what evidence is required to reconnect it, is part of incident response before the incident starts.
