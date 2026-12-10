---
layout: page
title: "CommentFill: Export & Extract Comments — Privacy Policy"
permalink: /privacy/commentfill/
---

# CommentFill: Export & Extract Comments — Privacy Policy

Last updated: 7 December 2026

CommentFill is an add-on for Google Docs™, Sheets™ and Slides™ that exports the comments and replies
of the file you open it in to a new spreadsheet or a CSV file. This policy says what it does with
data, including the Google user data it receives.

## What Google user data CommentFill accesses

- **The file you use it in** (scopes `documents.currentonly`, `spreadsheets.currentonly`,
  `presentations.currentonly`, one for each editor): its ID and its name, which goes into the
  export's title. CommentFill reads none of the file's content.
- **That file's comments** (scope `drive.file`). Google lets an add-on read a file's comments only
  through Google Drive™, and only for files you pick for it in Google's Drive™ window. When you click
  Give access to this file, that window opens with the open file alone in it; once you pick it,
  CommentFill reads its comments and their replies through Google's Drive API: each one's text, the
  commenter's display name, when it was made, whether the thread is resolved, and the text it was
  made on. It does not ask for commenters' email addresses. With the same scope it makes the new
  spreadsheets you ask for (below).
- **Your email address** (scope `userinfo.email`). It is how your purchase is found: CommentFill
  looks up the Stripe customer with this email and, when you start a checkout, creates one. It is
  also shown in CommentFill so you can check which Google account is used for your free exports and
  purchase. Google's installation screen may also say the add-on can 'associate you with your
  personal info on Google'. That is Google's standard sign-in association; CommentFill does not
  request, read or store your profile information.
- **Sidebars, menus and dialogs** (scope `script.container.ui`), to show CommentFill and Google's
  Drive™ window inside Docs™, Sheets™ and Slides™.
- **Connections to outside services** (scope `script.external_request`): to Google's Drive API
  (`www.googleapis.com/drive/v3/files/`) for the comments, to Google's Sheets API
  (`sheets.googleapis.com`) to make the new spreadsheet, and to Stripe (`api.stripe.com`) to check
  purchases and sell the one-time unlock.

## How CommentFill uses that data

- **The comments** are read inside Google's Apps Script and counted for the sidebar, which shows only
  the counts. On your click they are exported, each time to one of:
  - **A new spreadsheet** in your Google Drive™, made through Google's Sheets API, titled "Comments
    of <file name>, <date>", owned by you and shared with no one. Google lets an add-on keep access to
    files it made with `drive.file`; CommentFill does not open it again.
  - **A CSV file**: the rows go to CommentFill's sidebar in your browser, which saves them as a file
    on your computer. They leave Google's services only there.

  The file you export from is never changed. Nothing from it is kept by CommentFill or sent anywhere
  else.
- **The pick**: for up to ten minutes while Google's Drive™ window hands your pick to the sidebar,
  your Google user cache for CommentFill keeps the picked file's ID. Google deletes it after that.
- **Your settings** (your purchase status and your Stripe customer number) are kept in your own
  Google account's storage for the add-on, with a mark that the deletion described under AppendFill
  below has been done.
- **Free allowance records**, in the same account storage, keep how many of your free exports are
  used. The latest one adds a random identifier, a one-way fingerprint made from the file's ID and a
  random value, and its status, so that a retry is not counted twice. No comment or file content is
  stored in these records.
- **A count of your runs**: once CommentFill is on the Marketplace, your account storage counts the
  exports you make, so that after one or more it can ask you, at most twice, whether you would review it. It is used
  for nothing else.
- **AppendFill**: CommentFill takes the place of AppendFill on the same Google Workspace Marketplace
  listing. The first time CommentFill opens for your account, everything AppendFill kept in your
  account's storage is deleted: its latest job record, its free allowance records, its count of your
  runs and its billing cache. What AppendFill made in your spreadsheets stays there: the tabs it
  created, the sample tabs and heading rows you asked it for, and the tags on its tabs that marked
  them as its own, which hold no cell content; CommentFill neither reads nor removes them.
  Spreadsheets you picked for AppendFill in Google's Drive™ window stay open to the add-on, as Google
  ties that access to the add-on rather than to its name; CommentFill reads only the comments of the
  file it is open in and never opens them. Removing the add-on at
  https://myaccount.google.com/connections ends that access.
