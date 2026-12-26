---
layout: page
title: "Rollback Product Backup & Undo — Privacy Policy"
permalink: /privacy/rollback/
---

# Rollback Product Backup & Undo — Privacy Policy

Last updated: 24 December 2026

Rollback is a Shopify app, made by Spyridon Pikoulas, that backs up a store's products and
collections and restores them. This policy says what it does with data.

## What Rollback accesses and why

- **Products, collections, inventory and locations** (Shopify scopes `read_products`,
  `write_products`, `read_inventory`, `write_inventory`, `read_locations`). Rollback copies each
  product and collection when it changes, with its stock per location and a copy of its images,
  and writes a version back when you restore it.
- **Sales channels** (`read_publications`, `write_publications`). Rollback notes which sales
  channels each product and collection is on, and puts a restored one back on them.
- **Your store's address and plan.** Shopify gives Rollback an access token for your store at
  install, and tells it which plan you are on.

When a saved variant price drops by half or more, Rollback sends Shopify Flow the product and
variant IDs and the previous and new prices for the largest percentage drop on that product.
This lets you set up a staff alert. Rollback never changes prices in response to an alert.

Rollback does not access orders, customers or payment details.

## Where it is kept

Backups are stored with Cloudflare (Workers, D1 and R2), which encrypts them at rest and in
transit. Rollback uses backups only to show your history, restore your store and detect these
price drops for Shopify Flow. Rollback uses no advertising, and does not sell, share or use your
data for anything else, including training AI models.

Our Shopify App Store listing uses Google Analytics, which uses cookies. It shows us visits to the
listing, the search or page that led there, clicks on Install, and visitors' approximate location,
browser and device. The app itself uses no analytics. Google explains
[how it uses this data](https://policies.google.com/technologies/partner-sites).

Payments are handled by Shopify: Rollback sees which plan you are on, never your payment details.

## How long it is kept

Rollback keeps each change for your plan’s history period (14 days on Free, 90 days on Starter,
one year on Growth and Scale). It keeps the version in effect at the start of that period so
you can undo later edits. It deletes older change records and keeps copies of product images
until you uninstall.

When you uninstall Rollback it stops backing up; 48 hours later Shopify asks it to erase
your store's data, and every backup, change record and token is
deleted. Cloudflare's own recovery copies are gone within 30 days after that. To have your data
deleted sooner, write to us.

## Contact

Questions about this policy or your data:
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
