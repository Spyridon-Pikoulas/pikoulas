---
layout: page
title: "Stoplist: Checkout Blocklist — Privacy Policy"
permalink: /privacy/blocklist/
---

# Stoplist: Checkout Blocklist — Privacy Policy

Last updated: 24 December 2026

Stoplist is a Shopify app, made by Spyridon Pikoulas, that lets a store refuse checkout to buyers
it has blocked. This policy says what it does with data: the store's, and that of the buyers a
store reviews or blocks. The store decides whom to block; Stoplist processes their details on the store's
behalf and for nothing else.

## What Stoplist accesses and why

- **Orders a store reviews or blocks.** When a store reviews an order for blocking, or an
  order gets a Shopify Payments chargeback while automatic blocking is on, Stoplist reads the
  order’s email address, phone numbers and shipping address (first line, postcode and country)
  from Shopify (scopes `read_orders`, `read_shopify_payments_disputes`). A store can ask Stoplist
  to compare selected orders for repeated details. Stoplist does not save the comparison or add
  entries just because details match. A store can also enter an email, phone number or address
  by hand. Stoplist never reads names, billing addresses or payment details from Shopify.
- **Checking a detail.** A store can enter an email address, phone number or shipping address
  to find matches on its own list. Stoplist returns the matching entries without saving the
  submitted detail or keeping a record of the check.
- **Imported lists.** A store can paste email addresses and phone numbers for review. Stoplist
  processes the paste to identify repeated, invalid and already blocked contacts. The store
  sees masked contacts and chooses whether to add the new entries. Stoplist does not save the
  original paste in its database.
- **Chargebacks.** For each chargeback, the dispute's and order's numbers and the reason given.
- **The store's checkout rule** (scope `write_validations`), which Stoplist creates to run its
  check at checkout.
- **The store's address, plan and settings**: the access token Shopify issues at install, the
  message shown to blocked buyers, and whether automatic blocking is on.

## What is kept

Stoplist does not keep the email addresses, phone numbers or addresses it blocks. It turns each
one into a one-way code, made with a secret that is different for every store, and keeps that
code with a masked label for the store to recognise the entry (for example `j•••@gmail.com`), the
order number and the store's note.

When a store adds an email domain rule, Stoplist saves the domain so the store can
review and remove it. Only a code for that domain goes to the checkout rule.

If you open Pro plans from an order or a selection of orders, Stoplist puts an encrypted
code in the plan link and Shopify’s billing return link. It contains only the order ID or
IDs and an expiry time. It works for up to 15 minutes for the same staff member in the
same store. Stoplist doesn’t save the selection in its database. It reads the orders again
only when you choose to review them.

**Shopify Flow.** A store can send an order to Stoplist for review. The queue holds only the
store, Shopify order ID and time added. Queuing an order doesn’t read buyer details or block
anyone. Stoplist removes it when dismissed, on uninstall or when Shopify asks to erase that
order. Otherwise it leaves the queue after seven days and is deleted at the next daily cleanup.

To prevent a retry from adding the same order again, Stoplist separately keeps the store, a
hash of the Flow action run ID and the time received. This record contains no order ID.
Stoplist deletes it at the first daily cleanup after 36 hours or when Shopify asks to erase the
store, whichever comes first.

## At checkout

Shopify runs Stoplist's check inside its own checkout. The check turns the buyer's email, phone
and delivery address into codes the same way and compares them with the store's list; it also
checks whether the buyer's customer account carries the store's `blocklist` tag. It runs
entirely within Shopify: checkout details are not sent to Stoplist, and no record of checkouts is
kept. A buyer who matches is shown the store's message and cannot complete the order.

## Where it is kept, and sharing

Data is stored with Cloudflare (Workers and D1), which encrypts it at rest and in transit. Each
store’s list is used only for that store’s checks and checkout. Lists are never shared or combined between
stores. Stoplist does not sell or share data, uses no advertising, and does not use
data to train AI models. Payments for Stoplist are handled by Shopify, which tells Stoplist the
store's plan, never its payment details.

Our Shopify App Store listing uses Google Analytics, which uses cookies. It shows us visits to the
listing, the search or page that led there, clicks on Install, and visitors' approximate location,
browser and device. The app itself uses no analytics. Google explains
[how it uses this data](https://policies.google.com/technologies/partner-sites).

## How long it is kept

An entry stays until the store removes it. When Shopify passes on a buyer's request to erase their
data, Stoplist deletes the entries for that buyer's email and phone and everything taken from the
orders named in the request. When a store uninstalls Stoplist, all of its data is deleted 48 hours
later, on Shopify's request. Cloudflare's own recovery copies are gone within 30 days after that.

## If you were refused at checkout

Stoplist blocks only buyers a store chose to block, or whose order got a chargeback at a store
that turned automatic blocking on. Contact the store: it can see why you are on its list and
remove you in one click. You can also write to us, and we will pass your request on to the store.

## Contact

Questions about this policy or your data:
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
