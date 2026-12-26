---
layout: page
title: "GeoFill: Geocode Address to Lat Long Coordinates — Privacy Policy"
permalink: /privacy/geofill/
---

# GeoFill: Geocode Address to Lat Long Coordinates — Privacy Policy

Last updated: 21 December 2026

GeoFill is an add-on for Google Sheets™ that turns the addresses in a spreadsheet into latitude and
longitude, and coordinates back into addresses. This policy says what it does with data, including
the Google user data it receives.

## What Google user data GeoFill accesses

- **The spreadsheet you use it in** (scope `spreadsheets.currentonly`). GeoFill reads the
  open tab's headings and the displayed values across row 2 for the sidebar preview.
  It reads the inputs you choose and existing results, including Match and route values.
  It reuses matching result headings and adds missing columns. At your request it can
  select a row for review or add a sample tab. It cannot access your other files.
- **In version 32**, GeoFill uses the selected column positions without rechecking the
  input headings during a run. If columns move, it can send the wrong values to Google
  Maps. It can overwrite existing values and formulas in result columns without asking,
  even with Redo off. It does not ask you to confirm the route destination.
- **From version 33**, GeoFill checks the selected input headings and column positions
  against the preview before sending a batch to Google Maps. It checks result columns,
  including unselected fields, for conflicts. These checks can read values, formulas,
  merged ranges and whether a cell is editable. GeoFill rechecks inputs and result cells
  before writing. A blank Match requires empty result cells. Each Redo run asks before
  replacing matched results, including any manual edits in the selected fields. Avoid
  moving or editing data during a run. A heading alone cannot identify the data beneath
  it, and an edit after the last check can still be overwritten.
- **Formulas.** GeoFill searches the open spreadsheet for its formulas to check for
  errors and see which ones need Pro. It keeps no copy after the run. When you request
  a refresh, version 32 clears formulas and then restores them. An interruption can
  leave cells blank, and restoring a formula can overwrite an edit. From version 33,
  GeoFill temporarily changes a trailing argument in an editable formula to trigger
  recalculation. It restores the original if the formula is unchanged. An interruption
  can leave the temporary argument in place.
- **Your email address** (scope `userinfo.email`). It is how your purchase or existing subscription
  is found: GeoFill looks up the Stripe customer with this email and, when you start a checkout,
  creates one. It is also shown in GeoFill so you can check which Google account is used for
  your selected source, allowance and billing.
- **Basic profile access** (scope `userinfo.profile`). Google Workspace Marketplace™
  includes this permission by default. GeoFill reads your email address and does not
  read or store your name or profile picture.
- **Sidebars and menus** (scope `script.container.ui`), to show GeoFill inside Sheets™.
- **Connections to outside services** (scope `script.external_request`), to exactly two: Stripe
  (`api.stripe.com`), to check your plan and sell upgrades, and, only if you save your own Maps
  Platform key, Google's Geocoding API (`maps.googleapis.com`).

## How GeoFill uses that data

- **Addresses and coordinates** from the inputs you select or pass to GeoFill formulas
  go to Google's geocoding service when a lookup is needed. This includes places compared
  by `=NEAREST()`, which calculates straight-line distances without asking for routes.
  GeoFill uses Apps Script's Maps service for formulas and standard sidebar geocoding.
  Pro sidebar geocoding can use the Geocoding API with your own saved key.
  Google's [Privacy Policy](https://policies.google.com/privacy) applies.
- **Route origins and destinations** go to Apps Script's Maps direction finder for route
  distances and times. From version 33, GeoFill asks you to confirm the destination for
  each sidebar route run, including any existing routes. GeoFill does not save it as a
  setting and cannot verify earlier destinations.
- **Shared results.** GeoFill stores results in its Apps Script cache for up to six hours
  under a one-way hash of the lookup and its options. Results can include a formatted
  address and its parts, coordinates, a match rating, a place identifier and whether it
  names a town, or a route's distance and time. Another GeoFill user making the same
  lookup can receive your cached result and you can receive theirs. This includes results
  obtained with your own Maps Platform key. A cached answer saves a Google Maps request
  and does not count against the free formula allowance. It still counts against the
  free sidebar allowance when you use the sidebar.
- **Your settings** (the options you picked, your plan status, your free allowance and usage, your
  Stripe customer number and, if you saved one, your Maps Platform key) are kept in your own
  Google account's storage for the add-on. A spreadsheet in which a Pro user used GeoFill keeps
  dates for Pro formula access through the existing subscription's paid period plus three days,
  or 30 days from a successful one-time-purchase check. These dates contain no email, address
  or coordinate data. Reopening a spreadsheet alone cannot renew the one-time-purchase date.
  From version 29, a spreadsheet with GeoFill formulas keeps the day's number of free formula
  lookups, with no address, result or account.
- **Free allowance records** that accounts used before 25 November 2026 have in the same storage
  stay there unread; nothing is added to them. They hold no addresses or results.
