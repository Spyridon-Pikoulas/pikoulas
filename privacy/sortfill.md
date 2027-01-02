---
layout: page
title: "SortFill: Auto Sort When Data Changes for Sheets™ — Privacy Policy"
permalink: /privacy/sortfill/
---

# SortFill: Auto Sort When Data Changes for Sheets™ — Privacy Policy

Last updated: 30 December 2026

SortFill is an add-on for Google Sheets™ that keeps the tables you choose in order as their rows are added or changed.
This policy says what it does with data, including the Google user data it receives.

## If you edit a spreadsheet someone else sorts

You are using Google Sheets™. If someone turned SortFill on in the spreadsheet, a row you add or change is moved to its place there, inside
Google, with that person's account. SortFill does not record who made an edit.

## What Google user data SortFill accesses

- **The spreadsheet you use it in** (scope `spreadsheets.currentonly`). SortFill reads its name, its tabs and the cells of the
  tables you point it at, with their formulas, colours, dropdowns, filters and protections. To warn you, it also looks for formulas in the
  spreadsheet that read a table. It changes the order of the rows, and writes the formulas that a move
  would break. While it sorts it uses two columns beside the table, or puts two in, and clears them again. It puts in a row for headings when you ask it
  to. It has no access to your other spreadsheets or files.
- **Running while the spreadsheet is closed on your screen** (scope `script.scriptapp`). When you turn a table on, SortFill
  sets up a trigger in that spreadsheet, which runs it with your account when something changes. A second one runs it at each form
  answer, only where a form is linked. A third one runs it every hour, only if you choose that or when most of the running time Google
  allows in a day is used. Pausing SortFill or turning its tables off with your account deletes them.
- **Your email address** (scope `userinfo.email`). It is how your purchase is found: SortFill looks up
  the Stripe customer with this email and, when you start a checkout, creates one. It is also shown in
  SortFill so you can check which Google account is used, and kept in the spreadsheet as the account SortFill runs with. Google's
  installation screen may also say the add-on can 'associate you with your personal info on Google'.
  That is Google's standard sign-in association; SortFill does not request, read or store your profile
  information.
- **Sidebars and menus** (scope `script.container.ui`), to show SortFill inside Google Sheets™.
- **Connections to outside services** (scope `script.external_request`), to exactly one: Stripe
  (`api.stripe.com`), to check purchases and sell the one-time unlock.

## How SortFill uses that data

- **Sorting.** After a change, when the spreadsheet or SortFill's panel opens, and when you press Sort now, SortFill reads the table, works out the
  order and has Google Sheets™ sort it. This happens in Google's Apps Script.
- **In the spreadsheet's own storage** SortFill keeps your tables: where they are, their headings, how they are sorted with any list you wrote, and the
  email address of the Google account they run with. It keeps the time, table and number of rows of the last 40 sorts, and the order of the rows
  before the last one, for the undo. It keeps no copy of your rows, with one exception: a cell that was typed in just as rows moved is listed for a day, at
  most 10 of them, with what it holds and what it held, so that you can put it right. It is deleted when you answer it, or by the first sort after that day. For up to two minutes after a sort Google's temporary cache holds the
  sorted cells, to notice such a cell. The same cache holds for up to an hour when somebody last typed in the tab, not who. Anyone who can edit the spreadsheet and opens SortFill in it sees these settings, with that email address.
- **In your Google account's storage for the add-on** it keeps which table is your free one, the names of the spreadsheets SortFill is on in with
  short one-way hashes of their ids, how long it has run today, and your purchase status and Stripe customer number.
- **What AppendFill stored.** SortFill takes the place of AppendFill. The first time SortFill opens for your account
  it deletes the job record, the free allowance records, the count of runs and the billing cache AppendFill kept there, and
  notes that it has done so. An AppendFill purchase is found again through Stripe and unlocks SortFill. The tabs AppendFill
  made stay in your spreadsheets. Spreadsheets you picked for AppendFill stay open to the add-on until you remove it at
  https://myaccount.google.com/connections; SortFill does not use them.
