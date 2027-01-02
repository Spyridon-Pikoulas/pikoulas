---
layout: page
title: "Stoplist: Block Customers — Privacy Policy"
permalink: /privacy/blocklist/
---

# Stoplist: Block Customers — Privacy Policy

Last updated: 31 December 2026

Stoplist is a Shopify app, made by Spyridon Pikoulas, that lets a store refuse checkout to buyers
it has blocked and to orders that match rules it has set. This policy says what it does with data:
the store's, and that of the buyers a store reviews or blocks. The store decides whom to block;
Stoplist processes their details on the store's behalf and for nothing else.

## What Stoplist accesses and why

- **Orders a store reviews or blocks.** When a store reviews an order for blocking, or an
  order gets a Shopify Payments chargeback while automatic blocking is on, as it is from the
  day a store installs Stoplist, Stoplist reads the order’s email address, phone numbers and
  shipping address (first line, postcode and country) from Shopify (scopes `read_orders`, `read_shopify_payments_disputes`). A store can ask Stoplist
  to compare selected orders for repeated details. Stoplist does not save the comparison or add
  entries just because details match. A store can also enter an email, phone number or address
  by hand. Stoplist never reads names, billing addresses or payment details from Shopify.
- **Recent orders.** When a store is about to block an email address, email domain, phone number, address,
  postcode or country, to import a list, or asks how many orders used a disposable email address, Stoplist looks
  for those details in the store's orders from the last 60 days and shows how many match. It reads only the
  kind of detail being blocked, with each order's ID, number and date, shows links to up to five matching
  orders, and keeps nothing from this check.
- **Rules.** A store can refuse a whole email domain, every order delivered to a postcode or country, and email
  addresses from a public list of disposable email domains. The rules look only at the email address and the
  delivery address, not at where the buyer is.
- **Exceptions.** A store can let one buyer through all of these rules by their email address or phone number,
  typed by the store or taken from an order it chooses. Stoplist then reads the order's email address, phone
  numbers and shipping address, to find a contact to save and to check that none of them is blocked. When a store
  has exceptions, the check of recent orders for a rule also reads the email address and phone numbers, to leave
  those buyers out.
- **Checking a detail.** A store can enter an email address, phone number or shipping address
  to find matches on its own list, rules and exceptions. Stoplist returns what matches without saving the
  submitted detail or keeping a record of the check.
- **Imported lists.** A store can paste email addresses and phone numbers for review. Stoplist
  processes the paste to identify repeated, invalid and already blocked contacts. The store
  sees masked contacts and chooses whether to add the new entries. Stoplist does not save the
  original paste in its database.
- **Chargebacks.** The order's number and the reason given. A store can choose to have only chargebacks
  for fraud blocked automatically, and which of the order's details. If Stoplist can't read the order, it
  keeps the dispute's number, the order's ID and the date it arrived, until the store dismisses it
  or the data is erased. The page for reviewing chargebacks reads their status and dates from
  Shopify and doesn't save them.
- **The store's checkout rule** (scope `write_validations`), which Stoplist creates to run its
  check at checkout.
- **The store's Shopify address and settings**: the access tokens Shopify issues, with their expiry
  times and permissions, the message shown to blocked buyers, the ID of the checkout rule, and
  whether automatic blocking is on, for which chargebacks and which details, and whether disposable
  email addresses are refused. The store's plan is read from Shopify and not saved.
- **First opening.** If chargebacks reach Stoplist before a store first opens it, Stoplist keeps the
  date of that first opening, to tell the store when automatic blocking began.
- **Review requests.** After a store blocks a buyer, Stoplist may ask Shopify to show its review
  window. Stoplist keeps the store's Shopify address, the date and Shopify's answer, for example
  that the window was shown, that the store was asked recently or that it has already left a review.
  Stoplist uses this only to see whether the request works. The browser tab remembers that it has
  asked until it is closed.

## What is kept

Stoplist does not keep the email addresses, phone numbers or addresses it blocks. It turns each
one into a code made with a secret that is different for every store, and keeps that code, not the
detail itself, with the type of detail, how and when it was added, the order's number and ID, the store's note
and a masked label for the store to recognise the entry. The label is for example `j•••@gmail.com`,
the last three digits of a phone number, or the first characters of the street and postcode with
the country.

Email domain, postcode and country rules name no buyer, so Stoplist saves them readable for the store to
review and remove. Only a code for each goes to the checkout rule. A store can turn an entry off without
removing it. Stoplist then keeps the entry and that it is off, and takes its code out of the checkout rule.

For a buyer it lets through, Stoplist keeps the same as for a blocked one: the code, a masked label, the date,
the store's note, and the order's number and ID if it came from an order.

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
and delivery address, and the email's domain and the delivery postcode and country, into codes the same
way and compares them with the store's list. If the store refuses disposable email addresses, it also
compares the email's domain with the public list, which is built into the check. It also checks whether
the buyer's customer account carries the store's `blocklist` tag. It runs
entirely within Shopify: checkout details are not sent to Stoplist, and no record of checkouts is
kept. A buyer who matches the list, a rule or the tag is shown the store's message and cannot complete the
order. A buyer the store has made an exception for isn't refused by a rule, only by the list or the tag.

## Where it is kept, and sharing

Data is stored with Cloudflare (Workers and D1), which encrypts it at rest and in transit. The
store's checkout rule is kept by Shopify, with the codes, the secret they are made with and the
message. The app's technical logs can contain a store's Shopify address and are not kept. Each
store’s list is used only for that store’s checks and checkout. Lists are never shared or combined between
stores. Stoplist does not sell or share data, uses no advertising, and does not use
data to train AI models. Payments for Stoplist are handled by Shopify, which tells Stoplist the
store's plan, never its payment details.

Our Shopify App Store listing uses Google Analytics, which uses cookies. It shows us visits to the
listing, the search or page that led there, clicks on Install, and visitors' approximate location,
browser and device. Google explains
[how it uses this data](https://policies.google.com/technologies/partner-sites). The app itself uses
no analytics service. We count stores and entries in our own database to see how Stoplist is used.

## How long it is kept

An entry or an exception stays until the store removes it, and an entry also stays while it is turned
off. When Shopify passes on a buyer's request to erase their data, Stoplist deletes the entries and
exceptions for that buyer's email and phone and everything taken from the orders named in the request.
If Stoplist can't reach the store at that moment, the codes stay in its checkout rule until the list is next updated. When a store uninstalls Stoplist, all of its data is deleted 48 hours
later, on Shopify's request. Cloudflare's own recovery copies are gone within 30 days after that.

## If you were refused at checkout

Being refused doesn't always mean that a store has blocked you. A store's checkout refuses:

- buyers the store chose to block, and buyers whose order got a chargeback at a store where automatic
  blocking is on
- email addresses at a domain the store refuses, or at a disposable email service if the store refuses those
- orders delivered to a postcode or country the store refuses
- customers the store has tagged `blocklist`

Contact the store: it can check your details against its list and rules, turn off or remove what stopped you,
or make an exception for you.

You can also write to us, and we will pass your request on to the store.

## Contact

Questions about this policy or your data:
[support@spikoulas.com](mailto:support@spikoulas.com).
