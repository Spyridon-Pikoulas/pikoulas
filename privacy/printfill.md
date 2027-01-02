---
layout: page
title: "PrintFill: QR Code & Barcode Labels - Privacy Policy"
permalink: /privacy/printfill/
---

# PrintFill: QR Code & Barcode Labels - Privacy Policy

Last updated: 23 December 2026

**PrintFill for Google Sheets™ retired on 23 December 2026 at 00:00 UTC.** [AmountFill](/amountfill/)
took its place on the same Google Workspace Marketplace listing. [AmountFill’s privacy
policy](/privacy/amountfill/) applies to AmountFill. PrintFill’s tools are no longer available from
the menu. The following policy covers earlier PrintFill use, any copies still installed and the
account records that remain until your next verified use of AmountFill.

PrintFill turns rows in the Google Sheets™ spreadsheet where you use it into QR or Code 128 codes,
written into cells beside the rows or as labels and downloadable PDF/PNG files. This policy
explains its use of data.

## What Google user data PrintFill accesses

- **The current spreadsheet** (`spreadsheets.currentonly`): the cells you select, or the current
  tab's used range when you explicitly choose it; displayed values, optional headings and
  identifiers needed to check the source before output. For codes in cells, it also reads the
  cells of the column you choose, to check they are empty or hold earlier codes, then writes the
  code images there, a heading, and the rows' and column's sizes. It does not grant access to the
  rest of your spreadsheets or Drive.
- **Your email address** (`userinfo.email`): to find your purchase in Stripe and create a customer
  when you start checkout. PrintFill displays it so you can check which Google account is used
  for your source, total free allowance and billing. It checks that account before operations.
  Google's installation screen may also say the add-on can 'associate you with your personal info on
  Google'. That is Google's standard sign-in association; PrintFill does not request, read or store
  your profile information.
- **Menus and sidebars** (`script.container.ui`): to show PrintFill inside Sheets™.
- **External connections** (`script.external_request`): only to `api.stripe.com`, to check your
  purchase and create a hosted checkout. No spreadsheet contents or codes are sent to Stripe.

## How PrintFill uses that data

PrintFill reads source rows without changing their cells. For labels, you map columns to the exact
displayed code payload, one-line caption and output filename ID, choose a supported label layout
and check the actual prepared labels. For codes in cells, you choose the payload column and the
column the codes go in, and review the codes. Encoding, previews and PDF/PNG/ZIP generation happen
in your browser, using bundled software and fonts. When you write codes into cells, the browser
sends each code's image to Google Apps Script, which writes it into your spreadsheet with the
payload as its alternative text; Google then stores the images with the spreadsheet. Your source
values and generated codes are not uploaded to Drive, our servers, an external encoder or an AI
service. Downloads are explicit; PrintFill does not save files to Drive or email them.

- The selected rows, column mapping, previews and generated files remain in the open sidebar's
  memory. Closing it or using **Clear working data** clears that working copy. Downloaded files
  remain on your device until you delete them. The ZIP's manifest contains source payloads,
  captions, filenames and label positions; handle and share it with the same care as your Sheet.
- Your Google account's add-on storage holds, for labels and for codes in cells separately, total
  free-code usage and one latest generation record. Each record contains a random job identifier,
  a one-way SHA-256 fingerprint derived from the source and output settings, a row-code count,
  created/completed times and a completion flag. They contain no raw cells, payloads, captions,
  headings, mappings, filenames, source range or email address. They let the same unchanged latest
  job retry after an interrupted reply or reopening without consuming the free allowance again.
  You reselect the same source and options to regenerate its files or rewrite its codes.
- A free allowance record in the same storage notes which free allowance applies to the account
  and why (earlier PrintFill records found, or none). It contains no cell contents or email and
  stays until the cleanup described under Keeping and deleting.
- Plan status and the Stripe customer identifier are cached in your Google account's add-on
  storage. Standalone PrintFill versions may have kept a successful-run count to ask for a
  review. PrintFill in the AmountFill menu (versions 2 and 3) kept no such count.
