---
layout: page
title: "Kitstock: Bundle Inventory — Privacy Policy"
permalink: /privacy/kitstock/
---

# Kitstock: Bundle Inventory — Privacy Policy

Last updated: 30 December 2026

Kitstock is a Shopify app, made by Spyridon Pikoulas, that keeps a store's bundle stock at what
their parts make. This policy says what it does with the store's data. Kitstock reads nothing
about the store's customers or orders.

## What Kitstock accesses and why

- **The store's name and locations** (`read_locations`): to show each bundle's stock per location.
- **The store's products and stock** (`read_products`, `read_inventory`, `write_inventory`): the
  title, SKU and stock at each location of the bundles and parts the merchant picks, and whether
  they track stock. Kitstock changes the stock of those products only, to keep the bundles and
  their parts in step.
- **The bundles**: which parts each one has and how many, whether it is syncing, and why it
  stopped if it did. Kitstock remembers which products it has synced after a bundle is removed, so
  that adding it again doesn't count its stock twice.
- **The changes it made**: the product's title, the location, the figures before and after, what
  caused them, when, and why any of them failed.
- **Shopify Flow**. When Kitstock stops syncing bundles because it can’t verify their
  stock or components, it sends Shopify Flow the number of bundles stopped in that
  update. The store can use this number in its own workflows. Kitstock sends no
  product names, SKUs, stock levels or location details to Flow.
- **The store's Shopify address and plan**: the access tokens Shopify issues, with their expiry
  times and permissions, and whether the store is on Pro. Whether it is a development store is
  read for billing and not saved.

## Where it is kept, and sharing

Data is stored with Cloudflare (Workers and D1), which encrypts it at rest and in transit. A
store's data is used only for that store. The app's technical logs can contain a store's Shopify
address and are not kept. Until 30 December 2026 they were kept for seven days, with the IP
address, browser and approximate location of each request. The last of those are gone by
6 January 2027. Kitstock does not sell or share data, uses no advertising, and does not use data to train AI
models. Payments for Kitstock are handled by Shopify, which tells Kitstock the store's plan, never
its payment details.

Our Shopify App Store listing uses Google Analytics, which uses cookies. It shows us visits to the
listing, the search or page that led there, clicks on Install, and visitors' approximate location,
browser and device. Google explains [how it uses this
data](https://policies.google.com/technologies/partner-sites). The app itself uses no analytics
service. We count stores in our own database to see how Kitstock is used.

## How long it is kept

While bundles sync, the log of changes keeps 30 days. If syncing stops, the last changes can stay
until it starts again or the store uninstalls. When a store uninstalls Kitstock, it stops at once,
and all of the store's data is deleted 48 hours later, on Shopify's request. Cloudflare's own
recovery copies are gone within 30 days after that.

## Contact

Questions about this policy or your data:
[support@spikoulas.com](mailto:support@spikoulas.com).
