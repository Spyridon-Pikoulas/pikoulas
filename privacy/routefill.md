---
layout: page
title: "RouteFill: Drive Time & Distance Between Addresses — Privacy Policy"
permalink: /privacy/routefill/
---

# RouteFill: Drive Time & Distance Between Addresses — Privacy Policy

Last updated: 30 December 2026

RouteFill is an add-on for Google Sheets™ that works out the distance and travel time between the
addresses in a spreadsheet. This policy says what it does with data, including the Google user data it
receives.

## What Google user data RouteFill accesses

- **The spreadsheet you use it in** (scope `spreadsheets.currentonly`). RouteFill reads the first 15 rows of
  the open tab, and of a tab you compare with, to find the headings and the columns that hold addresses. It reads the names
  of the tabs, the spreadsheet's language and country setting, and the columns you choose: addresses, dates, times
  to leave, names of stops and places, the columns a mileage log keeps (such as the client or the purpose), and the
  column that splits a list into routes. It reads its own result
  columns to see which rows are done. It writes the results into columns beside your list or into a new
  tab, with a map and a code for a route, and replaces earlier results only when you say so. It
  looks for its own formulas when you ask it to work them out again or to turn them into values, and,
  without Pro, on opening once they have met the free limit. While you edit, it looks at the formula of
  the edited cell to tell whether it is one of RouteFill's. It has no access to your other files.
- **Your email address** (scope `userinfo.email`). It is how your purchase is found: RouteFill looks up
  the Stripe customer with this email and, when you start a checkout, creates one. It is also shown in
  RouteFill so you can check which Google account is used for your free trips and purchase. Google's
  installation screen may also say the add-on can 'associate you with your personal info on Google'.
  That is Google's standard sign-in association; RouteFill does not request, read or store your profile
  information.
- **Sidebars and menus** (scope `script.container.ui`), to show RouteFill inside Sheets™.
- **Connections to outside services** (scope `script.external_request`), to exactly one: Stripe
  (`api.stripe.com`), to check purchases and sell the one-time unlock.

## How RouteFill uses that data

