---
date: 2026-12-30T11:33:34-06:00
title: "Your Business Pays for the Domain. Who Controls It?"
seoTitle: "How to Verify Business Domain Ownership and Registrar Access"
description: "Can a second administrator open the registration for the domain your business uses for email? Check the invoice, account permissions, recovery options and renewal notices."
searchIntent: How can a small business verify who holds its domain registration and who can manage it if the usual administrator is unavailable?
slug: business-domain-registrar-access-checklist
featuredImage: /assets/images/business-domain-registrar-access-checklist.webp
featuredImageAlt: Two checked administrator badges connect separately to a domain registration record beside a calendar with the renewal date circled.
featuredImageCaption: Editorial illustration generated with OpenAI for this article.
tags: [cybersecurity, it-operations, identity-security, domain-management]
social:
  post_to: [mastodon, linkedin]
  tags: [Cybersecurity, SmallBusiness]
  status:
    mastodon: |-
      Your Business Pays for the Domain. Who Controls It?

      A reader left a comment on my recent small business cybersecurity article that got me thinking about domain registrations.

      If the person who built your website retired tomorrow, could someone in your office sign in and renew your domain without calling them?

      {url}

      #Cybersecurity #SmallBusiness #SysAdmin
    linkedin: |-
      If I asked you who your business paid to renew its domain name last year, your bookkeeper could probably get me an answer in a few minutes.

      How long would it take you to find out whose name is on the registration, who has access to the account and whose cell phone is getting the verification codes?

      While working on this article, I looked through GoDaddy’s account recovery requirements. If you’re thinking you could pull your articles of incorporation out of the filing cabinet to establish your business’s identity, GoDaddy specifically excludes them.

      I’d much rather have that conversation with the registrar while the account is accessible and company email is still working.

      {url}

      #SmallBusiness #Cybersecurity #BusinessContinuity
  posts: {mastodon: {url: https://infosec.exchange/@cyberseckyle/117876484327263330}, linkedin: {url: https://www.linkedin.com/feed/update/urn:li:share:7544095093293469696, buffer_id: 6b3541fb0ddb17bb3efc025c}, x: {url: https://x.com/thecyberseckyle/status/2138353870208114934}}
publishedAt: "2026-12-30T17:40:09.782Z"
---

After I wrote about [how I’d spend 90 days with a small business and its IT provider](/blog/small-business-cybersecurity-baseline-90-day-plan/), [a reader suggested adding something to the first month](https://mastodon.social/@eisler/117828920382354721). Go through last year’s invoices and look for services somebody registered in their own name. One of the examples was the domain registrar.

If I asked you who you paid to renew your domain name last year, the bookkeeper could probably tell me in a few minutes. How long would it take to find somebody in the office who could pull up the registration without calling the person who built your website?

You could make a pretty good case for calling your IT provider. Didn’t they have to verify that you owned the domain when they moved everybody’s email to Microsoft 365?

## What did Microsoft verify?

Say the developer registered your `.com` through GoDaddy years ago and set it up to use Cloudflare’s nameservers. By the time your IT provider comes along to move the mail, Cloudflare is already answering DNS queries for the domain. To [verify the domain with Microsoft](https://learn.microsoft.com/en-us/microsoft-365/domains/create-dns-records-at-cloudflare?view=o365-worldwide), the technician can take a value Microsoft supplies and put it in a TXT record at Cloudflare. Microsoft looks up the record to see if it’s there.

That tells Microsoft somebody on your end can make changes to DNS. With access to Cloudflare and Microsoft 365, the technician can also change the MX record that tells other mail servers where to deliver your email and set up [SPF, DKIM and DMARC](https://learn.microsoft.com/en-us/defender-office-365/email-authentication-about) to help other companies verify mail coming from yours. They could finish the entire job without ever signing in to GoDaddy.

Now the developer’s retiring in June and you’re moving the website. Who’s going to renew the `.com` in November?

## Whose name is on the registration?

I’d start with the domain to the right of the @ sign in your email address. Match it to the renewal invoice and run it through [ICANN Lookup](https://lookup.icann.org/). If the invoice came from the web developer and the lookup says GoDaddy, the developer may be reselling the registration. Find out whether you go through the reseller or the registrar for support.

The agreement you signed when you had the website built may spell out who was supposed to hold the registration. Have the person who manages the account open that domain and compare the *registrant* on file with what you agreed to. If all you have to go on is the public lookup, [some of that information may be redacted](https://lookup.icann.org/en/faq).

One line on the invoice can complicate that comparison. If it says domain privacy, check the agreement for [the distinction ICANN makes between privacy and proxy services](https://www.icann.org/en/contracted-parties/accredited-registrars/privacy-and-proxy-service-providers). A privacy service substitutes its contact information for yours and you remain the registrant. With a proxy service, the provider is the registrant and licenses the use of the domain to its customer. Was the customer your business or the developer?

If you find a former employee’s name on the registration and nobody can reach them, have the business owner gather the invoices and the agreement and [ask the registrar how to proceed](https://www.icann.org/en/contracted-parties/consensus-policies/registration-data-reminder-policy/faqs-domain-name-registrant-contact-information-and-icanns-registration-data-reminder-policy-rdrp-25-02-2012-en). Leave the account, DNS records and registration alone while you sort that out.

{% articleCallout "Before you change the registrant’s email address", "caution" %}
Suppose you plan to move the `.com` to another registrar and notice the registrant’s email still goes to the developer. I’d ask the current registrar about doing the transfer first.

Under [ICANN’s Transfer Policy](https://www.icann.org/en/contracted-parties/accredited-registrars/resources/domain-name-transfers/policy), changing that address locks the domain against a transfer to another registrar for 60 days. Your registrar can offer to let you opt out, but the registrant has to take that option **before requesting the change**. For a country-code domain, check the rules with [the operator for that extension](https://www.iana.org/domains/root/db).
{% endarticleCallout %}

## Can the office manager get in?

If the office manager is supposed to handle renewals when the owner’s away, have them pull up that same `.com` in a fresh browser session. Otherwise you may spend ten minutes looking through the account before somebody notices the owner’s been signed in since last Thursday. The office manager should be able to use their own login and complete multifactor authentication without having to call the owner for a code.

Look at the permissions on that particular domain. [GoDaddy lets you limit a delegate’s access by folder](https://www.godaddy.com/help/grant-delegate-access-to-domains-32180). A delegate with Management Access can turn on auto-renew. Updating the contact information falls under Transfer Access, which also lets the delegate delete the domain. I’d think twice about giving somebody all of that to correct a phone number.

Compare the due date on last year’s invoice with the expiration date on the renewal notice. Say the developer billed you on November 1 and gave you 30 days to pay for a domain due to expire November 15. Did the developer go ahead and renew it or wait on your check? The bookkeeper could have paid that bill two weeks early and still missed the renewal.

If the business pays the registrar directly, check whether auto-renew is on and which card the registrar will try to charge. Have whoever gets the [renewal reminders](https://www.icann.org/resources/pages/domain-name-renewal-expiration-faqs-2018-12-07-en) pull up the last one for this domain. If the developer forwarded it, find out where the next one will go after the developer retires.

## Where’s GoDaddy going to send the code?

Suppose the email address on your GoDaddy account is `admin@example.com` and the domain you’re trying to renew is `example.com`. Five days after expiration, [GoDaddy’s standard timeline](https://www.godaddy.com/help/standard-domain-expiration-timeline-609) calls for parking the domain. At that point you can still renew it, but email has quit working. If GoDaddy asks for a code it just sent to `admin@example.com`, how are you going to get it?

GoDaddy has [separate instructions for two problems](https://www.godaddy.com/help/regain-access-to-my-domain-or-my-godaddy-account-4043) you could run into here. **Account Access** covers losing access to the primary email address on your account. **Domain Access** is for the registrant who can’t get into the account that holds the domain. If the developer keeps a dozen customers’ domains in one account and your business is the registrant on yours, I’d start with Domain Access. I wouldn’t expect the developer to hand over the login to all twelve.

If it’s your account and you can’t get the email, take a look at the last couple of lines in [GoDaddy’s account recovery instructions](https://www.godaddy.com/help/regain-access-to-my-account-when-i-do-not-have-access-to-the-original-account-email-address-43013). To submit a recovery request you’ll need a color copy of a government-issued photo ID. If there’s a company listed on the account, GoDaddy also wants documentation for that company. You can leave the articles of incorporation in the filing cabinet. GoDaddy specifically rules those out along with documents printed off a website.

I’d ask the registrar which business document it *will* accept while the owner can still sign in. If the provider doesn’t offer separate logins, find out who else it’ll deal with when the owner’s unavailable. You can get those answers without resetting a password or passing one around the office.

## What I’d keep with the renewal invoice

Put the results in the business’s secure records where the people covering for the owner can get to them if email is down. Leave passwords, codes and copies of anyone’s ID out of the checklist.

| Check | What to record |
| --- | --- |
| Registration | Exact domain, registrar, reseller if any, support contact and invoice reference. |
| Registrant | Who holds the registration, which agreement you checked and anything that doesn’t match. |
| Access | Who signed in, when they checked this domain and what each person can do. |
| Recovery | Who can ask for help, what proof the provider accepts and how to reach support without company email. |
| Renewal | Expiration and billing dates, auto-renew setting, who checks the payment method and who received the last notice. |
| Open question | What’s still unconfirmed, who’s following up and when you’ll check again. |

I’d want the November renewal settled before the developer retires in June. Have the person taking over sign in, pull up the registration and show the bookkeeper who’s going to bill the business. If they get as far as a code sent to the developer’s cell phone, you’ve still got the developer handy to straighten that out.

I’d have the bookkeeper hang on to the rest of those invoices, too. The reader who suggested checking the domain registrar also mentioned the firewall portal and the payroll administrator’s login.

[Discuss this article on X]({{ social.posts.x.url }})
