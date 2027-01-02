---
layout: page
title: "Rollback Product Backup & Undo — Privacy Policy"
permalink: /privacy/rollback/
---

# Rollback Product Backup & Undo — Privacy Policy

Last updated: 30 December 2026

Rollback is a Shopify app, made by Spyridon Pikoulas, that backs up a store's products and
collections and restores them. This policy says what it does with data.

## What Rollback accesses and why

- **Products, collections, inventory and locations** (Shopify scopes `read_products`,
  `write_products`, `read_inventory`, `write_inventory`, `read_locations`). Rollback copies each
  product and collection when it changes, and writes a version back when you restore it. A copy
  holds what a restore needs: the texts, options, tags, prices, unit costs, SKUs, barcodes,
  customs codes, search settings and collections, the stock per location, the images, and the
  metafields, which hold whatever you or your other apps put there.
- **What changed and when.** For each version, Rollback keeps the time, the fields that changed
  and whether it came from an edit, a daily check or a restore. For each restore and daily check
  it keeps when it ran and how many items it covered, and for a restore which items failed and
  why. Shopify doesn't tell Rollback which staff member made an edit.
- **Sales channels** (`read_publications`, `write_publications`). Rollback notes which sales
  channels each product and collection is on, and puts a restored one back on them.
- **Your store's Shopify address and plan**: the access tokens Shopify issues, with their expiry
  times and permissions, the date you installed, and which Rollback plan you are on.

When a saved variant price drops by half or more, Rollback sends Shopify Flow the product and
variant IDs and the previous and new prices for the largest percentage drop on that product.
This lets you set up a staff alert. Rollback never changes prices in response to an alert.

Rollback does not access orders, customers or payment details.

## Where it is kept

Backups are stored with Cloudflare (Workers, D1 and R2), which encrypts them at rest and in
transit. An image copy has a long web address of its own, so that Shopify can fetch it when you
restore. Anyone who has that address can open the image. The app's technical logs can contain a
store's Shopify address and are not kept. Until 30 December 2026 they were kept for seven days,
with the IP address, browser and approximate location of each request. The last of those are gone
by 6 January 2027. Rollback uses backups only to show your history, restore your store and detect
these price drops for Shopify Flow. Rollback uses no advertising, and does not sell, share or use
your data for anything else, including training AI models.

Our Shopify App Store listing uses Google Analytics, which uses cookies. It shows us visits to the
listing, the search or page that led there, clicks on Install, and visitors' approximate location,
browser and device. Google explains [how it uses this
data](https://policies.google.com/technologies/partner-sites). The app itself uses no analytics
service. We count stores in our own database to see how Rollback is used.

Payments are handled by Shopify: Rollback sees which plan you are on, never your payment details.

## How long it is kept

Rollback keeps each change for your plan’s history period (14 days on Free, 90 days on Starter,
one year on Growth and Scale). It keeps the version in effect at the start of that period so you
can undo later edits. It deletes older change records, and keeps copies of product images and the
records of restores and daily checks until you uninstall.

When you uninstall Rollback it stops backing up; 48 hours later Shopify asks it to erase
your store's data, and every backup, change record and token is
deleted. Cloudflare's own recovery copies are gone within 30 days after that. To have your data
deleted sooner, write to us.

## Contact

Questions about this policy or your data:
[support@spikoulas.com](mailto:support@spikoulas.com).
