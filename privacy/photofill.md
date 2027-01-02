---
layout: page
title: "PhotoFill: Insert & Import Photos for Slides™ — Privacy Policy"
permalink: /privacy/photofill/
---

# PhotoFill: Insert & Import Photos for Slides™ — Privacy Policy

Last updated: 31 December 2026

PhotoFill is an add-on for Google Slides™ that puts photos you select from Google Photos™, Drive
images you select, or images from your computer onto slides. This policy says what it does with
data, including the Google user data it receives.

## Summary

- **What PhotoFill collects.** The photos and Drive images you select, with their file details; the
  presentation you use it in; and your Google account's email address. If you buy, Stripe collects
  your payment details. PhotoFill cannot open the rest of your photo library, your Drive or your
  other presentations.
- **Why.** To preview the images you select and put them on your slides, to continue an import that
  stopped, to apply your free allowance or plan, and to take payment. Nothing is used for advertising
  or to train AI.
- **Where it is kept, and for how long.** The slides are in your own presentation until you delete
  them. Your settings, plan status and allowance, and the details of one current import, are in your
  own Google account's storage for PhotoFill. Photos you add from your computer are also kept in your
  own browser until they are on the slides. An import can be resumed for seven days. Its details
  are deleted the next time you open PhotoFill after that. We keep no copy of your photos. We keep
  counts of imports made up to 14 December 2026, which name no account, until after 13 January 2027.
  PhotoFill's error log is deleted after 30 days. Payment records are kept for the five years Danish
  bookkeeping law requires.
- **Who receives it.** Google, whose services PhotoFill runs on, and Stripe, which receives your
  email address to find your plan and take payments. No one else. We never sell it.
- **How to delete it.** Drop an unfinished import in PhotoFill to delete its details. Delete the slides from
  your presentation. Remove PhotoFill at https://myaccount.google.com/connections to end its access.
  Write to [spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com) and we delete your Stripe customer
  record.

The sections below give the details.

## What Google user data PhotoFill accesses

- **The photos you pick** (scope `photospicker.mediaitems.readonly`). You select photos in Google's
  own Google Photos™ picker; PhotoFill receives those photos only (the image, its file name, size
  and date taken) and puts them on slides. It cannot see the rest of your library, your albums or
  anything shared with you, and it cannot change or delete anything in Google Photos.
- **The Drive images you select** (scope `drive.file`). Google's file picker grants access only to
  the files you explicitly select for PhotoFill. PhotoFill reads their image bytes and metadata to
  preview and import them. Images can stay private; no public sharing is required. This does not
  grant access to the rest of your Drive.
- **Photos from your computer** are read in your browser, made smaller there, and sent to Google Apps
  Script to put on your slides. No additional Google account scope is used for this.
- **The presentation you use it in** (scope `presentations.currentonly`). PhotoFill adds slides
  after the current one and puts the photos on them, and titles and captions if you ask for them. It
  reads the size and background color of your slides for its preview. It has no access to your other presentations or files.
- **Your email address** (scope `userinfo.email`). It is how your plan is found: PhotoFill looks up
  the Stripe customer with this email and, when you start a checkout, creates one. It is also shown
  in PhotoFill so you can check which Google account is used for your selected sources, allowance
  and billing.
- **Your name and profile picture** (scope `userinfo.profile`). The Google Workspace Marketplace™
  includes this permission when any add-on is installed, so PhotoFill declares it too. PhotoFill
  does not use it: it never reads, shows or stores your name or profile picture. Google Apps Script
  gives PhotoFill your email address but not your profile. The access token Google issues to
  PhotoFill carries this permission, as it carries the others above. PhotoFill uses that token only
  to open Google's file picker in your browser and to call the Google Photos™ Picker and Drive APIs,
  never to fetch your profile, and its allowed connections do not include Google's profile service.
- **Sidebars and menus** (scope `script.container.ui`), to show PhotoFill inside Slides™.
- **Connections to outside services** (scope `script.external_request`), to exactly these: Google's
  Photos Picker API, image hosts and Drive API, to preview and import selected images, and Stripe
  (`api.stripe.com`), to check and sell PhotoFill Pro.

