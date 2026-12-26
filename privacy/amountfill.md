---
layout: page
title: "AmountFill: Spell Number, Money to Words & Rupees — Privacy Policy"
permalink: /privacy/amountfill/
---

# AmountFill: Spell Number, Money to Words & Rupees — Privacy Policy

Last updated: 23 December 2026

AmountFill is an add-on for Google Sheets™ that spells the amounts in your spreadsheet in words.
With **Check the selected words** in the sidebar, it can also compare figures and words.
This policy says what it does with data, including the Google user data it receives.

## What Google user data AmountFill accesses

- **The spreadsheet you use it in** (scope `spreadsheets.currentonly`). AmountFill reads the cells you
  select and the cells its formulas are given, the cells to the right of a selection to find an empty
  column, and the spreadsheet's locale, to choose a currency and a way of counting. It finds its own
  formulas and the cells showing its Pro line. When you spell a column it writes one formula or
  the words as text in the empty column. It adds a sample tab if you ask for one. It has no access
  to your other spreadsheets or files.
- **With Check.** AmountFill reads the two columns you select on the same tab to compare figures
  and words. Checking changes nothing. Clicking a result selects its cell. Before writing words,
  AmountFill also checks formulas from A1 through the bottom right of the proposed output to avoid
  breaking existing arrays. On request it creates a results tab and writes words starting at A1.
  A live formula there refers back to the source tab.
- **Formula refresh** can run after a purchase or when you open AmountFill with Pro and cells
  still show the Pro message. Before version 3, AmountFill cleared matching cells and then restored
  their formulas. From version 3, it temporarily adds or removes an empty text argument in
  `SPELLNUMBER` and `SPELLMONEY` calls to make Sheets recalculate. It then tries to restore the
  original formulas. If interrupted, the extra argument may remain visible. With Check, you can
  also request this refresh using **Spell them again** when earlier Pro messages remain.
- **Your email address** (scope `userinfo.email`). It is how your purchase is found: AmountFill looks
  up the Stripe customer with this email and, when you start a checkout, creates one. It is also shown
  in AmountFill so you can check which Google account is used for your purchase. Google's installation
  screen may also say the add-on can 'associate you with your personal info on Google'. That is
  Google's standard sign-in association; AmountFill does not request, read or store your profile
  information.
- **Sidebars and menus** (scope `script.container.ui`), to show AmountFill inside Sheets.
- **Connections to outside services** (scope `script.external_request`), to exactly one: Stripe
  (`api.stripe.com`), to check purchases and sell the one-time unlock.

## How AmountFill uses that data

- **Your amounts and words** are processed inside Google’s Apps Script. AmountFill writes requested
  results in the spreadsheet. With Check, the sidebar shows differences and unreadable rows.
  AmountFill keeps no copy of the checked rows outside your spreadsheet.
- **In the spreadsheet.** AmountFill stores the formulas or words it writes and any requested sample
  or results tab. The spreadsheet’s add-on storage also holds an access date 30 days from the last
  successful purchase verification in that spreadsheet. Opening with a cached result does not
  extend the date. Until it passes, version 3 formulas can spell amounts over 999 for anyone who
  opens that spreadsheet. With Check, anyone using AmountFill there can run longer checks. The date
  contains no email, cell contents or buyer identity.

- **Your settings** (your purchase status and your Stripe customer number) are kept in your own Google
  account's storage for the add-on, with a mark that the deletion described under PrintFill below has
  been done.
- **Review requests.** AmountFill from version 2 keeps no run count for review requests, including
  earlier uses of PrintFill from the menu. Earlier standalone PrintFill versions may have stored one.