- **Addresses** from the columns you choose, from the panel or from RouteFill's formulas go to Google
  Maps through Apps Script's Maps service: its directions, its geocoder (to tell where an address lies)
  and, for the picture of a route, its maps. With them go the way of travel, if you ask for
  traffic the time you leave, and with a postcode of digits alone the country of your spreadsheet's settings. Names, dates and other columns are not sent. Google's
  [Privacy Policy](https://policies.google.com/privacy) applies.
- **Shared results.** RouteFill keeps Google's answers in its Apps Script cache for up to six hours, under
  a one-way hash of what was asked. An answer holds a trip's distance and time with its places as Google Maps writes them,
  the steps of directions, or an address with its parts and coordinates. Another user
  asking for the same trip or address in that time can receive your answer, and you can receive theirs;
  neither sees who asked. This saves each user's daily Google Maps allowance.
- **Links and codes.** A Map link, and the code for your phone, hold the addresses of that trip or
  route, and open Google Maps when you use them. RouteFill makes the code itself, without another service.
- **Your settings** are kept in your own Google account's storage for the add-on: the choices of your last
  run, with the headings of its columns, your rate and fee, and any address you typed into the panel (such as your home or
  office), so that you need not enter them again. Your purchase status and Stripe customer number are kept there too.
- **Your free trips.** RouteFill gives 30 free trips a month in its panel, for your account, and 30 a month to the formulas
  of each spreadsheet. To count a trip once, it keeps a short one-way hash of each trip of
  the month: in your account's storage for the panel, and in the spreadsheet's storage for formulas. The
  hash cannot be turned back into the addresses, though someone who already knows both could test for them.
- **In the spreadsheet's own storage** RouteFill also keeps the headings of the result columns it made
  with a one-way hash of the choices behind them, the row you chose as a tab's headings with the first text in it, the month its formulas met the free limit, and, when a Pro user has opened
  it there, the date until which its formulas are without a limit. They hold no email address.
  Anyone using RouteFill in that spreadsheet uses these.
- **What PacketFill stored.** RouteFill takes the place of PacketFill. The first time RouteFill opens for your account
  it deletes the free allowance and generation records, the count of runs and the billing cache PacketFill kept there, and
  notes that it has done so. A PacketFill purchase is found again through Stripe and unlocks RouteFill. Files PacketFill
  saved in your Google Drive™ stay there; RouteFill cannot reach them.
- **A count of your runs**: once RouteFill is on the Marketplace, your account storage counts your
  runs, so that after one or more it can ask you, at most twice, whether you would review it.
  Once it has asked, the storage may also keep the date, so that at least a week passes before it asks
  again. It is used for nothing else.
- **Payments** are made on Stripe's checkout page. Stripe receives your email, card and the billing
  details the card needs; RouteFill never sees your card. We can see in Stripe your email, your billing country and
  your purchase, which we need to provide the service and to account for tax. Stripe's
  [Privacy Policy](https://stripe.com/privacy) applies.

RouteFill uses Google user data only for the features above. It does not sell or rent it, does not use
it for advertising, and passes it to no one except as those features need: addresses to Google Maps
and your email to Stripe. RouteFill has no servers of its own, and the contents of your spreadsheet are never sent
to us. RouteFill uses no analytics service; it counts in its own error log how many accounts reach each
usage step described below.

RouteFill does not use Google user data, including data received from Google Workspace™ APIs, to
develop, improve or train AI or machine-learning models, generalized or personalized.

RouteFill's use and transfer of information received from Google APIs adheres to the
[Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy),
including the Limited Use requirements.

## Who RouteFill shares Google user data with

- **Google's Maps services** receive the addresses, coordinates and place names needed for the trips you
  ask for, as described above.
- **Stripe** (our payment processor, [Privacy Policy](https://stripe.com/privacy)) receives your email
  address, to find your purchase and, when you buy, to create your customer record and take the
  payment. Stripe receives nothing else of your Google user data: no spreadsheet content.

Other than the shared results described above, nothing else is shared, transferred or disclosed: RouteFill does not sell, rent or trade
Google user data, and does not give it to advertisers, data brokers, analytics providers or any other
third party. We would disclose it only if the law required us to, and only what it required.

## How RouteFill protects that data

- **Encryption in transit.** Everything RouteFill sends or receives travels over HTTPS (TLS): between
  your browser and Google, and from Apps Script to Google Maps and to Stripe.
- **Encryption at rest.** Your spreadsheet, RouteFill's settings, its cache and its error log are stored
  by Google, which encrypts the data it stores. Your customer record is stored by Stripe, which encrypts
  it too.
- **Access controls.** RouteFill runs inside Google's Apps Script, as you, with only the scopes above and
  only in the spreadsheet you open it in. We have no access to your spreadsheets or to your settings.
  Your customer record sits in our Stripe account, which only we can sign in to. RouteFill reaches
  Stripe with a restricted key that stays on Google's servers and never reaches your browser.
- **Never stored**: your card details, and your Google password or sign-in tokens.
- **Errors**: when something fails, its error message (such as a Stripe error) goes to RouteFill's
  error log in Google Cloud™, which only we can read. RouteFill's own messages name no address.
- **Usage steps**: each of these steps adds one line to the same error log, naming only RouteFill and
  the step: the sidebar opens, it opens on a tab without a list, the Pro offer shows, Unlock Pro is chosen, a run starts or finishes, a
  run stops at the free allowance. The line holds no spreadsheet content, address, email address or
  file name. Google adds to every line in the log its own key for the account, which does not name you,
  is used only by RouteFill and changes every 30 days. We use it only to count how many accounts reach
  each step, and never link it to payments, email addresses or other records.

## Keeping and deleting

- Google's answers leave the cache within 6 hours, and the error log, usage steps included, is deleted
  after 30 days.
- The results in your spreadsheet are yours and stay until you delete them. What RouteFill keeps in the
  spreadsheet's storage stays with it and is deleted with it.
- Your settings stay in your Google account's storage for RouteFill, each run replacing the last one's
  choices. Free trips are kept until the first one you use in another month. Uninstalling RouteFill (Extensions > Add-ons >
  Manage add-ons) stops it; removing it at https://myaccount.google.com/connections also ends its access
  to your account, after which nothing reads them.
- To have your data at Stripe deleted, write to us and we delete your Stripe customer. The records of
  your payments are kept for five years after the end of the financial year they belong to, as Danish
  bookkeeping law requires, and deleted after that.

## Contact

Questions about this policy or your data: [spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
