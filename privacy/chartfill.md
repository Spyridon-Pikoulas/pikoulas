---
layout: page
title: "ChartFill: Sankey, Pareto, Box Plot & Gantt Charts — Privacy Policy"
permalink: /privacy/chartfill/
---

# ChartFill: Sankey, Pareto, Box Plot & Gantt Charts — Privacy Policy

Last updated: 29 December 2026

ChartFill is an add-on for Google Sheets™ that draws charts Sheets does not have (Sankey, Pareto,
box plot, funnel, Likert, Gantt and calendar heat map) from cells you select, and inserts each one
as a picture in the same spreadsheet. It replaces SplitFill on the same Google Workspace
Marketplace listing. This policy says what it does with data, including the Google user data it
receives.

## What Google user data ChartFill accesses

- **The spreadsheet you use it in** (scope `spreadsheets.currentonly`).
  - **To draw a chart**, it reads the cells you select, or the table around the one cell you
    select: their values and the text they display, the tab's name and identifier, and the
    spreadsheet's time zone, to read dates as you see them.
  - **To insert a chart**, it adds the picture to that tab, two columns right of the cells it was
    drawn from, with alt text that says what the chart is and holds its settings (see below).
  - **To list and redraw your charts**, it reads the alt text of the pictures in the spreadsheet,
    to find the ones it inserted. A redraw reads the chart's cells again, inserts the new picture
    at the old one's place and size, and removes the old picture. From version 6, if the picture is
    on another tab than those cells, it can also read the same range on that tab, to tell whether
    the chart belongs to a copy of the table.

  It does not change your cells, and it cannot open your other spreadsheets or browse Drive.
- **Your email address** (scope `userinfo.email`). It is how your purchase is found: ChartFill
  looks up the Stripe customer with this email and, when you start a checkout, creates one. It is
  also shown in ChartFill so you can check which Google account is used for your free charts and
  your purchase. Google's installation screen may also say the add-on can 'associate you with
  your personal info on Google'. That is Google's standard sign-in association; ChartFill does not
  request, read or store your profile information.
- **Menus and the sidebar** (scope `script.container.ui`), to show ChartFill inside Sheets.
- **Connections to outside services** (scope `script.external_request`), to exactly one:
  Stripe (`api.stripe.com`), to check purchases and sell the one-time unlock.

## How ChartFill uses that data

- **The cells you chart** are read inside Google's Apps Script and passed to ChartFill's sidebar
  in your browser, which draws the chart there and shows it as the preview. When you click Insert,
  the picture goes back through Apps Script into your spreadsheet. The cells and the picture are
  sent to no one else: not to us, not to an AI service, not to the chart library's host.
- **The chart library.** The sidebar draws with Apache ECharts™, which your browser loads from
  jsDelivr (`cdn.jsdelivr.net`), a public content network, each time the sidebar opens. That
  request is like any web page's: jsDelivr receives your IP address and browser details, and none
  of your spreadsheet. The browser checks the file against a fixed fingerprint and refuses one
  that differs. jsDelivr's [Privacy Policy](https://www.jsdelivr.com/terms/privacy-policy-jsdelivr-net)
  applies to it.
- **What a chart keeps in your spreadsheet.** Each inserted chart is a picture of your data, and
  its alt text holds: the chart's type and title, the tab and cell range it was drawn from, which
  columns it uses, whether the first row is a header, its options, and a random identifier. From
  version 6, it also holds a short one-way code for the text of each row left out as a total or
  average and which of its other cells are filled, with its place among, and the number of, rows with
  the same code; and, for a chart that is on another tab than the cells it is drawn from, a mark that
  says so. This is what lets
  ChartFill redraw the chart later. It holds no cell values, though the picture shows them. The
  picture and its alt text are part of the spreadsheet: everyone who can open it can see
  them, and they go with copies and downloads of it. They stay until you delete the picture.
  ChartFill puts the picture in first and adds its size and alt text a moment later. In between,
  the same settings, with the picture's place and size, are kept in the spreadsheet's own storage
  for the add-on, and deleted once added. If ChartFill is closed in between, that happens the next
  time someone who can edit that tab opens ChartFill or inserts a chart in the spreadsheet; until
  then the note stays there. Sheets shows it nowhere, but ChartFill reads it for anyone who opens
  ChartFill in that spreadsheet.
- **Your settings** (your purchase status and your Stripe customer number) are kept in your own
  Google account's storage for the add-on.
- **The free-chart record**, in the same storage, keeps how many of your free charts are used, and in
  which month.
  The latest insert adds a random identifier, a one-way fingerprint of the chart's settings, the
  chart's type and its status, so that a retry is neither counted nor inserted twice. No cell
  values, titles or tab names are stored in it.
