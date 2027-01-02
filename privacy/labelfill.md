---
layout: page
title: "LabelFill: Print Address, Mailing & Barcode Labels - Privacy Policy"
permalink: /privacy/labelfill/
---

# LabelFill: Print Address, Mailing & Barcode Labels - Privacy Policy

Last updated: 30 December 2026

LabelFill prints rows of a list on labels, as a PDF: in Google Sheets™ from the spreadsheet where you
use it and in Google Docs™ from the spreadsheet you choose. This policy explains its use of data.

## What Google user data LabelFill accesses

- **The current spreadsheet** (`spreadsheets.currentonly`): the range you select, or else the
  used range of the tab you are on or choose, its displayed cell values and headings, the names of the tabs, which of
  those rows the tab's filter hides (unless you keep them), and identifiers needed to
  check that the source has not changed. This does not grant access to the rest of your spreadsheets
  or Drive.
- **A spreadsheet you choose from Google Docs™** (`drive.file`): when you use
  LabelFill in a document, the one spreadsheet you pick in Google's Picker, read through Google's
  Sheets API: its tab names, the displayed values and headings of the tab you load, which of those
  rows its filter hides (unless you keep them), and identifiers needed to check that the source has
  not changed. LabelFill does not change that spreadsheet or open any other Drive™ file.
- **Your email address** (`userinfo.email`): to find your plan in Stripe and create a customer when
  you start checkout. LabelFill displays it so you can check which Google account is used for your
  selected source and billing. Google's installation screen may also say the add-on can 'associate
  you with your personal info on Google'. That is Google's standard sign-in association; LabelFill
  does not request, read or store your profile information.
- **Menus and windows** (`script.container.ui`): to show LabelFill inside Sheets™ and Docs™, in Docs™
  with Google's Picker.
- **External connections** (`script.external_request`): to `api.stripe.com`, to check your purchase
  and create a hosted checkout, and in Docs™ to Google's Sheets API
  (`sheets.googleapis.com`), to read the spreadsheet you chose. No spreadsheet content is sent to
  Stripe.

## How LabelFill uses that data

LabelFill reads the displayed values of your list without changing its cells. It suggests a label from the
column headings, and you choose the columns, your own text, a picture, a QR code or barcode, the label sheet and
where on it to start. The list, the preview and the PDF are processed within Google's services and your browser,
using bundled fonts and software. They are not sent to a separate address, font, barcode, PDF or AI service. Where
the bundled fonts lack a script, your browser draws that text with your device's own fonts. The PDF downloads
only when you ask for it; LabelFill does not save it to Drive.

- Your list, the preview and the PDF remain in the open window's memory. Closing it clears that working copy;
  a file you downloaded remains on your device until you delete it.
- **For your next labels, LabelFill keeps in your Google account's add-on storage** the design of your last PDF
  (its own text, its picture and the headings of the columns it prints), the label sheet, the next free label on it
  and your printer's shift, any design you save by name (the same things), and the sizes you type for your own
  sheet. It keeps no row of your list and no PDF. **Help > Forget all of it** deletes all of this, and Delete
  removes a saved design.
- Up to 1 December 2026 LabelFill kept there the free labels or sheets used, one latest output record (a random
  identifier, a one-way fingerprint, counts and times) and which free allowance applied; the next time you open
  LabelFill deletes them.
- Your plan status and Stripe customer identifier are cached in your Google account's add-on
  storage. LabelFill counts successful runs until it requests a review, then records that it
  has asked and, from version 23, when. A run succeeds when the PDF is ready to download.
  LabelFill asks at most twice, the second time at least 7 days after the first.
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
  and hosts its window, add-on storage and operational error logs. Your list is
  delivered to your own browser to prepare the preview and PDF.
- **Stripe** receives your Google account email to look up your purchase and, if you start
  checkout, create its customer and payment records. Purchase checks can happen when you open
  LabelFill, even without starting checkout. Stripe also receives the payment information you
  supply directly. It receives no spreadsheet content, headings, designs, source identifiers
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
window opens, Unlock Pro is chosen, a PDF is requested, a PDF is refused at the free size. The line
holds no spreadsheet content, email address or file name. Google adds to every line in the
log its own key for the account, which does not name you, is used only by LabelFill and changes
every 30 days. We use it only to count how many accounts reach each step, and never link it to
payments, email addresses or other records.

## Keeping and deleting

- Closing the window clears its working copy of the list, the preview and the PDF. Delete downloaded files from
  your device when you no longer need them.
- The plan cache, and the designs, label sheets and shift described above until you forget them, remain in your
  Google account's add-on storage. They contain no row of your list. We cannot read that storage.
- Uninstalling LabelFill stops it; removing its connection at
  https://myaccount.google.com/connections ends its account access. Neither action deletes your
  spreadsheet or PDFs you downloaded.
- Error logs, usage steps included, are deleted after 30 days.
- To request deletion of your Stripe customer record, write to us. Payment records are retained
  for five years after the end of their financial year, as Danish bookkeeping law requires.
  Deleting the customer record can prevent restoring your paid entitlement.

## Contact

[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com)
