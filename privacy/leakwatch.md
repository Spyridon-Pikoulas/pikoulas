---
layout: page
title: "LeakWatch: Discount Code Guard — Privacy Policy"
permalink: /privacy/leakwatch/
---

# LeakWatch: Discount Code Guard — Privacy Policy

Last updated: 30 December 2026

LeakWatch is a Shopify app, made by Spyridon Pikoulas, that finds a store's discount codes on
coupon sites. This policy says what it does with the store's data. LeakWatch reads nothing about
the store's customers or orders.

## What LeakWatch accesses and why

- **The store's discount codes** (scopes `read_discounts`, `write_discounts`): each active code,
  its discount's title, how many codes the discount has and how many times each code has been
  used. LeakWatch looks for these codes on coupon sites, and follows their daily use to flag a
  sudden jump. Discounts with more than 50 codes are left out. When the store asks, or has
  automatic shut-off on, LeakWatch adds a new code to a discount, deletes a leaked code or ends a
  discount.
- **The store's primary web address**, and its name as coupon sites write it, which LeakWatch
  takes from that address and the store can change. LeakWatch uses them to find the store's pages
  there.
- **Coupon-site pages**: LeakWatch fetches public pages about the store from coupon sites, and any
  page the store adds. It keeps each page's address, when it was checked and whether it loaded,
  and which of the store's codes appeared on it, when, and what was done about them, with any new
  code. It doesn't keep the page itself.
- **The store's Shopify address, plan and settings**: the access tokens Shopify issues, with their
  expiry times and permissions, whether the store is on Pro, whether automatic shut-off is on, and
  the codes marked as shared on purpose. Whether it is a development store is read for billing and
  not saved.

## Where it is kept, and sharing

Data is stored with Cloudflare (Workers and D1), which encrypts it at rest and in transit. A
store's codes are used only for that store; they are never sent to coupon sites or anyone else,
since LeakWatch fetches coupon-site pages and searches them itself. A coupon site does see which
store's page is asked for, and that LeakWatch is asking. The app's technical logs can contain a
store's Shopify address and are not kept. Until 30 December 2026 they were kept for seven days,
with the IP address, browser and approximate location of each request. The last of those are gone
by 6 January 2027.

LeakWatch does not sell or share data, uses no analytics service or advertising, and does not use
data to train AI models. We count stores in our own database to see how LeakWatch is used.
Payments for LeakWatch are handled by Shopify, which tells LeakWatch the store's plan, never its
payment details.

## How long it is kept

Codes are refreshed daily. A code deleted from the store is dropped at the next refresh, with its
open findings. Daily use counts and the findings already dealt with stay while the app is
installed. When a store uninstalls LeakWatch, all of its data is deleted 48 hours later, on
Shopify's request. Cloudflare's own recovery copies are gone within 30 days after that.

## Contact

Questions about this policy or your data:
[support@spikoulas.com](mailto:support@spikoulas.com).
