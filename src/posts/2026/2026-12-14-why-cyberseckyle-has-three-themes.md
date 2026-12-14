---
date: 2026-12-14T15:53:50-06:00
title: I Redesigned CybersecKyle and Kept All Three Themes
seoTitle: Why I Kept All Three Themes in My CybersecKyle Redesign
description: "Switch themes on my Eleventy site and you’ll find my latest weekly note, a post from the archive, or the app on my desk. Here’s how each one gets there."
searchIntent: "Show readers how to switch CybersecKyle themes and explain how one Eleventy homepage features weekly notes, older posts, or a current project."
slug: why-cyberseckyle-has-three-themes
featuredImage: /assets/images/cyberseckyle-dec-2026-after-hours.jpg
featuredImageAlt: "CybersecKyle in After Hours, with a pixel art sunset behind Hey, I’m Kyle and the latest weekly note beside recent posts."
featuredImageCaption: "After Hours is the first thing you’ll see on a fresh visit. Screenshot of my homepage, December 14, 2026."
tags: [personal, blogging, site-tweaks, eleventy, indieweb]
social:
  post_to: [mastodon, x]
  tags: [Eleventy, IndieWeb, Blogging]
  status:
    mastodon: |-
      One of my first questions about redesigning my website was what would happen to the little 88×31 buttons at the bottom. They stayed. So did all three designs. 😂

      You can try After Hours, Journal, and Classic Mac on the same post. Each one also does something a little different with the homepage.

      {url}

      #IndieWeb #Eleventy
    x: |-
      I gave my blog a Classic Mac theme, so naturally my latest posts are now “Recent files” and the app I’m working on gets its own window.

      Here’s how I built all three themes for CybersecKyle with #Eleventy.

      {url}
  posts: {mastodon: {url: https://infosec.exchange/@cyberseckyle/117786911703563584}, x: {url: https://twitter.com/thecyberseckyle/status/2132596673889161626, buffer_id: 6b20670b8f61f5c2da36e697}}
publishedAt: "2026-12-14T22:00:40.008Z"
---

I went into this redesign thinking I’d look at a few different ideas for CybersecKyle and pick the one I liked best. I got as far as picking which one you would see first.

I liked the pixel art sunset, but I also liked the one with my picture up top and a simple list of posts underneath it. And then there was the one that looked like an old Mac. By the time I got around to asking what would happen to my webrings and the little 88×31 buttons at the bottom of the page, I was asking about all three designs. I guess that should have been my first clue. LOL.

If you’re reading this on the site, look for **Themes** at the very top of the page. You can switch between **After Hours**, **Journal**, and **Classic Mac** right here on this post. If you’re in your RSS reader, [open the homepage](/) and try them there. That’s where you’ll see the biggest difference.

## How much of RelayByte belongs here?

When I wrote about [the last redesign back in April](/blog/why-cyberseckyle-has-a-new-look/), I wanted to make room for the smaller, more personal things I write in between the IT and cybersecurity posts. This time I was trying to figure out what to do with the fact that I’m also a solo founder and developer now.

[RelayByte](https://relaybyte.dev/) already has its own website. How much of that did I really want to duplicate over here?

Take Trayage. If you want to know what it does or how much it costs, I can send you to [the app’s website](https://trayage.app/). If you want to know how excited I was that **one person** bought a copy directly from me during the Black Friday sale, well, [that went in my weekly notes](/notes/2026/week-48-2026/). Right along with a problem I had dragging a window around in the very same app.

That made the decision a lot easier. I added a sentence about RelayByte to the homepage and put [Things I build](/build/) in the navigation. I can write about what I’m working on here the same way I’d write about something I ran into working on a client’s network.

## After Hours

After Hours is the default, in dark mode. The old **Beep...Boop...** greeting survived another redesign. It just has a much better view now.

The screenshot at the top of this post is a good example of why **Weekly notes** gets its own spot. On December 11, I published a [Windows LAPS walkthrough](/blog/windows-laps-password-rotation-verification/), [introduced BudgetDenied](/blog/introducing-budget-denied/), and put out Security Signal Weekly. That’s three spots in a list of four gone in one day.

By then, the note about that first Trayage sale had already dropped off the list. With After Hours you can still see it right beside those posts, or underneath them on a phone. When I publish my next weekly note, Eleventy will put it there for me.

## Journal

{% image "/assets/images/cyberseckyle-dec-2026-journal.jpg", "Journal’s cream homepage with a round portrait, a dated list of posts and notes, and an April post under From the archive.", "Journal on December 14. The link below the latest posts is this week’s pick from my archive. Screenshot of my site." %}

If I saw a link labeled Journal on somebody’s personal website, I’d click it expecting to read their journal. That’s why the word **Themes** is sitting right there beside the three choices.

Journal gives the writing the most room. In light mode it has a cream background, with the titles set in Georgia and the dates off to the right. If you’re looking for something to read, keep going past the five most recent entries.

On December 14, **From the archive** brought up [a post I wrote in April about what I wanted to build](/blog/why-im-building-more-intentionally-online-and-id-love-to-have-you-along/). One click on **Another pick** brought up [Building More Than Blog Posts](/blog/building-more-than-blog-posts/), which I wrote the very next day. Apparently I had quite a bit to say about that in April.

Eleventy puts together a list of posts and notes that are at least 90 days old. That includes weekly notes, personal posts and things I’ve written about blogging, the IndieWeb and Eleventy. I leave out news and Security Signal Weekly. I’d much rather you stumble across an old post about how I put this site together than a reminder to patch something six months ago.

Your browser figures out which week it is in my time zone and picks an entry from that list. The pick changes on Mondays at midnight Central time, even if I haven’t published anything. **Another pick** lets you keep going through the list. Reload the page and you’re back to this week’s selection.

## Classic Mac

{% image "/assets/images/cyberseckyle-dec-2026-classic-mac.jpg", "Classic Mac on a dotted blue desktop with striped title bars for About this Mac user, Recent files and On my desk, which features BudgetDenied.", "Classic Mac with BudgetDenied on my desk and the 88×31 buttons down at the bottom. Screenshot of my site, December 14, 2026." %}

I wasn’t sure how far I wanted to go with the retro look. Apparently far enough that once I had the striped title bars and the little windows in place, the rounded, brightly colored tags on the blog bothered me. They look like little square buttons now. Go look at [the tags page](/tags/) with Classic Mac turned on and you’ll see what I mean.

**Recent files** is my list of posts and notes. **On my desk** is where the developer side of things shows up. At the moment it’s [BudgetDenied](/apps/budget-denied/), a collection of browser tools for IT techs and small MSPs. If you’ve ever wondered how much overlap there is between my day job and the stuff I build on my own time, there you go.

I wanted this to update without giving myself another page to maintain. When Eleventy builds the site, it looks through my active apps and projects and uses the most recently updated one. It checks `lastModified` on the page here and falls back to the original date.

So if I push a fix to Trayage and never touch its page on this site, BudgetDenied stays put. If I want to leave something on my desk a little longer, I can add `onMyDesk: true` to that page’s front matter.

## How the switch works

I still write one Markdown file. Eleventy builds one copy of the post at one address. If you send me a link while you’re using Classic Mac and I open it in After Hours, we’re both looking at the same post, right down to the Mastodon discussion, Webmentions and kudos at the bottom.

You can see how this works if you open your browser’s developer tools and watch the `<html>` element while you click the theme buttons. Pick Classic Mac and you’ll see `data-design="classic-mac"`. Pick Journal and it changes to `data-design="journal"`.

The homepage already has the weekly note, the archive picks and the project in the HTML Eleventy sent you. My stylesheet hides the theme-specific sections by default. These three selectors tell it which ones to show.

```css
[data-design="after-hours"] .home .hours-only,
[data-design="journal"] .home .journal-only,
[data-design="classic-mac"] .home .mac-only {
  display: block;
}
```

The part that took a little thought was the light and dark mode button I already had. What if you like Journal, but you’d rather read it in dark mode? And if you’ve already told my site you prefer light mode, why should I turn the lights off on you just because I like After Hours?

I kept two settings in your browser’s `localStorage`. The one named `design` remembers which of the three you chose. The original `theme` setting remembers your light or dark choice. These are the two lines in `main.js` that decide which one gets the last word.

```js
const saved = getPreference('theme');
applyTheme(saved ? saved === 'dark' : design === 'after-hours');
```

If you haven’t used the sun or moon button, After Hours starts out dark and the other two start out light. Once you’ve picked a color mode, it follows you across all three designs in that browser. A small script in the page’s `<head>` makes the same decision before the stylesheet loads so you don’t get a flash of the wrong colors when you open another post.

## A couple of pages went away

Listening and Watching are gone for now. Back in August I [wrote about the Watching page getting stuck on old data](/blog/august-2026/). The API access I needed to keep those pages current is behind paid plans now, so I took them down. The nice thing about the three homepage features is that I already have everything I need to update them right here in my own Markdown files.

The webrings, [guestbook](/guestbook/) and little buttons are still here. In fact, after looking at all three versions of the site, I went back and fixed the alignment of those buttons. All that work on how to display hundreds of posts and I’m down at the bottom of the page worried about whether a little 88×31 GIF is centered.

Do me a favor. [Try all three on the homepage](/) and let me know which one you end up leaving turned on.
