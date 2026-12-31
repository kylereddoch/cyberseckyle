---
date: 2026-12-31T10:11:38-06:00
title: I Redid CybersecKyle’s Open Graph Images and Lost the Hoodie
ogHighlight: Lost the Hoodie
seoTitle: How I Redesigned CybersecKyle’s Open Graph Images in Eleventy
description: "I started out wanting to change the way my blog posts look when I share a link. By the time I got through, I’d put my face on your browser tab."
searchIntent: "Show how to generate Open Graph title images in Eleventy, choose a design by post type, and highlight a phrase from the title."
slug: putting-my-face-on-cyberseckyle-link-previews
featuredImage: /assets/images/ck-dec26-after-hours.jpeg
featuredImageAlt: "Kyle Reddoch and CybersecKyle beside my photo in a ball cap, with a pixel art sunset and telephone poles along the bottom."
featuredImageCaption: "My new After Hours homepage preview, made with the skyline from my site and the same picture I use on X."
tags: [personal, blogging, site-tweaks, eleventy, indieweb]
social:
  post_to: [mastodon, x]
  tags: [Eleventy, IndieWeb, Blogging]
  status:
    mastodon: |-
      {title}

      For a long time, my weekly notes and my cybersecurity posts looked pretty much the same when I shared them here.

      Now Eleventy picks one of three designs based on what I’m writing about. I put the old and new previews side by side and showed how I pick which words to highlight in the title.

      {url}

      #Eleventy #IndieWeb
    x: |-
      {title}

      Eleventy now picks one of three link preview designs based on what I’m writing about. I choose which words to highlight in the title.

      {url}
  posts: {mastodon: {url: https://infosec.exchange/@cyberseckyle/117881834450499049}, x: {url: https://twitter.com/thecyberseckyle/status/2138671721821433974, buffer_id: 6b3680df5ba8f613238c203f}}
publishedAt: "2026-12-31T16:20:46.181Z"
---

There are nine words in the title of [yesterday’s post about domain names](/blog/business-domain-registrar-access-checklist/). The three I wanted to keep together were **Who Controls It?**

Take a look at where the line broke on the original preview.

<div class="grid gap-4 md:grid-cols-2">
  <figure>
    <img src="/assets/images/ck-dec26-domain-before.jpeg" alt="Old purple title image. The second line ends with Who and the last line reads Controls It?" width="1200" height="630" eleventy:widths="480,768,1200" sizes="(min-width: 768px) 420px, 92vw" loading="lazy" />
    <figcaption>Before. This is how all my post titles used to look.</figcaption>
  </figure>
  <figure>
    <img src="/assets/images/ck-dec26-domain-after.jpeg" alt="New After Hours title image with Who Controls It? together in lavender beside the domain registration illustration." width="1200" height="630" eleventy:widths="480,768,1200" sizes="(min-width: 768px) 420px, 92vw" loading="lazy" />
    <figcaption>After. I used the illustration I generated with OpenAI for the original post.</figcaption>
  </figure>
</div>

When I [redesigned the site a couple of weeks ago](/blog/why-cyberseckyle-has-three-themes/), I got down to worrying about whether the corners on the tags were square enough for Classic Mac. I gave y’all three ways to look at my blog and left the same old purple picture on every link I shared.

If you’ve ever wondered where Mastodon gets the picture to go with a link to my blog, look at the HTML for this page and search for [`og:image`](https://ogp.me/). You’ll find the address of a 1200 × 630 JPEG that Eleventy makes for me every time I build the site. That’s the Open Graph image.

## How do I tell it which words to color?

Looking at that second picture, you might think all I’d have to do is tell Eleventy to make the last line purple. That works fine until you get to [my post about Skydive on Windows](/blog/openai-skydive-windows-work-pc/).

{% image "/assets/images/ck-dec26-skydive.jpeg", "After Hours preview with I’d Keep It Off the Work PC. in lavender, starting partway across the second line and continuing on the third.", "I’d have highlighted “It Off the Work PC.”" %}

I wanted “I’d Keep” to go with the rest of my answer, regardless of which line it wound up on. So I added one line to the front matter at the top of my Markdown file.

```yaml
title: OpenAI’s Skydive is on Windows. I’d Keep It Off the Work PC.
ogHighlight: I’d Keep It Off the Work PC.
```

I copy the words I want to highlight right out of the title, punctuation and all. I can change the font or move the picture around later without having to go back and edit the post.

My old template figured the **i** in Windows took up about as much room as the **W**. The [new one measures the words](https://github.com/kylereddoch/cyberseckyle/blob/44f26e284ae6cc69549535838c1e45f6b6f54507/src/_config/og/typography.js) in the font I’m using. I’ll let it shrink the type up to 10% to get that last phrase on a line by itself. Any more than that and I’d just as soon let it wrap like it did on the Skydive post.

Adding `ogHighlight` is easy enough when I’m writing a post. How many of the ones I’ve written in the last five years was I going to have to go back and edit?

Well, I didn’t even have to edit the one about domain names. If I leave `ogHighlight` off and the title ends with a sentence followed by a question, Eleventy picks up the question. It also knows to look for the dates after *Security Signal Weekly* and the week number in parentheses at the end of my weekly notes.

{% image "/assets/images/ck-dec26-weeknotes.jpeg", "Journal preview for A Weight Loss Update, Doomsday, and Exam Prep with (Weeks 51 & 52, 2026) in rust-colored italics.", "Or two week numbers, depending on how far behind I am. LOL." %}

The rest of the titles stay one color. If I ever get tired of seeing the week numbers in italics, `ogHighlight: false` will take care of that, too.

## What happened to the guy in the hoodie?

Here’s the image you used to get if you shared a link to my homepage.

{% image "/assets/images/template/opengraph-default.jpg", "The old CybersecKyle homepage image with a hooded figure in front of a shield and the words cybersecurity, IT, and MSP.", "I’ve still got this logo and a couple of variations of it on my style page." %}

Back in November of 2021 I wrote this in [my first post on this blog](/blog/welcome-to-the-beginning/).

> Have a look at the [About](/about/) page to get to know a little bit about me.

Five years later, I’m still introducing myself at the top of that page with “Hi, I am Kyle Reddoch.” Up until yesterday, if you scrolled down to the bottom, you’d find my name, my email address and a picture of a guy whose face you couldn’t see.

I’m keeping the CybersecKyle name. But go back and read [Monday’s weekly notes](/notes/2026/week-51-52-2026/). I told y’all I’d lost almost 30 pounds, helped a client with Outlook and put out an update to Trayage, all in the same post. I’d like you to get to know the Kyle part of CybersecKyle a little better.

I asked Codex to show me what the After Hours skyline would look like with the same picture I use on [X](https://x.com/thecyberseckyle). Here’s how much help I was in finding it.

> I think it is in my downloads folder.

This from the guy who just added a weekly reminder to [Trayage](https://trayage.app/) to go through your Downloads folder. 😂

You can see how After Hours turned out at the top of this post. I went ahead and put my picture in the header, on the About page and at the bottom of my posts. I even changed the favicon. Look up at the tab in your browser and you’ll see me up there, too.

Here’s how the other two homepage previews turned out.

<div class="grid gap-4 md:grid-cols-2">
  <figure>
    <img src="/assets/images/ck-dec26-journal.jpeg" alt="Journal homepage preview with my round portrait beside Kyle Reddoch and CybersecKyle on cream paper." width="1200" height="630" eleventy:widths="480,768,1200" sizes="(min-width: 768px) 420px, 92vw" loading="lazy" />
    <figcaption><a href="/themes/journal/">Journal</a></figcaption>
  </figure>
  <figure>
    <img src="/assets/images/ck-dec26-classic-mac.jpeg" alt="Classic Mac homepage preview with my photo and name inside a window on a purple desktop." width="1200" height="630" eleventy:widths="480,768,1200" sizes="(min-width: 768px) 420px, 92vw" loading="lazy" />
    <figcaption><a href="/themes/classic-mac/">Classic Mac</a></figcaption>
  </figure>
</div>

## What if I just copy the link out of the address bar?

I wanted to send somebody a link to Classic Mac without having to tell them which button to click when they got here. Was I going to end up with three different URLs for every post on my blog just to do that?

Try it on [my homepage](/). Pick Classic Mac and watch the address bar. The address now ends in `/themes/classic-mac/`. Copy that link and you’ll get the Mac preview above. The same thing works for Journal. Share the regular homepage link and you get the After Hours skyline.

Now switch themes right here on this post. The address stays put. [Eleventy picks the image](https://github.com/kylereddoch/cyberseckyle/blob/44f26e284ae6cc69549535838c1e45f6b6f54507/src/_config/og/cards.js) when I build the site. My security posts get After Hours, my weekly notes get Journal and my posts about Mac development and Eleventy get Classic Mac.

After all that work to get my picture on here, I went and put the `eleventy` tag on this post. Guess which preview I got.

<figure>
  <img eleventy:ignore src="/assets/og-images/putting-my-face-on-cyberseckyle-link-previews-preview.jpeg" width="1200" height="630" loading="lazy" alt="This post’s title in a Classic Mac window with Lost the Hoodie in purple and no portrait." />
  <figcaption>The one with no picture of me on it. LOL.</figcaption>
</figure>

I’m still going to be CybersecKyle. I’ve just gotten to where I’d like for y’all to know a little more about the guy behind the keyboard, too.

Now that I’ve finally gotten rid of the hoodie, what do y’all think? Do you like the new look, or should I have left well enough alone? LOL.
