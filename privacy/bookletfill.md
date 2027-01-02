---
layout: page
title: "BookletFill: Custom Page & Paper Size, Book Format — Privacy Policy"
permalink: /privacy/bookletfill/
---

# BookletFill: Custom Page & Paper Size, Book Format — Privacy Policy

Last updated: 2 January 2027

BookletFill is an add-on for Google Docs™ that sets a document's page size and margins and makes a book or a booklet of it
to download. This policy says what it does with data, including the Google user data it receives.

## What Google user data BookletFill accesses

- **The document you use it in** (scope `documents.currentonly`). When the sidebar opens, it reads each tab's
  name, page size and margins, and has Google print the document as a PDF to see the size its pages
  print at. When you set a page size, or make a book whose pages differ, it writes the new size and
  margins to the tabs you chose; **Put it back** writes the old ones,
  which are kept with the document for it. When you make a book or a
  booklet, it has Google print the whole document as a PDF, every tab in order, and reads the
  document's name, for the downloaded file's name; for a book also its Heading 1 titles and the first
  words of each tab, to find where chapters start and to compare them with a table of contents. It changes nothing else in the document, and has
  no access to your other documents or files.
- **Your email address** (scope `userinfo.email`). It is how your purchase is found: BookletFill
  looks up the Stripe customer with this email and, when you start a checkout, creates one. It is
  also shown in BookletFill so you can check which Google account is used for your purchase.
  Google's installation screen may also say the add-on can 'associate you with your personal info
  on Google'. That is Google's standard sign-in association; BookletFill does not request, read or
  store your profile information.
- **Sidebars and menus** (scope `script.container.ui`), to show BookletFill inside Docs™.
- **Connections to outside services** (scope `script.external_request`), to exactly one: Stripe
  (`api.stripe.com`), to check purchases and sell the one-time unlock.

## How BookletFill uses that data

- **Your document** is printed inside Google's Apps Script and sent to BookletFill's sidebar in your
  browser, which checks its pages, arranges them as a book or in booklet order and shows a preview.
  The book or booklet is a PDF file made in your browser and saved only where your browser saves
  downloads. The document's PDF and the files made from it are not kept by BookletFill: they are gone when the sidebar is closed. Nothing from
  your document is stored outside it or sent anywhere.
- **The sizes a document had**: for **Put it back**, each tab's page size and margins before BookletFill's first change,
  before its last one and after it are kept in the add-on's storage that belongs to that document, as numbers beside the tab's ID. They go when the document is deleted.
- **Your settings** (the page sizes you save, with the names you give them, the unit you last used, your
  purchase status and your Stripe customer number) are kept in your own Google
  account's storage for the add-on, with a mark that the deletion described under PaperFill below has
  been done. Free books and booklets have no limit, so none is counted against one.
- **A count of your runs**: once BookletFill is on the Marketplace, your account storage counts the page sizes you set and the books and booklets you make, so that after one or more it can ask you, at most twice, whether you would review it.
  Once it has asked, the storage may also keep the date, so that at least a week passes before it asks
  again. It is used for nothing else.
- **PaperFill**: BookletFill takes the place of PaperFill (before it, MarkFill) on the same Google
  Workspace Marketplace listing. The first time BookletFill opens for your account, everything
  PaperFill and MarkFill kept in your account's storage is deleted: their free allowance records,
  their print and import records, their word lists and options, their count of your runs and their
  billing cache. What PaperFill wrote into your forms stays there: the questions it imported, their
  answer keys and points, and the quiz setting. BookletFill has no access to forms, so it neither
  reads nor changes them. Google keeps the files you chose for PaperFill in its file picker available
  to the add-on until you remove it at https://myaccount.google.com/connections; BookletFill does not
  ask for that access and does not use it.
- **Payments** are made on Stripe's checkout page. Stripe receives your email, card and the billing
  details the card needs; BookletFill never sees your card. We can see in Stripe your email, your
  billing country and your purchase, which we need to provide the service and to account for tax.
  Stripe's [Privacy Policy](https://stripe.com/privacy) applies.

BookletFill uses Google user data only for the features above. It does not sell or rent it, does not
use it for advertising, and passes it to no one except as those features need: your email to Stripe.
BookletFill has no servers of its own. The contents of your documents are never sent to us or to
anyone else. BookletFill uses no analytics service; it counts in its own error log how many accounts
reach each usage step described below.

BookletFill does not use Google user data, including data received from Google Workspace™ APIs, to
develop, improve or train AI or machine-learning models, generalized or personalized.

BookletFill's use and transfer of information received from Google APIs adheres to the
[Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy),
including the Limited Use requirements.

## Who BookletFill shares Google user data with

- **Stripe** (our payment processor, [Privacy Policy](https://stripe.com/privacy)) receives your email
  address, to find your purchase and, when you buy, to create your customer record and take the
  payment. Stripe receives nothing else of your Google user data: no document content.
- Your document never leaves Google's services and your browser, except as the file you download
  and share yourself.

Nothing else is shared, transferred or disclosed: BookletFill does not sell, rent or trade Google user
data, and does not give it to advertisers, data brokers, analytics providers or any other third
party. We would disclose it only if the law required us to, and only what it required.

## How BookletFill protects that data

- **Encryption in transit.** Everything BookletFill sends or receives travels over HTTPS (TLS):
  between your browser and Google, and from Apps Script to Stripe.
- **Encryption at rest.** Your document, BookletFill's settings and its error log are stored by
  Google, which encrypts the data it stores. Your customer record is stored by Stripe, which encrypts
  it too.
- **Access controls.** BookletFill runs inside Google's Apps Script, as you, with only the scopes
  above and only in the document you open it in. We have no access to your documents or to your
  settings. Your customer record sits in our Stripe account, which only we can sign in to.
  BookletFill reaches Stripe with a restricted key that stays on Google's servers and never reaches
  your browser.
- **Never stored**: the contents of your document outside it, the books and booklets you make, your card
  details, and your Google password or sign-in tokens.
- **Errors**: when something fails, its error message (such as a Stripe error) goes to BookletFill's
  error log in Google Cloud™, which only we can read.
- **Usage steps**: each of these steps adds one line to the same error log, naming only BookletFill
  and the step: the sidebar opens, Unlock Pro is chosen, a page size is set, a book or booklet is made, one is cut at the free pages. The line holds no document content, email address or file name. Google adds to every
  line in the log its own key for the account, which does not name you, is used only by BookletFill
  and changes every 30 days. We use it only to count how many accounts reach each step, and never
  link it to payments, email addresses or other records.

## Keeping and deleting

- The error log, usage steps included, is deleted after 30 days.
- A saved page size can be deleted in the sidebar. A document's old page sizes stay with it and can be read only through BookletFill. Your settings stay in your Google account's storage for
  BookletFill and contain no document content. Uninstalling BookletFill (Extensions > Add-ons > Manage add-ons) stops it; removing it at
  https://myaccount.google.com/connections also ends its access to your account, after which nothing
  reads them.
- To have your data at Stripe deleted, write to us and we delete your Stripe customer. The records of
  your payments are kept for five years after the end of the financial year they belong to, as Danish
  bookkeeping law requires, and deleted after that.

## Contact

Questions about this policy or your data: [spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