- **A count of your uses**: once SortFill is on the Marketplace, your account storage counts how often you turned it on,
  so that after one or more it can ask you, at most twice, whether you would review it.
  Once it has asked, the storage may also keep the date, so that at least a week passes before it asks
  again. It is used for nothing else.
- **Payments** are made on Stripe's checkout page. Stripe receives your email, card and the billing
  details the card needs; SortFill never sees your card. We can see in Stripe your email, your billing country and
  your purchase, which we need to provide the service and to account for tax. Stripe's
  [Privacy Policy](https://stripe.com/privacy) applies.

SortFill uses Google user data only for the features above. It does not sell or rent it, does not use
it for advertising, and passes it to no one except your email to Stripe. SortFill has no servers of its
own, and the contents of your spreadsheet are never sent to us. SortFill uses no analytics service; it counts in its own
error log how many accounts reach each usage step described below.

SortFill does not use Google user data, including data received from Google Workspace™ APIs, to
develop, improve or train AI or machine-learning models, generalized or personalized.

SortFill's use and transfer of information received from Google APIs adheres to the
[Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy),
including the Limited Use requirements.

## Who SortFill shares Google user data with

- **Stripe** (our payment processor, [Privacy Policy](https://stripe.com/privacy)) receives your email
  address, to find your purchase and, when you buy, to create your customer record and take the
  payment. Stripe receives nothing else of your Google user data: nothing from your spreadsheet.

Nothing else is shared, transferred or disclosed: SortFill does not sell, rent or trade
Google user data, and does not give it to advertisers, data brokers, analytics providers or any other
third party. We would disclose it only if the law required us to, and only what it required.

## How SortFill protects that data

- **Encryption in transit.** Everything SortFill sends or receives travels over HTTPS (TLS): between
  your browser and Google, and from Apps Script to Stripe.
- **Encryption at rest.** Your spreadsheet, SortFill's settings and its error log are stored
  by Google, which encrypts the data it stores. Your customer record is stored by Stripe, which encrypts
  it too.
- **Access controls.** SortFill runs inside Google's Apps Script, with the account that uses it or turned it on, with only the scopes above and
  only in the spreadsheet it is opened in. We have no access to your spreadsheets or settings.
  Your customer record sits in our Stripe account, which only we can sign in to. SortFill reaches
  Stripe with a restricted key that stays on Google's servers and never reaches your browser.
- **Never stored**: your card details, and your Google password or sign-in tokens.
- **Errors**: when something fails, its error message (such as a Stripe error) goes to SortFill's
  error log in Google Cloud™, which only we can read. SortFill's own messages name no person and no cell's contents.
- **Usage steps**: each of these steps adds one line to the same error log, naming only SortFill and
  the step: the panel opens, the Pro offer shows, Unlock Pro is chosen, a table is turned on,
  the free limit is reached. The line holds no spreadsheet content, email address or
  file name. Google adds to every line in the log its own key for the account, which does not name you,
  is used only by SortFill and changes every 30 days. We use it only to count how many accounts reach
  each step, and never link it to payments, email addresses or other records.

## Keeping and deleting

- The error log, usage steps included, is deleted after 30 days.
- Turning a table off deletes its settings and its undo from the spreadsheet. The list of the last sorts stays, without the table's
  place or contents, and goes with the spreadsheet.
- What is kept for your account stays in your Google account's storage for SortFill. Turn SortFill off in
  your spreadsheets before you uninstall it (Extensions > Add-ons > Manage add-ons).
  Removing it at https://myaccount.google.com/connections ends its access to your account, after which it no longer runs in your
  spreadsheets and nothing reads what is stored.
- To have your data at Stripe deleted, write to us and we delete your Stripe customer. The records of
  your payments are kept for five years after the end of the financial year they belong to, as Danish
  bookkeeping law requires, and deleted after that.

## Contact

Questions about this policy or your data: [spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
