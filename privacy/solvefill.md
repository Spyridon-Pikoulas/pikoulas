---
layout: page
title: "SolveFill: What-If Analysis, Goal Seek & Solver — Privacy Policy"
permalink: /privacy/solvefill/
---

# SolveFill: What-If Analysis, Goal Seek & Solver — Privacy Policy

Last updated: 29 December 2026

SolveFill is an add-on for Google Sheets™ with Goal Seek, data tables, scenarios and a solver for
linear, integer and nonlinear models. This policy says what it does with data, including the Google
user data it receives.

## What Google user data SolveFill accesses

- **The spreadsheet you use it in** (scope `spreadsheets.currentonly`). SolveFill reads
  the formulas and values in your model, data table or scenario ranges. It may read cells
  between model outputs together. For report labels it reads a block from A1 through the
  relevant rows and columns, looking for text to the left and above. It uses sheet names,
  the spreadsheet's locale for numbers and its time zone for reports. It tries values in
  your cells and normally puts the inputs back between steps. It writes answers, table
  results or scenarios in your sheet. Reports, summaries and examples use new tabs.
  SolveFill has no access to your other spreadsheets or files.
- **Your email address** (scope `userinfo.email`). It is how your purchase is found: SolveFill looks
  up the Stripe customer with this email and, when you start a checkout, creates one. It is also
  shown in SolveFill so you can check which Google account is used for your free runs and purchase. Google's installation screen may also say the add-on can 'associate you with your
  personal info on Google'. That is Google's standard sign-in association; SolveFill does not
  request, read or store your profile information.
- **Sidebars and menus** (scope `script.container.ui`), to show SolveFill inside Sheets™.
- **Connections to outside services** (scope `script.external_request`), to exactly one: Stripe
  (`api.stripe.com`), to check purchases and sell the one-time unlock.

## How SolveFill uses that data

- **Your cells** are read inside Google's Apps Script, and models are solved there by Google's
  LinearOptimizationService or, with the nonlinear method, by SolveFill's own search, which tries
  values in the cells to change. During a run, your open sidebar can hold model numbers and
  partial results between steps. Your spreadsheet contents stay within Google's services.
- **Continuing a run, from version 23.** For a multi-step solve or data table, SolveFill keeps
  a one-way fingerprint of the next step in Google's document cache for up to ten minutes.
  This lets it reject stale or changed steps. The cache entry contains no readable cell values.
  A new run can invalidate it sooner. If it expires or disappears, start again.
- **The saved models, in the spreadsheet.** The last Goal Seek, solver model and data
  table you ran, and the result cells of your last Scenario Summary
  (their cell references, sheet names, target values and options, but no cell contents) are saved
  in the spreadsheet's own storage for SolveFill, as Excel saves a Solver model in its workbook, so
  the sidebar opens on them. **Everyone who uses SolveFill in that spreadsheet can see them.** To
  remove them, open SolveFill in the spreadsheet and choose **Clear saved models**.
- **Scenarios, in the spreadsheet.** Each scenario you save keeps its name, its cell references (for
  scenarios saved from version 10 on, with the identifier of each one's sheet, so it still finds a
  sheet you rename) and the values those cells held when you saved it, in the same storage, as Excel keeps scenarios in
  its workbook. **Everyone who uses SolveFill in that spreadsheet can see them, values included.**
  To remove one, delete it in SolveFill's Scenarios tab. Clear saved models leaves scenarios alone.
- **Recovery, shared by spreadsheet editors.** SolveFill uses one current record in the
  spreadsheet's add-on storage. It includes a time, progress status, cell references, original
  values and, for a completed write, the values written. Version 22 saves table inputs before
  trying values and records the old results area after writing the table. An interruption can
  leave those results without a recovery copy.
  From version 23, SolveFill saves the previous table results before writing. It includes sheet
  IDs, a random run ID and a checksum to check the record and match the answer. It stages a
  replacement before switching to it, so both copies can briefly coexist. A cleanup marker lets
  SolveFill finish deleting staged or released data after an interruption. In recovery-only
  mode you can review saved originals and choose Keep without changing any cells.
- **Your settings** (your purchase status and your Stripe customer number) are kept in your own
  Google account's storage for the add-on.
- **Free allowance records**, in the same account storage, keep which free allowance applies to your
  account and why, and how many of your free nonlinear solves (from version 18, nonlinear solves and
  Sensitivity Reports together; from version 20, only on models of more than 10 variable cells) are
  used. The latest one adds a random identifier, a one-way fingerprint of the spreadsheet and its model, and its status, so that a
  retry is not counted twice. No cell values, sheet names or results are stored in these records.
  Records of the free runs used before 26 November 2026 stay there unread.
- **A count of your runs**: once SolveFill is on the Marketplace, your account storage counts the
  runs that worked: solves, data tables and Scenario Summaries, so that after one or more it can ask you, at most twice, whether you would review it.
  Once it has asked, the storage may also keep the date, so that at least a week passes before it asks
  again. It is used for nothing else.