- Payments happen on Stripe's checkout page. Stripe receives your email and payment details.
  Earlier PrintFill checkouts and checkouts in AmountFill before version 3 required your full
  billing address. From AmountFill version 3 until retirement, Stripe asked for billing address
  details as needed when you bought AmountFill Pro from PrintFill in the AmountFill menu. PrintFill never receives your card details. We can see your customer and
  payment records in Stripe for support and accounting. Stripe's
  [Privacy Policy](https://stripe.com/privacy) applies.

PrintFill has no spreadsheet database or code-generation server of its own. We cannot read your
spreadsheets or their add-on storage. Spreadsheet content and generated codes are not sent to us
or an analytics provider. They are not sold, rented, used for advertising, or used to develop,
improve or train AI or machine-learning models, generalized or personalized. PrintFill does not
operate a redirect service or track scans of the generated codes.

PrintFill's use and transfer of information received from Google APIs adheres to the
[Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy),
including the Limited Use requirements.

## Sharing, transfer and disclosure of Google user data

PrintFill does not sell or rent Google user data. It shares, transfers or discloses that data only
as described here:

- **Google** processes your spreadsheet and account sign-in, runs PrintFill on Google Apps Script,
  and hosts its add-on storage and operational error logs. Selected rows are delivered to your own
  browser to prepare the codes and labels. Codes you write into cells are stored by Google in your
  spreadsheet, like any picture in a cell. Everyone who can open the spreadsheet sees the codes in
  it and their alternative text, which is each code's payload.
- **Stripe** receives your Google account email to look up your purchase and, if you start
  checkout, create its customer and payment records. Purchase checks can happen when you open
  PrintFill, even without starting checkout. Stripe also receives the payment information you
  supply directly. It receives no spreadsheet content, headings, source identifiers, code payloads
  or generated files.
- **Spyridon Pikoulas, PrintFill's developer**, can access the Stripe customer/payment records
  and Google Cloud operational error logs described in this policy for support, accounting and
  troubleshooting. We cannot read your spreadsheets or their add-on storage.

PrintFill does not send Google user data to any other service. We do not disclose it to advertisers,
data brokers or analytics providers. We would disclose information we hold only if the law
required it, and only what it required.

## How PrintFill protects data

Connections between your browser, Google and Stripe use HTTPS (TLS). Google and Stripe encrypt
the data they store. PrintFill runs as you with access to the current spreadsheet, rather than
all your spreadsheets. The restricted Stripe key stays on Google's servers and never reaches
your browser. Only we can sign in to our Stripe account.

Operational errors are recorded in Google Cloud™ logs, accessible to us, with 30-day retention.
PrintFill does not deliberately log selected cell contents, code payloads or raw requests. It
never stores your Google password, card details or sign-in tokens in its generation record.

Each of these usage steps adds one line to the same logs, naming only PrintFill and the step: the
sidebar opens, it opens on the Pro offer, Unlock Pro is chosen, codes or labels are requested, a
request is refused at the free allowance. The line holds no spreadsheet content, code content, email
address or file name. Google adds to every line in the log its own key for the account, which does
not name you, is used only by PrintFill and changes every 30 days. We use it only to count how many
accounts reach each step, and never link it to payments, email addresses or other records.

## Keeping and deleting

- Codes written into cells stay in your spreadsheet, with their alternative text, until you delete
  them or the spreadsheet. Uninstalling PrintFill does not remove them.
- Closing the sidebar or using **Clear working data** clears its working rows, mapping, previews
  and generated files. Delete downloaded files from your device when you no longer need them.
- Until cleanup, the latest generation record stays in your account. Authorizing a different
  permitted batch replaces it before completion. A refusal leaves the record in place.
  **Forget latest retry receipt** deletes it without resetting total free-code usage or removing your
  purchase. The old job then loses its retry recognition.
- PrintFill in the AmountFill menu ended at 00:00 UTC on 23 December 2026. Its records stay in
  your Google account's add-on storage until you use AmountFill again. From AmountFill version 3,
  your first verified use at or after that time clears PrintFill's allowance and usage counts,
  latest generation records for labels and codes in cells, any old review count and the shared
  billing cache. If cleanup fails, AmountFill retries on your next verified use. It can cache your
  Stripe customer identifier and plan status again. This cleanup leaves your purchases, codes
  and downloaded files intact. We cannot read your account's add-on storage.
- Uninstalling PrintFill stops it; removing its connection at
  https://myaccount.google.com/connections ends its account access. Neither action deletes your
  spreadsheet or files you downloaded.
- Error logs, usage steps included, are deleted after 30 days.
- To request deletion of your Stripe customer record, write to us. Payment records are retained
  for five years after the end of their financial year, as Danish bookkeeping law requires.
  Deleting the customer record can prevent restoring your paid entitlement.

## Contact

[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com)