- **Saved input setups** remember your chosen columns and their order for a spreadsheet tab.
  They contain column numbers, selected options, last-used time and one-way identifiers of the
  spreadsheet/tab and selected headers. They contain no addresses, coordinates, result rows or
  clear header text, and stay in your own Google account's add-on storage, which we cannot read.
- **A count of your runs**: once GeoFill is on the Marketplace, the same storage counts the runs that
  did their job, so that after one or more it can ask you, at most twice, whether you would review it. It
  is used for nothing else.
- **Payments** are made on Stripe's checkout page. Stripe receives your email, card and the
  billing details the card needs (before version 30, Checkout also asked for a full billing address); GeoFill never sees your card. We can see in Stripe your email, your billing country and
  your purchase or existing subscription, which we need to provide the service and to account
  for tax. Stripe's [Privacy Policy](https://stripe.com/privacy) applies.

GeoFill uses Google user data only for the features above. It does not sell or rent it or
use it for advertising. Google processes geocoding and route requests. Stripe receives
your email for billing and no spreadsheet content. GeoFill has no servers of its own.
GeoFill uses no analytics service. It counts how many accounts reach each usage step
in its own error log, as described below.

GeoFill does not use Google user data, including data received from Google Workspace™ APIs, to
develop, improve or train AI or machine-learning models, generalized or personalized.

GeoFill's use and transfer of information received from Google APIs adheres to the
[Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy),
including the Limited Use requirements.

## Who GeoFill shares Google user data with

GeoFill shares, transfers or discloses Google user data only to these, and only for the purposes given:

- **Stripe** (our payment processor, [Privacy Policy](https://stripe.com/privacy)) receives your
  email address, to find your plan and, when you buy, to create your customer record and take the
  payment. Stripe receives nothing else of your Google user data: no spreadsheet content.
- **Google's Maps services** receive the addresses, coordinates and places needed to
  geocode or calculate routes. A Pro user's saved Maps Platform key goes to Google's
  Geocoding API for sidebar geocoding. GeoFill uses no other geocoder.

Other than the kept results described above, nothing else is shared, transferred or disclosed:
GeoFill does not sell, rent or trade Google user data, and does not give it to advertisers, data
brokers, analytics providers or any other third party. We would disclose it only if the law
required us to, and only what it required.

## How GeoFill protects that data

- **Encryption in transit.** Everything GeoFill sends or receives travels over HTTPS (TLS):
  between your browser and Google, and from Apps Script to Google's geocoding service and to
  Stripe.
- **Encryption at rest.** Your spreadsheet, GeoFill's settings, its cache and its error log are
  stored by Google, which encrypts the data it stores. Your customer record is stored by Stripe,
  which encrypts it too.
- **Access controls.** GeoFill runs inside Google's Apps Script, as you, with only the scopes
  above and only in the spreadsheet you open it in. We have no access to your spreadsheets or to
  your settings; only GeoFill, running as you, reads them. Your customer record sits in our Stripe
  account, which only we can sign in to. GeoFill reaches Stripe with a restricted key that stays on
  Google's servers and never reaches your browser.
- **Never stored**: your card details, Google password or sign-in tokens. Geocoding-result
  caching and saved input setups are described above.
- **Errors**: when something fails, its error message (such as a Stripe error, or the name of a
  sheet it could not find) goes to GeoFill's error log in Google Cloud™, which only we can read.
- **Usage steps**: each of these steps adds one line to the same error log, naming only GeoFill
  and the step: the sidebar opens, it opens on the Pro offer, Unlock Pro is chosen, a geocoding
  run starts, a run stops at the free allowance. The line holds no spreadsheet content, address,
  email address or file name. Google adds to every line in the log its own key for the account,
  which does not name you, is used only by GeoFill and changes every 30 days. We use it only to
  count how many accounts reach each step, and never link it to payments, email addresses or
  other records.

## Keeping and deleting

- Geocoding and route results leave the cache within 6 hours, and the error log, usage steps
  included, is deleted after 30 days.
- Your settings stay in your Google account's storage for GeoFill. Saved input setups have no
  automatic expiry; up to 20 are kept, with older setups removed as needed to fit storage.
  **Forget this tab's saved setup** deletes that tab's entry immediately, without deleting other
  settings or billing information. Uninstalling GeoFill (Extensions > Add-ons > Manage add-ons)
  stops it; removing it at https://myaccount.google.com/connections also ends its access to your
  account, after which nothing reads them. The formulas' dates and the day's count of free formula
  lookups kept in a spreadsheet stay in it and are deleted with it.
- To have your data at Stripe deleted, write to us and we delete your Stripe customer. The records
  of your payments are kept for five years after the end of the financial year they belong to, as
  Danish bookkeeping law requires, and deleted after that.

## Contact

Questions about this policy or your data: [spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