- **Payments** are made on Stripe's checkout page. Stripe receives your email, card and the
  billing details the card needs (before version 18, Checkout also asked for a full billing address); SolveFill never sees your card. We can see in Stripe your email, your billing country
  and your purchase, which we need to provide the service and to account for tax. Stripe's
  [Privacy Policy](https://stripe.com/privacy) applies.

SolveFill uses Google user data only for the features above. It does not sell or rent it, does not
use it for advertising, and passes it to no one except as those features need: your email to Stripe.
SolveFill has no servers of its own. The contents of your spreadsheets are never sent to us or to
anyone else. SolveFill uses no analytics service; it counts in its own error log how many accounts
reach each usage step described below.

SolveFill does not use Google user data, including data received from Google Workspace™ APIs, to
develop, improve or train AI or machine-learning models, generalized or personalized.

SolveFill's use and transfer of information received from Google APIs adheres to the
[Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy),
including the Limited Use requirements.

## Who SolveFill shares Google user data with

- **Stripe** (our payment processor, [Privacy Policy](https://stripe.com/privacy)) receives your
  email address, to find your purchase and, when you buy, to create your customer record and take
  the payment. Stripe receives nothing else of your Google user data: no spreadsheet content.
- **Other editors using SolveFill in the spreadsheet** can see its saved models, scenarios and
  values, and the current recovery record, including the saved originals. They can also act
  on that record. Coordinate before starting another run or choosing Keep or Restore.
- Your cells are sent to no service but Google's.

Nothing else is shared, transferred or disclosed: SolveFill does not sell, rent or trade Google
user data, and does not give it to advertisers, data brokers, analytics providers or any other
third party. We would disclose it only if the law required us to, and only what it required.

## How SolveFill protects that data

- **Encryption in transit.** Everything SolveFill sends or receives travels over HTTPS (TLS):
  between your browser and Google, and from Apps Script to Stripe.
- **Encryption at rest.** Your spreadsheet, its saved models, scenarios and original values, SolveFill's
  settings and its error log are stored by Google, which encrypts the data it stores. Your customer
  record is stored by Stripe, which encrypts it too.
- **Access controls.** SolveFill runs inside Google's Apps Script, as you, with only the scopes
  above and only in the spreadsheet you open it in. We have no access to your spreadsheets or to
  your settings. Your customer record sits in our Stripe account, which only we can sign in to.
  SolveFill reaches Stripe with a restricted key that stays on Google's servers and never reaches
  your browser.
- **Storage limits.** SolveFill keeps no separate copy of your spreadsheet on our systems.
  The account and cache fingerprints above are one-way checks. SolveFill does not store your
  card details, Google password or sign-in tokens.
- **Errors**: when something fails, its error message (such as a Stripe error, or a sheet name or cell
  reference SolveFill could not use; until 25 December 2026, in lines from before 26 November, also a
  scenario's name) goes to SolveFill's error log in
  Google Cloud™, which only we can read.
- **Usage steps**: each of these steps adds one line to the same error log, naming only SolveFill
  and the step: the sidebar opens, it opens on the Pro offer, the menu's Pro item is chosen, a Goal Seek, a solve, a data
  table or a scenario summary starts, one stops at the free allowance. The line holds no spreadsheet
  content, cell reference, sheet name, email address or file name. Google adds to every line in the
  log its own key for the account, which does not name you, is used only by SolveFill and changes
  every 30 days. We use it only to count how many accounts reach each step, and never link it to
  payments, email addresses or other records.

## Keeping and deleting

- The error log, usage steps included, is deleted after 30 days.
- Clear saved models removes the saved setups. A later setup of the same kind replaces the
  earlier one. Clearing setups leaves recovery and scenarios alone.
- SolveFill normally removes recovery data after putting temporary changes back, after Keep
  or a successful Restore, or when another run replaces the record. Closing the sidebar does
  not clear it. There is no automatic expiry. From version 23, reopening SolveFill or starting
  a run can finish marked cleanup. A damaged record or parts without a valid marker can remain
  and block recovery or replacement. Deleting the spreadsheet deletes its add-on storage.
- Scenarios stay in the spreadsheet until you delete them in SolveFill or delete the spreadsheet.
- Free allowance records have no automatic expiry; the next counted run replaces the latest
  one's record without resetting the count used.
- Your settings and free allowance records stay in your Google account's storage for SolveFill and
  contain no cell contents. Uninstalling SolveFill (Extensions > Add-ons > Manage add-ons) stops it;
  removing it at https://myaccount.google.com/connections also ends its access to your account,
  after which nothing reads them. The answers and sheets SolveFill wrote stay in your spreadsheet
  until you change or delete them.
- To have your data at Stripe deleted, write to us and we delete your Stripe customer. The records
  of your payments are kept for five years after the end of the financial year they belong to, as
  Danish bookkeeping law requires, and deleted after that.

## Contact

Questions about this policy or your data: [spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
