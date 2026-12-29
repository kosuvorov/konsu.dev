---
title: "Arc browser alternative: why Arc failed and what I use now"
description: "Arc shut down on December 22, 2026. After 3.5 years with it, here's what Arc got right, why it failed, and the Arc browser alternative I switched to."
date: 2026-12-29
tldr: "Arc shut down on December 22, 2026. It lost as a product, but its ideas are in a lot of browsers now. After testing what's out there, I switched to Helium: open source, built on Chromium, blocks ads and trackers by default, and with a few settings it looks really close to Arc."
video:
  id: "5mv-R_vcmNU"
  title: "Why Arc failed and what I'm using now"
  uploadDate: "2026-11-27T18:02:55Z"
  duration: "PT16M49S"
faq:
  - q: "Is Arc browser shut down?"
    a: "Yes. The Browser Company shut Arc down on December 22, 2026. The company had already stopped building new features for it and moved on to Dia, and it was bought by Atlassian in 2025."
  - q: "What is the best Arc browser alternative?"
    a: "For me it's Helium. It's open source, built on Chromium so sites and extensions work, it blocks ads and trackers by default, and you can set it up with vertical tabs and a hidden address bar. If you want something that looks the most like Arc, try Zen, but it runs on Firefox's engine."
  - q: "Why did Arc browser fail?"
    a: "It was too hard to learn for people outside the tech crowd. The company shared that only 5.5% of users regularly used more than one Space, the money started running out, and the focus moved to an AI browser called Dia."
  - q: "Is Dia the same as Arc?"
    a: "No. Dia looks much more like regular Chrome and is built around an AI that can see your open tabs. It doesn't try to be a new version of Arc."
---

Arc is officially dead. It shut down on December 22, 2026, and if it was your home on the internet, like it was mine, you need a new one.

I used Arc for about three and a half years and was among its first 30,000 users. Here's what it actually did for browsers, why I think it failed, and what I switched to. The full story is in the video:

<div class="video-embed"><iframe src="https://www.youtube-nocookie.com/embed/5mv-R_vcmNU" title="Why Arc failed and what I'm using now" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe></div>

## How I got into Arc

When Arc first launched, you couldn't just download it. You needed an invite. I searched Reddit and forums, joined a few Discord servers where someone would sometimes share five invites, and every time I got there they were already gone. I was checking notifications several times a day.

Which is funny, because before Arc I wasn't really into browsers. When I finally got my code, even the onboarding blew me away: the screen went dark, music started playing, animations popped up. You could tell people had put extra effort into it.

Then they shipped something new every week, and they would even mention the people who requested a feature and the people on the team who built it.

## What Arc got right

- **Sidebar.** Arc didn't invent vertical tabs - Edge and Vivaldi already had them. But Arc removed the top bar completely and let you hide the sidebar too, so all that's left is the website. This is often how I record my screen.
- **Auto-archiving.** Unpinned tabs got archived after 12 hours. I lie to myself that I need all those tabs, and I bet you do too 🙃
- **Command bar.** Basically Spotlight inside your browser: launch an extension, take a screenshot, split the screen. It's the reason I finally remembered Cmd+T and stopped clicking the little plus button.
- **Spaces.** Several profiles in one window, each with its own accounts and colors, and you switch between them with a swipe. Great for scrolling memes at work and quickly swiping back.
- **Little Arc.** Links from other apps opened in a small floating window instead of cluttering the main one.
- **Boosts.** Change any website's colors and fonts, hide what you don't need, or write your own CSS and JavaScript.
- **Split view and picture-in-picture.** This one was my favorite. I was working on a startup, spending hours on Google Meet with my CTO, and the second I switched tabs to show something, their face popped up in a little window.
- **Arc Max.** The AI features from fall 2023. Renaming tabs and link previews felt like "we just had to ship something", but asking a page a question about its content was a great concept.

If Boosts is the thing you miss, I built an extension called [Pagic](https://pagic.dev) around the same idea. It works in Chromium browsers like Chrome, Edge, Opera and Helium. You can hide Grok, AI suggestions on Google or YouTube Shorts, turn on dark mode for sites that don't have one, highlight text and leave sticky notes, and it all stays there on your next visit. It's free for one website at a time, with Pro as a subscription or a lifetime purchase. [More about Pagic](/blog/pagic-chrome-extension/).

## Why Arc failed

In October 2024, The Browser Company's CEO Josh Miller said Arc wasn't going anywhere, but that they were building a brand new browser. In December they showed Dia.

Miller's explanation was that friends and family found Arc too complicated, and that it was never going to reach a billion people. In 2025 he published numbers the company had never shared:

- only 5.5% of users regularly used more than one Space
- Live Folders were used by around 4%
- calendar previews by 0.4%

Even I only use Spaces maybe 10% of the time. Arc was like a saxophone or video editing software: a powerful tool that is really hard to learn.

The money started running out, and in September 2025 The Browser Company was bought by Atlassian, the company behind Jira and Confluence. Dia turned into a browser for work that asks you to connect Slack, Google Workspace and Atlassian's tools right after you install it. It's hard to believe this is the same spirit Arc was built on.

## Why I didn't move to an AI browser

The browser is where I type literally everything: passwords, API keys, card details. And many AI browsers come from young startups that live by move fast and break things. I work that way on my own products, but a browser has to be stable and secure.

Also, to browse means to look around, to explore. When AI browses for me, I just get the answer and skip all the random stuff along the way. ChatGPT, Codex and Claude already do the boring internet tasks for me really well, so I don't need a separate browser for that.

## The Arc browser alternatives I looked at

- **Zen** is the closest to Arc visually, but it runs on Firefox's Gecko engine, and some of my extensions didn't work properly.
- **Orion** is built on Safari's engine with Chrome and Firefox extensions brought over. I respect the effort, but it was noticeably slower than Arc or Chrome on my Mac.
- **Brave and Vivaldi** have way too much going on for me: a crypto wallet, a built-in email client, video calls and so on.

I ranked a lot more of them in my [browser tier list](/blog/browser-tier-list/).

## What I use now: Helium

[Helium](https://helium.computer) is the closest to perfect option I found. It's an open-source browser built on Chromium, the same engine Chrome uses, so things work as they should. It doesn't send your data to Google and it blocks ads and trackers by default.

It doesn't even have its own password manager. That might sound weird, but their logic is simple: for safety, your passwords shouldn't live inside your browser.

With a couple of changes in the settings you get vertical tabs and a hidden address bar, which is exactly what I wanted. And what I like the most is that it's made by a small team who are genuinely trying to make a great product.

It's not perfect. When I hide the top bar, it pops back out every time my mouse gets near the edge of the screen. I asked for a fix on GitHub, so if it bugs you too, [give the issue a like](https://github.com/imputnet/helium/issues/2785). It's still open as I write this.

Helium isn't Arc and it doesn't try to be, but it gets right everything I really care about.

## Thank you, Arc

When I learned Arc was shutting down, what I mostly felt was relief. It's weird to use a browser when you know nobody is developing it anymore.

But more than anything I feel grateful. If you just look at the numbers, Arc didn't change anything - most people were in Chrome and Safari, and they still are. Still, I see its influence pretty much everywhere now, and a tiny startup got giants like Google and Apple moving.

So if not Helium, what browser are you going to use? Tell me in the comments [under the video](https://www.youtube.com/watch?v=5mv-R_vcmNU) :)
