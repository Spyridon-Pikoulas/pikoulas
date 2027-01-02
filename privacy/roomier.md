---
layout: page
title: "Roomier: Duplicate Photo Finder & Cleaner for Google Photos — Privacy Policy"
permalink: /privacy/roomier/
---

# Roomier: Duplicate Photo Finder & Cleaner for Google Photos — Privacy Policy

Last updated: 9 December 2026

Roomier finds duplicate and unwanted photos and videos in your Google Photos library and moves the
ones you confirm to its Trash. It is made by Spyridon Pikoulas. Contact:
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).

## How Roomier reads your library

Roomier works in a photos.google.com tab you have open and signed in. It makes the same requests
that page makes, from inside that tab, to list your library, read each item's size, list your
albums and their items, read your storage use, and move items to Trash or back. It uses the page's
own session for those requests and does not keep it. It downloads a small thumbnail of each photo,
and a larger one when you ask it to look for blurry photos, from Google's image servers, and
compares them on your computer. Your photos are never uploaded anywhere else, and Roomier never
asks for your Google password.

Roomier does this only while its own page is open. Opening it notes which accounts have a Photos
tab open, so you can choose one, and reads that account's storage use; the library is read when you
start a scan, and changed only by a run you confirm.

## What Roomier keeps, and where

Everything below is kept in this browser's extension storage. We have no server that receives it.

- **Each account's scan**: the account's email address, which labels the scan; for each photo and
  video, its Google Photos identifiers, file name, dates, size in pixels and bytes, whether it is a
  favourite, archived, in an album, shared with you or free of storage, the address of its
  thumbnail, a fingerprint of the thumbnail (a few hundred bytes of numbers from which the picture
  cannot be rebuilt) and, if you asked, its blur measure; your storage use; and the scan's progress.
- **Runs**: for the 5 most recent runs, which items were moved to Trash or put back, and how far each
  run got, so a run can resume and **Put them back** can undo it.
- **Settings**: your choices (protection, Archive, keep rule, strictness) and the account last used.
- **Purchase status**: whether Pro is unlocked.

## What leaves your browser

- **Google**: the requests above go to Google Photos as your own requests, under your signed-in
  account, as they would when you use the website. Moving items to Trash or back is a change to your
  library, made only after you confirm.
- **Purchases**: see Payments below.

Nothing else is sent. Roomier has no analytics, no advertising and no account of its own.

## Payments

Pro is sold through [ExtensionPay](https://extensionpay.com), with card payments handled by
[Stripe](https://stripe.com/privacy). ExtensionPay receives the buyer's email and purchase
information. Stripe receives payment details; Roomier never receives your card number. Roomier keeps
its purchase status in browser storage and contacts ExtensionPay to unlock or restore Pro.
ExtensionPay's library keeps its purchase key and installation time in Chrome sync storage when
available, so Chrome may synchronise those across your signed-in browsers.

## Deleting your data

**Scan again** replaces an account's scan. Removing Roomier removes everything it kept in this
browser. Items Roomier moved to Trash stay in Google Photos' Trash, where you can restore them, until
Google Photos empties it on its own schedule or you empty it; Roomier never empties Trash.

## Limited use and sharing

We do not sell your data or use it for advertising, and nobody but you reads it. Data is used only to
find and clean up your duplicates and other items you choose, and is not used for creditworthiness or
lending. We follow the Chrome Web Store User Data Policy, including its Limited Use requirements. The
public website has a separate site analytics disclosure.

Roomier is not affiliated with Google.

## Questions

Contact [spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com) for support or privacy questions.
