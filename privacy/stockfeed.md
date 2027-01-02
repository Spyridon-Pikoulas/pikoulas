---
layout: page
title: "Stockfeed: Supplier Stock Sync — Privacy Policy"
permalink: /privacy/stockfeed/
---

# Stockfeed: Supplier Stock Sync — Privacy Policy

Last updated: 30 December 2026

Stockfeed is a Shopify app, made by Spyridon Pikoulas, that sets a store's stock from its
suppliers' stock files. This policy says what it does with the store's data. Stockfeed reads
nothing about the store's customers or orders.

## What Stockfeed accesses and why

- **The store's products and stock** (scopes `read_products`, `write_products`, `read_inventory`,
  `write_inventory`): each variant's SKU, name, vendor and price, and its stock at the location a
  feed uses. Stockfeed compares them with the supplier's file and sets the stock, and the price
  when the store asks it to. It keeps only the changes described below.
- **The store's locations** (`read_locations`): their names, to choose where a feed sets stock.
- **The supplier files**: Stockfeed downloads each file from the address the store gives it. While
  a run is under way it keeps the file's rows, with every column in them, and then the SKUs, stock
  and prices it read; when the run ends, both are deleted.
- **What each run did**: when it ran, how many rows it read and matched, why it failed if it did,
  and up to 200 changes it made or would make (variant name, SKU, before and after), so the store
  can see them.
- **The feeds**: each one's name, location, settings, schedule and column headings, and the file's
  address, including any key or password in it.
- **The store's Shopify address and plan**: the access tokens Shopify issues, with their expiry
  times and permissions, and whether the store is on Pro. Whether it is a development store is
  read for billing and not saved.

When a supplier update fails, Stockfeed sends Shopify Flow the feed number, run number and
failure category so the store can run a workflow it chooses. The event excludes supplier links,
file contents and product details.

## Where it is kept, and sharing

Data is stored with Cloudflare (Workers and D1), which encrypts it at rest and in transit. A
store's data is used only for that store. The app's technical logs can contain a store's Shopify
address and are not kept. Until 30 December 2026 they were kept for seven days, with the IP
address, browser and approximate location of each request. The last of those are gone by
6 January 2027. Stockfeed does not sell or share data, uses no advertising, and does not use data to train AI
models. It sends no store data to the suppliers: it only downloads their files, and the request
names Stockfeed, not the store. Payments for Stockfeed are handled by Shopify, which tells
Stockfeed the store's plan, never its payment details.

Our Shopify App Store listing uses Google Analytics, which uses cookies. It shows us visits to the
listing, the search or page that led there, clicks on Install, and visitors' approximate location,
browser and device. Google explains [how it uses this
data](https://policies.google.com/technologies/partner-sites). The app itself uses no analytics
service. We count stores in our own database to see how Stockfeed is used.

## How long it is kept

A feed's last 10 runs and their changes are kept; older ones are deleted. A deleted feed's runs go
with it. When a store uninstalls Stockfeed, all of its data is deleted 48 hours later, on
Shopify's request. Cloudflare's own recovery copies are gone within 30 days after that.

## Contact

Questions about this policy or your data:
[support@spikoulas.com](mailto:support@spikoulas.com).
