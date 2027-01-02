---
layout: page
title: "EnvelopeFill: Print & Address Envelopes — Privacy Policy"
permalink: /privacy/envelopefill/
---

# EnvelopeFill: Print & Address Envelopes — Privacy Policy

Last updated: 27 December 2026

EnvelopeFill is an add-on for Google Sheets™ and Google Docs™ that turns addresses into a PDF of
envelopes you can download and print. This policy says what it does with data, including the Google
user data it receives.

## What Google user data EnvelopeFill accesses

- **The spreadsheet you use it in** (scope `spreadsheets.currentonly`). When you load addresses,
  EnvelopeFill reads the displayed values and headings of the cells you selected, or of the current
  tab's used range if you choose it, which of those rows a filter hides (unless you keep them), and
  identifiers needed to check that the list has not changed. It reads them again before it makes a PDF.
  It never changes the spreadsheet, and has no access to your other spreadsheets.
- **A spreadsheet you choose from Google Docs™** (scope `drive.file`). When you use EnvelopeFill in a
  document, it can read the one spreadsheet you pick in Google's Picker, through Google's Sheets API: its
  name and tab names, the displayed values and headings of the tab you load, which of those rows its
  filter hides (unless you keep them), and the same identifiers. It never changes that spreadsheet and
  opens no other Google Drive™ file. It does not read or change your document.
- **Your email address** (scope `userinfo.email`). It is how your purchase is found: EnvelopeFill
  looks up the Stripe customer with this email and, when you start a checkout, creates one. It is
  also shown in EnvelopeFill so you can check which Google account is used for your list and
  purchase. Google's installation screen may also say the add-on can 'associate you with your personal
  info on Google'. That is Google's standard sign-in association; EnvelopeFill does not request, read
  or store your profile information.
- **Sidebars, menus and dialogs** (scope `script.container.ui`), to show EnvelopeFill inside Sheets™ and
  Docs™, and Google's Picker in a dialog.
- **Connections to outside services** (scope `script.external_request`), to exactly two: Stripe
  (`api.stripe.com`), to check purchases and sell the one-time unlock, and, in Docs™, Google's own
  Sheets API (`sheets.googleapis.com`), to read the spreadsheet you picked.

## How EnvelopeFill uses that data

- **Your list** is read inside Google's Apps Script and sent to EnvelopeFill's sidebar in your
  browser, which suggests an address layout from the headings, previews the envelopes and makes the
  PDF with fonts and PDF software that come with the add-on. The PDF is saved only where your browser
  saves downloads. The addresses, the preview and the PDF are gone from EnvelopeFill when the sidebar
  is closed.
- **Addresses you type** for envelopes stay in the sidebar. Only their number goes to EnvelopeFill's
  script, to check the free size.
- **The spreadsheet you pick in Docs™**: its identifier is handed from the Picker to the sidebar through
  Google's cache for your account, which drops it when it is read, or after ten minutes.
- **What is kept for next time**: your return address, the envelope and its size, the lettering, the
  country to leave off, and your printer choices with their shift and move, in your own Google
  account's storage for the add-on. The next ones replace them, and **Forget them** in the sidebar
  deletes them. No recipient, list or PDF is kept.
- **Your settings** (your purchase status and your Stripe customer number) are kept in the same
  storage, with a mark that the deletion described under AccessFill below has been done. Free PDFs are
  not counted, so no record of them is kept.
- **A count of your runs**: the same storage counts the PDFs you make until EnvelopeFill has asked you
  whether you would review it, and keeps when it asked. It asks at most twice, the second time at
  least 7 days after the first. It is used for nothing else.
- **AccessFill and DiffFill**: EnvelopeFill takes the place of AccessFill (before it, DiffFill) on the
  same Google Workspace Marketplace listing. The first time EnvelopeFill opens for your account, it
  deletes everything AccessFill and DiffFill kept in your account's storage for the add-on:
  AccessFill's free allowance records, with the count of free fixes used and the record of the latest
  fix; DiffFill's count of free reports and the record of its latest report; and their count of your
  runs, review records and billing cache, with the purchase status and Stripe customer number in it.
  Purchases are kept by Stripe and are read from there again, so an AccessFill or DiffFill
  purchase unlocks EnvelopeFill. The fixes AccessFill made and the reports DiffFill made stay in your
  files. EnvelopeFill does not ask for AccessFill's access to your documents and presentations.