- **PrintFill.** AmountFill replaces PrintFill on the same Marketplace listing. PrintFill's QR
  codes, barcodes and labels retired from the menu at 00:00 UTC on 23 December 2026.
  [PrintFill's privacy policy](/privacy/printfill/) describes the data they use.
  The records stay in your account until your next verified use. From version 3, the first verified use of AmountFill at or after the cutoff clears
  PrintFill's free allowance and usage counts, latest label and cell job records, any old review
  count and the shared billing cache. If cleanup fails, AmountFill retries on your next verified
  use. AmountFill can cache your purchase status and Stripe customer number again. Your purchases,
  spreadsheet and downloaded files are unaffected.
- **Payments** are made on Stripe's checkout page. Stripe receives your email and payment
  details. Before AmountFill version 3, checkout required your full billing address. From version 3,
  Stripe asks for billing address details as needed, including for any checkout started
  from PrintFill in the AmountFill menu before retirement. AmountFill never sees your card. We can see your email,
  purchase and any billing details collected in Stripe for support and accounting. Stripe's
  [Privacy Policy](https://stripe.com/privacy) applies.

AmountFill uses Google user data only for the features above. It does not sell or rent it, does not
use it for advertising, and passes it to no one except as those features need: your email to Stripe.
AmountFill has no servers of its own. The contents of your spreadsheets are never sent to us or to
anyone else. AmountFill uses no analytics service; it counts in its own error log how many accounts
reach each usage step described below.

AmountFill does not use Google user data, including data received from Google Workspace™ APIs, to
develop, improve or train AI or machine-learning models, generalized or personalized.

AmountFill's use and transfer of information received from Google APIs adheres to the
[Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy),
including the Limited Use requirements.

## Who AmountFill shares Google user data with

- **Stripe** (our payment processor, [Privacy Policy](https://stripe.com/privacy)) receives your email
  address, to find your purchase and, when you buy, to create your customer record and take the
  payment. Stripe receives nothing else of your Google user data: no amounts and no words.
- **People you share the spreadsheet with** see the formulas and words, as they see the rest of it.
- Your spreadsheet is sent to no service but Google's.

Nothing else is shared, transferred or disclosed: AmountFill does not sell, rent or trade Google user
data, and does not give it to advertisers, data brokers, analytics providers or any other third
party. We would disclose it only if the law required us to, and only what it required.

## How AmountFill protects that data

- **Encryption in transit.** Everything AmountFill sends or receives travels over HTTPS (TLS): between
  your browser and Google, and from Apps Script to Stripe.
- **Encryption at rest.** Your spreadsheet, AmountFill's storage in it, its settings and its error log
  are stored by Google, which encrypts the data it stores. Your customer record is stored by Stripe,
  which encrypts it too.
- **Access controls.** AmountFill runs inside Google's Apps Script, with only the scopes above and only
  in the spreadsheet you open it in. We have no access to your spreadsheets or your settings. Your
  customer record sits in our Stripe account, which only we can sign in to. AmountFill reaches Stripe
  with a restricted key that stays on Google's servers and never reaches your browser.
- **Never stored**: your amounts, anywhere outside your spreadsheet; your card details; and your Google
  password or sign-in tokens.
- **Errors**: when something fails, its error message (such as a Stripe error) goes to AmountFill's
  error log in Google Cloud™, which only we can read.
- **Usage steps.** The log names AmountFill and the step. In version 3 these steps include opening
  the sidebar, seeing the offer, choosing Unlock Pro, spelling a column, reaching the free size
  limit or a formula showing the Pro message. With Check they include opening the sidebar, choosing
  Unlock Pro, spelling a column, checking two columns, reaching the free check limit and seeing the
  offer there. These lines contain no spreadsheet content, amount, email address or file name.
  Google adds to each line a key specific to AmountFill that changes every 30 days. It does not
  name you. We use it only to count accounts reaching each step and never link it to payments,
  email addresses or other records.

## Keeping and deleting

- The error log, usage steps included, is deleted after 30 days.
- The formulas, words and any sample or results tabs are part of the spreadsheet and stay until
  you change or delete them. So does the date in its storage, which does nothing once it has passed. Deleting the
  spreadsheet deletes them.
- Your settings contain no spreadsheet content. Uninstalling AmountFill (Extensions > Add-ons > Manage
  add-ons) stops it; removing it at https://myaccount.google.com/connections also ends its access to
  your account, after which nothing reads them.
- To have your data at Stripe deleted, write to us and we delete your Stripe customer. The records of
  your payments are kept for five years after the end of the financial year they belong to, as Danish
  bookkeeping law requires, and deleted after that.

## Contact

Questions about this policy or your data: [spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
