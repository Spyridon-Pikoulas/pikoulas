---
layout: page
title: "TableFill: PDF & Bank Statement Import for Sheets — Privacy Policy"
permalink: /privacy/tablefill/
---

# TableFill: PDF & Bank Statement Import for Sheets™ — Privacy Policy

Last updated: 2 January 2027

TableFill is an add-on for Google Sheets™ that reads the tables in a PDF and puts them into a spreadsheet. This policy says
what it does with your files and with data, including the Google user data it receives.

## Your PDFs

**A PDF you open in TableFill is read by TableFill's window in your browser, on your own computer.** The file is not uploaded: not to us, not to
Google and not to anyone else. The window tells the browser to refuse connections to any other site. When you close it, the
file and everything read from it are gone from it.

What leaves the window is only this, and it goes to TableFill's script inside Google, with your own account:

- **When you put a table into your sheet**: its rows and headings, a name for its tab made from the file's name,
  and, if you keep that column, the names of the files. They are written to your spreadsheet and kept nowhere else.
- **A mark for each page you put in**: 16 characters made by a one-way hash of the file and the page's number, so that a page counts once
  among your free pages. The page cannot be read from it.
- **The name of a character table**, such as `UniJIS-UTF16-H`, when a PDF in an Asian script needs one that TableFill brings along.
- **That a file had no table to read**, without anything about the file.

A password you type for a protected PDF is used in the window and is not sent or kept.

## What Google user data TableFill accesses

- **The spreadsheet you use it in** (scope `spreadsheets.currentonly`). TableFill reads the names and sizes of its tabs, the first row of
  each, up to 60 tabs and 40 columns, and which cell is selected, so that you can choose where a table goes. If you put one below another table,
  it reads that tab to tell you which rows are there already; at a cell, whether the cells are empty. It writes the tables you put in, and their formats. It has
  no access to your other files.
- **Your email address** (scope `userinfo.email`). It is how your purchase is found: TableFill looks up
  the Stripe customer with this email and, when you start a checkout, creates one. It is also shown in
  TableFill so you can check which Google account is used for your free pages and purchase. Google's
  installation screen may also say the add-on can 'associate you with your personal info on Google'.
  That is Google's standard sign-in association; TableFill does not request, read or store your profile
  information.
- **Windows and menus** (scope `script.container.ui`), to show TableFill inside Google Sheets™.
- **Connections to outside services** (scope `script.external_request`), to exactly one: Stripe
  (`api.stripe.com`), to check purchases and sell the one-time unlock.

## How TableFill uses that data

- **In your Google account's storage for the add-on** it keeps the marks of the free pages of the month, up to five, and your purchase
  status and Stripe customer number.
- **What CodeFill stored.** TableFill takes the place of CodeFill. The first time TableFill opens for your account
  it deletes the theme, font and size last used, the free allowance records, the count of runs and the billing cache CodeFill
  kept there, and notes that it has done so. A CodeFill purchase is found again through Stripe and unlocks TableFill. The
  code blocks CodeFill made stay in your documents; TableFill cannot reach them.
- **A count of your uses**: once TableFill is on the Marketplace, your account storage counts how often you put tables in,
  so that after one or more it can ask you, at most twice, whether you would review it.
  Once it has asked, the storage may also keep the date, so that at least a week passes before it asks
  again. It is used for nothing else.
- **Payments** are made on Stripe's checkout page. Stripe receives your email, card and the billing
  details the card needs; TableFill never sees your card. We can see in Stripe your email, your billing country and
  your purchase, which we need to provide the service and to account for tax. Stripe's
  [Privacy Policy](https://stripe.com/privacy) applies.

TableFill uses Google user data only for the features above. It does not sell or rent it, does not use
it for advertising, and passes it to no one except your email to Stripe. TableFill has no servers of its own, and the contents of your PDFs and
your spreadsheet are never sent to us. TableFill uses no analytics service; it counts in its own error log how many accounts reach each
usage step described below.

TableFill does not use your PDFs or Google user data, including data received from Google Workspace™ APIs, to
develop, improve or train AI or machine-learning models, generalized or personalized.

TableFill's use and transfer of information received from Google APIs adheres to the
[Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy),
including the Limited Use requirements.

## Who TableFill shares Google user data with

- **Stripe** (our payment processor, [Privacy Policy](https://stripe.com/privacy)) receives your email
  address, to find your purchase and, when you buy, to create your customer record and take the
  payment. Stripe receives nothing else of your Google user data: nothing from your PDFs or your spreadsheet.

Nothing else is shared, transferred or disclosed: TableFill does not sell, rent or trade
Google user data, and does not give it to advertisers, data brokers, analytics providers or any other
third party. We would disclose it only if the law required us to, and only what it required.

## How TableFill protects that data

- **Encryption in transit.** Everything TableFill sends or receives travels over HTTPS (TLS): between
  your browser and Google, and from Apps Script to Stripe.
- **Encryption at rest.** Your spreadsheet, what TableFill keeps for your account and its error log are stored
  by Google, which encrypts the data it stores. Your customer record is stored by Stripe, which encrypts
  it too.
- **Access controls.** TableFill runs inside Google's Apps Script, as you, with only the scopes above and
  only in the spreadsheet you open it in. We have no access to your PDFs, your spreadsheets or what is kept for your account.
  Your customer record sits in our Stripe account, which only we can sign in to. TableFill reaches
  Stripe with a restricted key that stays on Google's servers and never reaches your browser.
- **Never stored**: your PDFs, their passwords, your card details, and your Google password or sign-in tokens.
- **Errors**: when something fails, its error message (such as a Stripe error) goes to TableFill's
  error log in Google Cloud™, which only we can read. If a table can't be written, the log says only that. It holds nothing from a PDF or
  a spreadsheet, and no file's or tab's name.
- **Usage steps**: each of these steps adds one line to the same error log, naming only TableFill and
  the step: the window opens, a PDF has no table to read, the Pro offer shows, Unlock Pro is chosen, a table is put in,
  the free limit is reached. The line holds nothing from a PDF or a spreadsheet, no email address and no
  file name. Google adds to every line in the log its own key for the account, which does not name you,
  is used only by TableFill and changes every 30 days. We use it only to count how many accounts reach
  each step, and never link it to payments, email addresses or other records.

## Keeping and deleting

- The error log, usage steps included, is deleted after 30 days.
- The rows in your spreadsheet are yours and stay until you delete them.
- The marks of your free pages are replaced by the first page you put in in another month. They and your purchase status are in your Google
  account's storage for TableFill. Uninstalling TableFill (Extensions > Add-ons > Manage add-ons) stops it; removing it at
  https://myaccount.google.com/connections also ends its access to your account, after which nothing reads them.
- To have your data at Stripe deleted, write to us and we delete your Stripe customer. The records of
  your payments are kept for five years after the end of the financial year they belong to, as Danish
  bookkeeping law requires, and deleted after that.

## Contact

Questions about this policy or your data: [spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
