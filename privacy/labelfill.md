---
layout: page
title: "LabelFill: Print Address & Mailing Labels - Privacy Policy"
permalink: /privacy/labelfill/
---

# LabelFill: Print Address & Mailing Labels - Privacy Policy

Last updated: 23 December 2026

LabelFill turns address rows into a printable PDF: in Google Sheets™ from the spreadsheet where you
use it and, from LabelFill 17, in Google Docs™ from the spreadsheet you choose. This policy explains its use of data.

## What Google user data LabelFill accesses

- **The current spreadsheet** (`spreadsheets.currentonly`): the range you select, or the current
  tab's used range if you explicitly choose it, its displayed cell values and headings, which of
  those rows the tab's filter or slicers hide (unless you keep them), and identifiers needed to
  check that the source has not changed. This does not grant access to the rest of your spreadsheets
  or Drive.
- **A spreadsheet you choose from Google Docs™** (`drive.file`, from LabelFill 17): when you use
  LabelFill in a document, the one spreadsheet you pick in Google's Picker, read through Google's
  Sheets API: its tab names, the displayed values and headings of the tab you load, which of those
  rows its filter hides (unless you keep them), and identifiers needed to check that the source has
  not changed. LabelFill does not change that spreadsheet or open any other Drive™ file.
- **Your email address** (`userinfo.email`): to find your plan in Stripe and create a customer when
  you start checkout. LabelFill displays it so you can check which Google account is used for your
  selected source and billing. Google's installation screen may also say the add-on can 'associate
  you with your personal info on Google'. That is Google's standard sign-in association; LabelFill
  does not request, read or store your profile information.
- **Menus and sidebars** (`script.container.ui`): to show LabelFill inside Sheets™ and (in Docs™,
  from LabelFill 17) Docs™, and Google's Picker in a dialog.
- **External connections** (`script.external_request`): to `api.stripe.com`, to check your purchase
  and create a hosted checkout, and (in Docs™, from LabelFill 17) to Google's Sheets API
  (`sheets.googleapis.com`), to read the spreadsheet you chose. No spreadsheet content is sent to
  Stripe.

## How LabelFill uses that data

LabelFill reads the displayed values of the selected range or tab without changing its cells.
From LabelFill 18, the sidebar can suggest an address layout from column headings. It matches
the headings in your browser and uses a loaded row to show sample text. No outside service
receives the headings or sample for this purpose. The suggestion is not saved.

You choose the address columns, line arrangement, label stock and starting slot. You can also
enter custom sheet sizes and a shift for your printer. Addresses and the PDF are processed within Google's
services and your browser, using bundled fonts and PDF software. They are not sent to a separate
address, font, PDF or AI service. The PDF downloads only when you click its download link; it is not
saved to Drive by LabelFill.

- The selected addresses, preview and generated PDF remain in the open sidebar's memory. Closing
  it clears that working copy; a file you downloaded remains on your device until you delete it.
- LabelFill keeps no record of your labels or your PDFs. The sizes you type for your own sheet
  (page, labels across and down, label size, margins and gaps) are kept in your Google account's add-on storage
  for the next time, with no address; making labels on another sheet of your own replaces them, and Forget these
  sizes deletes them. Up to 1 December 2026
  it kept, in your Google account's add-on storage, the free labels or sheets used, one latest
  output record (a random identifier, a one-way fingerprint, counts and times) and which free
  allowance applied; the next time you open LabelFill deletes them.
- Your plan status and Stripe customer identifier are cached in your Google account's add-on
  storage. LabelFill counts successful runs until it requests a review, then records that it
  has asked. A run succeeds when the PDF is ready to download. LabelFill normally asks once.
  If you received the older prompt, you may see one more request in the sidebar.
- Payments happen on Stripe's checkout page. Stripe receives your email, payment details and the billing details the card needs (before version 14, Checkout also asked for a full billing address). LabelFill never receives your card details. We can see your customer and
  payment records in Stripe for support and accounting. Stripe's
  [Privacy Policy](https://stripe.com/privacy) applies.

LabelFill has no address database or PDF server of its own. We cannot read your spreadsheets or
their add-on storage. Spreadsheet content is not sent to us or an analytics provider. It is not
sold, rented, used for advertising, or used to develop, improve or train AI or machine-learning
models, generalized or personalized.

LabelFill's use and transfer of information received from Google APIs adheres to the
[Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy),
including the Limited Use requirements.

## Sharing, transfer and disclosure of Google user data

LabelFill does not sell or rent Google user data. It shares, transfers or discloses that data only
as described here:

- **Google** processes your spreadsheet and account sign-in, runs LabelFill on Google Apps Script,
  and hosts its sidebar, add-on storage and operational error logs. Selected addresses are
  delivered to your own browser to prepare the preview and PDF.
- **Stripe** receives your Google account email to look up your purchase and, if you start
  checkout, create its customer and payment records. Purchase checks can happen when you open
  LabelFill, even without starting checkout. Stripe also receives the payment information you
  supply directly. It receives no spreadsheet addresses, headings, content, source identifiers
  or links.
- **Spyridon Pikoulas, LabelFill's developer**, can access the Stripe customer/payment records
  and Google Cloud operational error logs described in this policy for support, accounting and
  troubleshooting. We cannot read your spreadsheets or their add-on storage.

LabelFill does not send Google user data to any other service. We do not disclose it to advertisers,
data brokers or analytics providers. We would disclose information we hold only if the law
required it, and only what it required.

## How LabelFill protects data

Connections between your browser, Google and Stripe use HTTPS (TLS). Google and Stripe encrypt
the data they store. LabelFill runs as you with access to the current spreadsheet, rather than
all your spreadsheets. The restricted Stripe key stays on Google's servers and never reaches
your browser. Only we can sign in to our Stripe account.

Operational errors are recorded in Google Cloud™ logs, accessible to us, with 30-day retention.
LabelFill does not deliberately log selected cell contents. It never stores your Google password,
card details or sign-in tokens.

Each of these usage steps adds one line to the same logs, naming only LabelFill and the step: the
sidebar opens, Unlock Pro is chosen, a PDF is requested, a PDF is refused at the free size. The line
holds no address, spreadsheet content, email address or file name. Google adds to every line in the
log its own key for the account, which does not name you, is used only by LabelFill and changes
every 30 days. We use it only to count how many accounts reach each step, and never link it to
payments, email addresses or other records.

## Keeping and deleting

- Closing the sidebar clears its working addresses, preview and PDF. Delete downloaded files from
  your device when you no longer need them.
- Account-level plan caches, and your own sheet's sizes until you forget them, remain in your Google account's
  add-on storage. They contain no raw
  spreadsheet contents. We cannot read that storage.
- Uninstalling LabelFill stops it; removing its connection at
  https://myaccount.google.com/connections ends its account access. Neither action deletes your
  spreadsheet or PDFs you downloaded.
- Error logs, usage steps included, are deleted after 30 days.
- To request deletion of your Stripe customer record, write to us. Payment records are retained
  for five years after the end of their financial year, as Danish bookkeeping law requires.
  Deleting the customer record can prevent restoring your paid entitlement.

## Contact

[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com)
