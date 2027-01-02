---
layout: page
title: "StatFill: ANOVA, Regression & Statistical Analysis — Privacy Policy"
permalink: /privacy/statfill/
---

# StatFill: ANOVA, Regression & Statistical Analysis — Privacy Policy

Last updated: 29 December 2026

StatFill is an add-on for Google Sheets™ that computes statistics tables from a spreadsheet's
data. This policy says what it does with data, including the Google user data it receives.

## What Google user data StatFill accesses

- **The spreadsheet you use it in** (scope `spreadsheets.currentonly`). StatFill reads the ranges
  you enter or select, and writes each table to a new sheet or to the Output Range you choose
  there. It checks the destination for filled cells and asks before replacing them. From
  version 14 it also checks formulas in the input and output ranges before writing. To avoid
  disturbing array results it checks for formulas outside the Output Range, within the rectangle
  from A1 to the output's bottom right corner. It keeps no separate record of those surrounding
  formulas. It has no access to your other spreadsheets or files.
- **Your email address** (scope `userinfo.email`). It is how your purchase is found: StatFill looks
  up the Stripe customer with this email and, when you start a checkout, creates one. It is also
  shown in StatFill so you can check which Google account is used for your free analyses and
  purchase. Google's installation screen may also say the add-on can 'associate you with your
  personal info on Google'. That is Google's standard sign-in association; StatFill does not
  request, read or store your profile information.
- **Sidebars and menus** (scope `script.container.ui`), to show StatFill inside Sheets™.
- **Connections to outside services** (scope `script.external_request`), to exactly one: Stripe
  (`api.stripe.com`), to check purchases and sell the one-time unlock and the 7-day pass.

## How StatFill uses that data

- **Your cells** are read inside Google's Apps Script, and the tables and charts computed from them are
  written to your spreadsheet. They are not sent anywhere else and not stored by StatFill outside
  your spreadsheet.
- **Your settings** (your purchase status and your Stripe customer number) are kept in your own
  Google account's storage for the add-on.
- **Free allowance records**, in the same storage, keep which free allowance applies to your
  account and why, and how many of your free analyses are used (from version 11, in which month). The latest analysis adds a random
  identifier, a one-way fingerprint of the spreadsheet, ranges, cell values, options and output
  location, and its status, so a retry is not counted twice. From version 14 the fingerprint also
  covers sheet identifiers, formulas, displayed group labels and table dimensions.
- **Preview checks** from version 14 use Google's Apps Script user cache on both plans. For
  each spreadsheet, StatFill keeps a fingerprint of its identifier, a random preview identifier,
  the analysis fingerprint above, the filled-cell count, plan status, UTC month for free runs, any allowance receipt
  identifier and the expiry time. This lets StatFill check that a confirmation still matches.
  After a successful write, a completion marker with the preview identifier and expiry helps
  prevent a second write. Neither record keeps the actual cell values, formulas or results.
- **Interrupted analyses.** From version 14, when a free analysis uses a reservation, StatFill
  saves a recovery record in your Google account's add-on storage. It includes the random
  reservation identifier, a one-way fingerprint of the spreadsheet identifier, the tab's numeric
  identifier, output cell coordinates and start time. StatFill uses it to show where to check
  and to protect a running analysis. For older reservations without a location it saves only
  the identifier and time first noticed. Your decision updates the allowance count and status.
- **A count of your runs**: once StatFill is on the Marketplace, the same storage counts the
  analyses that worked, so that after one or more it can ask you, at most twice, whether you would review it.
  Once it has asked, the storage may also keep the date, so that at least a week passes before it asks
  again. It is used for nothing else.
