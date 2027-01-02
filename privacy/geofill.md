---
layout: page
title: "GeoFill: Geocode Address, Map Lat Long Coordinates — Privacy Policy"
permalink: /privacy/geofill/
---

# GeoFill: Geocode Address, Map Lat Long Coordinates — Privacy Policy

Last updated: 31 December 2026

GeoFill is an add-on for Google Sheets™ that turns the addresses in a spreadsheet into latitude and
longitude, coordinates back into addresses, and shows them on a map. This policy says what it does with data, including
the Google user data it receives.

## What Google user data GeoFill accesses

- **The spreadsheet you use it in** (scope `spreadsheets.currentonly`). GeoFill reads the names of its tabs, the open tab's headings and
  first rows, to suggest what each column is, the columns you choose and the results that are there already. For the map it reads the
  coordinates, their Match, and the columns you choose to name and color the pins. It writes results into columns of its own beside your list. When you ask
  for it, it writes over its own earlier results, corrects a row you put right on the list of checks or by moving its pin, adds a row of headings, selects a
  row, or adds a tab with a sample or a picture of the map. It has no access to your other spreadsheets or files.
- **Formulas.** GeoFill looks for its own formulas in the spreadsheet, to see which need Pro and which show an error. When you choose **Work them out again**
  it changes and restores the end of each such formula, so that Sheets works it out again. When you choose **Turn into values** it puts the
  answers in the place of the formulas.
- **Your email address** (scope `userinfo.email`). It is how your purchase or existing subscription
  is found: GeoFill looks up the Stripe customer with this email and, when you start a checkout,
  creates one. It is also shown in GeoFill so you can check which Google account is used for
  your list, free lookups and billing.
- **Basic profile access** (scope `userinfo.profile`). Google Workspace Marketplace™
  includes this permission by default. GeoFill reads your email address and does not
  read or store your name or profile picture.
- **Sidebars and menus** (scope `script.container.ui`), to show GeoFill inside Sheets™.
- **Connections to outside services** (scope `script.external_request`), to exactly two: Stripe
  (`api.stripe.com`), to check your plan and sell upgrades, and, only if you save your own Maps
  Platform key, Google's Geocoding API (`maps.googleapis.com`).

## How GeoFill uses that data

- **Addresses and coordinates** from the columns you choose, from GeoFill formulas, and those you type in the panel or on the map go to
  Google's geocoding service when they have to be looked up, with the text you chose to add to every address. This is Apps Script's
  Maps service, or the Geocoding API if you have Pro and saved a key of your own.
  Google's [Privacy Policy](https://policies.google.com/privacy) applies.
- **The map** is made of pictures from Google's static map service, asked for through Apps Script. Google receives the middle, the size and the
  closeness of the view, not your places: the pins, their names and colors are drawn in your browser. The PNG, KML and GeoJSON files are made in your browser too and saved to your
  computer. GeoFill keeps no map and publishes none.
- **Route origins and destinations** go to Apps Script's Maps direction finder for road
  distances and times. `=NEAREST()` and the distances on the map are worked out by GeoFill in a straight line.
- **Shared results.** GeoFill stores results in its Apps Script cache for up to six hours
  under a one-way hash of the lookup and its options. Results can include a formatted
  address and its parts, coordinates, a match rating, a place identifier and whether it
  names a town, or a route's distance and time. Another GeoFill user making the same
  lookup can receive your cached result and you can receive theirs. This includes results
  obtained with your own Maps Platform key. A result kept this way uses none of your free lookups.
- **Your settings** (the options you picked, your plan status, your free lookups used, your
  Stripe customer number and, if you saved one, your Maps Platform key) are kept in your own
  Google account's storage for the add-on. A spreadsheet in which a Pro user used GeoFill keeps
  dates for Pro formula access through the existing subscription's paid period plus three days,
  or 30 days from a successful one-time-purchase check. These dates contain no email, address
  or coordinate data. Reopening a spreadsheet alone cannot renew the one-time-purchase date.
  A spreadsheet with GeoFill formulas also keeps the day's number of free formula
  lookups, with no address, result or account. Where you chose which row holds a tab's headings, the spreadsheet keeps that row's number and its first heading.
- **Free allowance records** that accounts used before 25 November 2026 have in the same storage
  stay there unread; nothing is added to them. They hold no addresses or results.
- **Saved choices** for up to 20 spreadsheet tabs: the numbers of the columns you chose, what to fill in, the country, language and text you add to every
  address, when they were last used, and one-way identifiers of the tab and its headings. They hold no other address, no coordinates and
  no results, and stay in your own Google account's storage for the add-on, which we cannot read.
- **A count of your runs**: once GeoFill is on the Marketplace, the same storage counts the runs that
  did their job, so that after one or more it can ask you, at most twice, whether you would review it.
  Once it has asked, the storage may also keep the date, so that at least a week passes before it asks
  again. It is used for nothing else.
- **Payments** are made on Stripe's checkout page. Stripe receives your email, card and the
  billing details the card needs; GeoFill never sees your card. We can see in Stripe your email, your billing country and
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
  geocode or calculate routes, and the view of the map to draw. A Pro user's saved Maps Platform key goes to Google's
  Geocoding API. GeoFill uses no other geocoder and no other map.

Other than the kept results described above, nothing else is shared, transferred or disclosed:
GeoFill does not sell, rent or trade Google user data, and does not give it to advertisers, data
brokers, analytics providers or any other third party. We would disclose it only if the law
required us to, and only what it required.

## How GeoFill protects that data

- **Encryption in transit.** Everything GeoFill sends or receives travels over HTTPS (TLS):
  between your browser and Google, and from Apps Script to Google's Maps services and to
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
  caching and saved choices are described above.
- **Errors**: when something fails, its error message (such as a Stripe error, or the name of a
  sheet it could not find) goes to GeoFill's error log in Google Cloud™, which only we can read.
- **Usage steps**: each of these steps adds one line to the same error log, naming only GeoFill
  and the step: the panel or the map opens, the Pro offer is shown there, Unlock Pro is chosen, a run
  starts or a map is drawn, a run stops at the free allowance. The line holds no spreadsheet content, address,
  email address or file name. Google adds to every line in the log its own key for the account,
  which does not name you, is used only by GeoFill and changes every 30 days. We use it only to
  count how many accounts reach each step, and never link it to payments, email addresses or
  other records.

## Keeping and deleting

- Geocoding and route results leave the cache within 6 hours, and the error log, usage steps
  included, is deleted after 30 days.
- Your settings stay in your Google account's storage for GeoFill. Saved choices have no
  automatic expiry; the oldest make room for new ones.
  **Forget my choices for this tab** deletes that tab's entry at once and nothing else. Uninstalling GeoFill (Extensions > Add-ons > Manage add-ons)
  stops it; removing it at https://myaccount.google.com/connections also ends its access to your
  account, after which nothing reads them. The formulas' dates and the day's count of free formula
  lookups kept in a spreadsheet stay in it and are deleted with it.
- To have your data at Stripe deleted, write to us and we delete your Stripe customer. The records
  of your payments are kept for five years after the end of the financial year they belong to, as
  Danish bookkeeping law requires, and deleted after that.

## Contact

Questions about this policy or your data: [spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
