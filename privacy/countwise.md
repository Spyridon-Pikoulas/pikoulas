---
layout: page
title: "Countwise: Inventory Count — Privacy Policy"
permalink: /privacy/countwise/
---

# Countwise: Inventory Count — Privacy Policy

Last updated: 30 December 2026

Countwise is a Shopify app, made by Spyridon Pikoulas, for counting a store's stock and correcting
its inventory. This policy says what it does with the store's data. Countwise reads nothing about
the store's customers or orders.

## What Countwise accesses and why

- **The store's products and stock** (scopes `read_products`, `read_inventory`,
  `write_inventory`): each variant's name, SKU, barcode and unit cost, and its stock at the
  location being counted. Countwise lists them in a count, compares them with what is scanned and,
  when the store applies the count, adjusts the stock. It reads the names of the store's vendors,
  product types and tags, so that a count can be limited to one.
- **The store's locations** (`read_locations`): their names, to choose the location to count.
- **Each count**: its name, location and any limit chosen, its products with the details above as
  they were when listed or scanned, every scan (the product, the quantity and the time) and what
  applying it changed. Countwise doesn't record who scanned.
- **Scanning with a phone.** A count has a private link that opens its scanner without a Shopify
  login. Anyone with the link can see the count's name and location. Until the count is finished
  they can also add scans, undo them, and see the name, SKU and stock of what they scan. The
  phone's camera picture is read on the phone and never sent: Countwise gets only the code and the
  quantity.
- **Shopify Flow**. When a completed count reduces inventory for any variant, Countwise
  sends Shopify Flow the count number, units removed, units added and number of skipped
  variants. The store can use these totals in its own workflows. Countwise sends no
  product names, location names, costs or scan details to Flow.
- **The store's Shopify address and plan**: the access tokens Shopify issues, with their expiry
  times and permissions, and whether the store is on Pro. Whether it is a development store is
  read for billing and not saved.

## Where it is kept, and sharing

Data is stored with Cloudflare (Workers and D1), which encrypts it at rest and in transit. A
store's data is used only for that store. The app's technical logs can contain a store's Shopify
address and are not kept. Until 30 December 2026 they were kept for seven days, with the IP
address, browser and approximate location of each request. The last of those are gone by
6 January 2027. Countwise does not sell or share data, uses no advertising, and does not use data to train AI
models. Payments for Countwise are handled by Shopify, which tells Countwise the store's plan,
never its payment details.

Our Shopify App Store listing uses Google Analytics, which uses cookies. It shows us visits to the
listing, the search or page that led there, clicks on Install, and visitors' approximate location,
browser and device. Google explains [how it uses this
data](https://policies.google.com/technologies/partner-sites). The app itself uses no analytics
service. We count stores in our own database to see how Countwise is used.

## How long it is kept

A count and its scans are kept until the store deletes it in the app. When a store uninstalls
Countwise, all of its data is deleted 48 hours later, on Shopify's request. Cloudflare's own
recovery copies are gone within 30 days after that.

## Contact

Questions about this policy or your data:
[support@spikoulas.com](mailto:support@spikoulas.com).