- **Payments** are made on Stripe's checkout page. Stripe receives your email, card and the
  billing details the card needs (before version 12, Checkout also asked for a full billing address); StatFill never sees your card. We can see in Stripe your email, your billing country and
  your purchase, which we need to provide the service and to account for tax. Stripe's
  [Privacy Policy](https://stripe.com/privacy) applies.

StatFill uses Google user data only for the features above. It does not sell or rent it, does not
use it for advertising, and passes it to no one except as those features need: your email to
Stripe. StatFill has no servers of its own. The contents of your spreadsheets are never sent to us
or to anyone else. StatFill uses no analytics service; it counts in its own error log how many
accounts reach each usage step described below.

StatFill does not use Google user data, including data received from Google Workspace™ APIs, to
develop, improve or train AI or machine-learning models, generalized or personalized.

StatFill's use and transfer of information received from Google APIs adheres to the
[Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy),
including the Limited Use requirements.

## Who StatFill shares Google user data with

- **Stripe** (our payment processor, [Privacy Policy](https://stripe.com/privacy)) receives your
  email address, to find your purchase and, when you buy, to create your customer record and take
  the payment. Stripe receives nothing else of your Google user data: no spreadsheet content.
- Your cells are sent to no service but Google's.

Nothing else is shared, transferred or disclosed: StatFill does not sell, rent or trade Google user
data, and does not give it to advertisers, data brokers, analytics providers or any other third
party. We would disclose it only if the law required us to, and only what it required.

## How StatFill protects that data

- **Encryption in transit.** Everything StatFill sends or receives travels over HTTPS (TLS):
  between your browser and Google, and from Apps Script to Stripe.
- **Encryption at rest.** Your spreadsheet, StatFill's settings and its error log are stored by
  Google, which encrypts the data it stores. Your customer record is stored by Stripe, which
  encrypts it too.
- **Access controls.** StatFill runs inside Google's Apps Script, as you, with only the scopes above
  and only in the spreadsheet you open it in. We have no access to your spreadsheets or to your
  settings. Your customer record sits in our Stripe account, which only we can sign in to. StatFill
  reaches Stripe with a restricted key that stays on Google's servers and never reaches your
  browser.
- StatFill stores no copies of your cells outside the spreadsheet. The records above use
  one-way fingerprints. StatFill never stores your card details, Google password or sign-in tokens.
- **Errors**: when something fails, its error message (such as a Stripe error, or a sheet name or cell
  reference StatFill could not use; until 25 December 2026, in lines from before 26 November, also a
  column's heading) goes to StatFill's error log in
  Google Cloud™, which only we can read.
- **Usage steps**: each of these steps adds one line to the same error log, naming only StatFill
  and the step: the sidebar opens, it opens on the Pro offer, Unlock Pro is chosen, an analysis
  starts, an analysis stops at the free allowance, a finished analysis offers its result as a
  sentence with Pro. The line holds no spreadsheet content, sheet
  name, email address or file name. Google adds to every line in the log its own key for the
  account, which does not name you, is used only by StatFill and changes every 30 days. We use it only to count how many accounts reach each step, and never
  link it to payments, email addresses or other records.

## Keeping and deleting

- The error log, usage steps included, is deleted after 30 days.
- Each cached preview or completion marker has a lifetime of up to ten minutes. A new preview
  replaces the previous one for this account in this spreadsheet.
- StatFill normally removes the recovery record when the reservation is resolved. A leftover
  record has no automatic expiry. The next reserved write replaces it. The hold itself ends
  at the change of UTC month.
- Free allowance records have no automatic expiry. The next reserved analysis replaces the
  latest record without resetting the count. From version 11 the count starts again each month.
- Your settings and free allowance records stay in your Google account's storage for StatFill and
  contain no cell contents. Uninstalling StatFill (Extensions > Add-ons > Manage add-ons) stops it;
  removing it at https://myaccount.google.com/connections also ends its access to your account,
  after which nothing reads them. The tables StatFill wrote stay in your spreadsheet until you
  delete them.
- To have your data at Stripe deleted, write to us and we delete your Stripe customer. The records
  of your payments are kept for five years after the end of the financial year they belong to, as
  Danish bookkeeping law requires, and deleted after that.

## Contact

Questions about this policy or your data: [spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
