---
layout: page
title: "Twinstock: Multi Store Sync — Privacy Policy"
permalink: /privacy/twinstock/
---

# Twinstock: Multi Store Sync — Privacy Policy

Last updated: 30 December 2026

Twinstock is a Shopify app, made by Spyridon Pikoulas, that keeps the stock of a merchant's own
stores in step. This policy says what it does with the stores' data. Twinstock reads nothing about
the stores' customers or orders.

## What Twinstock accesses and why

- **The store's name and locations** (`read_locations`): the name to show which stores are
  linked, the locations to choose the one whose stock takes part.
- **The store's products and stock** (`read_products`, `read_inventory`, `write_inventory`): each
  variant's title, SKU and stock at that location, and whether it tracks stock. Twinstock compares
  them with the linked stores' and changes the stock to pass on what changed in another store.
- **The link**: which stores are in it, when each joined, the location each one uses, the SKUs
  they share, and which store's stock it started from.
- **The changes it passed on**: the SKU, the product's title, the store it came from, the figures
  before and after, when, and why any of them failed.
- **The store's Shopify address and plan**: the access tokens Shopify issues, with their expiry
  times and permissions, and whether the store is on Pro. Whether it is a development store is
  read for billing and not saved.

The stores in a link see each other's store and location names, the titles, SKUs and stock of the
products they share, and the log of changes passed on, in the app. A store joins a link only with
a code made in a store already in it.

## Where it is kept, and sharing

Data is stored with Cloudflare (Workers and D1), which encrypts it at rest and in transit. A
store's data is used only for that store and the stores it is linked with. The app's technical logs
can contain a store's Shopify address and are not kept. Until 30 December 2026 they were kept for
seven days, with the IP address, browser and approximate location of each request. The last of
those are gone by 6 January 2027. Twinstock does not sell or share data, uses no advertising, and
does not use data to train AI models. Payments for Twinstock are handled by Shopify, which tells
Twinstock the store's plan, never its payment details.

Our Shopify App Store listing uses Google Analytics, which uses cookies. It shows us visits to the
listing, the search or page that led there, clicks on Install, and visitors' approximate location,
browser and device. Google explains [how it uses this
data](https://policies.google.com/technologies/partner-sites). The app itself uses no analytics
service. We count stores in our own database to see how Twinstock is used.

## How long it is kept

While the link syncs, the log of changes keeps 30 days. If syncing stops, the last changes can
stay until it starts again or the store uninstalls. A store's products and stock are deleted from
Twinstock when it leaves its link. When a store uninstalls Twinstock, it leaves its link at once,
and all of its data is deleted 48 hours later, on Shopify's request. Cloudflare's own recovery
copies are gone within 30 days after that.

## Contact

Questions about this policy or your data:
[support@spikoulas.com](mailto:support@spikoulas.com).