PhotoFill's panel in your browser also loads its letters from Google Fonts and, only when you add HEIC
photos from your computer, the program that opens them from the public library host
[jsDelivr](https://www.jsdelivr.com/terms/privacy-policy-jsdelivr-net). Your browser asks for them as it
does for any web page; no photo, file name or account goes with the request, and the photos are opened on
your own computer.

## How PhotoFill uses that data

- **Your photos** go from the source you select into your presentation through Google Apps Script.
  Photos and their small previews are processed for that import, not stored by us or sent to Stripe.
  Google ends a Google Photos selection after a while or when you pick again.
- **Photos from your computer, in your browser.** While an import is under way, the resized photos still
  to come are kept in your browser's own storage on your computer, so that it can go on if the window
  closes. They are deleted when the import ends or when you drop it. If you remove PhotoFill in the middle of
  one, they stay there until you clear your browser's site data.
- **Your settings** (your last layout, style, letters, kind of caption and photo size, your plan
  status, your free allowance with the latest import's random identifier and number of photos, and your
  Stripe customer number) are kept in your own Google account's storage for the add-on.
- **Links to the photos you select**: temporary addresses of their pictures at Google are kept in your
  account's cache for the add-on, for up to 30 minutes for Drive and 50 minutes for Google Photos.
- **An import under way**: PhotoFill keeps one import per Google account in your own Google account's
  add-on storage, where we cannot read it. It holds a random identifier, the presentation's
  identifier, the Google Photos selection's identifier, and for each photo its identifier, file name,
  size, date taken, main color and caption; also the title you wrote, the layout, the progress and the
  identifiers of the slides made. It holds no pictures. It is no longer offered after seven days
  and is deleted the next time you open PhotoFill, or when you drop the import or start another.
- **In your presentation**: what PhotoFill adds carries a title, such as "PhotoFill photo 12", so that an
  interrupted import can go on without adding anything twice. The description of each photo, which screen
  readers read out, is its caption or its file name. Both stay until you change them.
- **A count of your runs**: the same storage counts the runs that did their job, so that after the
  first it can ask you, at most twice, whether you would review it.
  Once it has asked, the storage may also keep the date, so that at least a week passes before it asks
  again. It is used for nothing else.
- **Payments** are made on Stripe's checkout page. Stripe receives your email, card and billing
  address; PhotoFill never sees your card. We can see in Stripe your email, your billing country and
  what you bought, which we need to provide the service and to account for tax. Stripe's
  [Privacy Policy](https://stripe.com/privacy) applies.

PhotoFill uses Google user data only for the features above. It does not sell or rent it, does not
use it for advertising, and passes it to no one except as those features need: your email to Stripe.
PhotoFill has no servers of its own. Your photos and slides are never sent to us.

From 19 October to 14 December 2026, PhotoFill recorded daily counts to measure reliability and
whether the product is useful: imports started and how they ended, separately for free and paid ones;
imports by size of selection; photos requested and photos added; accounts with a completed import and,
separately, the first completed import of accounts new to PhotoFill and of accounts that used it
before; and accounts that met the free limit. It no longer adds to them. Markers in your own add-on
storage, one for each kind, prevented counting your account's first completed import and first free
limit more than once, and stay there. So that an import was not counted twice, the storage that holds
the counts also keeps, for each import, a random identifier, its outcome and how many photos were
added; it names no account, file or presentation. We can read the counts and these records. They
contain no email address, photo or presentation content, file names, file identifiers or URLs, and
are not sent to an analytics provider. The first use of PhotoFill by anyone after 13 January 2027
deletes them. Payment and refund records remain in Stripe under the payment retention terms below.

PhotoFill does not use Google user data, including data received from Google Workspace™ APIs and
Google Photos™, to develop, improve or train AI or machine-learning models, generalized or
personalized.

PhotoFill's use and transfer of information received from Google APIs adheres to the [Google API
Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy),
including the Limited Use requirements.

## Who PhotoFill shares Google user data with

PhotoFill shares, transfers or discloses Google user data only to these, and only for the purposes
given:

- **Stripe** (our payment processor, [Privacy Policy](https://stripe.com/privacy)) receives your
  email address, to find your plan and, when you buy, to create your customer record and take the
  payment. Stripe receives nothing else of your Google user data: no photos, no presentation
  content.
- **Google** stores your presentation and the images added to it. PhotoFill fetches the photos you
  select from Google Photos™ or Drive, or upload from your computer, and puts them into your
  presentation within Google's services; they are not passed to anyone outside Google.

Nothing else is shared, transferred or disclosed: PhotoFill does not sell, rent or trade Google user
data, and does not give it to advertisers, data brokers, analytics providers or any other third
party. We would disclose it only if the law required us to, and only what it required.

## How PhotoFill protects that data

- **Encryption in transit.** Everything PhotoFill sends or receives travels over HTTPS (TLS):
  between your browser and Google, and from Apps Script to the Photos Picker API, the Google Photos
  image host, the Drive API and Stripe. Photos from your computer travel from your browser to Google.
  Photos are not sent to Stripe or an analytics provider.
- **Encryption at rest.** Your photos, your presentation, PhotoFill's settings and its error log are
  stored by Google, which encrypts the data it stores. Your customer record is stored by Stripe,
  which encrypts it too.
- **Access controls.** PhotoFill runs inside Google's Apps Script, as you, with only the scopes
  above, only in the presentation you open it in and only on the photos or Drive files you select.
  We have no access to your photos, your presentations or your settings; only PhotoFill, running as
  you, reads them. Your customer record sits in our Stripe account, which only we can sign in to.
  PhotoFill reaches Stripe with a restricted key that stays on Google's servers and never reaches
  your browser.
- **Never kept by us**: photo bytes outside your presentation, your card details, and your Google
  password or sign-in tokens.
- **Errors**: when something fails, its error message (such as a Stripe error, or Google Photos™'
  reason for refusing a request) goes to PhotoFill's error log in Google Cloud™, which only we can
  read.

## Keeping and deleting

- The details of an import sit in your own Google account's add-on storage, where we cannot read
  them. They are no longer offered after seven days and are deleted the next time you open PhotoFill, or
  when you drop the import. The slides already made remain in your presentation.
- The daily counts and the import records kept with them are deleted by the first use of PhotoFill by
  anyone after 13 January 2027.
- The error log is deleted after 30 days.
- Your settings stay in your Google account's storage for PhotoFill; they hold none of your photos.
  Uninstalling PhotoFill (Extensions > Add-ons > Manage add-ons) stops it; removing it at
  https://myaccount.google.com/connections also ends its access to your account, after which nothing
  reads them. The slides it made stay in your presentation until you delete them.
- To have your data at Stripe deleted, write to us and we delete your Stripe customer. The records
  of your payments are kept for five years after the end of the financial year they belong to, as
  Danish bookkeeping law requires, and deleted after that.

## Contact

Questions about this policy or your data: [spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
