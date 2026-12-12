---
title: "Introducing this site"
description: "A short tour of this website: what is on it, how it is built, and what I intend to publish here."
date: 2026-12-12
tags: ["Writing"]
---

Until now, anything I wanted to share needed an explanation attached to it: a
repository link with a README, a file sent by email, a paragraph pasted into a
message. This site is an attempt to have one address that answers the obvious
questions first — who I am, what I work on, and what I have built — without the
reader having to ask.

It is not a portfolio in the promotional sense. There is no list of adjectives
about passion and innovation, and no attempt to present unfinished work as
finished. What follows is a description of the contents and the reasoning behind
them.

## What is on it

The site has six sections, each with a narrow job.

[Home](/) gives the short version: a two-paragraph introduction, my research
interests, my current schedule, a link to my CV, three selected projects, and a
short list of news. Someone who reads only this page should come away with a
reasonable idea of what I do.

[About](/about/) is the longer version — my background in industrial engineering,
education, professional experience, technical skills, and the ways to reach me.

[Research](/research/) describes the project I am working on now: machine learning
for workload scheduling in cluster environments. It is written as work in
progress, which is what it is. The page states the problem, the questions I am
trying to answer, the methods I am using, and the planned scope, and it is
explicit that results will appear once the experiments are complete and verified.

[Projects](/projects/) holds the longer write-ups. Each one covers the problem, the
method, what came out of it, and what the work does not establish — including the
`mdfh-scp` package, a set-covering heuristic published on PyPI. The limitations
section is the part I care most about, because it is the part that usually
disappears from a project summary.

[Blog](/blog/) is where notes like this one live, along with shorter observations
that do not justify a full page.

[CV](/cv/) collects the same facts as a single document that can be read or
printed in one pass.

## How it is built

The site is a static site built with Astro. Every page is generated ahead of time
and served as plain HTML and CSS; there is no database, no server process, and no
tracking or analytics script. The build runs in GitHub Actions and deploys to
GitHub Pages on every push, so publishing a correction is a matter of editing a
file.

Some of the work that goes into a site like this is invisible on the page itself:
a sitemap and an RSS feed, per-page social preview cards rendered at build time, a
light and dark theme, correct canonical URLs, and headings and links that are
navigable with a keyboard. None of it is interesting to read about, but all of it
affects whether the text is usable.

## What it tries not to do

Two habits are easy to fall into with a personal site: filling it with claims that
cannot be checked, and letting it go stale without noticing.

The first is handled by stating status. The research page says in progress because
that is its state. Project pages report what was measured and say plainly when a
comparison has not been run. If a number is on this site, it came from a run I can
describe.

The second is handled by keeping the site small enough to maintain. There is no
comment system to moderate, no gallery to keep current, and no publishing schedule
to fall behind. New material appears when there is something worth writing down.

## Following along

If you want to know when something new is posted, the [RSS feed](/blog/rss.xml) is
the reliable way; the [tag index](/blog/tags/) is there if you would rather look by
topic. Questions, corrections, and disagreement are all welcome by
[email](mailto:gsadra@proton.me) or on [GitHub](https://github.com/gsadra) — the
second is where most of the code lives anyway.

If you work on optimization, scheduling, or applied machine learning, I would
particularly like to hear from you. The most useful messages I get about a site
like this are the ones pointing out what is wrong or incomplete in it, and there is
plenty of both to find.