- **Payments** are made on Stripe's checkout page. Stripe receives your email, card and billing
  address; CommentFill never sees your card. We can see in Stripe your email, your billing country
  and your purchase, which we need to provide the service and to account for tax. Stripe's
  [Privacy Policy](https://stripe.com/privacy) applies.

CommentFill uses Google user data only for the features above. It does not sell or rent it, does not
use it for advertising, and passes it to no one except as those features need: your email to Stripe.
CommentFill has no servers of its own. The comments are never sent to us or to anyone else.
CommentFill uses no analytics service; it counts in its own error log how many accounts reach each
usage step described below.

CommentFill does not use Google user data, including data received from Google Workspace™ APIs, to
develop, improve or train AI or machine-learning models, generalized or personalized.

CommentFill's use and transfer of information received from Google APIs adheres to the
[Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy),
including the Limited Use requirements.

## Who CommentFill shares Google user data with

- **Stripe** (our payment processor, [Privacy Policy](https://stripe.com/privacy)) receives your
  email address, to find your purchase and, when you buy, to create your customer record and take the
  payment. Stripe receives nothing else of your Google user data: no comments, names or file content.
- **You**: the export holds the names and words of everyone who commented on the file, copied into a
  file of yours. Who else sees it is up to you, as with any file you share.
- The comments never leave Google's services and your browser, except as the CSV file you save.

Nothing else is shared, transferred or disclosed: CommentFill does not sell, rent or trade Google user
data, and does not give it to advertisers, data brokers, analytics providers or any other third
party. We would disclose it only if the law required us to, and only what it required.

## How CommentFill protects that data

- **Encryption in transit.** Everything CommentFill sends or receives travels over HTTPS (TLS):
  between your browser and Google, from Apps Script to Google's APIs, and from Apps Script to Stripe.
- **Encryption at rest.** Your files, CommentFill's settings and its error log are stored by Google,
  which encrypts the data it stores. Your customer record is stored by Stripe, which encrypts it too.
- **Access controls.** CommentFill runs inside Google's Apps Script, as you, with only the scopes
  above, in the file you open it in and the files picked for or made by it. We have no access to your
  files or to your settings. Your customer record sits in our Stripe account, which only we can sign
  in to. CommentFill reaches Stripe with a restricted key that stays on Google's servers and never
  reaches your browser.
- **Never stored** by CommentFill: the comments outside the exports you make, your card details, and
  your Google password or sign-in tokens.
- **Errors**: when something fails, its error message (such as a Stripe error) goes to CommentFill's
  error log in Google Cloud™, which only we can read.
- **Usage steps**: each of these steps adds one line to the same error log, naming only CommentFill
  and the step: the sidebar opens, it opens on the Pro offer, Unlock Pro is chosen, an export is made,
  an export stops at the free allowance, a file has no comments. The line holds no comment, name,
  email address or file name. Google adds to every line in the log its own key for the account, which
  does not name you, is used only by CommentFill and changes every 30 days. We use it only to count
  how many accounts reach each step, and never link it to payments, email addresses or other records.

## Keeping and deleting

- The error log, usage steps included, is deleted after 30 days.
- The spreadsheets and CSV files you export are yours: they stay until you delete them, and
  uninstalling CommentFill leaves them as they are.
- Free allowance records have no automatic expiry; the next counted export replaces the latest one's
  record without resetting the count used.
- Your settings and free allowance records stay in your Google account's storage for CommentFill and
  contain no comments. Uninstalling CommentFill (Extensions > Add-ons > Manage add-ons) stops it;
  removing it at https://myaccount.google.com/connections also ends its access to your account and to
  the files picked for or made by it, after which nothing reads them.
- To have your data at Stripe deleted, write to us and we delete your Stripe customer. The records of
  your payments are kept for five years after the end of the financial year they belong to, as Danish
  bookkeeping law requires, and deleted after that.

## Contact

Questions about this policy or your data: [spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
