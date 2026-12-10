---
layout: page
title: "IndexFill: Book Index & Index Page — Privacy Policy"
permalink: /privacy/indexfill/
---

# IndexFill: Book Index & Index Page — Privacy Policy

Last updated: 7 December 2026

IndexFill is an add-on for Google Docs™ that makes an alphabetical index of the terms you give it,
with the pages each one is on, and puts it into the document. This policy says what it does with
data, including the Google user data it receives.

## What Google user data IndexFill accesses

- **The document you use it in** (scope `documents.currentonly`). When you click Insert index or
  Refresh index, IndexFill has Google print the whole document as a PDF, every tab in order, and
  reads the text of its tables of contents and its page margins. The PDF goes to IndexFill's sidebar
  in your browser, which reads each page's text there to find your terms and the page numbers shown.
  IndexFill then writes into that document, each time on your click:
  - **The index**: a heading ("Index") and a paragraph for each entry, after the paragraph your
    cursor is in, or at the end of the open tab. On a refresh, its lines are replaced where they are,
    and the heading is left as you left it.
  - **A named range** around the index's paragraphs, named `indexfill.index`, so a refresh finds it.
    It holds no text of its own.
  - **Your term list** and whether you want letter headings, in the document's own storage for
    add-ons, so the index can be refreshed later, by you or anyone who edits the document with
    IndexFill.
  - **On Remove index** (two clicks), the removal of the index's paragraphs, its named range and the
    term list.

  IndexFill has no access to your other documents or files.
- **Your email address** (scope `userinfo.email`). It is how your purchase is found: IndexFill looks
  up the Stripe customer with this email and, when you start a checkout, creates one. It is also shown
  in IndexFill so you can check which Google account is used for your free indexes and purchase.
  Google's installation screen may also say the add-on can 'associate you with your personal info on
  Google'. That is Google's standard sign-in association; IndexFill does not request, read or store
  your profile information.
- **Sidebars and menus** (scope `script.container.ui`), to show IndexFill inside Docs™.
- **Connections to outside services** (scope `script.external_request`), to exactly one: Stripe
  (`api.stripe.com`), to check purchases and sell the one-time unlock.

## How IndexFill uses that data

- **Your document** is printed and read inside Google's Apps Script and in IndexFill's sidebar in
  your browser, only to find your terms' pages. The PDF and the pages' text are not kept: they are
  gone when the sidebar is closed. Nothing from your document is stored outside it or sent anywhere.
- **Your settings** (your purchase status and your Stripe customer number) are kept in your own Google
  account's storage for the add-on, with a mark that the deletion described under DedupeFill below has
  been done.
- **Free allowance records**, in the same account storage, keep how many of your free indexes are
  used. The latest one adds a random identifier, a one-way fingerprint made from the document's ID
  and a random value, and its status, so that a retry is not counted twice. No document content is
  stored in these records.
- **The build in progress**: for half an hour after an index is written, your Google user cache for
  IndexFill keeps a random identifier for it with the document's ID, so that IndexFill reading the
  pages again to check them is not counted as another index. Google deletes it after that.
- **A count of your runs**: once IndexFill is on the Marketplace, your account storage counts the
  indexes you build, so that after one or more it can ask you, at most twice, whether you would review it. It is used
  for nothing else.
- **DedupeFill**: IndexFill takes the place of DedupeFill on the same Google Workspace Marketplace
  listing. The first time IndexFill opens for your account, everything DedupeFill kept in your
  account's storage is deleted: its latest job record, its free allowance records, its count of your
  runs and its billing cache. What DedupeFill made in your spreadsheets stays there: the tabs it
  created and the tags on them that marked them as its own, which hold no cell content. IndexFill has
  no access to spreadsheets, so it neither reads nor removes them.
- **Payments** are made on Stripe's checkout page. Stripe receives your email, card and billing
  address; IndexFill never sees your card. We can see in Stripe your email, your billing country and
  your purchase, which we need to provide the service and to account for tax. Stripe's
  [Privacy Policy](https://stripe.com/privacy) applies.

IndexFill uses Google user data only for the features above. It does not sell or rent it, does not use
it for advertising, and passes it to no one except as those features need: your email to Stripe.
IndexFill has no servers of its own. The contents of your documents are never sent to us or to
anyone else. IndexFill uses no analytics service; it counts in its own error log how many accounts
reach each usage step described below.

IndexFill does not use Google user data, including data received from Google Workspace™ APIs, to
develop, improve or train AI or machine-learning models, generalized or personalized.

IndexFill's use and transfer of information received from Google APIs adheres to the
[Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy),
including the Limited Use requirements.

## Who IndexFill shares Google user data with

- **Stripe** (our payment processor, [Privacy Policy](https://stripe.com/privacy)) receives your email
  address, to find your purchase and, when you buy, to create your customer record and take the
  payment. Stripe receives nothing else of your Google user data: no document content.
- **People who can open the document** see the index, as they see the rest of it. People who can
  edit it can see and change the term list through IndexFill.
- Your document never leaves Google's services and your browser.

Nothing else is shared, transferred or disclosed: IndexFill does not sell, rent or trade Google user
data, and does not give it to advertisers, data brokers, analytics providers or any other third
party. We would disclose it only if the law required us to, and only what it required.

## How IndexFill protects that data

- **Encryption in transit.** Everything IndexFill sends or receives travels over HTTPS (TLS): between
  your browser and Google, and from Apps Script to Stripe.
- **Encryption at rest.** Your document, IndexFill's settings and its error log are stored by
  Google, which encrypts the data it stores. Your customer record is stored by Stripe, which encrypts
  it too.
- **Access controls.** IndexFill runs inside Google's Apps Script, as you, with only the scopes above
  and only in the document you open it in. We have no access to your documents or to your settings.
  Your customer record sits in our Stripe account, which only we can sign in to. IndexFill reaches
  Stripe with a restricted key that stays on Google's servers and never reaches your browser.
- **Never stored**: the contents of your document outside it, your card details, and your Google
  password or sign-in tokens.
- **Errors**: when something fails, its error message (such as a Stripe error) goes to IndexFill's
  error log in Google Cloud™, which only we can read.
- **Usage steps**: each of these steps adds one line to the same error log, naming only IndexFill and
  the step: the sidebar opens, it opens on the Pro offer, Unlock Pro is chosen, an index is built, a
  build stops at the free allowance, an empty term list is sent. The line holds no document content,
  term, email address or file name. Google adds to every line in the log its own key for the account,
  which does not name you, is used only by IndexFill and changes every 30 days. We use it only to
  count how many accounts reach each step, and never link it to payments, email addresses or other
  records.

## Keeping and deleting

- The error log, usage steps included, is deleted after 30 days.
- The index, its named range and your term list stay in your document like anything you type there;
  uninstalling IndexFill leaves them as they are. **Remove index** in IndexFill (free, two clicks)
  deletes all three. **Edit > Undo** and **File > Version history** bring back an earlier state of
  the text.
- Free allowance records have no automatic expiry; the next counted index replaces the latest one's
  record without resetting the count used.
- Your settings and free allowance records stay in your Google account's storage for IndexFill and
  contain no document content. Uninstalling IndexFill (Extensions > Add-ons > Manage add-ons) stops
  it; removing it at https://myaccount.google.com/connections also ends its access to your account,
  after which nothing reads them.
- To have your data at Stripe deleted, write to us and we delete your Stripe customer. The records of
  your payments are kept for five years after the end of the financial year they belong to, as Danish
  bookkeeping law requires, and deleted after that.

## Contact

Questions about this policy or your data: [spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