- **Payments** are made on Stripe's checkout page. Stripe receives your email, card and the billing
  details the card needs; EnvelopeFill never sees your card. We can see in Stripe your email, your
  billing country and your purchase, which we need to provide the service and to account for tax.
  Stripe's [Privacy Policy](https://stripe.com/privacy) applies.

EnvelopeFill uses Google user data only for the features above. It does not sell or rent it, does not
use it for advertising, and passes it to no one except as those features need: your email to Stripe.
EnvelopeFill has no servers of its own. Your addresses are never sent to us, or to any service but
Google's. EnvelopeFill uses no AI and no analytics service; it counts in its own error log how many
accounts reach each usage step described below.

EnvelopeFill does not use Google user data, including data received from Google Workspace™ APIs, to
develop, improve or train AI or machine-learning models, generalized or personalized.

EnvelopeFill's use and transfer of information received from Google APIs adheres to the
[Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy),
including the Limited Use requirements.

## Who EnvelopeFill shares Google user data with

- **Stripe** (our payment processor, [Privacy Policy](https://stripe.com/privacy)) receives your email
  address, to find your purchase when you open EnvelopeFill and, when you buy, to create your customer
  record and take the payment. Stripe receives nothing else of your Google user data: no addresses, no
  spreadsheet content and no file identifiers.
- Your addresses never leave Google's services and your browser, except as the PDF you download and
  share yourself.

Nothing else is shared, transferred or disclosed: EnvelopeFill does not sell, rent or trade Google user
data, and does not give it to advertisers, data brokers, analytics providers or any other third
party. We would disclose it only if the law required us to, and only what it required.

## How EnvelopeFill protects that data

- **Encryption in transit.** Everything EnvelopeFill sends or receives travels over HTTPS (TLS):
  between your browser and Google, and from Apps Script to Stripe and Google's Sheets API.
- **Encryption at rest.** Your spreadsheets, what EnvelopeFill keeps for you and its error log are
  stored by Google, which encrypts the data it stores. Your customer record is stored by Stripe, which
  encrypts it too.
- **Access controls.** EnvelopeFill runs inside Google's Apps Script, as you, with only the scopes
  above. We have no access to your files, or to your return address and settings. Your customer record
  sits in our Stripe account, which only we can sign in to. EnvelopeFill reaches Stripe with a
  restricted key that stays on Google's servers and never reaches your browser.
- **Never stored**: your recipients' addresses, the contents of your spreadsheets, the PDFs you make,
  your card details, and your Google password or sign-in tokens.
- **Errors**: when something fails, its error message (such as a Stripe error) goes to EnvelopeFill's
  error log in Google Cloud™, which only we can read. EnvelopeFill does not deliberately log any address.
- **Usage steps**: each of these steps adds one line to the same error log, naming only EnvelopeFill
  and the step: the sidebar opens, Unlock Pro is chosen, a PDF is requested, a PDF is refused at the
  free size. The line holds no address, spreadsheet content, email address or file name. Google adds to
  every line in the log its own key for the account, which does not name you, is used only by
  EnvelopeFill and changes every 30 days. We use it only to count how many accounts reach each step,
  and never link it to payments, email addresses or other records.

## Keeping and deleting

- The error log, usage steps included, is deleted after 30 days.
- Your return address, envelope and printer choices stay in your Google account's storage for
  EnvelopeFill until you choose **Forget them**; your settings stay there too. Uninstalling EnvelopeFill
  (Extensions > Add-ons > Manage add-ons) stops it; removing it at
  https://myaccount.google.com/connections also ends its access to your account, the spreadsheets you
  picked included, after which nothing reads them.
- To have your data at Stripe deleted, write to us and we delete your Stripe customer. The records of
  your payments are kept for five years after the end of the financial year they belong to, as Danish
  bookkeeping law requires, and deleted after that.

## Contact

Questions about this policy or your data: [spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