- **What SplitFill stored is deleted.** If you used SplitFill, what it kept in your account's
  storage for the add-on (its free-job count, the record of your latest job, your purchase status
  and your Stripe customer number) is deleted the first time ChartFill opens, before ChartFill
  stores anything. ChartFill then finds any SplitFill purchase again in Stripe by your email, so
  it carries over. The short-lived preview record SplitFill kept in Google's cache expires on its
  own within ten minutes. The tabs SplitFill made stay in your spreadsheets.
- **A count of your charts**: the same storage counts the
  charts inserted, so that after one or more it can ask you, at most twice, whether you would review it.
  Once it has asked, the storage may also keep the date, so that at least a week passes before it asks
  again. It is used for nothing else.
- **Payments** are made on Stripe's checkout page. Stripe receives your email, card and billing
  address; ChartFill never sees your card. We can see in Stripe your email, your billing country
  and your purchase, which we need to provide the service and to account for tax. Stripe's
  [Privacy Policy](https://stripe.com/privacy) applies.

ChartFill uses Google user data only for the features above. It does not sell or rent it, does not
use it for advertising, and passes it to no one except as those features need: your email to
Stripe. ChartFill has no servers of its own. Your spreadsheets are never sent to us or to anyone
else. ChartFill uses no analytics service; it counts in its own error log how many accounts reach each
usage step described below.

ChartFill does not use Google user data, including data received from Google Workspace™ APIs, to
develop, improve or train AI or machine-learning models, generalized or personalized.

ChartFill's use and transfer of information received from Google APIs adheres to the
[Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy),
including the Limited Use requirements.

## Who ChartFill shares Google user data with

- **Stripe** (our payment processor, [Privacy Policy](https://stripe.com/privacy)) receives your
  email address, to find your purchase and, when you buy, to create your customer record and take
  the payment. Stripe receives nothing else of your Google user data: no cells, charts or
  spreadsheet names.
- **People you share the spreadsheet with** see the charts ChartFill inserted and their alt text,
  as they see the rest of the spreadsheet.
- Your cells and charts are sent to no service but Google's.

Nothing else is shared, transferred or disclosed: ChartFill does not sell, rent or trade Google
user data, and does not give it to advertisers, data brokers, analytics providers or any other
third party. We would disclose it only if the law required us to, and only what it required.

## How ChartFill protects that data

- **Encryption in transit.** Everything ChartFill sends or receives travels over HTTPS (TLS):
  between your browser and Google, between your browser and jsDelivr, and from Apps Script to
  Stripe.
- **Encryption at rest.** Your spreadsheet, ChartFill's settings and records and its error log are
  stored by Google, which encrypts the data it stores. Your customer record is stored by Stripe,
  which encrypts it too.
- **Access controls.** ChartFill runs inside Google's Apps Script, as you, with only the scopes
  above, in the spreadsheet you open it in. We have no access to your spreadsheets or settings.
  Your customer record sits in our Stripe account, which only we can sign in to. ChartFill reaches
  Stripe with a restricted key that stays on Google's servers and never reaches your browser.
- **Never stored** outside your spreadsheet: your cells, your charts, your card details, and your
  Google password or sign-in tokens.
- **Errors**: when something fails, its error message (such as a Sheets or Stripe error) goes to
  ChartFill's error log in Google Cloud™, which only we can read.
- **Usage steps**: each of these steps adds one line to the same error log, naming only ChartFill and
  the step: it opens, it opens on the Pro offer, Unlock Pro is chosen, a chart insert or redraw starts, a
  run stops at the free allowance. The line holds no cell content, chart, title, email address or file
  name. Google adds to every line in the log its own key for the account, which does not name you, is
  used only by ChartFill and changes every 30 days. We use it only to count how many accounts reach each
  step, and never link it to payments, email addresses or other records.

## Keeping and deleting

- The error log, usage steps included, is deleted after 30 days.
- Inserted charts stay in your spreadsheet until you delete them; deleting a chart deletes its alt
  text with it.
- The note of a chart whose insert was cut short stays in the spreadsheet's storage for the add-on
  until ChartFill is next opened there, or a chart inserted, by someone who can edit that tab. If
  nobody does, it stays as long as the spreadsheet.
- The free-chart record has no automatic expiry; the next insert replaces the latest one's record
  and the first insert of a new month starts the count again.
- Your settings and records stay in your Google account's storage for ChartFill and contain no
  cell values. Uninstalling ChartFill stops it; removing it at
  https://myaccount.google.com/connections also ends its access to your account, after which
  nothing reads them.
- To have your data at Stripe deleted, write to us and we delete your Stripe customer. The records
  of your payments are kept for five years after the end of the financial year they belong to, as
  Danish bookkeeping law requires, and deleted after that.

## Contact

Questions about this policy or your data: [spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
